import { Show, useClerk, useUser } from "@clerk/expo";
import { UserButton, UserProfileView } from "@clerk/expo/native-components";
import { Pressable, Text, View } from "react-native";

export default function HomeScreen() {
  const { user } = useUser();
  const { signOut } = useClerk();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Welcome!</Text>

      <Show when="signed-in">
        <Text>Hello {user?.emailAddresses[0].emailAddress}</Text>
        <Pressable onPress={() => signOut()}>
          <Text>Sign out</Text>
        </Pressable>

        <View>
          <UserButton />
        </View>

        <UserProfileView />
      </Show>
    </View>
  );
}
