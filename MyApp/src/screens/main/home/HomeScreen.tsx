

import  React from "react"
import { useState } from "react"
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
  StatusBar,
  Modal,
  Share,
  Dimensions,
  Alert,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import Feather from "react-native-vector-icons/Feather"
import { launchImageLibrary, type MediaType, type ImageLibraryOptions } from "react-native-image-picker"
import Video from "react-native-video"
import { styles } from "./home.styles"

const { width, height } = Dimensions.get("window")

interface MediaItem {
  id: string
  uri: string
  type: "image" | "video"
  fileName?: string
}

interface Comment {
  id: string
  user: string
  username: string
  profileImage?: any
  text: string
  timeAgo: string
  likes: number
  isLiked: boolean
  replies: Reply[]
}

interface Reply {
  id: string
  user: string
  username: string
  profileImage?: any
  text: string
  timeAgo: string
  likes: number
  isLiked: boolean
}

interface Post {
  id: string
  user: {
    name: string
    username: string
    profileImage: any | null
  }
  content: string
  media?: MediaItem[]
  timeAgo: string
  likes: number
  comments: Comment[]
  shares: number
  isLiked: boolean
}

interface HomeScreenProps {
  navigation: any
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState<"following" | "foryou">("following")
  const [showImageModal, setShowImageModal] = useState(false)
  const [selectedImage, setSelectedImage] = useState<any>(null)
  const [showCommentsModal, setShowCommentsModal] = useState(false)
  const [showCreatePostModal, setShowCreatePostModal] = useState(false)
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [newComment, setNewComment] = useState("")
  const [newPostContent, setNewPostContent] = useState("")
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyText, setReplyText] = useState("")
  const [selectedMedia, setSelectedMedia] = useState<MediaItem[]>([])
  const [showMediaViewer, setShowMediaViewer] = useState(false)
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0)
  const [mediaViewerPost, setMediaViewerPost] = useState<Post | null>(null)
  const [mediaViewerComment, setMediaViewerComment] = useState("")
  const [expandedReplies, setExpandedReplies] = useState<Set<string>>(new Set())

  const [posts, setPosts] = useState<Post[]>([
    {
      id: "1",
      user: {
        name: "Lydia",
        username: "@lyd128",
        profileImage: require("../../../assets/images/cycling1.jpg"),
      },
      content:
        "Architecture is the thoughtful fusion of art, science, and function — a discipline that shapes the world we live in through space, form, and structure.",
      media: [
        {
          id: "m1",
          uri: require("../../../assets/images/photography2.jpg"),
          type: "image",
        },
      ],
      timeAgo: "2h",
      likes: 1200,
      comments: [
        {
          id: "1",
          user: "John Doe",
          username: "@johndoe",
          profileImage: require("../../../assets/images/cycling3.jpg"),
          text: "Amazing architecture! This really captures the essence of modern design principles.",
          timeAgo: "1h",
          likes: 5,
          isLiked: false,
          replies: [
            {
              id: "r1",
              user: "Lydia",
              username: "@lyd128",
              profileImage: require("../../../assets/images/cycling1.jpg"),
              text: "Thank you! 😊 I'm glad you appreciate it",
              timeAgo: "45m",
              likes: 2,
              isLiked: false,
            },
            {
              id: "r2",
              user: "Mike Wilson",
              username: "@mikew",
              text: "Totally agree with John here!",
              timeAgo: "30m",
              likes: 1,
              isLiked: false,
            },
          ],
        },
        {
          id: "2",
          user: "Jane Smith",
          username: "@janesmith",
          profileImage: require("../../../assets/images/travel1.jpg"),
          text: "Love this perspective! The lighting is perfect.",
          timeAgo: "30m",
          likes: 3,
          isLiked: true,
          replies: [],
        },
      ],
      shares: 1200,
      isLiked: false,
    },
    {
      id: "2",
      user: {
        name: "John Smith",
        username: "@johnsmith",
        profileImage: null,
      },
      content:
        "Just finished an amazing project! The sunset view from the rooftop is absolutely breathtaking. Sometimes the best moments come when you least expect them.",
      timeAgo: "4h",
      likes: 156,
      comments: [],
      shares: 12,
      isLiked: true,
    },
    {
      id: "3",
      user: {
        name: "Sarah Wilson",
        username: "@sarahwilson",
        profileImage: require("../../../assets/images/cycling3.jpg"),
      },
      content: "Coffee and code - the perfect combination for a productive morning! ☕💻",
      media: [
        {
          id: "m2",
          uri: require("../../../assets/images/travel1.jpg"),
          type: "image",
        },
        {
          id: "m3",
          uri: require("../../../assets/images/cycling1.jpg"),
          type: "image",
        },
        {
          id: "m4",
          uri: require("../../../assets/images/cycling3.jpg"),
          type: "image",
        },
        {
          id: "m5",
          uri: require("../../../assets/images/photography2.jpg"),
          type: "image",
        },
        {
          id: "m6",
          uri: require("../../../assets/images/travel1.jpg"),
          type: "image",
        },
      ],
      timeAgo: "6h",
      likes: 89,
      comments: [
        {
          id: "1",
          user: "Mike Johnson",
          username: "@mikej",
          text: "Perfect combo indeed!",
          timeAgo: "2h",
          likes: 1,
          isLiked: false,
          replies: [],
        },
      ],
      shares: 7,
      isLiked: false,
    },
  ])

  const formatNumber = (num: number): string => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "k"
    }
    return num.toString()
  }

  const handleLike = (postId: string): void => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post,
      ),
    )
  }

  const handleMessages = (): void => {
    navigation.navigate("Messages")
  }

  const handleCommentLike = (commentId: string): void => {
    if (!selectedPost) return

    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === selectedPost.id
          ? {
              ...post,
              comments: post.comments.map((comment) =>
                comment.id === commentId
                  ? {
                      ...comment,
                      isLiked: !comment.isLiked,
                      likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1,
                    }
                  : comment,
              ),
            }
          : post,
      ),
    )

    setSelectedPost((prev) =>
      prev
        ? {
            ...prev,
            comments: prev.comments.map((comment) =>
              comment.id === commentId
                ? {
                    ...comment,
                    isLiked: !comment.isLiked,
                    likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1,
                  }
                : comment,
            ),
          }
        : null,
    )
  }

  const handleReplyLike = (commentId: string, replyId: string): void => {
    if (!selectedPost) return

    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === selectedPost.id
          ? {
              ...post,
              comments: post.comments.map((comment) =>
                comment.id === commentId
                  ? {
                      ...comment,
                      replies: comment.replies.map((reply) =>
                        reply.id === replyId
                          ? {
                              ...reply,
                              isLiked: !reply.isLiked,
                              likes: reply.isLiked ? reply.likes - 1 : reply.likes + 1,
                            }
                          : reply,
                      ),
                    }
                  : comment,
              ),
            }
          : post,
      ),
    )

    setSelectedPost((prev) =>
      prev
        ? {
            ...prev,
            comments: prev.comments.map((comment) =>
              comment.id === commentId
                ? {
                    ...comment,
                    replies: comment.replies.map((reply) =>
                      reply.id === replyId
                        ? {
                            ...reply,
                            isLiked: !reply.isLiked,
                            likes: reply.isLiked ? reply.likes - 1 : reply.likes + 1,
                          }
                        : reply,
                    ),
                  }
                : comment,
            ),
          }
        : null,
    )
  }

  const toggleReplies = (commentId: string): void => {
    setExpandedReplies((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(commentId)) {
        newSet.delete(commentId)
      } else {
        newSet.add(commentId)
      }
      return newSet
    })
  }

  // Update the handleImagePress function
  const handleImagePress = (media: MediaItem[], index = 0, post?: Post): void => {
    setSelectedImage(media)
    setCurrentMediaIndex(index)
    setMediaViewerPost(post || null)
    setShowMediaViewer(true)
  }

  // Add navigation functions for media viewer
  const navigateToNextMedia = (): void => {
    if (selectedImage && currentMediaIndex < selectedImage.length - 1) {
      setCurrentMediaIndex(currentMediaIndex + 1)
    }
  }

  const navigateToPreviousMedia = (): void => {
    if (currentMediaIndex > 0) {
      setCurrentMediaIndex(currentMediaIndex - 1)
    }
  }

  // Add media viewer actions
  const handleMediaViewerLike = (): void => {
    if (mediaViewerPost) {
      handleLike(mediaViewerPost.id)
      // Update the mediaViewerPost state to reflect the change
      setMediaViewerPost((prev) =>
        prev
          ? {
              ...prev,
              isLiked: !prev.isLiked,
              likes: prev.isLiked ? prev.likes - 1 : prev.likes + 1,
            }
          : null,
      )
    }
  }

  const handleMediaViewerComment = (): void => {
    if (mediaViewerComment.trim() && mediaViewerPost) {
      const comment: Comment = {
        id: Date.now().toString(),
        user: "You",
        username: "@you",
        text: mediaViewerComment.trim(),
        timeAgo: "now",
        likes: 0,
        isLiked: false,
        replies: [],
      }

      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === mediaViewerPost.id ? { ...post, comments: [...post.comments, comment] } : post,
        ),
      )

      setMediaViewerPost((prev) =>
        prev
          ? {
              ...prev,
              comments: [...prev.comments, comment],
            }
          : null,
      )

      setMediaViewerComment("")
    }
  }

  const handleMediaViewerShare = async (): Promise<void> => {
    if (mediaViewerPost) {
      await handleShare(mediaViewerPost)
    }
  }

  const handleCommentsPress = (post: Post): void => {
    setSelectedPost(post)
    setShowCommentsModal(true)
  }

  const handleShare = async (post: Post): Promise<void> => {
    try {
      await Share.share({
        message: "Check out this post by " + post.user.name + ": " + post.content,
        title: "Share Post",
      })
    } catch (error) {
      console.log("Error sharing:", error)
    }
  }

  const addComment = (): void => {
    if (newComment.trim() && selectedPost) {
      const comment: Comment = {
        id: Date.now().toString(),
        user: "You",
        username: "@you",
        text: newComment.trim(),
        timeAgo: "now",
        likes: 0,
        isLiked: false,
        replies: [],
      }

      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === selectedPost.id ? { ...post, comments: [...post.comments, comment] } : post,
        ),
      )

      setSelectedPost((prev) => (prev ? { ...prev, comments: [...prev.comments, comment] } : null))

      setNewComment("")
    }
  }

  const addReply = (commentId: string): void => {
    if (replyText.trim() && selectedPost) {
      const reply: Reply = {
        id: Date.now().toString(),
        user: "You",
        username: "@you",
        text: replyText.trim(),
        timeAgo: "now",
        likes: 0,
        isLiked: false,
      }

      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === selectedPost.id
            ? {
                ...post,
                comments: post.comments.map((comment) =>
                  comment.id === commentId ? { ...comment, replies: [...comment.replies, reply] } : comment,
                ),
              }
            : post,
        ),
      )

      setSelectedPost((prev) =>
        prev
          ? {
              ...prev,
              comments: prev.comments.map((comment) =>
                comment.id === commentId ? { ...comment, replies: [...comment.replies, reply] } : comment,
              ),
            }
          : null,
      )

      setReplyText("")
      setReplyingTo(null)
    }
  }

  const selectMedia = (): void => {
    Alert.alert("Select Media", "Choose media type", [
      { text: "Camera Roll", onPress: () => openMediaPicker("mixed") },
      { text: "Photos Only", onPress: () => openMediaPicker("photo") },
      { text: "Videos Only", onPress: () => openMediaPicker("video") },
      { text: "Cancel", style: "cancel" },
    ])
  }

  const openMediaPicker = (mediaType: MediaType): void => {
    const options: ImageLibraryOptions = {
      mediaType,
      includeBase64: false,
      maxHeight: 2000,
      maxWidth: 2000,
      quality: 0.8,
      selectionLimit: 10,
    }

    launchImageLibrary(options, (response) => {
      if (response.didCancel || response.errorMessage) {
        console.log("Image picker cancelled or error:", response.errorMessage)
        return
      }

      if (response.assets) {
        const newMedia: MediaItem[] = response.assets.map((asset, index) => ({
          id: Date.now().toString() + index,
          uri: asset.uri || "",
          type: asset.type?.startsWith("video") ? "video" : "image",
          fileName: asset.fileName,
        }))

        setSelectedMedia((prev) => [...prev, ...newMedia])
      }
    })
  }

  const removeMedia = (mediaId: string): void => {
    setSelectedMedia((prev) => prev.filter((item) => item.id !== mediaId))
  }

  const createPost = (): void => {
    if (newPostContent.trim() || selectedMedia.length > 0) {
      const newPost: Post = {
        id: Date.now().toString(),
        user: {
          name: "You",
          username: "@you",
          profileImage: null,
        },
        content: newPostContent.trim(),
        media: selectedMedia.length > 0 ? selectedMedia : undefined,
        timeAgo: "now",
        likes: 0,
        comments: [],
        shares: 0,
        isLiked: false,
      }

      setPosts((prevPosts) => [newPost, ...prevPosts])
      setNewPostContent("")
      setSelectedMedia([])
      setShowCreatePostModal(false)
    }
  }

  // Update the renderMediaGrid function for side-by-side layout
  const renderMediaGrid = (media: MediaItem[], post: Post) => {
    if (!media || media.length === 0) return null

    const renderMediaItem = (item: MediaItem, index: number, isLast = false) => {
      let itemStyle

      if (media.length === 1) {
        itemStyle = [styles.mediaItem, styles.singleMediaItem]
      } else if (media.length === 2) {
        itemStyle = [styles.mediaItem, isLast ? styles.doubleMediaItemLast : styles.doubleMediaItem]
      } else {
        itemStyle = [styles.mediaItem, isLast ? styles.multipleMediaItemLast : styles.multipleMediaItem]
      }

      return (
        <TouchableOpacity key={item.id} style={itemStyle} onPress={() => handleImagePress(media, index, post)}>
          {item.type === "image" ? (
            <Image
              source={typeof item.uri === "string" ? { uri: item.uri } : item.uri}
              style={styles.mediaImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.videoContainer}>
              <Video
                source={typeof item.uri === "string" ? { uri: item.uri } : item.uri}
                style={styles.mediaVideo}
                resizeMode="cover"
                paused={true}
                muted={true}
              />
              <View style={styles.videoOverlay}>
                <Feather name="play" size={24} color="#fff" />
              </View>
            </View>
          )}
          {media.length > 4 && index === 3 && (
            <View style={styles.moreMediaOverlay}>
              <Text style={styles.moreMediaText}>+{media.length - 4}</Text>
            </View>
          )}
        </TouchableOpacity>
      )
    }

    if (media.length === 1) {
      return <View style={styles.mediaGrid}>{renderMediaItem(media[0], 0)}</View>
    }

    // For multiple media, arrange in rows of 2
    const rows = []
    const mediaToShow = media.slice(0, 4) // Show max 4 items

    for (let i = 0; i < mediaToShow.length; i += 2) {
      const rowItems = mediaToShow.slice(i, i + 2)
      rows.push(
        <View key={i} style={styles.mediaRow}>
          {rowItems.map((item, index) => {
            const globalIndex = i + index
            const isLast = index === rowItems.length - 1
            return renderMediaItem(item, globalIndex, isLast)
          })}
        </View>,
      )
    }

    return <View style={styles.mediaGrid}>{rows}</View>
  }

  const renderSelectedMedia = () => {
    if (selectedMedia.length === 0) return null

    return (
      <View style={styles.selectedMediaContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.selectedMediaScroll}>
          {selectedMedia.map((item) => (
            <View key={item.id} style={styles.selectedMediaItem}>
              {item.type === "image" ? (
                <Image source={{ uri: item.uri }} style={styles.selectedMediaImage} />
              ) : (
                <View style={styles.selectedVideoContainer}>
                  <Video
                    source={{ uri: item.uri }}
                    style={styles.selectedMediaVideo}
                    resizeMode="cover"
                    paused={true}
                    muted={true}
                  />
                  <View style={styles.selectedVideoOverlay}>
                    <Feather name="play" size={16} color="#fff" />
                  </View>
                </View>
              )}
              <TouchableOpacity style={styles.removeMediaButton} onPress={() => removeMedia(item.id)}>
                <Feather name="x" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>
    )
  }

  const renderPost = (post: Post) => (
    <View key={post.id} style={styles.postContainer}>
      {/* Post Header */}
      <View style={styles.postHeader}>
        <View style={styles.postUserInfo}>
          {post.user.profileImage ? (
            <Image source={post.user.profileImage} style={styles.postProfileImage} />
          ) : (
            <View style={styles.defaultProfileContainer}>
              <Feather name="user" size={24} color="#999" />
            </View>
          )}
          <View style={styles.postUserDetails}>
            <View style={styles.postUserNameRow}>
              <Text style={styles.postUserName}>{post.user.name}</Text>
              <Text style={styles.postTimeAgo}>{post.timeAgo}</Text>
            </View>
            <Text style={styles.postUsername}>{post.user.username}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.postMenuButton}>
          <Feather name="more-horizontal" size={20} color="#666" />
        </TouchableOpacity>
      </View>

      {/* Post Content */}
      <View style={styles.postContent}>
        {post.content ? <Text style={styles.postText}>{post.content}</Text> : null}
        {post.media && renderMediaGrid(post.media, post)}
      </View>

      {/* Post Actions - Updated for better responsiveness */}
      <View style={styles.postActions}>
        <TouchableOpacity style={styles.actionButton} onPress={() => handleLike(post.id)}>
          <Feather name="heart" size={18} color={post.isLiked ? "#FF6B6B" : "#666"} />
          <Text style={[styles.actionText, post.isLiked && styles.likedText]} numberOfLines={1}>
            {formatNumber(post.likes)} Likes
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={() => handleCommentsPress(post)}>
          <Feather name="message-circle" size={18} color="#666" />
          <Text style={styles.actionText} numberOfLines={1}>
            {post.comments.length} Comments
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={() => handleShare(post)}>
          <Feather name="share-2" size={18} color="#666" />
          <Text style={styles.actionText} numberOfLines={1}>
            {formatNumber(post.shares)} Shares
          </Text>
        </TouchableOpacity>
      </View>

      {/* Reply Section */}
      <View style={styles.replySection}>
        <View style={styles.replyProfileContainer}>
          <Feather name="user" size={20} color="#999" />
        </View>
        <View style={styles.replyInputContainer}>
          <TextInput
            style={styles.replyInput}
            placeholder={`Reply to ${post.user.name}`}
            placeholderTextColor="#999"
            multiline
          />
          <TouchableOpacity style={styles.replyMessageIcon}>
            <Feather name="send" size={16} color="#5D5FEF" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appName}>alazania</Text>
        <TouchableOpacity onPress={handleMessages} style={styles.messageButton}>
          <Feather name="message-circle" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Tab Toggle */}
      <View style={styles.tabContainer}>
        <View style={styles.tabToggle}>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === "following" && styles.activeTabButton]}
            onPress={() => setActiveTab("following")}
          >
            <Text style={[styles.tabText, activeTab === "following" && styles.activeTabText]}>Following</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabButton, activeTab === "foryou" && styles.activeTabButton]}
            onPress={() => setActiveTab("foryou")}
          >
            <Text style={[styles.tabText, activeTab === "foryou" && styles.activeTabText]}>For You</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Posts Feed */}
      <ScrollView
        style={styles.feedContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.feedContent}
      >
        {posts.map((post) => renderPost(post))}
      </ScrollView>

      {/* Create Post Button */}
      <TouchableOpacity
        style={styles.createPostButton}
        onPress={() => setShowCreatePostModal(true)}
        activeOpacity={0.8}
      >
        <Text style={styles.createPostText}>Create Post</Text>
        <Feather name="plus" size={20} color="#fff" />
      </TouchableOpacity>

      {/* Media Viewer Modal */}
      <Modal
        visible={showMediaViewer}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowMediaViewer(false)}
      >
        <View style={styles.mediaViewerContainer}>
          {/* Header */}
          <View style={styles.mediaViewerHeader}>
            <Text style={styles.mediaViewerTitle}>
              {selectedImage ? `${currentMediaIndex + 1} of ${selectedImage.length}` : ""}
            </Text>
            <TouchableOpacity onPress={() => setShowMediaViewer(false)}>
              <Feather name="x" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.mediaViewerOverlay} onPress={() => setShowMediaViewer(false)}>
            <View style={styles.mediaViewerContent}>
              {selectedImage && selectedImage[currentMediaIndex] && (
                <>
                  {selectedImage[currentMediaIndex].type === "image" ? (
                    <Image
                      source={
                        typeof selectedImage[currentMediaIndex].uri === "string"
                          ? { uri: selectedImage[currentMediaIndex].uri }
                          : selectedImage[currentMediaIndex].uri
                      }
                      style={styles.fullScreenImage}
                      resizeMode="contain"
                    />
                  ) : (
                    <Video
                      source={
                        typeof selectedImage[currentMediaIndex].uri === "string"
                          ? { uri: selectedImage[currentMediaIndex].uri }
                          : selectedImage[currentMediaIndex].uri
                      }
                      style={styles.fullScreenVideo}
                      resizeMode="contain"
                      controls={true}
                    />
                  )}
                </>
              )}
            </View>
          </TouchableOpacity>

          {/* Navigation Buttons */}
          {selectedImage && selectedImage.length > 1 && (
            <>
              {currentMediaIndex > 0 && (
                <View style={[styles.mediaNavigationButtons, styles.mediaNavLeft]}>
                  <TouchableOpacity style={styles.mediaNavButton} onPress={navigateToPreviousMedia}>
                    <Feather name="chevron-left" size={20} color="#fff" />
                  </TouchableOpacity>
                </View>
              )}
              {currentMediaIndex < selectedImage.length - 1 && (
                <View style={[styles.mediaNavigationButtons, styles.mediaNavRight]}>
                  <TouchableOpacity style={styles.mediaNavButton} onPress={navigateToNextMedia}>
                    <Feather name="chevron-right" size={20} color="#fff" />
                  </TouchableOpacity>
                </View>
              )}
            </>
          )}

          {/* Actions */}
          {mediaViewerPost && (
            <View style={styles.mediaViewerActions}>
              <View style={styles.mediaViewerActionButtons}>
                <TouchableOpacity style={styles.mediaViewerActionButton} onPress={handleMediaViewerLike}>
                  <Feather name="heart" size={20} color={mediaViewerPost.isLiked ? "#FF6B6B" : "#fff"} />
                  <Text style={[styles.mediaViewerActionText, mediaViewerPost.isLiked && styles.mediaViewerLikedText]}>
                    {formatNumber(mediaViewerPost.likes)}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.mediaViewerActionButton}
                  onPress={() => {
                    setShowMediaViewer(false)
                    setTimeout(() => handleCommentsPress(mediaViewerPost), 300)
                  }}
                >
                  <Feather name="message-circle" size={20} color="#fff" />
                  <Text style={styles.mediaViewerActionText}>{mediaViewerPost.comments.length}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.mediaViewerActionButton} onPress={handleMediaViewerShare}>
                  <Feather name="share-2" size={20} color="#fff" />
                  <Text style={styles.mediaViewerActionText}>Share</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.mediaViewerCommentInput}>
                <TextInput
                  style={styles.mediaViewerCommentTextInput}
                  placeholder="Add a comment..."
                  placeholderTextColor="rgba(255, 255, 255, 0.7)"
                  value={mediaViewerComment}
                  onChangeText={setMediaViewerComment}
                  multiline
                />
                <TouchableOpacity style={styles.mediaViewerCommentSend} onPress={handleMediaViewerComment}>
                  <Feather name="send" size={16} color="#5D5FEF" />
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </Modal>

      {/* Comments Modal - Facebook Style */}
      <Modal visible={showCommentsModal} animationType="slide" onRequestClose={() => setShowCommentsModal(false)}>
        <SafeAreaView style={styles.commentsModalContainer}>
          <View style={styles.commentsHeader}>
            <Text style={styles.commentsTitle}>Comments</Text>
            <TouchableOpacity onPress={() => setShowCommentsModal(false)}>
              <Feather name="x" size={24} color="#333" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.commentsList} showsVerticalScrollIndicator={false}>
            {selectedPost?.comments.length === 0 ? (
              <View style={styles.noCommentsContainer}>
                <Text style={styles.noCommentsText}>Be the first to drop a comment</Text>
              </View>
            ) : (
              selectedPost?.comments.map((comment) => (
                <View key={comment.id} style={styles.fbCommentContainer}>
                  {/* Comment */}
                  <View style={styles.fbCommentItem}>
                    {/* Profile Picture */}
                    <View style={styles.fbCommentProfileContainer}>
                      {comment.profileImage ? (
                        <Image source={comment.profileImage} style={styles.fbCommentProfileImage} />
                      ) : (
                        <View style={styles.fbCommentDefaultProfile}>
                          <Feather name="user" size={20} color="#999" />
                        </View>
                      )}
                    </View>

                    {/* Comment Content */}
                    <View style={styles.fbCommentContent}>
                      {/* Comment Header */}
                      <View style={styles.fbCommentHeader}>
                        <View style={styles.fbCommentUserInfo}>
                          <Text style={styles.fbCommentUserName}>{comment.user}</Text>
                          <Text style={styles.fbCommentUsername}>{comment.username}</Text>
                        </View>
                        <View style={styles.fbCommentHeaderRight}>
                          <Text style={styles.fbCommentTime}>{comment.timeAgo}</Text>
                          <TouchableOpacity style={styles.fbCommentMenuButton}>
                            <Feather name="more-horizontal" size={16} color="#666" />
                          </TouchableOpacity>
                        </View>
                      </View>

                      {/* Comment Text */}
                      <Text style={styles.fbCommentText}>{comment.text}</Text>

                      {/* Comment Actions */}
                      <View style={styles.fbCommentActions}>
                        <TouchableOpacity
                          style={styles.fbCommentActionButton}
                          onPress={() => handleCommentLike(comment.id)}
                        >
                          <Feather name="heart" size={16} color={comment.isLiked ? "#FF6B6B" : "#666"} />
                          <Text style={[styles.fbCommentActionText, comment.isLiked && styles.fbCommentLikedText]}>
                            {comment.likes}
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={styles.fbCommentActionButton}
                          onPress={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                        >
                          <Feather name="message-circle" size={16} color="#666" />
                          <Text style={styles.fbCommentActionText}>Reply</Text>
                        </TouchableOpacity>

                        {comment.replies.length > 0 && (
                          <TouchableOpacity
                            style={styles.fbCommentActionButton}
                            onPress={() => toggleReplies(comment.id)}
                          >
                            <Feather
                              name={expandedReplies.has(comment.id) ? "chevron-up" : "chevron-down"}
                              size={16}
                              color="#666"
                            />
                            <Text style={styles.fbCommentActionText}>
                              {comment.replies.length} {comment.replies.length === 1 ? "reply" : "replies"}
                            </Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    </View>
                  </View>

                  {/* Replies */}
                  {expandedReplies.has(comment.id) &&
                    comment.replies.map((reply) => (
                      <View key={reply.id} style={styles.fbReplyContainer}>
                        {/* Reply Line */}
                        <View style={styles.fbReplyLine} />

                        <View style={styles.fbReplyItem}>
                          {/* Reply Profile Picture */}
                          <View style={styles.fbReplyProfileContainer}>
                            {reply.profileImage ? (
                              <Image source={reply.profileImage} style={styles.fbReplyProfileImage} />
                            ) : (
                              <View style={styles.fbReplyDefaultProfile}>
                                <Feather name="user" size={16} color="#999" />
                              </View>
                            )}
                          </View>

                          {/* Reply Content */}
                          <View style={styles.fbReplyContent}>
                            {/* Reply Header */}
                            <View style={styles.fbReplyHeader}>
                              <View style={styles.fbReplyUserInfo}>
                                <Text style={styles.fbReplyUserName}>{reply.user}</Text>
                                <Text style={styles.fbReplyUsername}>{reply.username}</Text>
                              </View>
                              <View style={styles.fbReplyHeaderRight}>
                                <Text style={styles.fbReplyTime}>{reply.timeAgo}</Text>
                                <TouchableOpacity style={styles.fbReplyMenuButton}>
                                  <Feather name="more-horizontal" size={14} color="#666" />
                                </TouchableOpacity>
                              </View>
                            </View>

                            {/* Reply Text */}
                            <Text style={styles.fbReplyText}>{reply.text}</Text>

                            {/* Reply Actions */}
                            <View style={styles.fbReplyActions}>
                              <TouchableOpacity
                                style={styles.fbReplyActionButton}
                                onPress={() => handleReplyLike(comment.id, reply.id)}
                              >
                                <Feather name="heart" size={14} color={reply.isLiked ? "#FF6B6B" : "#666"} />
                                <Text style={[styles.fbReplyActionText, reply.isLiked && styles.fbReplyLikedText]}>
                                  {reply.likes}
                                </Text>
                              </TouchableOpacity>

                              <TouchableOpacity style={styles.fbReplyActionButton}>
                                <Feather name="message-circle" size={14} color="#666" />
                                <Text style={styles.fbReplyActionText}>Reply</Text>
                              </TouchableOpacity>
                            </View>
                          </View>
                        </View>
                      </View>
                    ))}

                  {/* Reply Input */}
                  {replyingTo === comment.id && (
                    <View style={styles.fbReplyInputContainer}>
                      <View style={styles.fbReplyInputLine} />
                      <View style={styles.fbReplyInputSection}>
                        <View style={styles.fbReplyInputProfileContainer}>
                          <Feather name="user" size={18} color="#999" />
                        </View>
                        <View style={styles.fbReplyInputField}>
                          <TextInput
                            style={styles.fbReplyInput}
                            placeholder={`Reply to ${comment.user}...`}
                            placeholderTextColor="#999"
                            value={replyText}
                            onChangeText={setReplyText}
                            multiline
                          />
                          <TouchableOpacity style={styles.fbReplySubmitButton} onPress={() => addReply(comment.id)}>
                            <Feather name="send" size={16} color="#5D5FEF" />
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  )}
                </View>
              ))
            )}
          </ScrollView>

          {/* Add Comment Section */}
          <View style={styles.fbAddCommentSection}>
            <View style={styles.fbAddCommentProfileContainer}>
              <Feather name="user" size={24} color="#999" />
            </View>
            <View style={styles.fbAddCommentInputContainer}>
              <TextInput
                style={styles.fbAddCommentInput}
                placeholder="Write a comment..."
                placeholderTextColor="#999"
                value={newComment}
                onChangeText={setNewComment}
                multiline
              />
              <TouchableOpacity style={styles.fbAddCommentButton} onPress={addComment}>
                <Feather name="send" size={18} color="#5D5FEF" />
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </Modal>

      {/* Create Post Modal */}
      <Modal visible={showCreatePostModal} animationType="slide" onRequestClose={() => setShowCreatePostModal(false)}>
        <SafeAreaView style={styles.createPostModalContainer}>
          <View style={styles.createPostHeader}>
            <TouchableOpacity onPress={() => setShowCreatePostModal(false)}>
              <Text style={styles.createPostCancel}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.createPostPostButton,
                !newPostContent.trim() && selectedMedia.length === 0 && styles.disabledPostButton,
              ]}
              onPress={createPost}
              disabled={!newPostContent.trim() && selectedMedia.length === 0}
            >
              <Text
                style={[
                  styles.createPostButtonText,
                  !newPostContent.trim() && selectedMedia.length === 0 && styles.disabledPostButtonText,
                ]}
              >
                Post
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.createPostScrollView}>
            <View style={styles.createPostContent}>
              <View style={styles.createPostUserInfo}>
                <View style={styles.createPostProfileContainer}>
                  <Feather name="user" size={24} color="#999" />
                </View>
                <Text style={styles.createPostUserName}>You</Text>
              </View>

              <TextInput
                style={styles.createPostInput}
                placeholder="What's on your mind?"
                placeholderTextColor="#999"
                value={newPostContent}
                onChangeText={setNewPostContent}
                multiline
                autoFocus
              />

              {renderSelectedMedia()}
            </View>
          </ScrollView>

          <View style={styles.createPostOptions}>
            <TouchableOpacity style={styles.createPostOption} onPress={selectMedia}>
              <Feather name="image" size={24} color="#5D5FEF" />
              <Text style={styles.createPostOptionText}>Photo/Video</Text>
              {selectedMedia.length > 0 && (
                <View style={styles.mediaCountBadge}>
                  <Text style={styles.mediaCountText}>{selectedMedia.length}</Text>
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity style={styles.createPostOption}>
              <Feather name="user-plus" size={24} color="#5D5FEF" />
              <Text style={styles.createPostOptionText}>Tag People</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.createPostOption}>
              <Feather name="smile" size={24} color="#5D5FEF" />
              <Text style={styles.createPostOptionText}>Feeling/Activity</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  )
}

export default HomeScreen
