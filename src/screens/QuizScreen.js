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
import { trafficSignsQuiz, pedestrianRulesQuiz, cyclistSafetyQuiz, driverEtiquetteQuiz } from '../data/trafficSignsQuiz'

const { width } = Dimensions.get('window');

const QuizScreen = ({ navigation }) => {
  const fonts = useFont();

  const quizzes = [
    { id: '1', name: 'Traffic Signs', logo: '1', data: trafficSignsQuiz },
    { id: '2', name: 'Pedestrian Rules', logo: '2', data: pedestrianRulesQuiz },
    { id: '3', name: 'Cyclist Safety', logo: '3', data: cyclistSafetyQuiz },
    { id: '4', name: 'Driver Etiquette', logo: '4', data: driverEtiquetteQuiz },
  ];

  const renderCategoryButton = ({ item }) => (
    <TouchableOpacity
        style={styles.button}
        onPress={() =>  navigation.navigate('Game', { quizData: item.data, quizId: item.id })}
    >
        {item.logo === '1' && <Image source={require('../../assets/rules/traffic.png')} style={styles.img}  />}
        {item.logo === '2' && <Image source={require('../../assets/rules/pedestrian.png')} style={styles.img} />}
        {item.logo === '3' && <Image source={require('../../assets/rules/cyclist.png')} style={styles.img} />}
        {item.logo === '4' && <Image source={require('../../assets/rules/driver.png')} style={styles.img} />}
        <Text style={styles.categoryText}>{item.name}</Text>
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
              data={quizzes}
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

export default QuizScreen;