import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useRouter } from 'expo-router';
import { useMutation } from '@tanstack/react-query';

import { Input } from '../../components/Input';
import { authService } from '../../features/auth/api/authService';
import { registerSchema, RegisterFormValues } from '../../features/auth/schemas/authSchemas';

export default function SignupScreen() {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const mutation = useMutation({
    mutationFn: authService.register,
    onSuccess: (_, variables) => {
      // Pass the email to the next screen so user doesn't have to re-type it
      router.push({ pathname: '/(auth)/verify-otp', params: { email: variables.email } });
    },
    onError: (error: any) => {
      Alert.alert('Registration Failed', error.response?.data?.message || 'Something went wrong');
    },
  });

  const onSubmit = (data: RegisterFormValues) => {
    mutation.mutate(data);
  };

  return (
    <View className="flex-1 justify-center bg-gray-50 p-6">
      <Text className="text-3xl font-bold text-gray-900 mb-8 text-center">Create Account</Text>

      <Input
        control={control}
        name="username"
        label="Username"
        placeholder="john_doe"
        error={errors.username?.message}
      />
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
        onPress={handleSubmit(onSubmit)}
        disabled={mutation.isPending}
      >
        <Text className="text-white font-bold text-lg">
          {mutation.isPending ? 'Creating Account...' : 'Sign Up'}
        </Text>
      </TouchableOpacity>

      <View className="flex-row justify-center mt-6">
        <Text className="text-gray-600">Already have an account? </Text>
        <Link href="/(auth)/login" asChild>
          <TouchableOpacity>
            <Text className="text-primary font-bold">Log In</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}
