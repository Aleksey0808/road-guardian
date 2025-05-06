import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ImageBackground,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import ResultModal from '../components/ResultModal';
import { trafficSignsQuiz, pedestrianRulesQuiz, cyclistSafetyQuiz, driverEtiquetteQuiz } from '../data/trafficSignsQuiz'

const GameScreen = ({ route, navigation }) => {
  const fonts = useFont();
  const { quizData, quizId } = route.params;

  const quizzes = [
    { id: '1', name: 'Traffic Signs', data: trafficSignsQuiz },
    { id: '2', name: 'Pedestrian Rules', data: pedestrianRulesQuiz },
    { id: '3', name: 'Cyclist Safety', data: cyclistSafetyQuiz },
    { id: '4', name: 'Driver Etiquette', data: driverEtiquetteQuiz },
  ];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [localQuizState, setLocalQuizState] = useState({ correctAnswers: 0, totalQuestions: quizData.length });

  const totalQuestions = quizData.length;
  const currentQuestion = quizData[currentQuestionIndex];
  const progress = Math.round((currentQuestionIndex / totalQuestions) * 100);

  useEffect(() => {
    setLocalQuizState({ correctAnswers: 0, totalQuestions: quizData.length });
  }, [quizData]);

  const handleOptionPress = (option) => {
    setSelectedOption(option);
    if (option === currentQuestion.correctAnswer) {
      setLocalQuizState((prevState) => ({
        ...prevState,
        correctAnswers: prevState.correctAnswers + 1,
      }));
    }
  };

  const handleNextPress = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsQuizFinished(true);
    }
  };

  const handleRestartPress = () => {
    setLocalQuizState({ correctAnswers: 0, totalQuestions: quizData.length });
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsQuizFinished(false);
  };

  const handleModalClose = () => {
    setIsQuizFinished(false);
    navigation.navigate('Rules'); 
  };

  const handleNextQuiz = () => {
    const currentQuizIndex = quizzes.findIndex((quiz) => quiz.id === quizId);
    const nextQuizIndex = (currentQuizIndex + 1) % quizzes.length; 
    const nextQuiz = quizzes[nextQuizIndex];

    setIsQuizFinished(false);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setLocalQuizState({ correctAnswers: 0, totalQuestions: nextQuiz.data.length });

    navigation.navigate('Game', { quizData: nextQuiz.data, quizId: nextQuiz.id });
  };

  return (
    <ImageBackground source={require('../../assets/bg.png')} style={styles.background}>
      <SafeAreaView style={styles.container}>
        <Text style={[styles.title, { fontFamily: fonts.regular }]}>
          Quiz
        </Text>
      <View style={styles.progressBarContainer}>
      <View style={[styles.progressBar, { width: `${progress}%` }]} />
        <Text style={styles.progressText}>
             {currentQuestionIndex + 1}/{totalQuestions}
        </Text>
      </View>
        <Text style={styles.questionText}>{currentQuestion.question}</Text>
        <Image source={currentQuestion.image} />
        <View style={styles.quizContainer}>
          <FlatList
            data={currentQuestion.options}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  selectedOption === item &&
                    (item === currentQuestion.correctAnswer
                      ? styles.correctOption
                      : styles.incorrectOption),
                ]}
                onPress={() => handleOptionPress(item)}
                disabled={!!selectedOption}
              >
                <Text style={styles.optionText}>{item}</Text>
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.quizList} 
          />
          <View style={styles.buttonWrapper}> 
          {selectedOption && (
            <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
              <Image source={require('../../assets/quiz/next.png')} />
            </TouchableOpacity>
          )}
          </View>
        </View>
        <ResultModal
          visible={isQuizFinished}
          onClose={handleModalClose}
          restart={handleRestartPress}
          correctAnswers={localQuizState.correctAnswers}
          totalQuestions={totalQuestions}
          nextQuiz={handleNextQuiz}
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
    padding: 40,
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 28,
    color: '#fff',
    marginBottom: 40,
  },
  progressText: {
    position: 'absolute',
    width: '100%',
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 20,
  },
  progressBarContainer: {
    // alignItems: 'center',
    justifyContent: 'center',
    height: 32,
    width: '100%',
    backgroundColor: '#1C1D36',
    borderRadius: 30,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressBar: {
    borderRadius: 30,
    height: 24,
    backgroundColor: '#5E75F0',
    // margin: 10
  },
  quizContainer: {
    flex: 1,
    marginTop: 60,
    width: '100%',
  },
  questionText: {
    fontSize: 22,
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 40,
    fontWeight: '600',
  },
  quizList: {
    width: '100%', 
  },
  optionButton: {
    backgroundColor: '#191930',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    width: '100%', 
    alignItems: 'flex-start',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  optionText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  correctOption: {
    backgroundColor: '#4CAF50',
  },
  incorrectOption: {
    backgroundColor: '#F44336',
  },
  buttonWrapper: {
    width: '100%',
    alignItems: 'flex-end'
  },
  nextButton: {
    alignItems: 'center',
    // marginTop: 20,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default GameScreen;