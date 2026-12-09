import {
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import type { ReactNode } from 'react';

import { colors as c } from '../constants/colors';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: c.background,
  },

  content: {
    padding: 16,
    paddingBottom: 32,
    width: '100%',
    maxWidth: 850,
    alignSelf: 'center',
  },

  card: {
    backgroundColor: c.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: c.border,
    padding: 16,
    marginBottom: 12,
  },

  title: {
    color: c.text,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 10,
  },

  text: {
    color: c.text,
    fontSize: 15,
  },

  muted: {
    color: c.muted,
    fontSize: 13,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 10,
  },

  input: {
    color: c.text,
    backgroundColor: c.card,
    borderColor: c.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 13,
    marginVertical: 6,
  },

  button: {
    backgroundColor: c.cardLight,
    borderColor: c.border,
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
  },

  active: {
    borderColor: c.primary,
    backgroundColor: '#123D2D',
  },

  section: {
    color: c.text,
    fontSize: 18,
    fontWeight: '800',
    marginVertical: 12,
  },
});

interface ButtonProps {
  label: string;
  onPress: () => void;
  active?: boolean;
  disabled?: boolean;
}

export function Button({
  label,
  onPress,
  active = false,
  disabled = false,
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        active && styles.active,
        disabled && { opacity: 0.4 },
      ]}
    >
      <Text
        style={{
          color: active ? c.primary : c.text,
          fontWeight: '700',
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

interface PhotoProps {
  uri: string;
  size?: number;
}

export function Photo({
  uri,
  size = 64,
}: PhotoProps) {
  return uri ? (
    <Image
      source={{ uri }}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: c.cardLight,
      }}
      resizeMode="contain"
    />
  ) : (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: c.cardLight,
      }}
    />
  );
}

export function Card({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <View style={styles.card}>
      {children}
    </View>
  );
}