import React, { useEffect, useRef } from 'react';
import { Animated, View, StatusBar, Text } from 'react-native';
import { styles } from './splash.styles';

const SplashScreen = ({ navigation }: any) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      navigation.replace('Auth', { screen: 'AuthOption' });
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Background image */}
      <Animated.Image
        source={require('../../assets/images/splash.png')}
        style={[styles.backgroundImage, { opacity: fadeAnim }]}
        resizeMode="cover"
      />

      {/* Centered text */}
      <View style={styles.centeredContent}>
        <Text style={styles.centeredText}>alazania</Text>
      </View>
    </View>
  );
};

export default SplashScreen;
