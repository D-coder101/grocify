import { useAuth } from "@clerk/expo";
import { Redirect, Stack } from "expo-router";

function AuthRoutesLayout() {
  const { isSignedIn, isLoaded } = useAuth();
  console.log("auth layout");

  if (!isLoaded) {
    return null;
  }

  if (isSignedIn) {
    return <Redirect href={"/"} />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}

export default AuthRoutesLayout;
