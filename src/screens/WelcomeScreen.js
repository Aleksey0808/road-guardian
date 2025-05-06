import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
const { width, height } = Dimensions.get('window');
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();

  return (
        <ImageBackground
          source={require('../../assets/bg.png')}
          style={styles.backgroundImg}
        >
      <SafeAreaView style={styles.container}>
          <View style={styles.textWrapper}>
          <Text style={[styles.title, { fontFamily: fonts.regular }]}>
            Welcome to Road Safety!
          </Text>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>
            It’s time to learn how to walk, ride, and drive smart! With colorful signs, fun challenges, and our goofy  teacher, you’ll master safety in no time.
            Play through levels, pass quizzes, and earn awesome rewards as you go. Let’s get learning and make roads safer together!
          </Text>
          </View>
         
          <TouchableOpacity style={styles.nextButton} onPress={() => navigation.navigate('Rules')}>
          <Image
            source={require('../../assets/start.png')}
            style={styles.img}
          />
        </TouchableOpacity>
 

      </SafeAreaView>
      </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    padding: 20,
  },
  imgTop: {
    width: width,
    height: height * 0.5, 
    resizeMode: 'cover',
  },
  textWrapper: {
    marginTop: 60,
  },
  title: {
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 40,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  text: {
    marginRight: 20,
    fontSize: 22,
    color: '#fff',
    textAlign: 'left',
    lineHeight: 30,
    marginBottom: 25,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  nextButton: {
   marginBottom: 40,
  },
});

export default WelcomeScreen;