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
  // Legacy style - kept for compatibility but not used in new layout
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: width * 0.05,
    paddingBottom: Platform.OS === "ios" ? 30 : 20,
  },
  // Legacy style - kept for compatibility but not used in new layout
  topSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: isAndroid ? 10 : 20,
    marginBottom: 30,
  },
  // New fixed top section
  fixedTopSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: width * 0.05,
    paddingTop: isAndroid ? 10 : 20,
    paddingBottom: 15,
    backgroundColor: "#fff",
    // borderBottomWidth: 1,
    // borderBottomColor: "#F0F0F0",
  },
  // New fixed bottom section
  fixedBottomSection: {
    paddingHorizontal: width * 0.05,
    paddingTop: 20,
    paddingBottom: Platform.OS === "ios" ? 30 : 20,
    backgroundColor: "#fff",
    // borderTopWidth: 1,
    // borderTopColor: "#F0F0F0",
  },
  // New scrollable content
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
  topicsSection: {
    marginBottom: 0,
  },
  topicsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  topicCard: {
    width: (width * 0.9 - 15) / 2,
    height: 140,
    // backgroundColor: "#F8F8F8",
    borderRadius: 16,
    padding: 16,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: "transparent",
  },
  selectedTopicCard: {
    backgroundColor: "#F0F0FF",
    // borderColor: "#5D5FEF",
  },
  topicCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
    height: 40,
  },
  stackedImagesContainer: {
    position: "relative",
    width: 56,
    height: 40,
  },
  imageWrapper: {
    position: "absolute",
    top: 0,
  },
  stackedImage: {
    width: 36,
    height: 36,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  iconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#8935FF",
    justifyContent: "center",
    alignItems: "center",
  },
  selectedIconContainer: {
    backgroundColor: "#8935FF",
    borderColor: "#8935FF",
  },
  topicCardFooter: {
    flex: 1,
    justifyContent: "flex-end",
  },
  topicHashtag: {
    fontFamily: "Sora-SemiBold",
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(14, 812),
    color: "#333",
    marginBottom: 4,
  },
  selectedTopicHashtag: {
    color: "#8935FF",
  },
  topicPosts: {
    fontFamily: "Sora-SemiBold",
    fontWeight: 600,
    fontSize: isAndroid ? RFValue(13, 812) : RFValue(11, 812),
    color: "#666",
  },
  selectionCounter: {
    alignItems: "center",
    marginBottom: 20,
  },
  counterText: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(14, 812) : RFValue(12, 812),
    color: "#666",
  },
  // Legacy style - kept for compatibility but not used in new layout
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
    width: "100%",
  },
  disabledButton: {
    backgroundColor: "#BDBDBD",
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontFamily: "Sora-SemiBold",
    fontSize: isAndroid ? RFValue(17, 812) : RFValue(16, 812),
  },
})