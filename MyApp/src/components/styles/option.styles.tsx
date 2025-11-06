import { Dimensions, Platform, StyleSheet } from "react-native"
import { RFValue } from "react-native-responsive-fontsize"

const { width, height } = Dimensions.get("window")
const isSmallDevice = width < 375
const isAndroid = Platform.OS === "android"

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "space-between",
    paddingBottom: isAndroid ? 40 : 30, // More padding on Android
  },
  sliderContainer: {
    height: isSmallDevice ? height * 0.55 : height * 0.6,
    paddingTop: isAndroid ? 40 : 20, // Add padding at the top for iOS
  },
  slide: {
    width,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: width * 0.8,
    height: isAndroid ? height * 0.35 : height * 0.4,
    marginTop: isAndroid ? -20 : 20, // Add positive margin for iOS
  },
  textContainer: {
    alignItems: "center",
    marginTop: isAndroid ? 10 : 20, // Less margin on Android
    paddingHorizontal: 20,
  },
  title: {
    fontFamily: "Sora-Bold",
    fontSize: isAndroid ? RFValue(28, 812) : RFValue(26, 812), // Larger on Android
    textAlign: "center",
    marginBottom: 10,
    color: "#333",
  },
  subtitle: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(18, 812) : RFValue(16, 812), // Larger on Android
    textAlign: "center",
    color: "#666",
    // Add max width to prevent long text from breaking layout
    maxWidth: width * 0.85,
  },
  indicatorContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: isAndroid ? 15 : 20, // Adjust for Android
  },
  indicator: {
    height: isAndroid ? 10 : 8, // Larger on Android
    width: isAndroid ? 10 : 8, // Larger on Android
    borderRadius: isAndroid ? 5 : 4,
    backgroundColor: "#ccc",
    marginHorizontal: 5,
  },
  activeIndicator: {
    backgroundColor: "#8935FF",
    width: isAndroid ? 25 : 20, // Wider on Android
  },
  buttonContainer: {
    width: "100%",
    paddingHorizontal: width * 0.05, // 5% of screen width instead of fixed 20px
    marginTop: isAndroid ? 15 : 10,
  },
  button: {
    backgroundColor: "#8935FF",
    paddingVertical: isAndroid ? 18 : 15, // Taller on Android
    borderRadius: 50,
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: {
    fontFamily: "Sora-SemiBold",
    color: "white",
    fontSize: isAndroid ? RFValue(18, 812) : RFValue(16, 812), // Larger on Android
  },
  loginButton: {
    backgroundColor: "#E9E5ED",
  },
  loginButtonText: {
    color: "#1E1E1E",
    fontFamily: "Sora-SemiBold",
  },
})