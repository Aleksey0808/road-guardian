import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useFont } from '../context/FontContext';

const Header = ({ title, navigation }) => {
    const fonts = useFont();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Image source={require('../../assets/back.png')} style={styles.backImage} />
      </TouchableOpacity>
      <View style={styles.containerTitle}>
        <Text style={[styles.title, { fontFamily: fonts?.bold }]}>{title}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    marginTop: 50,
  },
  backButton: {
    position: 'absolute',
    left: 10,
    padding: 5,
  },
  backImage: {
    resizeMode: 'contain',
  },
  containerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  title: {
    fontSize: 25,
    fontWeight: 700,
    color: '#fff',
  },
});

export default Header;
