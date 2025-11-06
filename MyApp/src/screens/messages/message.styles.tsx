import { Dimensions, Platform, StyleSheet } from "react-native"
import { RFValue } from "react-native-responsive-fontsize"

const { width, height } = Dimensions.get("window")
const isAndroid = Platform.OS === "android"

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F2F6",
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
    padding: width * 0.02,
  },
  headerTitle: {
    fontSize: RFValue(18),
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
  },
  headerRight: {
    width: width * 0.1,
  },

  // Empty State Styles
  emptyStateContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: width * 0.08,
  },
  emptyStateContent: {
    alignItems: "center",
    marginBottom: height * 0.1,
  },
  messageImageContainer: {
    marginBottom: height * 0.04,
  },
  emptyStateImage: {
    width: 80,
    height: 80,
    // tintColor: "#E0E0E0",
  },
  emptyStateTitle: {
    fontSize: RFValue(16),
    fontWeight: 500,
    color: "#666",
    textAlign: "center",
    lineHeight: RFValue(24),
  },
  startChatButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#8935FF",
    paddingHorizontal: width * 0.06,
    paddingVertical: height * 0.015,
    borderRadius: 25,
    marginTop: height * 0.04,
    ...Platform.select({
      ios: {
        shadowColor: "#5D5FEF",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  startChatButtonText: {
    fontSize: RFValue(14),
    fontWeight: "600",
    color: "#fff",
    marginLeft: width * 0.02,
  },

  // New Chat Screen Styles
  newChatContainer: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.02,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  toLabel: {
    fontSize: RFValue(16),
    fontWeight: "500",
    color: "#333",
    marginRight: width * 0.03,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DED9E5",
    borderRadius: 20,
    paddingHorizontal: width * 0.04,
    paddingVertical: isAndroid ? height * 0.01 : height * 0.015,
  },
  searchIcon: {
    marginRight: width * 0.02,
  },
  searchInput: {
    flex: 1,
    fontSize: RFValue(14),
    color: "#1B0B33",
    padding: 0,
  },

  // Users Container Styles
  usersContainer: {
    flex: 1,
    backgroundColor: "#ffffff",
    marginTop: height * 0.01,
    marginHorizontal: width * 0.04,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "#e0e0e0",
    paddingTop: height * 0.01,
  },
  userItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.02,
  },
  userInfo: {
    flex: 1,
    marginLeft: width * 0.03,
  },
  userName: {
    fontSize: RFValue(16),
    fontWeight: "500",
    color: "#333",
    marginBottom: height * 0.005,
  },
  userUsername: {
    fontSize: RFValue(14),
    color: "#666",
  },
  messageButton: {
    backgroundColor: "#E9E5ED",
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.01,
    borderRadius: 50,
  },
  messageButtonText: {
    fontSize: RFValue(12),
    fontWeight: "500",
    color: "#1B0B33",
  },

  // Messages List Styles
  messagesContainer: {
    flex: 1,
    backgroundColor: "#ffffff",
    marginTop: height * 0.01,
    marginHorizontal: width * 0.04,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "#e0e0e0",
    paddingTop: height * 0.01,
  },
  messageItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.02,
  },
  messageInfo: {
    flex: 1,
    marginLeft: width * 0.03,
  },
  messageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: height * 0.005,
  },
  messageName: {
    fontSize: RFValue(16),
    fontWeight: "500",
    color: "#333",
  },
  messageTime: {
    fontSize: RFValue(12),
    color: "#999",
  },
  messagePreview: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  messageText: {
    flex: 1,
    fontSize: RFValue(14),
    color: "#666",
    lineHeight: RFValue(20),
  },
  unreadMessageText: {
    fontWeight: "500",
    color: "#333",
  },
  unreadBadge: {
    backgroundColor: "#5D5FEF",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: width * 0.02,
  },
  unreadCount: {
    fontSize: RFValue(10),
    fontWeight: "600",
    color: "#fff",
  },

  // Profile Styles
  profileContainer: {
    position: "relative",
  },
  profileImage: {
    width: width * 0.12,
    height: width * 0.12,
    borderRadius: width * 0.06,
  },
  defaultProfile: {
    width: width * 0.12,
    height: width * 0.12,
    borderRadius: width * 0.06,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  smallProfileContainer: {
    position: "relative",
  },
  smallProfileImage: {
    width: width * 0.1,
    height: width * 0.1,
    borderRadius: width * 0.05,
  },
  smallDefaultProfile: {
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
    width: width * 0.03,
    height: width * 0.03,
    borderRadius: width * 0.015,
    backgroundColor: "#4CAF50",
    borderWidth: 2,
    borderColor: "#ffffff",
  },
  smallOnlineIndicator: {
    width: width * 0.025,
    height: width * 0.025,
    borderRadius: width * 0.0125,
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginLeft: width * 0.04 + width * 0.12 + width * 0.03, // Profile width + margin
  },
})
