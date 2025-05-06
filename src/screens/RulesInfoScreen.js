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
} from 'react-native';
import { useFont } from '../context/FontContext';
import Header from '../components/Header'

const { width } = Dimensions.get('window');

const RulesInfoScreen = ({ navigation, route }) => {
  const { subcategory, category, index } = route.params;
  const fonts = useFont();
  const [currentRuleIndex, setCurrentRuleIndex] = useState(0);

  const imgNub = [
    require('../../assets/trafficSigns/1Off.png'),
    require('../../assets/trafficSigns/2Off.png'),
    require('../../assets/trafficSigns/3Off.png'),
    require('../../assets/trafficSigns/4Off.png'),
  ]

  const isTrafficSigns = category === 'Traffic Signs';
  const rules = subcategory.text;
  const currentRule = isTrafficSigns ? rules[currentRuleIndex].rule : rules[currentRuleIndex];
  const currentImage = isTrafficSigns ? rules[currentRuleIndex].img : null;
  const progress = (currentRuleIndex + 1) / rules.length;

  const handleNextRule = () => {
    setCurrentRuleIndex((prev) => (prev + 1) % rules.length);
  };

  return (
    <ImageBackground source={require('../../assets/bg.png')} style={styles.background}>
      <Header title={''} navigation={navigation} />
      
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: progress * 110 }]} />
            <Image
              source={require('../../assets/progress.png')}
              style={[styles.progressIcon, { left: Math.min(progress * 110 - 20, 100) }]}
            />
          </View>
          <Text style={[styles.progressText, { fontFamily: fonts.regular }]}>
            {currentRuleIndex + 1}/{rules.length}
          </Text>
        </View>
        <SafeAreaView style={styles.container}>
        <View style={{ marginTop: 100, marginBottom: 60, alignItems: 'center', justifyContent: 'center'}}>
          <Image source={imgNub[index]} style={styles.img} />
          {currentImage && <Image source={currentImage} style={styles.ruleImage} />}
        </View>
        <Text style={[styles.ruleText, { fontFamily: fonts.regular }]}>{currentRule}</Text>
        <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.nextButton} onPress={handleNextRule}>
          <Image source={require('../../assets/quiz/next.png')} />
        </TouchableOpacity>
        </View>
        {category === 'Traffic Signs' ?
          <Image source={require('../../assets/rules/chicken.png')} style={styles.imgContent} />
          :
          <Image source={require('../../assets/rules/chicken2.png')} style={styles.imgContent2} />
        }
        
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
  progressContainer: {
    position: 'absolute',
    top: 70,
    right: 20,
    alignItems: 'center',
    marginBottom: 20,
    width: 110,
  },
  progressBar: {
    width: 110,
    height: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 20,
    position: 'relative',
  },
  progressFill: {
    height: 10,
    width: 110,
    backgroundColor: '#FAB834',
    borderRadius: 5,
  },
  progressIcon: {
    // width: 20,
    // height: 20,
    position: 'absolute',
    top: -10, 
    resizeMode: 'contain',
  },
  progressText: {
    fontSize: 14,
    color: '#fff',
    marginTop: 5,
  },
  ruleImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  ruleText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginTop: 80,
    // marginBottom: 20,
    paddingHorizontal: 10,
    flex: 1,
  },
  buttonWrapper: {
    width: '100%',
    alignItems: 'flex-end'
  },
  nextButton: {
    alignItems: 'center',
    marginBottom: 20,
  },
  imgContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  imgContent2: {
    position: 'absolute',
    bottom: 110,
  },
  img: {
    position: 'absolute',
    height: 250,
    width: 250,
  },
});

export default RulesInfoScreen;