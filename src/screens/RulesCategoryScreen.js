import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
  SafeAreaView,
  Image
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFont } from '../context/FontContext';
import trafficRulesData from '../data/trafficRulesData';
import Header from '../components/Header'

const { width } = Dimensions.get('window');

const RulesCategoryScreen = ({ navigation, route }) => {
  const { category } = route.params;
  const fonts = useFont();
  const [visitedSubcategories, setVisitedSubcategories] = useState([]);

  const imgNub = [
    require('../../assets/trafficSigns/1Off.png'),
    require('../../assets/trafficSigns/2Off.png'),
    require('../../assets/trafficSigns/3Off.png'),
    require('../../assets/trafficSigns/4Off.png'),
  ]

  const imgNubOn = [
    require('../../assets/trafficSigns/1On.png'),
    require('../../assets/trafficSigns/2On.png'),
    require('../../assets/trafficSigns/3On.png'),
    require('../../assets/trafficSigns/4On.png'),
  ]

  useEffect(() => {
    const loadVisitedSubcategories = async () => {
      try {
        const visited = await AsyncStorage.getItem(`visitedSubcategories_${category.id}`);
        if (visited) {
          setVisitedSubcategories(JSON.parse(visited));
        }
      } catch (error) {
        console.error('Error loading visited subcategories:', error);
      }
    };
    loadVisitedSubcategories();
  }, [category.id]);

  const markSubcategoryVisited = async (subcategoryId) => {
    try {
      const updatedVisited = [...new Set([...visitedSubcategories, subcategoryId])];
      setVisitedSubcategories(updatedVisited);
      await AsyncStorage.setItem(
        `visitedSubcategories_${category.id}`,
        JSON.stringify(updatedVisited)
      );
    } catch (error) {
      console.error('Error saving visited subcategory:', error);
    }
  };

  const currentCategoryIndex = trafficRulesData.findIndex((item) => item.id === category.id);
  const nextCategoryIndex = (currentCategoryIndex + 1) % trafficRulesData.length;
  const nextCategory = trafficRulesData[nextCategoryIndex];

  const dataWithNext = [
    ...category.subcategories,
    { id: 'next' },
  ];
  const renderSubcategory = ({ item, index }) => {
    if (item.id === 'next') {
      return (
        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => navigation.navigate('RulesCategory', { category: nextCategory })}
        >
          <Image source={require('../../assets/trafficSigns/next.png')} style={styles.img} />
        </TouchableOpacity>
      );
    }

    const isVisited = visitedSubcategories.includes(item.id);

    return (
      <TouchableOpacity
        style={styles.subcategoryButton}
        onPress={() => {
          markSubcategoryVisited(item.id); 
          navigation.navigate('RulesInfo', { subcategory: item, category: category.category, index: index });
        }}
      >
       <Image source={isVisited ? imgNubOn[index] : imgNub[index]} style={styles.img} />
      </TouchableOpacity>
    );
  };

  

  return (
    <ImageBackground source={require('../../assets/bg.png')} style={styles.background}>
      <Header title={'Traffic Signs'} navigation={navigation} />
      <SafeAreaView style={styles.container}>
        
        <FlatList
          data={dataWithNext}
          renderItem={renderSubcategory}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle={styles.flatListContent}
        />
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
  flatListContent: {
    paddingBottom: 20,
  },
  subcategoryButton: {
   marginHorizontal: 20,
  },
  nextButton: {
    marginHorizontal: 20,
  },
});

export default RulesCategoryScreen;