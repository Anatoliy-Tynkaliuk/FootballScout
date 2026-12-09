import {
    useEffect,
    useMemo,
    useState,
} from 'react';

import {
    ActivityIndicator,
    FlatList,
    Text,
    TextInput,
    View,
} from 'react-native';

import {
    getPlayers,
    leagues,
} from '../../services/football';

import {
    useAppDispatch,
    useAppSelector,
} from '../../store/store';

import {
    setCatalog,
} from '../../store/scoutSlice';

import {
    colors as c,
} from '../../constants/colors';

import {
    Button,
    Card,
    styles,
} from '../../components/ui';

import PlayerCard from '../../components/PlayerCard';

type SortType =
  | 'rating'
  | 'goals'
  | 'assists'
  | 'age';

const positions = [
  { value: 'Усі', label: 'Усі' },
  { value: 'Attacker', label: 'Нападники' },
  { value: 'Midfielder', label: 'Півзахисники' },
  { value: 'Defender', label: 'Захисники' },
  { value: 'Goalkeeper', label: 'Воротарі' },
];

const sortOptions: {
  value: SortType;
  label: string;
}[] = [
  { value: 'rating', label: 'Рейтинг' },
  { value: 'goals', label: 'Голи' },
  { value: 'assists', label: 'Асисти' },
  { value: 'age', label: 'Вік' },
];

