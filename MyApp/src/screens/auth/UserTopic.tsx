import React, { useState } from "react"
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
    StatusBar,
    Image,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import Feather from "react-native-vector-icons/Feather"
import { styles } from "../../components/styles/user_topic.styles"

interface User {
  id: string
  name: string
  username: string
  bio: string
  profileImage: any
}

const UserTopicScreen = ({ navigation }: any) => {
  const [followedUsers, setFollowedUsers] = useState<string[]>([])

  const users: User[] = [
    { 
      id: '1', 
      name: 'Amanda Fox', 
      username: '@foxnitenips',
      bio: 'Amanda is a project management professional with a wealth of experience in leading complex projects.',
      profileImage: require('../../assets/images/man_profile.jpg')
    },
    { 
      id: '2', 
      name: 'John Smith', 
      username: '@johnsmith',
      bio: 'Creative designer and digital artist passionate about modern web design and user experience.',
      profileImage: require('../../assets/images/man_profile.jpg')
    },
    { 
      id: '3', 
      name: 'Sarah Wilson', 
      username: '@sarahwilson',
      bio: 'Tech entrepreneur and startup advisor helping companies scale their digital presence.',
      profileImage: require('../../assets/images/man_profile.jpg')
    },
    { 
      id: '4', 
      name: 'Mike Johnson', 
      username: '@mikejohnson',
      bio: 'Software engineer and open source contributor building tools for the developer community.',
      profileImage: require('../../assets/images/man_profile.jpg')
    },
    { 
      id: '5', 
      name: 'Emily Davis', 
      username: '@emilydavis',
      bio: 'Marketing strategist specializing in social media growth and brand development.',
      profileImage: require('../../assets/images/man_profile.jpg')
    },
    { 
      id: '6', 
      name: 'David Brown', 
      username: '@davidbrown',
      bio: 'Product manager with expertise in agile methodologies and cross-functional team leadership.',
      profileImage: require('../../assets/images/man_profile.jpg')
    }
  ]

  const goBack = () => {
    navigation.goBack()
  }

  const handleSkip = () => {
    console.log('Skipped user selection')
    // Navigate to next screen
    // navigation.navigate('NextScreen')
  }

  const toggleFollow = (userId: string) => {
    setFollowedUsers(prev => {
      if (prev.includes(userId)) {
        return prev.filter(id => id !== userId)
      } else {
        return [...prev, userId]
      }
    })
  }

  const isUserFollowed = (userId: string) => {
    return followedUsers.includes(userId)
  }

  const handleContinue = () => {
    // console.log('Followed users:', followedUsers)
    // Navigate to next screen
    navigation.navigate('Main')
  }

  const renderUserCard = (user: User) => {
    const isFollowed = isUserFollowed(user.id)
    
    return (
      <View
        key={user.id}
        style={styles.userCard}
      >
        <View style={styles.userCardHeader}>
          <Image
            source={typeof user.profileImage === 'string' ? { uri: user.profileImage } : user.profileImage}
            style={styles.profileImage}
            resizeMode="cover"
          />
          
          <TouchableOpacity
            style={styles.cancelIconContainer}
            activeOpacity={0.8}
          >
            <Feather 
              name="x" 
              size={16} 
              color="#666" 
            />
          </TouchableOpacity>
        </View>
        
        <View style={styles.userCardContent}>
          <Text style={styles.userName}>
            {user.name}
          </Text>
          <Text style={styles.userUsername}>
            {user.username}
          </Text>
          <Text style={styles.userBio} numberOfLines={3}>
            {user.bio}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.followButton,
            isFollowed && styles.followingButton
          ]}
          onPress={() => toggleFollow(user.id)}
          activeOpacity={0.8}
        >
          <Text style={[
            styles.followButtonText,
            isFollowed && styles.followingButtonText
          ]}>
            {isFollowed ? 'Following' : 'Follow'}
          </Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.keyboardAvoidingView}>
        
        {/* Fixed Top Section */}
        <View style={styles.fixedTopSection}>
          <TouchableOpacity onPress={goBack} style={styles.backButton} activeOpacity={0.7}>
            <Feather name="arrow-left" size={24} color="#333" />
          </TouchableOpacity>

          <View style={styles.indicatorContainer}>
            {[...Array(6)].map((_, index) => (
              <View key={index} style={[styles.indicator, index === 5 && styles.activeIndicator]} />
            ))}
          </View>

          <TouchableOpacity onPress={handleSkip} style={styles.skipButton} activeOpacity={0.7}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>

        {/* Scrollable Middle Content */}
        <ScrollView 
          style={styles.scrollableContent}
          contentContainerStyle={styles.scrollContentContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.headerSection}>
            <Text style={styles.title}>Follow some accounts</Text>
            <Text style={styles.subtitle}>
              Get personalised and relevant recommendations
            </Text>
          </View>

          <View style={styles.usersSection}>
            <View style={styles.usersGrid}>
              {users.map((user) => renderUserCard(user))}
            </View>
          </View>
        </ScrollView>

        {/* Fixed Bottom Section */}
        <View style={styles.fixedBottomSection}>
          <TouchableOpacity
            onPress={handleContinue}
            style={styles.continueButton}
            activeOpacity={0.8}
          >
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default UserTopicScreen