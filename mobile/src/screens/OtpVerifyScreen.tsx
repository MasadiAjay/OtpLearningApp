import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { sendOtpRequest, verifyOtpRequest } from "../services/api";
import { saveUser } from "../utils/storage";

type Props = NativeStackScreenProps<RootStackParamList, "OtpVerify">;

const OtpVerifyScreen = ({ route, navigation }: Props) => {
  const { phone } = route.params;

  const [confirmation, setConfirmation] = useState(route.params.confirmation);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleVerifyOtp = async () => {
    if (!otp.trim()) {
      Alert.alert("Error", "Please enter OTP");
      return;
    }

    if (otp.length !== 6) {
      Alert.alert("Error", "OTP must be 6 digits");
      return;
    }

    setLoading(true);

    try {
      const userCredential = await verifyOtpRequest(confirmation, otp);
      console.log("Verify OTP response:", userCredential);

      const user = {
        phone,
        isVerified: true,
      };

      await saveUser(user);

      Alert.alert("Success", "Login successful");
      navigation.replace("Success", { user });
    } catch (error: any) {
      console.log("Verify OTP error:", error);
      Alert.alert("Error", error.message || "Failed to verify OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setResending(true);

    try {
      const newConfirmation = await sendOtpRequest(phone);
      setConfirmation(newConfirmation);

      console.log("Resend OTP response:", newConfirmation);
      Alert.alert("Success", "OTP resent successfully");
    } catch (error: any) {
      console.log("Resend OTP error:", error);
      Alert.alert("Error", error.message || "Failed to resend OTP");
    } finally {
      setResending(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify OTP</Text>
      <Text style={styles.subtitle}>Phone: {phone}</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter OTP"
        keyboardType="number-pad"
        value={otp}
        onChangeText={setOtp}
        maxLength={6}
        editable={!loading && !resending}
      />

      <TouchableOpacity
        style={[styles.button, loading && styles.disabledButton]}
        onPress={handleVerifyOtp}
        disabled={loading || resending}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Verify OTP</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.resendButton, resending && styles.disabledButton]}
        onPress={handleResendOtp}
        disabled={loading || resending}
      >
        {resending ? (
          <ActivityIndicator color="#007bff" />
        ) : (
          <Text style={styles.resendText}>Resend OTP</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default OtpVerifyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 20,
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#28a745",
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  resendButton: {
    padding: 12,
  },
  resendText: {
    textAlign: "center",
    color: "#007bff",
    fontWeight: "bold",
  },
  disabledButton: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});