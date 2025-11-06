import React from "react"

// import type React from "react"
import { useState } from "react"
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  SafeAreaView,
  StatusBar,
  Modal,
} from "react-native"
import Feather from "react-native-vector-icons/Feather"
import { styles } from "./chat.styles"

interface User {
  id: string
  name: string
  username: string
  profileImage: any | null
  isOnline?: boolean
}

interface ChatMessage {
  id: string
  text: string
  timestamp: string
  isCurrentUser: boolean
  isRead?: boolean
}

interface ChatProps {
  navigation: any
  route: {
    params: {
      user: User
    }
  }
}

const Chat: React.FC<ChatProps> = ({ navigation, route }) => {
  const { user } = route.params
  const [showDropdown, setShowDropdown] = useState(false)
  const [messageText, setMessageText] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      text: "Hey! How are you doing today?",
      timestamp: "10:30 AM",
      isCurrentUser: false,
      isRead: true,
    },
    {
      id: "2",
      text: "I'm doing great! Thanks for asking. How about you?",
      timestamp: "10:32 AM",
      isCurrentUser: true,
      isRead: true,
    },
    {
      id: "3",
      text: "I was thinking about our project discussion yesterday. Do you have some time to continue?",
      timestamp: "10:33 AM",
      isCurrentUser: false,
      isRead: true,
    },
    {
      id: "4",
      text: "I've been working on some ideas. Let me share them with you.",
      timestamp: "10:35 AM",
      isCurrentUser: true,
      isRead: true,
    },
    {
      id: "5",
      text: "That sounds perfect! I'm excited to see what you've come up with.",
      timestamp: "10:36 AM",
      isCurrentUser: false,
      isRead: false,
    },
  ])

  const handleBack = () => {
    navigation.goBack()
  }

  const handleMenuPress = () => {
    setShowDropdown(!showDropdown)
  }

  const handleDeleteChat = () => {
    setShowDropdown(false)
    // Handle delete chat logic
    console.log("Delete chat")
  }

  const handleClearChat = () => {
    setShowDropdown(false)
    setMessages([])
    console.log("Clear chat")
  }

  const handleSendMessage = () => {
    if (messageText.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        text: messageText.trim(),
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isCurrentUser: true,
        isRead: false,
      }

      setMessages((prev) => [...prev, newMessage])
      setMessageText("")
    }
  }

  const renderUserProfile = (user: User, size: "small" | "medium" = "small") => (
    <View style={[styles.profileContainer, size === "medium" && styles.mediumProfileContainer]}>
      {user.profileImage ? (
        <Image
          source={user.profileImage}
          style={[styles.profileImage, size === "medium" && styles.mediumProfileImage]}
        />
      ) : (
        <View style={[styles.defaultProfile, size === "medium" && styles.mediumDefaultProfile]}>
          <Feather name="user" size={size === "small" ? 16 : 20} color="#999" />
        </View>
      )}
      {user.isOnline && <View style={[styles.onlineIndicator, size === "medium" && styles.mediumOnlineIndicator]} />}
    </View>
  )

  const renderMessage = (message: ChatMessage, index: number) => {
    const isLastMessage = index === messages.length - 1
    const nextMessage = messages[index + 1]
    const isLastInGroup = !nextMessage || nextMessage.isCurrentUser !== message.isCurrentUser

    return (
      <View
        key={message.id}
        style={[
          styles.messageContainer,
          message.isCurrentUser ? styles.currentUserMessageContainer : styles.otherUserMessageContainer,
        ]}
      >
        <View
          style={[
            styles.messageBubble,
            message.isCurrentUser ? styles.currentUserBubble : styles.otherUserBubble,
            isLastInGroup && (message.isCurrentUser ? styles.currentUserLastBubble : styles.otherUserLastBubble),
          ]}
        >
          <Text style={[styles.messageText, message.isCurrentUser && styles.currentUserMessageText]}>
            {message.text}
          </Text>
          <Text style={[styles.messageTime, message.isCurrentUser && styles.currentUserMessageTime]}>
            {message.timestamp}
          </Text>
        </View>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      <View style={styles.chatContainer}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Feather name="arrow-left" size={24} color="#333" />
          </TouchableOpacity>

          <View style={styles.userInfo}>
            {renderUserProfile(user, "medium")}
            <View style={styles.userDetails}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userStatus}>{user.isOnline ? "Online" : "Last seen recently"}</Text>
            </View>
          </View>

          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.menuButton} onPress={handleMenuPress}>
              <Feather name="more-vertical" size={24} color="#333" />
            </TouchableOpacity>

            {/* Dropdown Menu */}
            {showDropdown && (
              <View style={styles.dropdown}>
                <TouchableOpacity style={styles.dropdownItem} onPress={handleDeleteChat}>
                  <Feather name="trash-2" size={16} color="#FF6B6B" />
                  <Text style={styles.dropdownText}>Delete</Text>
                </TouchableOpacity>
                <View style={styles.dropdownDivider} />
                <TouchableOpacity style={styles.dropdownItem} onPress={handleClearChat}>
                  <Feather name="refresh-cw" size={16} color="#666" />
                  <Text style={styles.dropdownText}>Clear chat</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>

        {/* Divider */}
        <View style={styles.headerDivider} />

        {/* Messages */}
        <ScrollView style={styles.messagesContainer} showsVerticalScrollIndicator={false}>
          {messages.map((message, index) => renderMessage(message, index))}
        </ScrollView>

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <View style={styles.currentUserProfile}>
            <Feather name="user" size={20} color="#999" />
          </View>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.messageInput}
              placeholder="Type a message..."
              placeholderTextColor="#999"
              value={messageText}
              onChangeText={setMessageText}
              multiline
              maxLength={1000}
            />
            <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
              <Feather name="send" size={20} color="#5D5FEF" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Overlay to close dropdown */}
      {showDropdown && (
        <Modal transparent visible={showDropdown} onRequestClose={() => setShowDropdown(false)}>
          <TouchableOpacity style={styles.overlay} onPress={() => setShowDropdown(false)} />
        </Modal>
      )}
    </SafeAreaView>
  )
}

export default Chat
