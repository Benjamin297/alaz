import React, { useEffect, useState } from "react"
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
import { styles } from "../../components/styles/create_password.styles"

const CreatePasswordScreen = ({ navigation }: any) => {
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false)

  // Password validation states
  const [hasMinLength, setHasMinLength] = useState(false)
  const [hasLetterAndNumber, setHasLetterAndNumber] = useState(false)
  const [hasSpecialChar, setHasSpecialChar] = useState(false)

  // Check password requirements
  useEffect(() => {
    // Check minimum length (8-20 characters)
    setHasMinLength(password.length >= 8 && password.length <= 20)

    // Check for at least 1 letter and 1 number
    setHasLetterAndNumber(/(?=.*[A-Za-z])(?=.*\d)/.test(password))

    // Check for at least 1 special character
    setHasSpecialChar(/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]+/.test(password))
  }, [password])

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible)
  }

  const toggleConfirmPasswordVisibility = () => {
    setConfirmPasswordVisible(!confirmPasswordVisible)
  }

  const goBack = () => {
    navigation.goBack()
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.keyboardAvoidingView}>
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.topSection}>
            <TouchableOpacity onPress={goBack} style={styles.backButton}>
              <Feather name="arrow-left" size={24} color="#333" />
            </TouchableOpacity>

            <View style={styles.indicatorContainer}>
              {[...Array(6)].map((_, index) => (
                <View key={index} style={[styles.indicator, index === 0 && styles.activeIndicator]} />
              ))}
            </View>

            <View style={styles.spacer} />
          </View>

          <View style={styles.headerSection}>
            <Text style={styles.title}>Create a password</Text>
            <Text style={styles.subtitle}>
              Create a strong password to secure your account and keep your information safe.
            </Text>
          </View>

          <View style={styles.formSection}>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#999"
                secureTextEntry={!passwordVisible}
                value={password}
                onChangeText={setPassword}
                autoCapitalize="none"
                autoCorrect={false}
              />
              <TouchableOpacity style={styles.eyeIcon} onPress={togglePasswordVisibility} activeOpacity={0.7}>
                <Feather name={passwordVisible ? "eye" : "eye-off"} size={20} color="#999" />
              </TouchableOpacity>
            </View>

            <Text style={styles.requirementsTitle}>Your password must have at least:</Text>

            <View style={styles.requirementItem}>
              <Feather
                name={hasMinLength ? "check-circle" : "x-circle"}
                size={18}
                color={hasMinLength ? "#4CAF50" : "#E0E0E0"}
              />
              <Text style={styles.requirementText}>8 characters (20 max)</Text>
            </View>

            <View style={styles.requirementItem}>
              <Feather
                name={hasLetterAndNumber ? "check-circle" : "x-circle"}
                size={18}
                color={hasLetterAndNumber ? "#4CAF50" : "#E0E0E0"}
              />
              <Text style={styles.requirementText}>1 letter and 1 number</Text>
            </View>

            <View style={styles.requirementItem}>
              <Feather
                name={hasSpecialChar ? "check-circle" : "x-circle"}
                size={18}
                color={hasSpecialChar ? "#4CAF50" : "#E0E0E0"}
              />
              <Text style={styles.requirementText}>1 special character (Example: # ? ! $ & @)</Text>
            </View>

            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.input, styles.confirmInput]}
                placeholder="Confirm password"
                placeholderTextColor="#999"
                secureTextEntry={!confirmPasswordVisible}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                autoCapitalize="none"
                autoCorrect={false}
              />
              <TouchableOpacity 
                style={styles.confirmEyeIcon}
                onPress={toggleConfirmPasswordVisibility}
                activeOpacity={0.7}
              >
                <Feather name={confirmPasswordVisible ? "eye" : "eye-off"} size={20} color="#999" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              onPress={() => navigation.navigate('CreateUsername')}
              style={[
                styles.continueButton,
                (!hasMinLength || !hasLetterAndNumber || !hasSpecialChar || password !== confirmPassword) &&
                  styles.disabledButton,
              ]}
              disabled={!hasMinLength || !hasLetterAndNumber || !hasSpecialChar || password !== confirmPassword}
              activeOpacity={0.8}
            >
              <Text style={styles.continueButtonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default CreatePasswordScreen