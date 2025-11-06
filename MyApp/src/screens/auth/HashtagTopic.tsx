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
import { styles } from "../../components/styles/Hashtag_topic.styles"

interface Topic {
  id: string
  name: string
  hashtag: string
  posts: string
  images: any[]
}

const HashtagTopicScreen = ({ navigation }: any) => {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([])

  const topics: Topic[] = [
    { 
      id: '1', 
      name: 'Cycling', 
      hashtag: '#Cycling',
      posts: '29.9k posts',
      images: [
        require('../../assets/images/cycling1.jpg'),
        require('../../assets/images/cycling2.jpg'), 
        require('../../assets/images/cycling3.jpg')
      ]
    },
    { 
      id: '2', 
      name: 'Photography', 
      hashtag: '#Photography',
      posts: '156.2k posts',
      images: [
        require('../../assets/images/photography1.jpg'),
        require('../../assets/images/photography2.jpg'),
        require('../../assets/images/photography3.jpg')
      ]
    },
    { 
      id: '3', 
      name: 'Travel', 
      hashtag: '#Travel',
      posts: '89.7k posts',
      images: [
        require('../../assets/images/travel1.jpg'),
        require('../../assets/images/travel2.jpg'),
        require('../../assets/images/travel3.jpg')
      ]
    },
    { 
      id: '4', 
      name: 'Food', 
      hashtag: '#Food',
      posts: '234.1k posts',
      images: [
        require('../../assets/images/travel1.jpg'),
        require('../../assets/images/travel2.jpg'),
        require('../../assets/images/travel3.jpg')
      ]
    },
    { 
      id: '5', 
      name: 'Fitness', 
      hashtag: '#Fitness',
      posts: '67.3k posts',
      images: [
        require('../../assets/images/travel1.jpg'),
        require('../../assets/images/travel2.jpg'),
        require('../../assets/images/travel3.jpg')
      ]
    },
    { 
      id: '6', 
      name: 'Art', 
      hashtag: '#Art',
      posts: '112.8k posts',
      images: [
        require('../../assets/images/travel1.jpg'),
        require('../../assets/images/travel2.jpg'),
        require('../../assets/images/travel3.jpg')
      ]
    },
    { 
      id: '7', 
      name: 'Music', 
      hashtag: '#Music',
      posts: '198.5k posts',
      images: [
        require('../../assets/images/travel1.jpg'),
        require('../../assets/images/travel2.jpg'),
        require('../../assets/images/travel3.jpg')
      ]
    },
    { 
      id: '8', 
      name: 'Gaming', 
      hashtag: '#Gaming',
      posts: '145.9k posts',
      images: [
        require('../../assets/images/travel1.jpg'),
        require('../../assets/images/travel2.jpg'),
        require('../../assets/images/travel3.jpg')
      ]
    },
    { 
      id: '9', 
      name: 'Fashion', 
      hashtag: '#Fashion',
      posts: '78.4k posts',
      images: [
        require('../../assets/images/travel1.jpg'),
        require('../../assets/images/travel2.jpg'),
        require('../../assets/images/travel3.jpg')
      ]
    },
    { 
      id: '10', 
      name: 'Technology', 
      hashtag: '#Technology',
      posts: '92.1k posts',
      images: [
        require('../../assets/images/travel1.jpg'),
        require('../../assets/images/travel2.jpg'),
        require('../../assets/images/travel3.jpg')
      ]
    },
  ]

  const goBack = () => {
    navigation.goBack()
  }

  const handleSkip = () => {
    // console.log('Skipped topic selection')
    navigation.navigate('UserTopic')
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
      // console.log('Selected topics:', selectedTopics)
      // Navigate to next screen
      navigation.navigate('UserTopic')
    }
  }

  const renderStackedImages = (images: any[]) => {
    return (
      <View style={styles.stackedImagesContainer}>
        {images.map((image, index) => (
          <View
            key={index}
            style={[
              styles.imageWrapper,
              { 
                zIndex: images.length - index,
                left: index * 8,
              }
            ]}
          >
            <Image
              source={typeof image === 'string' ? { uri: image } : image}
              style={styles.stackedImage}
              resizeMode="cover"
            />
          </View>
        ))}
      </View>
    )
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
          {renderStackedImages(topic.images)}
          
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
            styles.topicHashtag,
            isSelected && styles.selectedTopicHashtag
          ]}>
            {topic.hashtag}
          </Text>
          <Text style={styles.topicPosts}>
            {topic.posts}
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
              <View key={index} style={[styles.indicator, index === 4 && styles.activeIndicator]} />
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
            <Text style={styles.title}>What’s your interest?</Text>
            <Text style={styles.subtitle}>
              Choose 5 hash tags to customize your home feed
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

export default HashtagTopicScreen