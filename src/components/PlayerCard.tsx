import {
    Alert,
    Pressable,
    Text,
    View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import {
    Player,
    show,
} from '../types/player';

import {
    useAppDispatch,
    useAppSelector,
} from '../store/store';

import {
    selectPlayer,
    toggleComparison,
    toggleFavorite,
} from '../store/scoutSlice';

import { colors as c } from '../constants/colors';

import {
    Button,
    Card,
    Photo,
    styles,
} from './ui';

interface Props {
  player: Player;
}

export default function PlayerCard({
  player: p,
}: Props) {
  const dispatch = useAppDispatch();

  const { favorites, comparison } = useAppSelector(
    state => state.scout
  );

  const isFavorite = favorites.some(
    item => item.key === p.key
  );

  const isCompared = comparison.some(
    item => item.key === p.key
  );

  const handleCompare = () => {
    if (!isCompared && comparison.length >= 2) {
      Alert.alert(
        'Порівняння',
        'Спочатку видали одного футболіста з порівняння.'
      );

      return;
    }

    dispatch(toggleComparison(p));
  };

  return (
    <Card>
      <Pressable
        style={styles.row}
        onPress={() => {
          dispatch(selectPlayer(p));

          router.push({
            pathname: '/player/[id]',
            params: {
              id: p.key,
            },
          });
        }}
      >
        <Photo uri={p.photo} />

        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.text,
              {
                fontWeight: '800',
                fontSize: 17,
              },
            ]}
          >
            {p.name}
          </Text>

          <View style={styles.row}>
            <Photo
              uri={p.logo}
              size={22}
            />

            <Text
              style={[
                styles.muted,
                { flex: 1 },
              ]}
            >
              {p.club}
            </Text>
          </View>

          <Text style={styles.muted}>
            {p.country} · {show(p.age)} · {p.position}
          </Text>

          <Text style={styles.muted}>
            Сезон {p.season}/{p.season + 1}
          </Text>
        </View>

        <Text
          style={{
            color: c.primary,
            fontSize: 23,
            fontWeight: '900',
          }}
        >
          {p.rating?.toFixed(2) ?? '—'}
        </Text>
      </Pressable>

      <View
        style={[
          styles.row,
          {
            justifyContent: 'space-between',
            marginVertical: 15,
          },
        ]}
      >
        {[
          ['Матчі', p.matches],
          ['Голи', p.goals],
          ['Асисти', p.assists],
        ].map(([label, value]) => (
          <View
            key={label}
            style={{
              alignItems: 'center',
              flex: 1,
            }}
          >
            <Text style={styles.text}>
              {show(value)}
            </Text>

            <Text style={styles.muted}>
              {label}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Button
            active={isCompared}
            label={
              isCompared
                ? 'Вибрано'
                : 'Порівняти'
            }
            onPress={handleCompare}
          />
        </View>

        <Pressable
          accessibilityLabel="Обране"
          onPress={() =>
            dispatch(toggleFavorite(p))
          }
        >
          <Ionicons
            name={
              isFavorite
                ? 'heart'
                : 'heart-outline'
            }
            size={29}
            color={
              isFavorite
                ? c.danger
                : c.muted
            }
          />
        </Pressable>
      </View>
    </Card>
  );
}