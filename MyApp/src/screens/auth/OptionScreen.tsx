import React, { useEffect, useRef, useState } from "react";
import { BackHandler, Dimensions, FlatList, Image, Platform, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../../components/styles/option.styles";

// Define the slide type
type Slide = {
  id: string;
  image: any;
  title: string;
  subtitle: string;
};

// Slider data
const slides: Slide[] = [
  {
    id: "1",
    image: require("../../assets/images/option_image.jpg"),
    title: "Your Social Hub, Reimagined.",
    subtitle: "Swipe in, speak out, stay inspired.",
  },
  {
    id: "2",
    image: require("../../assets/images/option_image.jpg"),
    title: "Connect With Friends",
    subtitle: "Share moments that matter with people who care.",
  },
  {
    id: "3",
    image: require("../../assets/images/option_image.jpg"),
    title: "Discover New Content",
    subtitle: "Explore trending topics and stay in the loop.",
  },
];

const { width } = Dimensions.get("window");

const OptionScreen = ({ navigation }: any) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  // Properly type the ref
  const slidesRef = useRef<FlatList<Slide>>(null);

  // Handle back button on Android
  // useEffect(() => {
  //   if (Platform.OS === "android") {
  //     const backHandler = BackHandler.addEventListener("hardwareBackPress", () => {
  //       // Prevent going back from this screen
  //       return false;
  //     });

  //     // return () => backHandler.remove();
  //   }
  // }, []);

  const updateCurrentSlideIndex = (e: any) => {
    const contentOffsetX = e.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffsetX / width);
    setCurrentSlideIndex(currentIndex);
  };

  // Updated navigation function to use React Navigation
  const goToAuthScreen = (screen: "SignUp" | "Login") => {
    // Navigate to login or signup screen with React Navigation
    navigation.navigate(screen);
  };

  // Function to manually go to next slide
  const goToNextSlide = () => {
    if (currentSlideIndex < slides.length - 1) {
      slidesRef.current?.scrollToIndex({
        index: currentSlideIndex + 1,
        animated: true,
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.sliderContainer}>
        <FlatList
          ref={slidesRef}
          data={slides}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={updateCurrentSlideIndex}
          renderItem={({ item }) => (
            <View style={styles.slide}>
              <Image source={item.image} style={styles.image} resizeMode="contain" />
              <View style={styles.textContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
              </View>
            </View>
          )}
          keyExtractor={(item) => item.id}
          // Improve performance
          initialNumToRender={1}
          maxToRenderPerBatch={1}
          windowSize={3}
          getItemLayout={(_, index) => ({
            length: width,
            offset: width * index,
            index,
          })}
        />
      </View>

      {/* Slider indicators */}
      <View style={styles.indicatorContainer}>
        {slides.map((_, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => {
              slidesRef.current?.scrollToIndex({
                index,
                animated: true,
              });
            }}
          >
            <View style={[styles.indicator, currentSlideIndex === index && styles.activeIndicator]} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => goToAuthScreen("SignUp")} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Create an account</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.loginButton]}
          onPress={() => goToAuthScreen("Login")}
          activeOpacity={0.8}
        >
          <Text style={[styles.buttonText, styles.loginButtonText]}>Login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default OptionScreen;