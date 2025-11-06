import React, { useState, useEffect, useRef } from "react"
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
import { styles } from "../../components/styles/check_inbox.styles"

const CheckInbox = ({ navigation }: any) => {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const inputRefs = [
        useRef<TextInput | null>(null),
        useRef<TextInput | null>(null),
        useRef<TextInput | null>(null),
        useRef<TextInput | null>(null),
        useRef<TextInput | null>(null),
        useRef<TextInput | null>(null),
    ];
    const [username, setUsername] = useState("")
    const [countdown, setCountdown] = useState(180) // 3 seconds countdown
    const [canResend, setCanResend] = useState(false)
    const [activeInput, setActiveInput] = useState<number | null>(null);

    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => {
                setCountdown(countdown - 1)
            }, 1000)
            return () => clearTimeout(timer)
        } else {
            setCanResend(true)
        }
    }, [countdown])

    const goBack = () => {
        navigation.goBack()
    }

    const handleContinue = () => {
        // Navigate to next screen or handle username submission
        const enteredOtp = otp.join('');
        console.log('OTP:', enteredOtp);
        navigation.navigate('ResetPassword')
        // console.log('Username:', username)
    }

    const handleResend = () => {
        if (canResend) {
            // Reset countdown and resend email
            setCountdown(3)
            setCanResend(false)
            console.log('Resending email...')
            // Add your resend email logic here
        }
    }

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }

    const handleOtpChange = (text: string, index: number) => {
        if (isNaN(Number(text))) {
            return;
        }

        const newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);

        if (text.length === 1 && index < 5) {
            inputRefs[index + 1].current?.focus();
        } else if (text.length === 0 && index > 0) {
            inputRefs[index - 1].current?.focus();
        }
    };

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
                                <View key={index} style={[styles.indicator, index === 1 && styles.activeIndicator]} />
                            ))}
                        </View>

                        <View style={styles.spacer} />
                    </View>

                    <View style={styles.headerSection}>
                        <Text style={styles.title}>Enter code</Text>
                        <Text style={styles.subtitle}>
                            Please enter the 6 digit code we sent to <Text style={{ fontWeight: 'bold' }}>chuckswin@gmail.com</Text>
                        </Text>
                    </View>

                    <View style={styles.otpContainer}>
                        {otp.map((digit, index) => (
                            <TextInput
                                key={index}
                                style={[
                                    styles.otpInput,
                                    index !== 0 && { marginLeft: 10 }, // adds spacing between inputs
                                    activeInput === index && styles.activeOtpInput, // highlight active input
                                ]}
                                keyboardType="number-pad"
                                maxLength={1}
                                value={digit}
                                onChangeText={(text) => handleOtpChange(text, index)}
                                ref={inputRefs[index]}
                                onFocus={() => setActiveInput(index)}
                                onBlur={() => setActiveInput(null)}
                                onKeyPress={({ nativeEvent }) => {
                                    if (nativeEvent.key === 'Backspace' && index > 0 && otp[index] === '') {
                                        inputRefs[index - 1].current?.focus();
                                    }
                                }}
                            />
                        ))}
                    </View>

                    <View style={styles.checkEmailResendContainer}>
                        <Text style={{ fontWeight: 'bold' }}>Check Your Email</Text>
                        <TouchableOpacity onPress={handleResend} activeOpacity={0.7}>
                            <Text style={styles.resendText}>
                                 {canResend ? <Text style={{ fontWeight: 'bold' }}>Resend Code</Text> : `Resend Code in ${formatTime(countdown)}`}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            onPress={() => navigation.navigate('ResetPassword')}
                            style={styles.continueButton}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.continueButtonText}>Reset password</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

export default CheckInbox