import { Link } from "expo-router";
import {styled} from "nativewind";
import { Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView)

export default function Home() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5 ">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link
        href="/Onboarding"
        className="mt-4 rounded bg-primary text-white p-4"
      >
        Go To Onboarding
      </Link>
      <Link href="/SignIn" className="mt-4 rounded bg-primary text-white p-4">
        Go To SignIn
      </Link>
      <Link href="/SignUp" className="mt-4 rounded bg-primary text-white p-4">
        Go To SignUp
      </Link>
    </SafeAreaView>
  );
}
