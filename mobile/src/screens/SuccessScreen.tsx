import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { removeUser } from "../utils/storage";

type Props = NativeStackScreenProps<RootStackParamList, "Success">;

const SuccessScreen = ({ route, navigation }: Props) => {
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login Successful ✅</Text>
      <Text style={styles.info}>Phone: {user.phone}</Text>
      <Text style={styles.info}>
        Verified: {user.isVerified ? "Yes" : "No"}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={async () => {
          await removeUser();

          
          navigation.reset({
            index: 0,
            routes: [{ name: "PhoneLogin" }],
          });
        }}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SuccessScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "green",
    marginBottom: 20,
  },
  info: {
    fontSize: 18,
    marginBottom: 10,
  },
  button: {
    marginTop: 20,
    backgroundColor: "#dc3545",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});