import {
    FlatList,
    Text,
    View,
} from 'react-native';

import { router } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';

import {
    useAppSelector,
} from '../../store/store';

import PlayerCard from '../../components/PlayerCard';

import {
    Button,
    Card,
    styles,
} from '../../components/ui';

import {
    colors as c,
} from '../../constants/colors';

export default function FavoritesScreen() {
  const favorites = useAppSelector(
    state => state.scout.favorites
  );

  return (
    <View style={styles.screen}>
      <FlatList
        contentContainerStyle={styles.content}

        data={favorites}

        keyExtractor={player => player.key}

        renderItem={({ item }) => (
          <PlayerCard player={item} />
        )}

        showsVerticalScrollIndicator={false}

        ListHeaderComponent={
          <Card>
            <View style={styles.row}>
              <View
                style={{
                  width: 55,
                  height: 55,
                  backgroundColor: '#402132',
                  borderRadius: 15,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Ionicons
                  name="heart"
                  size={30}
                  color={c.danger}
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.title}>
                  Мій список футболістів
                </Text>

                <Text style={styles.muted}>
                  Збережено: {favorites.length}
                </Text>
              </View>
            </View>

            <Text
              style={[
                styles.muted,
                {
                  marginTop: 15,
                },
              ]}
            >
              Збережені копії статистики
              футболістів за вибрані сезони.
            </Text>
          </Card>
        }

        ListEmptyComponent={
          <View
            style={{
              alignItems: 'center',
              paddingVertical: 45,
              gap: 15,
            }}
          >
            <Ionicons
              name="heart-outline"
              size={75}
              color={c.muted}
            />

            <Text
              style={[
                styles.title,
                {
                  textAlign: 'center',
                },
              ]}
            >
              Список поки порожній
            </Text>

            <Text
              style={[
                styles.muted,
                {
                  textAlign: 'center',
                  lineHeight: 22,
                },
              ]}
            >
              Додавай цікавих футболістів
              в обране, щоб швидко знаходити
              їх у майбутньому.
            </Text>

            <Button
              label="Переглянути футболістів"

              active

              onPress={() =>
                router.push('/')
              }
            />
          </View>
        }
      />
    </View>
  );
}