import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function SignIn() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-4">
      <Text className="text-xl font-bold text-success">SignIn</Text>
      <Link href="/SignIn" className="mt-4 rounded bg-primary text-white p-4">
        Go to SignIn
      </Link>
    </View>
  );
}
