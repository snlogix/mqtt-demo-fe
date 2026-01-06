import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { darkTheme, lightTheme } from '../../utils/theme';

export default function RegisterScreen({ navigation }: any) {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? darkTheme : lightTheme;

  const dispatch = useDispatch();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onRegister = () => {
    dispatch({
      type: 'REGISTER_REQUEST',
      payload: { username: name, email, password },
    });
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.screenBg }]}
    >
      <View>
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          Create account
        </Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Sign up to start tracking your rides
        </Text>

        <TextInput
          style={[
            styles.input,
            { backgroundColor: theme.cardBg, color: theme.textPrimary },
          ]}
          placeholder="Full Name"
          placeholderTextColor={theme.textSecondary}
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={[
            styles.input,
            { backgroundColor: theme.cardBg, color: theme.textPrimary },
          ]}
          placeholder="Email"
          placeholderTextColor={theme.textSecondary}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <TextInput
          style={[
            styles.input,
            { backgroundColor: theme.cardBg, color: theme.textPrimary },
          ]}
          placeholder="Password"
          placeholderTextColor={theme.textSecondary}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={onRegister}
        >
          <Text style={styles.buttonText}>Create Account</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.link}
          onPress={() => navigation.goBack()}
        >
          <Text style={{ color: theme.textSecondary }}>
            Already have an account? Login
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 16,
    marginBottom: 30,
  },

  input: {
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 14,
    fontSize: 16,
  },

  button: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  link: {
    marginTop: 18,
    alignItems: 'center',
  },
});
