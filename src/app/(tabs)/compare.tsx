import {
    ScrollView,
    Text,
    View,
} from 'react-native';

import { router } from 'expo-router';

import Svg, {
    Rect,
} from 'react-native-svg';

import {
    useAppDispatch,
    useAppSelector,
} from '../../store/store';

import {
    clearComparison,
    toggleComparison,
} from '../../store/scoutSlice';

import {
    Button,
    Card,
    Photo,
    styles,
} from '../../components/ui';

import {
    Player,
    fields,
    show,
} from '../../types/player';

import {
    colors as c,
} from '../../constants/colors';

export default function CompareScreen() {
  const dispatch = useAppDispatch();

  const comparison = useAppSelector(
    state => state.scout.comparison
  );

  const firstPlayer = comparison[0];
  const secondPlayer = comparison[1];

  const per90 = (
    player: Player,
    key: 'goals' | 'assists' | 'shots' | 'tackles'
  ) => {
    const value = player[key];

    if (
      value === null ||
      player.minutes === null ||
      player.minutes <= 0
    ) {
      return '—';
    }

    return (
      value * 90 / player.minutes
    ).toFixed(2);
  };

  const renderPlayer = (
    player: Player | undefined,
    index: number
  ) => {
    const accent =
      index === 0
        ? c.primary
        : c.secondary;

    return (
      <View
        key={index}

        style={[
          styles.card,
          {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            borderColor: player
              ? accent
              : c.border,
            gap: 10,
            minHeight: 240,
          },
        ]}
      >
        {player ? (
          <>
            <Photo
              uri={player.photo}
              size={85}
            />

            <Text
              style={[
                styles.text,
                {
                  textAlign: 'center',
                  fontWeight: '800',
                  fontSize: 17,
                },
              ]}
            >
              {player.name}
            </Text>

            <Photo
              uri={player.logo}
              size={30}
            />

            <Text
              style={[
                styles.muted,
                {
                  textAlign: 'center',
                },
              ]}
            >
              {player.club}
            </Text>

            <Text style={styles.muted}>
              {player.season}/
              {player.season + 1}
            </Text>

            <Text
              style={{
                color: accent,
                fontSize: 30,
                fontWeight: '900',
              }}
            >
              {player.rating?.toFixed(2) ?? '—'}
            </Text>

            <Text style={styles.muted}>
              Середній рейтинг
            </Text>

            <Button
              label="Прибрати"

              onPress={() =>
                dispatch(
                  toggleComparison(player)
                )
              }
            />
          </>
        ) : (
          <>
            <Text
              style={[
                styles.muted,
                {
                  textAlign: 'center',
                },
              ]}
            >
              Футболіста не вибрано
            </Text>

            <Button
              label="Вибрати"

              onPress={() =>
                router.push('/')
              }
            />
          </>
        )}
      </View>
    );
  };

  return (
    <ScrollView
      style={styles.screen}

      contentContainerStyle={styles.content}

      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>
        Порівняй футболістів
      </Text>

      <Text style={styles.muted}>
        Додай двох футболістів із каталогу
        або списку обраних.
      </Text>

      <View
        style={[
          styles.row,
          {
            alignItems: 'stretch',
            marginTop: 20,
          },
        ]}
      >
        {renderPlayer(firstPlayer, 0)}

        <View
          style={{
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              color: c.muted,
              fontWeight: '900',
              fontSize: 17,
            }}
          >
            VS
          </Text>
        </View>

        {renderPlayer(secondPlayer, 1)}
      </View>

      {comparison.length > 0 && (
        <Button
          label="Очистити порівняння"

          onPress={() =>
            dispatch(clearComparison())
          }
        />
      )}

      {firstPlayer && secondPlayer ? (
        <>
          <Text style={styles.section}>
            Порівняння статистики
          </Text>

          <Card>
            {fields.map(([key, label]) => {
              const firstValue =
                firstPlayer[key];

              const secondValue =
                secondPlayer[key];

              const maxValue = Math.max(
                firstValue ?? 0,
                secondValue ?? 0,
                1
              );

              const firstWidth =
                145 *
                (firstValue ?? 0) /
                maxValue;

              const secondWidth =
                145 *
                (secondValue ?? 0) /
                maxValue;

              return (
                <View
                  key={key}

                  style={{
                    marginBottom: 20,
                  }}
                >
                  <View
                    style={[
                      styles.row,
                      {
                        justifyContent:
                          'space-between',
                        marginBottom: 7,
                      },
                    ]}
                  >
                    <Text
                      style={{
                        color: c.primary,
                        fontWeight: '800',
                        fontSize: 16,
                      }}
                    >
                      {show(firstValue)}
                    </Text>

                    <Text
                      style={[
                        styles.muted,
                        {
                          flex: 1,
                          textAlign: 'center',
                        },
                      ]}
                    >
                      {label}
                    </Text>

                    <Text
                      style={{
                        color: c.secondary,
                        fontWeight: '800',
                        fontSize: 16,
                      }}
                    >
                      {show(secondValue)}
                    </Text>
                  </View>

                  <Svg
                    width="100%"
                    height={15}
                    viewBox="0 0 300 15"
                    preserveAspectRatio="none"
                  >
                    <Rect
                      x={0}
                      y={4}
                      width={145}
                      height={7}
                      rx={3}
                      fill={c.border}
                    />

                    <Rect
                      x={155}
                      y={4}
                      width={145}
                      height={7}
                      rx={3}
                      fill={c.border}
                    />

                    {firstValue !== null && (
                      <Rect
                        x={145 - firstWidth}
                        y={4}
                        width={firstWidth}
                        height={7}
                        rx={3}
                        fill={c.primary}
                      />
                    )}

                    {secondValue !== null && (
                      <Rect
                        x={155}
                        y={4}
                        width={secondWidth}
                        height={7}
                        rx={3}
                        fill={c.secondary}
                      />
                    )}
                  </Svg>
                </View>
              );
            })}
          </Card>

          <Text style={styles.section}>
            Ефективність за 90 хвилин
          </Text>

          <Card>
            {(
              [
                {
                  key: 'goals',
                  label: 'Голи',
                },
                {
                  key: 'assists',
                  label: 'Асисти',
                },
                {
                  key: 'shots',
                  label: 'Удари',
                },
                {
                  key: 'tackles',
                  label: 'Відбори',
                },
              ] as const
            ).map(item => (
              <View
                key={item.key}

                style={[
                  styles.row,
                  {
                    justifyContent:
                      'space-between',
                    paddingVertical: 15,
                    borderBottomWidth: 1,
                    borderBottomColor: c.border,
                  },
                ]}
              >
                <Text
                  style={{
                    color: c.primary,
                    fontWeight: '800',
                    fontSize: 17,
                  }}
                >
                  {per90(firstPlayer, item.key)}
                </Text>

                <Text style={styles.muted}>
                  {item.label}
                </Text>

                <Text
                  style={{
                    color: c.secondary,
                    fontWeight: '800',
                    fontSize: 17,
                  }}
                >
                  {per90(secondPlayer, item.key)}
                </Text>
              </View>
            ))}
          </Card>

          <Text style={styles.section}>
            Загальна інформація
          </Text>

          <Card>
            {[
              {
                label: 'Вік',
                first: firstPlayer.age,
                second: secondPlayer.age,
              },
              {
                label: 'Позиція',
                first: firstPlayer.position,
                second: secondPlayer.position,
              },
              {
                label: 'Країна',
                first: firstPlayer.country,
                second: secondPlayer.country,
              },
              {
                label: 'Чемпіонат',
                first: firstPlayer.league,
                second: secondPlayer.league,
              },
            ].map(item => (
              <View
                key={item.label}

                style={[
                  styles.row,
                  {
                    justifyContent:
                      'space-between',
                    paddingVertical: 12,
                    borderBottomWidth: 1,
                    borderBottomColor: c.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.text,
                    {
                      flex: 1,
                      textAlign: 'center',
                      color: c.primary,
                    },
                  ]}
                >
                  {show(item.first)}
                </Text>

                <Text
                  style={[
                    styles.muted,
                    {
                      flex: 1,
                      textAlign: 'center',
                    },
                  ]}
                >
                  {item.label}
                </Text>

                <Text
                  style={[
                    styles.text,
                    {
                      flex: 1,
                      textAlign: 'center',
                      color: c.secondary,
                    },
                  ]}
                >
                  {show(item.second)}
                </Text>
              </View>
            ))}
          </Card>

          <Text style={styles.section}>
            Порівняння середніх оцінок
          </Text>

          <Card>
            <Text
              style={[
                styles.title,
                {
                  textAlign: 'center',
                  color: c.primary,
                },
              ]}
            >
              {
                firstPlayer.rating === null ||
                secondPlayer.rating === null
                  ? 'Недостатньо даних'
                  : firstPlayer.rating ===
                    secondPlayer.rating
                  ? 'Однаковий рейтинг'
                  : firstPlayer.rating >
                    secondPlayer.rating
                  ? firstPlayer.name
                  : secondPlayer.name
              }
            </Text>

            <Text
              style={[
                styles.muted,
                {
                  textAlign: 'center',
                  lineHeight: 21,
                },
              ]}
            >
              {
                firstPlayer.rating === null ||
                secondPlayer.rating === null
                  ? 'Відсутня оцінка одного або обох футболістів.'
                  : firstPlayer.rating ===
                    secondPlayer.rating
                  ? 'Обидва футболісти мають однакову середню оцінку.'
                  : 'Має вищу середню оцінку за вибраний сезон.'
              }
            </Text>
          </Card>

          <Text
            style={[
              styles.muted,
              {
                textAlign: 'center',
                lineHeight: 20,
              },
            ]}
          >
          </Text>
        </>
      ) : (
        <Card>
          <Text
            style={[
              styles.title,
              {
                textAlign: 'center',
              },
            ]}
          >
            Недостатньо футболістів
          </Text>

          <Text
            style={[
              styles.muted,
              {
                textAlign: 'center',
                lineHeight: 21,
              },
            ]}
          >
            Вибери двох футболістів,
            щоб переглянути детальне
            порівняння їхньої статистики.
          </Text>
        </Card>
      )}
    </ScrollView>
  );
}