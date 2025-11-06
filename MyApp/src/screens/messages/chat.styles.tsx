import { Dimensions, Platform, StyleSheet } from "react-native"
import { RFValue } from "react-native-responsive-fontsize"

const { width, height } = Dimensions.get("window")
const isAndroid = Platform.OS === "android"

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },

  // Chat Container
  chatContainer: {
    flex: 1,
    backgroundColor: "#ffffff",
    marginTop: height * 0.01,
    marginHorizontal: width * 0.01,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "#e0e0e0",
  },

  // Header Styles
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.015,
  },
  backButton: {
    padding: width * 0.01,
  },
  userInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: width * 0.03,
  },
  userDetails: {
    marginLeft: width * 0.03,
  },
  userName: {
    fontSize: RFValue(16),
    fontWeight: "600",
    color: "#333",
  },
  userStatus: {
    fontSize: RFValue(12),
    color: "#666",
    marginTop: 2,
  },
  headerRight: {
    position: "relative",
  },
  menuButton: {
    padding: width * 0.01,
  },

  // Dropdown Styles
  dropdown: {
    position: "absolute",
    top: "100%",
    right: 0,
    backgroundColor: "#ffffff",
    borderRadius: 8,
    paddingVertical: height * 0.01,
    minWidth: width * 0.35,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
    zIndex: 1000,
  },
  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.012,
  },
  dropdownText: {
    fontSize: RFValue(14),
    color: "#333",
    marginLeft: width * 0.02,
  },
  dropdownDivider: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginVertical: height * 0.005,
  },
  overlay: {
    flex: 1,
    backgroundColor: "transparent",
  },

  // Header Divider
  headerDivider: {
    height: 1,
    backgroundColor: "#f0f0f0",
  },

  // Messages Container
  messagesContainer: {
    flex: 1,
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.02,
  },

  // Message Styles
  messageContainer: {
    marginBottom: height * 0.02,
  },
  currentUserMessageContainer: {
    alignItems: "flex-end",
  },
  otherUserMessageContainer: {
    alignItems: "flex-start",
  },
  messageBubble: {
    maxWidth: width * 0.75,
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.012,
    borderRadius: 18,
  },
  currentUserBubble: {
    backgroundColor: "#5D5FEF",
    borderTopRightRadius: 4,
  },
  otherUserBubble: {
    backgroundColor: "#f0f0f0",
    borderTopLeftRadius: 4,
  },
  currentUserLastBubble: {
    borderTopRightRadius: 18,
  },
  otherUserLastBubble: {
    borderTopLeftRadius: 18,
  },
  messageText: {
    fontSize: RFValue(14),
    color: "#333",
    lineHeight: RFValue(20),
  },
  currentUserMessageText: {
    color: "#ffffff",
  },
  messageTime: {
    fontSize: RFValue(10),
    color: "#999",
    marginTop: height * 0.005,
    alignSelf: "flex-end",
  },
  currentUserMessageTime: {
    color: "rgba(255, 255, 255, 0.8)",
  },

  // Input Container
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.015,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  currentUserProfile: {
    width: width * 0.1,
    height: width * 0.1,
    borderRadius: width * 0.05,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: width * 0.03,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#f8f9fa",
    borderRadius: 20,
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.01,
    maxHeight: height * 0.12,
  },
  messageInput: {
    flex: 1,
    fontSize: RFValue(14),
    color: "#333",
    maxHeight: height * 0.1,
    paddingVertical: isAndroid ? 0 : height * 0.005,
  },
  sendButton: {
    padding: width * 0.02,
    marginLeft: width * 0.02,
  },

  // Profile Styles
  profileContainer: {
    position: "relative",
  },
  profileImage: {
    width: width * 0.08,
    height: width * 0.08,
    borderRadius: width * 0.04,
  },
  defaultProfile: {
    width: width * 0.08,
    height: width * 0.08,
    borderRadius: width * 0.04,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  mediumProfileContainer: {
    position: "relative",
  },
  mediumProfileImage: {
    width: width * 0.1,
    height: width * 0.1,
    borderRadius: width * 0.05,
  },
  mediumDefaultProfile: {
    width: width * 0.1,
    height: width * 0.1,
    borderRadius: width * 0.05,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  onlineIndicator: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: width * 0.025,
    height: width * 0.025,
    borderRadius: width * 0.0125,
    backgroundColor: "#4CAF50",
    borderWidth: 2,
    borderColor: "#ffffff",
  },
  mediumOnlineIndicator: {
    width: width * 0.03,
    height: width * 0.03,
    borderRadius: width * 0.015,
  },
})
