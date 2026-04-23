import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, ActivityIndicator, StyleSheet } from "react-native";

import PhoneLoginScreen from "../screens/PhoneLoginScreen";
import OtpVerifyScreen from "../screens/OtpVerifyScreen";
import SuccessScreen from "../screens/SuccessScreen";
import { getUser } from "../utils/storage";

export type RootStackParamList = {
  PhoneLogin: undefined;
  OtpVerify: {
    phone: string;
    confirmation: any;
  };
  Success: {
    user: {
      phone: string;
      isVerified: boolean;
    };
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const [loading, setLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState<"PhoneLogin" | "Success">(
    "PhoneLogin"
  );
  const [storedUser, setStoredUser] = useState<{
    phone: string;
    isVerified: boolean;
  } | null>(null);

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const user = await getUser();

        if (user) {
          setStoredUser(user);
          setInitialRoute("Success");
        } else {
          setInitialRoute("PhoneLogin");
        }
      } catch (error) {
        console.log("Error reading stored user:", error);
        setInitialRoute("PhoneLogin");
      } finally {
        setLoading(false);
      }
    };

    checkLogin();
  }, []);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={initialRoute}>
        <Stack.Screen
          name="PhoneLogin"
          component={PhoneLoginScreen}
          options={{ title: "OTP Login" }}
        />
        <Stack.Screen
          name="OtpVerify"
          component={OtpVerifyScreen}
          options={{ title: "Verify OTP" }}
        />
        <Stack.Screen
          name="Success"
          component={SuccessScreen}
          initialParams={
            storedUser
              ? { user: storedUser }
              : { user: { phone: "", isVerified: false } }
          }
          options={{ title: "Welcome" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});