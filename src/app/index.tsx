import { View, Text, TouchableOpacity } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LandingPage() {
  const router = useRouter();
  const { isAuthenticated, logout } = useAuthStore();

  return (
    <SafeAreaView className="flex-1 bg-gray-900 items-center justify-center p-6">
      <View className="items-center mb-10">
        <Text className="text-white text-4xl font-bold mb-2">Industrial App</Text>
        <Text className="text-gray-400 text-center">
          Production ready architecture with NestJS & React Native
        </Text>
      </View>

      {isAuthenticated ? (
        <View className="w-full items-center">
          <Text className="text-white text-xl mb-6">Welcome back, User!</Text>
          <TouchableOpacity
            className="bg-red-500 w-full p-4 rounded-lg items-center"
            onPress={() => logout()}
          >
            <Text className="text-white font-bold text-lg">Logout</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View className="w-full space-y-4 gap-4">
          <Link href="/(auth)/login" asChild>
            <TouchableOpacity className="bg-blue-600 w-full p-4 rounded-lg items-center">
              <Text className="text-white font-bold text-lg">Log In</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/(auth)/signup" asChild>
            <TouchableOpacity className="bg-gray-700 w-full p-4 rounded-lg items-center">
              <Text className="text-white font-bold text-lg">Create Account</Text>
            </TouchableOpacity>
          </Link>
        </View>
      )}
    </SafeAreaView>
  );
}
