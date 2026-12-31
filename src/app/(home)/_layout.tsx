import { useAuth } from "@clerk/expo";
import { Redirect, Stack } from "expo-router";

function Layout() {
  const { isSignedIn, isLoaded } = useAuth();
  console.log("home layout");

  if (!isLoaded) {
    return null;
  }

  if (!isSignedIn) {
    return <Redirect href={"/(auth)/sign-in"} />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}

export default Layout;
