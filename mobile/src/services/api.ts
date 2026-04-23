import auth from '@react-native-firebase/auth';

export const sendOtpRequest = async (phone: string) => {
  const confirmation = await auth().signInWithPhoneNumber(phone);
  return confirmation;
};

export const verifyOtpRequest = async (confirmation: any, otp: string) => {
  const userCredential = await confirmation.confirm(otp);
  return userCredential;
  
};