import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
  Dimensions,
  SafeAreaView,
  Linking
} from 'react-native';
import { useFont } from '../context/FontContext';

const { width } = Dimensions.get('window');

const SettingsScreen = () => {
  const fonts = useFont();

  const handlePolicy = () => {
    Linking.openURL('https://marketclimb.digital/roadsguardian-policy');
  };

  const handleTerms = () => {
    Linking.openURL('https://marketclimb.digital/roadsguardian-policy');
  };


  return (
    <ImageBackground source={require('../../assets/bg.png')} style={styles.background}>
      <SafeAreaView style={styles.container}>
      <Text style={[styles.title, { fontFamily: fonts.regular }]}>
          Settings
        </Text>
        <View style={styles.wrapperButton}>
      <TouchableOpacity onPress={handlePolicy} style={styles.wrapperText}>
        <Text style={[styles.text, { fontFamily: fonts.regular }]}>
          Privacy Policy
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleTerms} style={styles.wrapperText}>
        <Text style={[styles.text, { fontFamily: fonts.regular }]}>
          Terms Of Use
        </Text>
      </TouchableOpacity>
      </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    color: '#fff',
    marginTop: 60,
  },
  wrapperButton: {
    marginTop: 60,
  },
  wrapperText: {
    paddingTop: 20,
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    color: '#fff',
    marginTop: 5,
  },
});

export default SettingsScreen;