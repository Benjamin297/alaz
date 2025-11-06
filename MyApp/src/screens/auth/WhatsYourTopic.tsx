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
import { styles } from "../../components/styles/Whats_your_topic.styles"

interface Topic {
  id: string
  name: string
  image: string
}

const WhatsYourTopicScreen = ({ navigation }: any) => {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([])

  const topics: Topic[] = [
    { id: '1', name: 'Movies', image: '🎬' },
    { id: '2', name: 'Travel', image: '✈' },
    { id: '3', name: 'Beauty', image: '💄' },
    { id: '4', name: 'Music', image: '🎵' },
    { id: '5', name: 'Food', image: '🍕' },
    { id: '6', name: 'Gaming', image: '🎮' },
    { id: '7', name: 'Sports', image: '⚽' },
    { id: '8', name: 'Technology', image: '💻' },
    { id: '9', name: 'Fashion', image: '👗' },
    { id: '10', name: 'Books', image: '📚' },
    { id: '11', name: 'Art', image: '🎨' },
    { id: '12', name: 'Fitness', image: '💪' },
    { id: '13', name: 'Photography', image: '📸' },
    { id: '14', name: 'Science', image: '🔬' },
    { id: '15', name: 'Nature', image: '🌿' },
  ]

  const goBack = () => {
    navigation.goBack()
  }

  const handleSkip = () => {
    navigation.navigate('HashtagScreen')
  }

  const toggleTopic = (topicId: string) => {
    setSelectedTopics(prev => {
      if (prev.includes(topicId)) {
        return prev.filter(id => id !== topicId)
      } else {
        if (prev.length < 5) {
          return [...prev, topicId]
        }
        return prev
      }
    })
  }

  const isTopicSelected = (topicId: string) => {
    return selectedTopics.includes(topicId)
  }

  const handleContinue = () => {
    if (selectedTopics.length === 5) {
      navigation.navigate('HashtagScreen')
    }
  }

  const renderTopicCard = (topic: Topic) => {
    const isSelected = isTopicSelected(topic.id)
    
    return (
      <TouchableOpacity
        key={topic.id}
        style={[
          styles.topicCard,
          isSelected && styles.selectedTopicCard
        ]}
        onPress={() => toggleTopic(topic.id)}
        activeOpacity={0.8}
      >
        <View style={styles.topicCardHeader}>
          <View style={styles.topicImageContainer}>
            <Text style={styles.topicEmoji}>{topic.image}</Text>
          </View>
          
          <View style={[
            styles.iconContainer,
            isSelected && styles.selectedIconContainer
          ]}>
            <Feather 
              name={isSelected ? "check" : "plus"} 
              size={16} 
              color={isSelected ? "#FFFFFF" : "#5D5FEF"} 
            />
          </View>
        </View>
        
        <View style={styles.topicCardFooter}>
          <Text style={[
            styles.topicName,
            isSelected && styles.selectedTopicName
          ]}>
            {topic.name}
          </Text>
        </View>
      </TouchableOpacity>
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
              <View key={index} style={[styles.indicator, index === 3 && styles.activeIndicator]} />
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
            <Text style={styles.title}>What's your topic</Text>
            <Text style={styles.subtitle}>
              Choose 5 topics to customize your home feed.
            </Text>
          </View>

          <View style={styles.topicsSection}>
            <View style={styles.topicsGrid}>
              {topics.map((topic) => renderTopicCard(topic))}
            </View>
            
            {/* <View style={styles.selectionCounter}>
              <Text style={styles.counterText}>
                {selectedTopics.length}/5 topics selected
              </Text>
            </View> */}
          </View>
        </ScrollView>

        {/* Fixed Bottom Section */}
        <View style={styles.fixedBottomSection}>
          <TouchableOpacity
            onPress={handleContinue}
            style={[
              styles.continueButton,
              selectedTopics.length !== 5 && styles.disabledButton,
            ]}
            disabled={selectedTopics.length !== 5}
            activeOpacity={0.8}
          >
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default WhatsYourTopicScreen