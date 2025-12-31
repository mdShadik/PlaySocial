import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { GoogleSignInButton } from '../../components/auth/GoogleSigninButton';
import { useAuth } from '../../context/AuthContext';
export const AuthScreen: React.FC = () => {
  const { error, clearError } = useAuth();

  React.useEffect(() => {
    if (error) {
      Alert.alert('Authentication Error', error, [
        { text: 'OK', onPress: clearError }
      ]);
    }
  }, [error]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Social Game App</Text>
      <Text style={styles.subtitle}>Sign in to get started</Text>
      
      <View style={styles.buttonContainer}>
        <GoogleSignInButton />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
});
