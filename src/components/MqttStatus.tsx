import React, { useEffect, useRef } from 'react';
import { Text, StyleSheet, useColorScheme, Animated } from 'react-native';
import { useSelector } from 'react-redux';
import { darkTheme, lightTheme } from '../utils/theme';

export default function MqttStatus() {
  const { connected, reconnecting } = useSelector((s: any) => s.iot);

  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? darkTheme : lightTheme;

  const scale = useRef(new Animated.Value(0.9)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();
  }, [connected, reconnecting]);

  const getConfig = () => {
    if (connected) {
      return {
        label: 'Live',
        bg: theme.success,
        icon: '🟢',
      };
    }

    if (reconnecting) {
      return {
        label: 'Reconnecting',
        bg: theme.warning,
        icon: '🟡',
      };
    }

    return {
      label: 'Offline',
      bg: theme.danger,
      icon: '🔴',
    };
  };

  const { label, bg, icon } = getConfig();

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: bg,
          opacity,
          transform: [{ scale }],
        },
      ]}
    >
      <Text style={styles.text}>
        {icon} {label}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },

  text: {
    fontSize: 13,
    fontWeight: '700',
    color: '#fff',
  },
});
