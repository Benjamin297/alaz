import React, { useState } from 'react'
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StatusBar,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Icon from 'react-native-vector-icons/Feather'
import { styles } from '../../components/styles/login.styles'

const LoginScreen = ({ navigation }: any) => {
  const [passwordVisible, setPasswordVisible] = useState(false)

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible)
  }

  const handleSignUpPress = () => {
    navigation.navigate('SignUp')
  }

  const handleForgotPassword = () => {
    navigation.navigate('ForgotPassword')
  }

  const handleLogin = () => {
    navigation.navigate('Main')
  }

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"} 
          style={styles.keyboardAvoidingView}
        >
          <ScrollView 
            contentContainerStyle={styles.scrollContainer} 
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.contentWrapper}>
              <View style={styles.titleContainer}>
                <Text style={styles.title}>Log in to</Text>
                <Text style={styles.titleBrand}>Alazania</Text>
              </View>

              <View style={styles.bottomContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Username, email or phone number"
                  placeholderTextColor="#999"
                  autoCapitalize="none"
                  autoCorrect={false}
                />

                <View style={styles.passwordContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="#999"
                    secureTextEntry={!passwordVisible}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  <TouchableOpacity 
                    style={styles.eyeIcon} 
                    onPress={togglePasswordVisibility}
                    activeOpacity={0.7}
                  >
                    <Icon 
                      name={passwordVisible ? "eye" : "eye-off"} 
                      size={20} 
                      color="#999" 
                    />
                  </TouchableOpacity>
                </View>

                <TouchableOpacity 
                  style={styles.forgotPasswordContainer}
                  activeOpacity={0.7}
                  onPress={handleForgotPassword}
                >
                  <Text style={styles.forgotPasswordText}>Forgot password?</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={styles.createButton}
                  activeOpacity={0.8}
                  onPress={handleLogin}
                >
                  <Text style={styles.createButtonText}>Log in</Text>
                </TouchableOpacity>

                <View style={styles.dividerContainer}>
                  <View style={styles.dividerLine} />
                  <View style={styles.dividerLine} />
                </View>

                <TouchableOpacity 
                  style={styles.socialButton}
                  activeOpacity={0.7}
                >
                  <Image 
                    source={require('../../assets/icons/apple.png')} 
                    style={styles.socialIcon} 
                    resizeMode="contain" 
                  />
                  <Text style={styles.socialButtonText}>Apple</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={styles.socialButton}
                  activeOpacity={0.7}
                >
                  <Image 
                    source={require('../../assets/icons/googl.png')} 
                    style={styles.socialIcon} 
                    resizeMode="contain" 
                  />
                  <Text style={styles.socialButtonText}>Google</Text>
                </TouchableOpacity>

                <Text style={styles.termsText}>
                  By continuing, you agree to our terms and condition and agree to have read our privacy policy.
                </Text>

                <View style={styles.loginContainer}>
                  <Text style={styles.loginText}>Don't have an account? </Text>
                  <TouchableOpacity 
                    onPress={handleSignUpPress}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.loginLink}>Sign up</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  )
}

export default LoginScreen