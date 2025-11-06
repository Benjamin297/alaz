import React from "react"

import { createNativeStackNavigator } from "@react-navigation/native-stack"
import MessageScreen from "../screens/messages/MessageScreen"
import Chat from "../screens/messages/Chat"
// Fix the import path

// Define the types for our stack navigator
export type MessageStackParamList = {
  MessageScreen: undefined
  Chat: {
    user: {
      id: string
      name: string
      username: string
      profileImage: any | null
      isOnline?: boolean
    }
  }
}

const Stack = createNativeStackNavigator<MessageStackParamList>()

const MessageNav = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MessageScreen" component={MessageScreen} />
      <Stack.Screen name="Chat" component={Chat} />
    </Stack.Navigator>
  )
}

export default MessageNav
