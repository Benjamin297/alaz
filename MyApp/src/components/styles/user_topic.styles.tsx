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
  // Fixed top section
  fixedTopSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: width * 0.05,
    paddingTop: isAndroid ? 10 : 20,
    paddingBottom: 15,
    backgroundColor: "#fff",
  },
  // Fixed bottom section
  fixedBottomSection: {
    paddingHorizontal: width * 0.05,
    paddingTop: 20,
    paddingBottom: Platform.OS === "ios" ? 30 : 20,
    backgroundColor: "#fff",
  },
  // Scrollable content
  scrollableContent: {
    flex: 1,
  },
  scrollContentContainer: {
    paddingHorizontal: width * 0.05,
    paddingTop: 20,
    paddingBottom: 20,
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
  usersSection: {
    marginBottom: 0,
  },
  usersGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  userCard: {
    width: (width * 0.9 - 15) / 2,
    // backgroundColor: "#F8F8F8",
    borderRadius: 16,
    padding: 16,
    marginBottom: 15,
    minHeight: 220,
  },
  userCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  cancelIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    justifyContent: "center",
    alignItems: "center",
  },
  userCardContent: {
    flex: 1,
    marginBottom: 12,
  },
  userName: {
    fontFamily: "Sora-SemiBold",
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(14, 812),
    color: "#333",
    marginBottom: 4,
  },
  userUsername: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(14, 812) : RFValue(12, 812),
    color: "#666",
    marginBottom: 8,
  },
  userBio: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(12, 812) : RFValue(11, 812),
    color: "#666",
    lineHeight: isAndroid ? 16 : 15,
  },
  followButton: {
    backgroundColor: "#E9E5ED",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignItems: "center",
    alignSelf: "stretch",
  },
  followingButton: {
    backgroundColor: "#8935FF",
    // borderWidth: 1,
    // borderColor: "#5D5FEF",
  },
  followButtonText: {
    color: "#1B0B33",
    fontFamily: "Sora-SemiBold",
    fontSize: isAndroid ? RFValue(14, 812) : RFValue(12, 812),
  },
  followingButtonText: {
    color: "#fff",
  },
  continueButton: {
    backgroundColor: "#8935FF",
    paddingVertical: isAndroid ? 16 : isSmallDevice ? 14 : 17,
    borderRadius: 50,
    alignItems: "center",
    width: "100%",
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontFamily: "Sora-SemiBold",
    fontSize: isAndroid ? RFValue(17, 812) : RFValue(16, 812),
  },
})