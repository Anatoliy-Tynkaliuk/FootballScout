import {
    Alert,
    ScrollView,
    Text,
    View,
} from 'react-native';

import {
    useLocalSearchParams,
} from 'expo-router';

import {
    useAppDispatch,
    useAppSelector,
} from '../../store/store';

import {
    toggleComparison,
    toggleFavorite,
} from '../../store/scoutSlice';

import {
    Button,
    Card,
    Photo,
    styles,
} from '../../components/ui';

import {
    fields,
    show,
} from '../../types/player';

import {
    colors as c,
} from '../../constants/colors';

export default function PlayerDetailsScreen() {
  const { id } =
    useLocalSearchParams<{ id: string }>();

  const {
    selected,
    catalog,
    favorites,
    comparison,
  } = useAppSelector(
    state => state.scout
  );

  const dispatch = useAppDispatch();

  const player = [
    ...(selected ? [selected] : []),
    ...catalog,
    ...favorites,
    ...comparison,
  ].find(item => item.key === id);

  if (!player) {
    return (
      <View style={styles.screen}>
        <View style={styles.content}>
          <Text style={styles.text}>
            Футболіста не знайдено.
            Відкрий його в каталозі.
          </Text>
        </View>
      </View>
    );
  }

  const isFavorite = favorites.some(
    item => item.key === player.key
  );

  const isCompared = comparison.some(
    item => item.key === player.key
  );

  const handleCompare = () => {
    if (
      !isCompared &&
      comparison.length >= 2
    ) {
      Alert.alert(
        'Порівняння',
        'Вже вибрано двох футболістів.'
      );

      return;
    }

    dispatch(
      toggleComparison(player)
    );
  };

  const information = [
    ['Вік', player.age],
    ['Зріст', player.height],
    ['Вага', player.weight],
    ['Позиція', player.position],
    ['Чемпіонат', player.league],
    [
      'Сезон',
      `${player.season}/${player.season + 1}`,
    ],
  ];

  return (
    <ScrollView
      style={styles.screen}

      contentContainerStyle={styles.content}

      showsVerticalScrollIndicator={false}
    >
      <Card>
        <View
          style={{
            alignItems: 'center',
            gap: 10,
          }}
        >
          <Photo
            uri={player.photo}
            size={120}
          />

          <Text
            style={[
              styles.title,
              { textAlign: 'center' },
            ]}
          >
            {player.name}
          </Text>

          <Photo
            uri={player.logo}
            size={40}
          />

          <Text
            style={[
              styles.text,
              { textAlign: 'center' },
            ]}
          >
            {player.club} · {player.country}
          </Text>

          <Text
            style={{
              color: c.primary,
              fontSize: 40,
              fontWeight: '900',
            }}
          >
            {player.rating?.toFixed(2) ?? '—'}
          </Text>

          <Text style={styles.muted}>
            Середня оцінка за матчі (до 10)
          </Text>
        </View>

        <View
          style={[
            styles.wrap,
            {
              justifyContent: 'center',
              marginTop: 20,
            },
          ]}
        >
          <Button
            label={
              isFavorite
                ? 'Видалити з обраного'
                : 'В обране'
            }

            active={isFavorite}

            onPress={() =>
              dispatch(
                toggleFavorite(player)
              )
            }
          />

          <Button
            label={
              isCompared
                ? 'Прибрати з порівняння'
                : 'Порівняти'
            }

            active={isCompared}

            onPress={handleCompare}
          />
        </View>
      </Card>

      <Card>
        <Text style={styles.title}>
          Загальна інформація
        </Text>

        {information.map(([label, value]) => (
          <View
            key={label}

            style={[
              styles.row,
              {
                justifyContent: 'space-between',
                paddingVertical: 12,
                borderBottomWidth: 1,
                borderBottomColor: c.border,
              },
            ]}
          >
            <Text style={styles.muted}>
              {label}
            </Text>

            <Text
              style={[
                styles.text,
                {
                  flexShrink: 1,
                  textAlign: 'right',
                },
              ]}
            >
              {show(value)}
            </Text>
          </View>
        ))}
      </Card>

      <Card>
        <Text style={styles.title}>
          Основна статистика
        </Text>

        <View
          style={[
            styles.row,
            {
              justifyContent: 'space-between',
              marginVertical: 10,
            },
          ]}
        >
          {[
            ['Матчі', player.matches],
            ['Голи', player.goals],
            ['Асисти', player.assists],
          ].map(([label, value]) => (
            <View
              key={label}

              style={{
                flex: 1,
                alignItems: 'center',
                backgroundColor: c.background,
                padding: 15,
                borderRadius: 12,
              }}
            >
              <Text
                style={{
                  color: c.primary,
                  fontSize: 27,
                  fontWeight: '800',
                }}
              >
                {show(value)}
              </Text>

              <Text style={styles.muted}>
                {label}
              </Text>
            </View>
          ))}
        </View>
      </Card>

      <Card>
        <Text style={styles.title}>
          Детальна статистика сезону
        </Text>

        {fields.map(([key, label]) => (
          <View
            key={key}

            style={[
              styles.row,
              {
                justifyContent: 'space-between',
                paddingVertical: 13,
                borderBottomWidth: 1,
                borderBottomColor: c.border,
              },
            ]}
          >
            <Text
              style={[
                styles.muted,
                { flex: 1 },
              ]}
            >
              {label}
            </Text>

            <Text
              style={[
                styles.text,
                { fontWeight: '700' },
              ]}
            >
              {show(player[key])}
            </Text>
          </View>
        ))}
      </Card>

      <Text
        style={[
          styles.muted,
          { textAlign: 'center' },
        ]}
      >
        Джерело даних: API-Football.
        Символ «—» означає, що постачальник
        не надав відповідний показник.
      </Text>
    </ScrollView>
  );
}