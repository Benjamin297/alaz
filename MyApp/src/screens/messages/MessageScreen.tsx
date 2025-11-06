import React from "react"

import { useState } from "react"
import { View, Text, TouchableOpacity, ScrollView, TextInput, Image, SafeAreaView, StatusBar } from "react-native"
import Feather from "react-native-vector-icons/Feather"
import { styles } from "./message.styles"
import type { NativeStackScreenProps } from "@react-navigation/native-stack"
import type { MessageStackParamList } from "../../navigation/MessageNav"

interface User {
  id: string
  name: string
  username: string
  profileImage: any | null
  isOnline?: boolean
}

interface Message {
  id: string
  user: User
  lastMessage: string
  timestamp: string
  unreadCount?: number
  isRead?: boolean
}

// Use the proper navigation type from React Navigation
type MessageScreenProps = NativeStackScreenProps<MessageStackParamList, "MessageScreen">

const MessageScreen = ({ navigation }: MessageScreenProps) => {
  const [showNewChat, setShowNewChat] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    // Uncomment this to test with messages
    // {
    //   id: "1",
    //   user: {
    //     id: "1",
    //     name: "Sarah Wilson",
    //     username: "@sarahwilson",
    //     profileImage: require("../../assets/images/cycling3.jpg"),
    //     isOnline: true,
    //   },
    //   lastMessage: "Hey! How are you doing today? I was thinking about our project discussion yesterday.",
    //   timestamp: "2m",
    //   unreadCount: 2,
    //   isRead: false,
    // },
    // {
    //   id: "2",
    //   user: {
    //     id: "2",
    //     name: "John Smith",
    //     username: "@johnsmith",
    //     profileImage: null,
    //     isOnline: false,
    //   },
    //   lastMessage: "Thanks for the help with the code review!",
    //   timestamp: "1h",
    //   isRead: true,
    // },
    // {
    //   id: "3",
    //   user: {
    //     id: "3",
    //     name: "Lydia",
    //     username: "@lyd128",
    //     profileImage: require("../../assets/images/cycling1.jpg"),
    //     isOnline: true,
    //   },
    //   lastMessage: "The architecture photos turned out amazing! 📸",
    //   timestamp: "Yesterday",
    //   isRead: true,
    // },
  ])

  const [allUsers] = useState<User[]>([
    {
      id: "1",
      name: "Sarah Wilson",
      username: "@sarahwilson",
      profileImage: require("../../assets/images/cycling3.jpg"),
      isOnline: true,
    },
    {
      id: "2",
      name: "John Smith",
      username: "@johnsmith",
      profileImage: null,
      isOnline: false,
    },
    {
      id: "3",
      name: "Lydia",
      username: "@lyd128",
      profileImage: require("../../assets/images/cycling1.jpg"),
      isOnline: true,
    },
    {
      id: "4",
      name: "Mike Johnson",
      username: "@mikej",
      profileImage: null,
      isOnline: false,
    },
    {
      id: "5",
      name: "Emma Davis",
      username: "@emmad",
      profileImage: require("../../assets/images/travel1.jpg"),
      isOnline: true,
    },
  ])

  const handleBack = () => {
    if (showNewChat) {
      setShowNewChat(false)
      setSearchQuery("")
    } else {
      navigation.goBack()
    }
  }

  const handleStartNewChat = () => {
    setShowNewChat(true)
  }

  const handleMessageUser = (user: User) => {
    // Navigate to chat screen with the selected user
    navigation.navigate("Chat", { user })
  }

  const handleOpenMessage = (message: Message) => {
    // Navigate to chat screen with the message user
    navigation.navigate("Chat", { user: message.user })
  }

  const truncateMessage = (message: string, maxLength = 50) => {
    if (message.length <= maxLength) return message
    return message.substring(0, maxLength) + "..."
  }

  const filteredUsers = allUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const renderUserProfile = (user: User, size: "small" | "medium" = "medium") => (
    <View style={[styles.profileContainer, size === "small" && styles.smallProfileContainer]}>
      {user.profileImage ? (
        <Image source={user.profileImage} style={[styles.profileImage, size === "small" && styles.smallProfileImage]} />
      ) : (
        <View style={[styles.defaultProfile, size === "small" && styles.smallDefaultProfile]}>
          <Feather name="user" size={size === "small" ? 16 : 24} color="#999" />
        </View>
      )}
      {user.isOnline && <View style={[styles.onlineIndicator, size === "small" && styles.smallOnlineIndicator]} />}
    </View>
  )

  const renderEmptyState = () => (
    <View style={styles.emptyStateContainer}>
      <View style={styles.emptyStateContent}>
        <View style={styles.messageImageContainer}>
          <Image
            source={require("../../assets/icons/message.png")}
            style={styles.emptyStateImage}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.emptyStateTitle}>Feel free to start a new conversation by tapping the button below</Text>

        <TouchableOpacity style={styles.startChatButton} onPress={handleStartNewChat}>
          <Feather name="plus" size={20} color="#fff" />
          <Text style={styles.startChatButtonText}>Start new chat</Text>
        </TouchableOpacity>
      </View>
    </View>
  )

  const renderNewChatScreen = () => (
    <View style={styles.newChatContainer}>
      <View style={styles.searchContainer}>
        <Text style={styles.toLabel}>To:</Text>
        <View style={styles.searchInputContainer}>
          <Feather name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <View style={styles.usersContainer}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {filteredUsers.map((user, index) => (
            <View key={user.id}>
              <View style={styles.userItem}>
                {renderUserProfile(user)}
                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{user.name}</Text>
                  <Text style={styles.userUsername}>{user.username}</Text>
                </View>
                <TouchableOpacity style={styles.messageButton} onPress={() => handleMessageUser(user)}>
                  <Text style={styles.messageButtonText}>Message</Text>
                </TouchableOpacity>
              </View>
              {index < filteredUsers.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  )

  const renderMessagesList = () => (
    <View style={styles.messagesContainer}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {messages.map((message, index) => (
          <View key={message.id}>
            <TouchableOpacity style={styles.messageItem} onPress={() => handleOpenMessage(message)}>
              {renderUserProfile(message.user)}
              <View style={styles.messageInfo}>
                <View style={styles.messageHeader}>
                  <Text style={styles.messageName}>{message.user.name}</Text>
                  <Text style={styles.messageTime}>{message.timestamp}</Text>
                </View>
                <View style={styles.messagePreview}>
                  <Text style={[styles.messageText, !message.isRead && styles.unreadMessageText]}>
                    {truncateMessage(message.lastMessage)}
                  </Text>
                  {message.unreadCount && message.unreadCount > 0 && (
                    <View style={styles.unreadBadge}>
                      <Text style={styles.unreadCount}>{message.unreadCount}</Text>
                    </View>
                  )}
                </View>
              </View>
            </TouchableOpacity>
            {index < messages.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </ScrollView>
    </View>
  )

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Header - Only show when not in new chat mode */}
      {!showNewChat && (
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Feather name="arrow-left" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Messages</Text>
          <View style={styles.headerRight} />
        </View>
      )}

      {/* Content */}
      {showNewChat ? renderNewChatScreen() : messages.length === 0 ? renderEmptyState() : renderMessagesList()}
    </SafeAreaView>
  )
}

export default MessageScreen
