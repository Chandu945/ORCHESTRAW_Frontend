import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useMutation } from '@tanstack/react-query';

import { Input } from '../../components/Input';
import { authService } from '../../features/auth/api/authService';
import { otpSchema, OtpFormValues } from '../../features/auth/schemas/authSchemas';

export default function VerifyOtpScreen() {
  const router = useRouter();
  const { email } = useLocalSearchParams<{ email: string }>();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { email: email || '' },
  });

  const mutation = useMutation({
    mutationFn: authService.verifyEmail,
    onSuccess: () => {
      Alert.alert('Success', 'Email verified!', [
        { text: 'OK', onPress: () => router.replace('/(auth)/login') },
      ]);
    },
    onError: (error: any) => {
      Alert.alert('Verification Failed', error.response?.data?.message || 'Invalid OTP');
    },
  });

  return (
    <View className="flex-1 justify-center bg-gray-50 p-6">
      <Text className="text-3xl font-bold text-gray-900 mb-2 text-center">Verify Email</Text>
      <Text className="text-gray-500 mb-8 text-center">Enter the code sent to {email}</Text>

      {/* Hidden email input ensures validation passes, usually we handle this logic implicitly but this is safer for form state */}
      <View className="hidden">
        <Input control={control} name="email" label="Email" />
      </View>

      <Input
        control={control}
        name="otp"
        label="OTP Code"
        placeholder="123456"
        keyboardType="number-pad"
        maxLength={6}
        error={errors.otp?.message}
      />

      <TouchableOpacity
        className={`bg-primary p-4 rounded-xl items-center mt-4 ${mutation.isPending ? 'opacity-50' : ''}`}
        onPress={handleSubmit((data) => mutation.mutate(data))}
        disabled={mutation.isPending}
      >
        <Text className="text-white font-bold text-lg">
          {mutation.isPending ? 'Verifying...' : 'Verify OTP'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
