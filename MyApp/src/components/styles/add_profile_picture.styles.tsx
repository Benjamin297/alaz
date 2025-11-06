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
  skipButton: {
    padding: 5,
  },
  skipText: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(14, 812),
    color: "#666",
  },
  headerSection: {
    marginBottom: 40,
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
  profileSection: {
    alignItems: "center",
    marginBottom: 60,
  },
  imageContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    overflow: "hidden",
    position: "relative",
  },
  profileImage: {
    width: "100%",
    height: "100%",
    borderRadius: 60,
  },
  placeholderImage: {
    width: "100%",
    height: "100%",
    backgroundColor: "#F5F5F5",
    borderWidth: 2,
    borderColor: "#E0E0E0",
    borderStyle: "dashed",
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
  },
  editOverlay: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#5D5FEF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },
  addPhotoContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F8FF",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#E8E8FF",
  },
  disabledContainer: {
    opacity: 0.6,
  },
  editIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
    shadowColor: "#8935FF",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  addPhotoText: {
    fontFamily: "Sora-Medium",
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(14, 812),
    color: "#8935FF",
  },
  buttonContainer: {
    marginTop: "auto",
    width: "100%",
    paddingBottom: 20,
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
})