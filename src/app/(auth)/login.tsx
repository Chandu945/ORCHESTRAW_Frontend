import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useRouter } from 'expo-router';
import { useMutation } from '@tanstack/react-query';

import { Input } from '../../components/Input';
import { authService } from '../../features/auth/api/authService';
import { loginSchema, LoginFormValues } from '../../features/auth/schemas/authSchemas';
import { useAuthStore } from '../../store/authStore'; // Import the store we made in Step 5

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuthStore(); // Zustand action

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const mutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      // 1. Save data to Zustand & SecureStore
      // Assuming response.data contains { user: {...}, token: "..." }
      login(data.user.username, data.token);

      // 2. Navigate to Main App
      router.replace('/');
    },
    onError: (error: any) => {
      Alert.alert('Login Failed', error.response?.data?.message || 'Invalid credentials');
    },
  });

  return (
    <View className="flex-1 justify-center bg-gray-50 p-6">
      <Text className="text-3xl font-bold text-gray-900 mb-8 text-center">Welcome Back</Text>

      <Input
        control={control}
        name="email"
        label="Email"
        placeholder="user@example.com"
        keyboardType="email-address"
        error={errors.email?.message}
      />
      <Input
        control={control}
        name="password"
        label="Password"
        placeholder="******"
        secureTextEntry
        error={errors.password?.message}
      />

      <TouchableOpacity
        className={`bg-primary p-4 rounded-xl items-center mt-4 ${mutation.isPending ? 'opacity-50' : ''}`}
        onPress={handleSubmit((data) => mutation.mutate(data))}
        disabled={mutation.isPending}
      >
        <Text className="text-white font-bold text-lg">
          {mutation.isPending ? 'Logging in...' : 'Log In'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
