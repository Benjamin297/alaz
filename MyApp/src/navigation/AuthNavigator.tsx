import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import OptionScreen from "../screens/auth/OptionScreen";
import SignUpScreen from "../screens/auth/Signup";
import LoginScreen from "../screens/auth/Login";
import CreatePasswordScreen from "../screens/auth/Create_password";
import CreateUsernameScreen from "../screens/auth/Create_username";
import AddProfilePictureScreen from "../screens/auth/AddProfilePicture";
import WhatsYourTopicScreen from "../screens/auth/WhatsYourTopic";
import HashtagTopicScreen from "../screens/auth/HashtagTopic";
import UserTopicScreen from "../screens/auth/UserTopic";
import ForgotPassword from "../screens/auth/ForgotPassword";
import CheckInbox from "../screens/auth/CheckInbox";
import ResetPassword from "../screens/auth/ResetPassword";

const Stack = createNativeStackNavigator();

const AuthNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="AuthOption" component={OptionScreen}/>
      <Stack.Screen name="SignUp" component={SignUpScreen}/>
      <Stack.Screen name="Login" component={LoginScreen}/>
      <Stack.Screen name="CreatePassword" component={CreatePasswordScreen}/>
      <Stack.Screen name="CreateUsername" component={CreateUsernameScreen}/>
      <Stack.Screen name="AddProfilePicture" component={AddProfilePictureScreen}/>
      <Stack.Screen name="WhatsYourScreen" component={WhatsYourTopicScreen}/>
      <Stack.Screen name="HashtagScreen" component={HashtagTopicScreen}/>
      <Stack.Screen name="UserTopic" component={UserTopicScreen}/>
      <Stack.Screen name="ForgotPassword" component={ForgotPassword}/>
      <Stack.Screen name="CheckInbox" component={CheckInbox}/>
      <Stack.Screen name="ResetPassword" component={ResetPassword}/>
    </Stack.Navigator>
  )
}

export default AuthNavigator;