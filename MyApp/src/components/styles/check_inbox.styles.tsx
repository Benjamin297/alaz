import { Dimensions, Platform, StyleSheet } from "react-native"
import { RFValue } from "react-native-responsive-fontsize"

const { width } = Dimensions.get("window")
const isSmallDevice = width < 375
const isAndroid = Platform.OS === "android"

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    scrollContainer: {
        flexGrow: 1,
        paddingHorizontal: width * 0.05,
        paddingBottom: Platform.OS === "ios" ? 30 : 20,
    },
    topSection: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: isAndroid ? 10 : 20,
        marginBottom: 30,
    },
    backButton: {
        padding: 5,
    },
    indicatorContainer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },
    indicator: {
        height: 8,
        width: 8,
        borderRadius: 4,
        backgroundColor: "#E0E0E0",
        marginHorizontal: 4,
    },
    activeIndicator: {
        backgroundColor: "#8935FF",
        width: 20,
    },
    spacer: {
        width: 24,
    },
    headerSection: {
        marginBottom: 30,
    },
    title: {
        fontFamily: "Sora-Bold",
        fontSize: isAndroid ? RFValue(28, 812) : RFValue(24, 812),
        color: "#333",
        marginBottom: 10,
    },
    subtitle: {
        fontFamily: "Sora-Regular",
        fontSize: isAndroid ? RFValue(16, 812) : RFValue(14, 812),
        color: "#666",
        lineHeight: isAndroid ? 24 : 22,
    },
    formSection: {
        marginBottom: 30,
    },
    passwordContainer: {
        position: "relative",
        width: "100%",
        marginBottom: 20,
    },
    input: {
        height: isAndroid ? 55 : isSmallDevice ? 45 : 55,
        borderWidth: 1,
        borderColor: "#D3CCDC",
        borderRadius: 16,
        paddingHorizontal: 15,
        fontFamily: "Sora-Regular",
        fontSize: isAndroid ? RFValue(16, 812) : RFValue(14, 812),
        color: "#333",
    },
    eyeIcon: {
        position: "absolute",
        right: 15,
        top: "50%",
        transform: [{ translateY: -12 }],
        height: 24,
        width: 24,
        justifyContent: "center",
        alignItems: "center",
    },
    buttonContainer: {
        marginTop: "auto",
        width: "100%",
        paddingBottom: 20,
    },
    resendText: {
        fontFamily: "Sora-Regular",
        fontSize: isAndroid ? RFValue(16, 812) : RFValue(14, 812),
        color: "#666",
        textAlign: "right", // Align to the right
    },
    continueButton: {
        backgroundColor: "#8935FF",
        paddingVertical: isAndroid ? 16 : isSmallDevice ? 14 : 17,
        borderRadius: 50,
        alignItems: "center",
    },
    continueButtonText: {
        color: "#FFFFFF",
        fontFamily: "Sora-SemiBold",
        fontSize: isAndroid ? RFValue(17, 812) : RFValue(16, 812),
    },
otpContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignSelf: 'center',
        marginBottom: 10, // Reduced marginBottom
},
otpInput: {
        width: 48,
        height: 55,
        borderWidth: 1,
        borderColor: "#D3CCDC",
        borderRadius: 8,
        textAlign: 'center',
        fontSize: RFValue(20, 812),
        fontFamily: "Sora-Regular",
        color: "#333",
},
activeOtpInput: {
        borderColor: '#8935FF',
        borderWidth: 2,
},
checkEmailResendContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: width * 0.00,
},
})