export default function CatalogScreen() {
  const dispatch = useAppDispatch();

  const catalog = useAppSelector(
    state => state.scout.catalog
  );

  const [league, setLeague] = useState(39);
  const [season, setSeason] = useState('2023');
  const [search, setSearch] = useState('');

  const [position, setPosition] =
    useState('Усі');

  const [age, setAge] = useState('');

  const [sort, setSort] =
    useState<SortType>('rating');

  const [request, setRequest] = useState({
    league: 39,
    season: 2023,
    search: '',
    page: 1,
    revision: 0,
  });

  const [total, setTotal] = useState(1);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState('');

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError('');

    dispatch(setCatalog([]));

    getPlayers(
      request.league,
      request.season,
      request.page,
      request.search,
      controller.signal
    )
      .then(result => {
        if (!controller.signal.aborted) {
          dispatch(setCatalog(result.players));
          setTotal(result.total);
        }
      })

      .catch(err => {
        if (!controller.signal.aborted) {
          setError(
            String(err.message ?? err)
          );
        }
      })

      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [request, dispatch]);

  const submit = () => {
    if (
      !/^\d{4}$/.test(season) ||
      Number(season) < 1900 ||
      Number(season) >
        new Date().getFullYear()
    ) {
      setError(
        'Введи коректний рік початку сезону.'
      );

      return;
    }

    if (
      search.trim() &&
      search.trim().length < 4
    ) {
      setError(
        'Для пошуку введи щонайменше 4 символи.'
      );

      return;
    }

    setRequest(previous => ({
      league: league,
      season: Number(season),
      search: search.trim(),
      page: 1,
      revision: previous.revision + 1,
    }));
  };

  const filteredPlayers = useMemo(() => {
    return catalog
      .filter(player => {
        const matchesPosition =
          position === 'Усі' ||
          player.position === position;

        const matchesAge =
          !age ||
          (
            player.age !== null &&
            player.age <= Number(age)
          );

        return (
          matchesPosition &&
          matchesAge
        );
      })

      .sort((a, b) => {
        if (sort === 'age') {
          return (
            (a.age ?? Infinity) -
            (b.age ?? Infinity)
          );
        }

        return (
          (b[sort] ?? -1) -
          (a[sort] ?? -1)
        );
      });
  }, [
    catalog,
    position,
    age,
    sort,
  ]);

  const resetFilters = () => {
    setPosition('Усі');
    setAge('');
    setSort('rating');
  };

  return (
    <View style={styles.screen}>
      <FlatList
        data={filteredPlayers}

        keyExtractor={player => player.key}

        renderItem={({ item }) => (
          <PlayerCard player={item} />
        )}

        keyboardShouldPersistTaps="handled"

        showsVerticalScrollIndicator={false}

        contentContainerStyle={styles.content}

        ListHeaderComponent={
          <>
            <Card>
              <Text style={styles.title}>
                Знайди свою зірку
              </Text>

              <Text style={styles.muted}>
                Реальні дані API-Football та
                сезонна статистика футболістів.
              </Text>

              <Text style={styles.section}>
                Чемпіонат
              </Text>

              <View style={styles.wrap}>
                {leagues.map(item => (
                  <Button
                    key={item.id}

                    label={item.name}

                    active={league === item.id}

                    onPress={() =>
                      setLeague(item.id)
                    }
                  />
                ))}
              </View>

              <Text style={styles.text}>
                Рік початку сезону
              </Text>

              <TextInput
                style={styles.input}

                value={season}

                onChangeText={value =>
                  setSeason(
                    value.replace(/\D/g, '')
                  )
                }

                keyboardType="number-pad"

                maxLength={4}

                placeholder="Наприклад, 2023"

                placeholderTextColor={c.muted}
              />

              <Text style={styles.text}>
                Пошук футболіста
              </Text>

              <TextInput
                style={styles.input}

                value={search}

                onChangeText={setSearch}

                placeholder="Ім'я футболіста"

                placeholderTextColor={c.muted}

                onSubmitEditing={submit}
              />

              <Button
                label={
                  loading
                    ? 'Завантаження...'
                    : 'Завантажити футболістів'
                }

                active

                onPress={submit}

                disabled={loading}
              />
            </Card>

            <Text style={styles.section}>
              Ігрова позиція
            </Text>

            <View style={styles.wrap}>
              {positions.map(item => (
                <Button
                  key={item.value}

                  label={item.label}

                  active={
                    position === item.value
                  }

                  onPress={() =>
                    setPosition(item.value)
                  }
                />
              ))}
            </View>

            <Text style={styles.section}>
              Фільтрація за віком
            </Text>

            <TextInput
              style={styles.input}

              value={age}

              onChangeText={value =>
                setAge(
                  value.replace(/\D/g, '')
                )
              }

              keyboardType="number-pad"

              maxLength={2}

              placeholder="Максимальний вік"

              placeholderTextColor={c.muted}
            />

            <Text style={styles.section}>
              Сортувати за
            </Text>

            <View style={styles.wrap}>
              {sortOptions.map(item => (
                <Button
                  key={item.value}

                  label={item.label}

                  active={sort === item.value}

                  onPress={() =>
                    setSort(item.value)
                  }
                />
              ))}
            </View>

            <Button
              label="Скинути локальні фільтри"

              onPress={resetFilters}
            />

            <Text
              style={[
                styles.muted,
                { marginTop: 12 },
              ]}
            >
              Фільтрація та сортування
              здійснюються в межах завантаженої
              сторінки. Вік відповідає даним
              профілю API.
            </Text>

            <Text style={styles.section}>
              {
                leagues.find(
                  item =>
                    item.id === request.league
                )?.name
              }
              {' · '}
              {request.season}/
              {request.season + 1}
            </Text>

            <Text
              style={[
                styles.muted,
                { marginBottom: 12 },
              ]}
            >
              Знайдено на сторінці:
              {' '}
              {filteredPlayers.length}
            </Text>

            {loading && (
              <ActivityIndicator
                size="large"
                color={c.primary}
                style={{
                  marginVertical: 20,
                }}
              />
            )}

            {!!error && (
              <Card>
                <Text
                  style={{
                    color: c.danger,
                    fontSize: 15,
                    marginBottom: 8,
                  }}
                >
                  {error}
                </Text>

                <Text style={styles.muted}>
                  Перевір API Key, вибраний сезон,
                  доступні сторінки та ліміт
                  запитів твого тарифу.
                </Text>
              </Card>
            )}
          </>
        }

        ListEmptyComponent={
          !loading && !error ? (
            <Text
              style={[
                styles.muted,
                {
                  textAlign: 'center',
                  paddingVertical: 30,
                },
              ]}
            >
              Футболістів не знайдено.
            </Text>
          ) : null
        }

        ListFooterComponent={
          <View
            style={[
              styles.row,
              {
                justifyContent: 'space-between',
                marginTop: 15,
              },
            ]}
          >
            <Button
              label="Назад"

              disabled={
                loading ||
                request.page <= 1
              }

              onPress={() =>
                setRequest(previous => ({
                  ...previous,
                  page: previous.page - 1,
                }))
              }
            />

            <Text style={styles.text}>
              {request.page} / {total}
            </Text>

            <Button
              label="Далі"

              disabled={
                loading ||
                request.page >= total
              }

              onPress={() =>
                setRequest(previous => ({
                  ...previous,
                  page: previous.page + 1,
                }))
              }
            />
          </View>
        }
      />
    </View>
  );
}