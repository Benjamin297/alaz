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
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  appName: {
    fontFamily: "Sora-Bold",
    fontSize: isAndroid ? RFValue(24, 812) : RFValue(22, 812),
    color: "#333",
  },
  messageButton: {
    padding: 5,
  },

  // Tab Toggle Styles
  tabContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
    alignItems: "center",
  },
  tabToggle: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 50,
    padding: 4,
    width: width * 0.7,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 50,
    alignItems: "center",
  },
  activeTabButton: {
    backgroundColor: "#8935FF",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  tabText: {
    fontFamily: "Sora-Medium",
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(14, 812),
    color: "#666",
  },
  activeTabText: {
    color: "#fff",
    fontFamily: "Sora-SemiBold",
  },

  // Feed Styles
  feedContainer: {
    flex: 1,
  },
  feedContent: {
    paddingVertical: 10,
    paddingBottom: 50,
  },

  // Create Post Button
  createPostButton: {
    position: "absolute",
    bottom: 30,
    right: 20,
    backgroundColor: "#8935FF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  createPostText: {
    color: "#fff",
    fontFamily: "Sora-SemiBold",
    fontSize: isAndroid ? RFValue(14, 812) : RFValue(13, 812),
    marginLeft: 8,
  },

  // Post Styles
  postContainer: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginVertical: 8,
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  postHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  postUserInfo: {
    flexDirection: "row",
    flex: 1,
  },
  postProfileImage: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    marginRight: 12,
  },
  postUserDetails: {
    flex: 1,
  },
  postUserNameRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
  },
  postUserName: {
    fontFamily: "Sora-SemiBold",
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(15, 812),
    color: "#333",
    marginRight: 8,
  },
  postTimeAgo: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(14, 812) : RFValue(12, 812),
    color: "#999",
  },
  postUsername: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(14, 812) : RFValue(13, 812),
    color: "#666",
  },
  postMenuButton: {
    padding: 5,
  },

  // Post Content
  postContent: {
    marginBottom: 15,
  },
  postText: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(15, 812),
    color: "#333",
    lineHeight: isAndroid ? 24 : 22,
    marginBottom: 12,
  },
  postImage: {
    width: "100%",
    height: 370,
    borderRadius: 12,
  },

  // Post Actions
  postActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F5F5F5",
    marginBottom: 15,
    flexWrap: "wrap",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 5,
  },
  actionText: {
    fontFamily: "Sora-Medium",
    fontSize: isAndroid ? RFValue(13, 812) : RFValue(12, 812),
    color: "#666",
    marginLeft: 6,
    flexShrink: 1,
  },
  likedText: {
    color: "#FF6B6B",
  },

  // Reply Section
  replySection: {
    flexDirection: "row",
    alignItems: "center",
  },
  replyProfileContainer: {
    width: 45,
    height: 45,
    borderRadius: 50,
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  replyInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F4F2F6",
    borderRadius: 50,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  replyInput: {
    flex: 1,
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(14, 812) : RFValue(13, 812),
    color: "#333",
    maxHeight: 80,
  },
  replyMessageIcon: {
    marginLeft: 10,
    padding: 5,
  },
  defaultProfileContainer: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  // Media Grid Styles
  mediaGrid: {
    marginTop: 12,
    borderRadius: 12,
    overflow: "hidden",
  },
  mediaRow: {
    flexDirection: "row",
    marginBottom: 2,
  },
  mediaItem: {
    backgroundColor: "#f0f0f0",
    position: "relative",
    marginRight: 2,
  },
  singleMediaItem: {
    width: "100%",
    height: 280,
    marginRight: 0,
  },
  doubleMediaItem: {
    width: (width - 34) / 2,
    height: 200,
  },
  doubleMediaItemLast: {
    width: (width - 34) / 2,
    height: 200,
    marginRight: 0,
  },
  multipleMediaItem: {
    width: (width - 34) / 2,
    height: 150,
  },
  multipleMediaItemLast: {
    width: (width - 34) / 2,
    height: 150,
    marginRight: 0,
  },
  mediaImage: {
    width: "100%",
    height: "100%",
  },
  mediaVideo: {
    width: "100%",
    height: "100%",
  },
  videoContainer: {
    position: "relative",
    width: "100%",
    height: "100%",
  },
  videoOverlay: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -12 }, { translateY: -12 }],
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    borderRadius: 20,
    padding: 8,
  },
  moreMediaOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  moreMediaText: {
    color: "#fff",
    fontSize: 24,
    fontFamily: "Sora-Bold",
  },

  // Selected Media Styles (Create Post)
  selectedMediaContainer: {
    marginTop: 15,
  },
  selectedMediaScroll: {
    maxHeight: 120,
  },
  selectedMediaItem: {
    position: "relative",
    marginRight: 10,
    borderRadius: 8,
    overflow: "hidden",
  },
  selectedMediaImage: {
    width: 80,
    height: 80,
  },
  selectedVideoContainer: {
    position: "relative",
    width: 80,
    height: 80,
  },
  selectedMediaVideo: {
    width: 80,
    height: 80,
  },
  selectedVideoOverlay: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -8 }, { translateY: -8 }],
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    borderRadius: 12,
    padding: 4,
  },
  removeMediaButton: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    borderRadius: 10,
    padding: 2,
  },

  // Enhanced Media Viewer Styles
  mediaViewerContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.95)",
  },
  mediaViewerHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  mediaViewerTitle: {
    color: "#fff",
    fontSize: RFValue(16),
    fontFamily: "Sora-SemiBold",
  },
  mediaViewerOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  mediaViewerContent: {
    width: width,
    height: height,
    justifyContent: "center",
    alignItems: "center",
  },
  mediaViewerActions: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingBottom: 30,
  },
  mediaViewerActionButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 15,
  },
  mediaViewerActionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  mediaViewerActionText: {
    color: "#fff",
    fontSize: RFValue(14),
    fontFamily: "Sora-Medium",
    marginLeft: 8,
  },
  mediaViewerLikedText: {
    color: "#FF6B6B",
  },
  mediaViewerCommentInput: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  mediaViewerCommentTextInput: {
    flex: 1,
    color: "#fff",
    fontSize: RFValue(14),
    fontFamily: "Sora-Regular",
    maxHeight: 80,
  },
  mediaViewerCommentSend: {
    marginLeft: 10,
    padding: 5,
  },
  mediaNavigationButtons: {
    position: "absolute",
    top: "50%",
    zIndex: 5,
    transform: [{ translateY: -25 }],
  },
  mediaNavLeft: {
    left: 20,
  },
  mediaNavRight: {
    right: 20,
  },
  mediaNavButton: {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    borderRadius: 25,
    padding: 12,
  },
  fullScreenVideo: {
    width: width,
    height: height * 0.8,
  },
  fullScreenImage: {
    width: width,
    height: height * 0.8,
  },

  // Facebook-Style Comments Modal
  commentsModalContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  commentsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  commentsTitle: {
    fontFamily: "Sora-SemiBold",
    fontSize: isAndroid ? RFValue(20, 812) : RFValue(18, 812),
    color: "#333",
  },
  commentsList: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  noCommentsContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 50,
  },
  noCommentsText: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(18, 812) : RFValue(16, 812),
    color: "#999",
  },

  // Facebook Comment Container
  fbCommentContainer: {
    marginBottom: 16,
  },

  // Facebook Comment Item
  fbCommentItem: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  fbCommentProfileContainer: {
    marginRight: 12,
  },
  fbCommentProfileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  fbCommentDefaultProfile: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
  },
  fbCommentContent: {
    flex: 1,
  },
  fbCommentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 4,
  },
  fbCommentUserInfo: {
    flex: 1,
  },
  fbCommentUserName: {
    fontFamily: "Sora-SemiBold",
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(15, 812),
    color: "#333",
    marginBottom: 2,
  },
  fbCommentUsername: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(14, 812) : RFValue(13, 812),
    color: "#666",
  },
  fbCommentHeaderRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  fbCommentTime: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(13, 812) : RFValue(12, 812),
    color: "#999",
    marginRight: 8,
  },
  fbCommentMenuButton: {
    padding: 4,
  },
  fbCommentText: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(15, 812),
    color: "#333",
    lineHeight: isAndroid ? 22 : 20,
    marginBottom: 8,
  },
  fbCommentActions: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  fbCommentActionButton: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 20,
    paddingVertical: 4,
  },
  fbCommentActionText: {
    fontFamily: "Sora-Medium",
    fontSize: isAndroid ? RFValue(14, 812) : RFValue(13, 812),
    color: "#666",
    marginLeft: 4,
  },
  fbCommentLikedText: {
    color: "#FF6B6B",
  },

  // Facebook Reply Container
  fbReplyContainer: {
    marginTop: 12,
    marginLeft: 52, // Align with comment content
  },
  fbReplyLine: {
    position: "absolute",
    left: -26,
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: "#E0E0E0",
  },
  fbReplyItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  fbReplyProfileContainer: {
    marginRight: 10,
  },
  fbReplyProfileImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  fbReplyDefaultProfile: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
  },
  fbReplyContent: {
    flex: 1,
  },
  fbReplyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 4,
  },
  fbReplyUserInfo: {
    flex: 1,
  },
  fbReplyUserName: {
    fontFamily: "Sora-SemiBold",
    fontSize: isAndroid ? RFValue(15, 812) : RFValue(14, 812),
    color: "#333",
    marginBottom: 2,
  },
  fbReplyUsername: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(13, 812) : RFValue(12, 812),
    color: "#666",
  },
  fbReplyHeaderRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  fbReplyTime: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(12, 812) : RFValue(11, 812),
    color: "#999",
    marginRight: 6,
  },
  fbReplyMenuButton: {
    padding: 2,
  },
  fbReplyText: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(15, 812) : RFValue(14, 812),
    color: "#333",
    lineHeight: isAndroid ? 20 : 18,
    marginBottom: 6,
  },
  fbReplyActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  fbReplyActionButton: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 16,
    paddingVertical: 2,
  },
  fbReplyActionText: {
    fontFamily: "Sora-Medium",
    fontSize: isAndroid ? RFValue(13, 812) : RFValue(12, 812),
    color: "#666",
    marginLeft: 4,
  },
  fbReplyLikedText: {
    color: "#FF6B6B",
  },

  // Facebook Reply Input
  fbReplyInputContainer: {
    marginTop: 8,
    marginLeft: 52,
  },
  fbReplyInputLine: {
    position: "absolute",
    left: -26,
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: "#E0E0E0",
  },
  fbReplyInputSection: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  fbReplyInputProfileContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  fbReplyInputField: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minHeight: 40,
  },
  fbReplyInput: {
    flex: 1,
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(15, 812) : RFValue(14, 812),
    color: "#333",
    maxHeight: 80,
    textAlignVertical: "center",
  },
  fbReplySubmitButton: {
    marginLeft: 8,
    padding: 4,
  },

  // Facebook Add Comment Section
  fbAddCommentSection: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    backgroundColor: "#fff",
  },
  fbAddCommentProfileContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  fbAddCommentInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 10,
    minHeight: 50,
  },
  fbAddCommentInput: {
    flex: 1,
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(15, 812),
    color: "#333",
    maxHeight: 100,
    textAlignVertical: "center",
  },
  fbAddCommentButton: {
    marginLeft: 12,
    padding: 6,
  },

  // Create Post Modal Styles
  createPostModalContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  createPostHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  createPostCancel: {
    fontFamily: "Sora-Medium",
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(14, 812),
    color: "#666",
  },
  createPostPostButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: "#5D5FEF",
    borderRadius: 20,
  },
  createPostButtonText: {
    fontFamily: "Sora-SemiBold",
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(14, 812),
    color: "#fff",
  },
  disabledPostButton: {
    backgroundColor: "#BDBDBD",
  },
  disabledPostButtonText: {
    color: "#999",
  },
  createPostContent: {
    padding: 20,
  },
  createPostUserInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  createPostProfileContainer: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  createPostUserName: {
    fontFamily: "Sora-SemiBold",
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(15, 812),
    color: "#333",
  },
  createPostInput: {
    fontFamily: "Sora-Regular",
    fontSize: isAndroid ? RFValue(18, 812) : RFValue(16, 812),
    color: "#333",
    textAlignVertical: "top",
    minHeight: 150,
  },
  createPostOptions: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    padding: 20,
  },
  createPostOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },
  createPostOptionText: {
    fontFamily: "Sora-Medium",
    fontSize: isAndroid ? RFValue(16, 812) : RFValue(14, 812),
    color: "#333",
    marginLeft: 15,
  },
  createPostScrollView: {
    flex: 1,
  },
  mediaCountBadge: {
    position: "absolute",
    right: 0,
    top: -5,
    backgroundColor: "#5D5FEF",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  mediaCountText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Sora-Bold",
  },
})
