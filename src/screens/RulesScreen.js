import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ImageBackground,
  Image,
  Dimensions,
  Switch,
  AppState,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import trafficRulesData from '../data/trafficRulesData';

const { width } = Dimensions.get('window');

const RulesScreen = ({ navigation }) => {
  const fonts = useFont();

  const renderCategoryButton = ({ item }) => (
    <TouchableOpacity
      style={styles.button}
      onPress={() => navigation.navigate('RulesCategory', { category: item })}
    >
      <Image source={item.img} style={styles.img} />
      <Text style={[styles.categoryText, { fontFamily: fonts.regular }]}>{item.category}</Text>
    </TouchableOpacity>
  );

  return (
    <ImageBackground source={require('../../assets/bg.png')} style={styles.background}>
      <SafeAreaView style={styles.container}>
      <Image source={require('../../assets/rules/img.png')} style={styles.imgContent} />
      <Text style={[styles.titleRight, { fontFamily: fonts.regular }]}> 
              Learn the basics to stay safe on the road!
          </Text>
          <Text style={[styles.titleLeft, { fontFamily: fonts.regular }]}>
            Learn.Play.Stay.Safe.
          </Text>
        <View style={styles.columnWrapper}>
        
            <FlatList
              data={trafficRulesData}
              renderItem={renderCategoryButton}
              keyExtractor={(item) => item.id.toString()}
              numColumns={1}
            />
            </View>
          <View style={styles.extraContent}>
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
    justifyContent: 'center',
    padding: 20,
  },
  columnWrapper: {
    width: '100%'
  },
  imgContent: {
    position: 'absolute',
    right: 0,
    top: 160,
    zIndex: 999,
  },
  textWrapper: {
    width: '100%'
  },
  titleRight: {
    position: 'absolute',
    top: 80,
    right: 30,
    fontSize: 20,
    color: '#F37008',
    textAlign: 'right',
    width: 160,
  },
  titleLeft: {
    position: 'absolute',
    top: 180,
    left: 30,
    fontSize: 20,
    color: '#fff'
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#2E3054',
    borderRadius: 14,
    borderColor: '#5156ad',
    borderWidth: 2,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  categoryText: {
    fontSize: 22,
    textAlign: 'center',
    color: '#fff',
  },
  img: {
    position: 'absolute', 
    left: 10,
  },
  extraContent: {
    marginTop: 20,
    padding: 20,
    alignItems: 'center',
  },
});

export default RulesScreen;