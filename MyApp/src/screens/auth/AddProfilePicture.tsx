import React, { useState, useEffect } from "react"
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
    StatusBar,
    Image,
    Alert,
    PermissionsAndroid,
    Linking,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import Feather from "react-native-vector-icons/Feather"
import { 
  launchImageLibrary, 
  launchCamera, 
  ImagePickerResponse,
  Asset
} from 'react-native-image-picker'
import { styles } from "../../components/styles/add_profile_picture.styles"
declare const __DEV__: boolean;

const AddProfilePictureScreen = ({ navigation }: any) => {
  const [profileImage, setProfileImage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [permissionsGranted, setPermissionsGranted] = useState(false)

  // Request permissions on component mount
  useEffect(() => {
    requestInitialPermissions()
  }, [])

  const requestInitialPermissions = async () => {
    if (Platform.OS === 'android') {
      try {
        console.log('Requesting initial permissions...')
        
        const grants = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.CAMERA,
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        ])
        
        console.log('Initial permission grants:', grants)
        
        const allGranted = Object.values(grants).every(
          permission => permission === PermissionsAndroid.RESULTS.GRANTED
        )
        
        setPermissionsGranted(allGranted)
        
        if (!allGranted) {
          Alert.alert(
            'Permissions Required',
            'This app needs camera and storage permissions to function properly. Please grant them when prompted.',
            [{ text: 'OK' }]
          )
        }
      } catch (err) {
        console.warn('Initial permission request error:', err)
      }
    } else {
      setPermissionsGranted(true)
    }
  }

  const goBack = () => {
    navigation.goBack()
  }

  const handleSkip = () => {
    navigation.navigate('WhatsYourScreen')
  }

  const forceRequestPermissions = async () => {
    if (Platform.OS === 'android') {
      try {
        console.log('Force requesting permissions...')
        
        const grants = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.CAMERA,
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        ])
        
        console.log('Force permission grants:', grants)
        
        const cameraGranted = grants[PermissionsAndroid.PERMISSIONS.CAMERA] === PermissionsAndroid.RESULTS.GRANTED
        const readStorageGranted = grants[PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE] === PermissionsAndroid.RESULTS.GRANTED
        const writeStorageGranted = grants[PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE] === PermissionsAndroid.RESULTS.GRANTED
        
        const allGranted = cameraGranted && (readStorageGranted || writeStorageGranted)
        setPermissionsGranted(allGranted)
        
        return allGranted
      } catch (err) {
        console.warn('Force permission request error:', err)
        return false
      }
    }
    return true
  }

  const openGallery = async () => {
    setIsLoading(true)
    
    try {
      if (!permissionsGranted) {
        const granted = await forceRequestPermissions()
        if (!granted) {
          setIsLoading(false)
          Alert.alert(
            'Permissions Required',
            'Camera and storage permissions are required. Please enable them in app settings.',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Open Settings', onPress: () => Linking.openSettings() },
            ]
          )
          return
        }
      }
      
      console.log('Opening gallery...')
      
      launchImageLibrary(
        {
          mediaType: 'photo',
          selectionLimit: 1,
          includeBase64: false,
        }, 
        (response) => {
          console.log('Gallery response:', response)
          handleImageResponse(response)
        }
      )
    } catch (error) {
      console.error('Gallery error:', error)
      setIsLoading(false)
      Alert.alert('Error', 'Failed to open gallery. Please try again.')
    }
  }

  const openCamera = async () => {
    setIsLoading(true)
    
    try {
      if (!permissionsGranted) {
        const granted = await forceRequestPermissions()
        if (!granted) {
          setIsLoading(false)
          Alert.alert(
            'Permissions Required',
            'Camera and storage permissions are required. Please enable them in app settings.',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Open Settings', onPress: () => Linking.openSettings() },
            ]
          )
          return
        }
      }
      
      console.log('Opening camera...')
      
      launchCamera(
        {
          mediaType: 'photo',
          includeBase64: false,
        }, 
        (response) => {
          console.log('Camera response:', response)
          handleImageResponse(response)
        }
      )
    } catch (error) {
      console.error('Camera error:', error)
      setIsLoading(false)
      Alert.alert('Error', 'Failed to open camera. Please try again.')
    }
  }

  const handleImageResponse = (response: ImagePickerResponse) => {
    setIsLoading(false)
    
    if (response.didCancel) {
      console.log('User cancelled image picker')
      return
    }

    if (response.errorCode) {
      console.log('ImagePicker Error Code:', response.errorCode)
      console.log('ImagePicker Error Message:', response.errorMessage)
      
      Alert.alert('Error', response.errorMessage || 'Failed to select image')
      return
    }

    if (response.assets && response.assets.length > 0) {
      const asset: Asset = response.assets[0]
      if (asset.uri) {
        console.log('Selected image URI:', asset.uri)
        setProfileImage(asset.uri)
      } else {
        Alert.alert('Error', 'Failed to get image. Please try again.')
      }
    } else {
      Alert.alert('Error', 'Failed to select image. Please try again.')
    }
  }

  const handleAddPhoto = () => {
    Alert.alert(
      'Select Photo',
      'Choose an option',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Take Photo', onPress: openCamera },
        { text: 'Choose from Gallery', onPress: openGallery },
      ]
    )
  }

  const handleContinue = () => {
    navigation.navigate('WhatsYourScreen')
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.keyboardAvoidingView}>
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.topSection}>
            <TouchableOpacity onPress={goBack} style={styles.backButton} activeOpacity={0.7}>
              <Feather name="arrow-left" size={24} color="#333" />
            </TouchableOpacity>

            <View style={styles.indicatorContainer}>
              {[...Array(6)].map((_, index) => (
                <View key={index} style={[styles.indicator, index === 2 && styles.activeIndicator]} />
              ))}
            </View>

            <TouchableOpacity onPress={handleSkip} style={styles.skipButton} activeOpacity={0.7}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.headerSection}>
            <Text style={styles.title}>Add a profile picture</Text>
            <Text style={styles.subtitle}>
              Add a profile picture. Everyone will be able to see your picture
            </Text>
          </View>

          <View style={styles.profileSection}>
            <TouchableOpacity onPress={handleAddPhoto} style={styles.imageContainer} activeOpacity={0.8}>
              {profileImage ? (
                <Image source={{ uri: profileImage }} style={styles.profileImage} />
              ) : (
                <View style={styles.placeholderImage}>
                  <Feather name="user" size={60} color="#BDBDBD" />
                </View>
              )}
              {profileImage && (
                <View style={styles.editOverlay}>
                  <Feather name="edit-2" size={20} color="#FFFFFF" />
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={handleAddPhoto} 
              style={[styles.addPhotoContainer, isLoading && styles.disabledContainer]} 
              activeOpacity={0.7}
              disabled={isLoading}
            >
              <View style={styles.editIconContainer}>
                <Feather name="edit-2" size={16} color="#5D5FEF" />
              </View>
              <Text style={styles.addPhotoText}>
                {isLoading ? 'Loading...' : profileImage ? 'Change photo' : 'Add photo'}
              </Text>
            </TouchableOpacity>

            {/* Debug info */}
            {/* {__DEV__ && (
              <Text style={{ textAlign: 'center', marginTop: 10, color: '#666' }}>
                Permissions: {permissionsGranted ? 'Granted' : 'Not Granted'}
              </Text>
            )} */}
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              onPress={handleContinue}
              style={styles.continueButton}
              activeOpacity={0.8}
            >
              <Text style={styles.continueButtonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default AddProfilePictureScreen