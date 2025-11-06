import React, { useState } from "react"
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    StatusBar,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import Feather from "react-native-vector-icons/Feather"
import { styles } from "../../components/styles/forgot_password.styles"

const ForgotPassword = ({ navigation }: any) => {
  const [username, setUsername] = useState("")

  const goBack = () => {
    navigation.goBack()
  }

  const handleContinue = () => {
    // Navigate to next screen or handle username submission
    navigation.navigate('CheckInbox')
    // console.log('Username:', username)
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.keyboardAvoidingView}>
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.topSection}>
            <TouchableOpacity onPress={goBack} style={styles.backButton} activeOpacity={0.7}>
              <Feather name="arrow-left" size={24} color="#333" />
            </TouchableOpacity>

            <View style={styles.indicatorContainer}>
              {[...Array(3)].map((_, index) => (
                <View key={index} style={[styles.indicator, index === 0 && styles.activeIndicator]} />
              ))}
            </View>

            <View style={styles.spacer} />
          </View>

          <View style={styles.headerSection}>
            <Text style={styles.title}>Forgot password</Text>
            <Text style={styles.subtitle}>
                Enter your email address or username and we will send you a link to reset your password.
            </Text>
          </View>

          <View style={styles.formSection}>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.input}
                placeholder="Username, email or phone number"
                placeholderTextColor="#999"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="username"
              />
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              onPress={handleContinue}
              style={[
                styles.continueButton,
                username.trim().length === 0 && styles.disabledButton,
              ]}
              disabled={username.trim().length === 0}
              activeOpacity={0.8}
            >
              <Text style={styles.continueButtonText}>Reset Password</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default ForgotPassword