import {
  useEffect,
  useState,
} from 'react';

import { Stack } from 'expo-router';
import { Provider } from 'react-redux';

import {
  ActivityIndicator,
  View,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  store,
  useAppDispatch,
  useAppSelector,
} from '../store/store';

import { colors as c } from '../constants/colors';
import { setFavorites } from '../store/scoutSlice';

const STORAGE_KEY = 'scout-api-favorites-v1';

function Navigation() {
  const [ready, setReady] = useState(false);

  const dispatch = useAppDispatch();

  const favorites = useAppSelector(
    state => state.scout.favorites
  );

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then(raw => {
        if (raw) {
          const items = JSON.parse(raw);

          if (Array.isArray(items)) {
            dispatch(
              setFavorites(
                items.filter(
                  item =>
                    item &&
                    typeof item.key === 'string'
                )
              )
            );
          }
        }
      })
      .catch(console.warn)
      .finally(() => setReady(true));
  }, [dispatch]);

  useEffect(() => {
    if (ready) {
      AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favorites)
      ).catch(console.warn);
    }
  }, [ready, favorites]);

  if (!ready) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: c.background,
        }}
      >
        <ActivityIndicator
          size="large"
          color={c.primary}
        />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="light" />

      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: c.background,
          },

          headerTintColor: c.text,

          headerShadowVisible: false,

          contentStyle: {
            backgroundColor: c.background,
          },
        }}
      >
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="player/[id]"
          options={{
            title: 'Профіль футболіста',
            headerBackTitle: 'Назад',
          }}
        />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Navigation />
    </Provider>
  );
}