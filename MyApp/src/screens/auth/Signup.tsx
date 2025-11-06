import React from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../../components/styles/signup.styles";

const SignUpScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.keyboardAvoidingView}>
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.contentWrapper}>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>Sign up for</Text>
              <Text style={styles.titleBrand}>Alazania</Text>
            </View>

            <View style={styles.bottomContainer}>
              <TextInput
                style={styles.input}
                placeholder="Username, email or phone number"
                placeholderTextColor="#999"
              />

              <TouchableOpacity onPress={() => navigation.navigate("CreatePassword")} style={styles.createButton}>
                <Text style={styles.createButtonText}>Create an account</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.socialButton}>
                <Image source={require("../../assets/icons/apple.png")} style={styles.socialIcon} resizeMode="contain" />
                <Text style={styles.socialButtonText}>Apple</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.socialButton}>
                <Image source={require("../../assets/icons/googl.png")} style={styles.socialIcon} resizeMode="contain" />
                <Text style={styles.socialButtonText}>Google</Text>
              </TouchableOpacity>

              <Text style={styles.termsText}>
                By continuing, you agree to our terms and condition and agree to have read our privacy policy.
              </Text>

              <View style={styles.loginContainer}>
                <Text style={styles.loginText}>Already have an account? </Text>
                <TouchableOpacity onPress={() => navigation.replace("Login")}>
                  <Text style={styles.loginLink}>Log in</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignUpScreen;