import { Dimensions, Platform, StyleSheet } from "react-native"
import { RFValue } from "react-native-responsive-fontsize"

const { width, height } = Dimensions.get("window")
const isSmallDevice = width < 375
const isAndroid = Platform.OS === "android"

// Android needs larger scaling factor for fonts
// const fontScaleFactor = isAndroid ? 1.2 : 1

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "space-between",
    paddingHorizontal: width * 0.05, // 5% of screen width
    paddingBottom: Platform.OS === "ios" ? 30 : 20,
  },
  contentWrapper: {
    flex: 1,
    justifyContent: "space-between",
    // Reduce top padding on Android
    paddingTop: isAndroid ? height * 0.04 : height * 0.05,
  },
  titleContainer: {
    alignItems: "flex-start",
    // Reduce margin on Android
    marginBottom: isAndroid ? height * 0.02 : height * 0.03,
  },
  title: {
    fontFamily: "Sora-Bold",
    // Increase font size on Android
    fontSize: isAndroid ? RFValue(28, 812) : RFValue(24, 812),
    textAlign: "left",
    color: "#333",
  },
  titleBrand: {
    fontFamily: "Sora-Bold",
    // Increase font size on Android
    fontSize: isAndroid ? RFValue(30, 812) : RFValue(26, 812),
    textAlign: "left",
    color: "#333",
  },
  bottomContainer: {
    width: "100%",
    marginTop: "auto",
    marginBottom: height * 0.02,
  },
  input: {
    // Increase height on Android
    height: isAndroid ? 55 : isSmallDevice ? 45 : 55,
    borderWidth: 1,
    borderColor: "#D3CCDC",
    borderRadius: 16,
    paddingHorizontal: 15,
    marginBottom: height * 0.02,
    fontFamily: "Sora-Regular",
    // Increase font size on Android
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(14, 812),
    color: "#333",
  },
  passwordContainer: {
    position: "relative",
    width: "100%",
  },
  eyeIcon: {
    position: "absolute",
    right: 15,
    top: isAndroid ? 17 : 15,
    height: 24,
    width: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  forgotPasswordContainer: {
    alignSelf: "flex-start",
    marginTop: -5,
    marginBottom: height * 0.02,
  },
  forgotPasswordText: {
    fontFamily: "Sora-SemiBold",
    fontSize: isAndroid ? RFValue(14, 812) : RFValue(12, 812),
    color: "#1B0B33",
  },
  createButton: {
    backgroundColor: "#8935FF",
    // Increase padding on Android
    paddingVertical: isAndroid ? 16 : isSmallDevice ? 14 : 17,
    borderRadius: 50,
    alignItems: "center",
    marginBottom: height * 0.025,
  },
  createButtonText: {
    color: "#FFFFFF",
    fontFamily: "Sora-SemiBold",
    // Increase font size on Android
    fontSize: isAndroid ? RFValue(17, 812) : RFValue(16, 812),
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: height * 0.025,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#D3CCDC",
    borderRadius: 1,
  },
  dividerText: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(14, 812) : RFValue(12, 812),
    color: "#999",
    marginHorizontal: 10,
  },
  socialButton: {
    // Increase height on Android
    height: isAndroid ? 55 : isSmallDevice ? 43 : 55,
    backgroundColor: "#E9E5ED",
    borderRadius: 50,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: height * 0.015,
  },
  socialIcon: {
    // Increase icon size on Android
    width: isAndroid ? 18 : 18,
    height: isAndroid ? 18 : 18,
    marginRight: 10,
  },
  socialButtonText: {
    fontFamily: "Sora-SemiBold",
    // Increase font size on Android
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(14, 812),
    color: "#333",
  },
  termsText: {
    fontFamily: "Sora-Regular",
    // Increase font size on Android
    fontSize: isAndroid ? RFValue(13, 812) : RFValue(11, 812),
    color: "#777",
    textAlign: "center",
    marginTop: height * 0.01,
    marginBottom: height * 0.02,
    lineHeight: isAndroid ? RFValue(20, 812) : RFValue(18, 812),
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  loginText: {
    fontFamily: "Sora-Regular",
    // Increase font size on Android
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(14, 812),
    color: "#333",
  },
  loginLink: {
    fontFamily: "Sora-SemiBold",
    // Increase font size on Android
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(14, 812),
    color: "#8935FF",
  },
  boldText: {
    fontFamily: "Sora-SemiBold",
    color: "#000",
  },
})