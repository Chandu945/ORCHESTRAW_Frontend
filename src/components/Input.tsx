import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { Controller, Control } from 'react-hook-form';

interface InputProps extends TextInputProps {
  control: Control<any>;
  name: string;
  label: string;
  error?: string;
}

export const Input = ({ control, name, label, error, ...props }: InputProps) => {
  return (
    <View className="mb-4">
      <Text className="text-gray-700 font-semibold mb-1.5">{label}</Text>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            className={`bg-white border p-3 rounded-lg text-base ${
              error ? 'border-red-500' : 'border-gray-300'
            }`}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            autoCapitalize="none"
            placeholderTextColor="#9CA3AF"
            {...props}
          />
        )}
      />
      {error && <Text className="text-red-500 text-sm mt-1">{error}</Text>}
    </View>
  );
};
