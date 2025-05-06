import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Image,
} from 'react-native';

const ResultModal = ({ visible, onClose, restart, correctAnswers, totalQuestions, nextQuiz}) => {
  const isWin = correctAnswers >= totalQuestions * 0.7; // Условие победы: 70% правильных ответов

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
        {isWin && 
        <>
            <Text style={styles.title}>
              Well Done!
            </Text>
            <Text style={styles.resultText}>
            You are passed Achievements!
          </Text>
          </>
          }
            
          <Image
            source={
              isWin
                ? require('../../assets/quiz/win.png')
                : require('../../assets/quiz/lose.png')
            }
            style={styles.resultImage}
          />
            {isWin && 
            <>
            <Text style={styles.resultText}>
              You really know your road safety rules.
              Keep going to unlock more signs and fun challenges!
            </Text>
              <TouchableOpacity style={styles.closeButton} onPress={nextQuiz}>
                <Image source={require('../../assets/quiz/nextQuiz.png')} />
              </TouchableOpacity>
              </>
            }
          <TouchableOpacity style={styles.closeButton} onPress={restart}>
            <Image source={require('../../assets/quiz/again.png')} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Image source={require('../../assets/quiz/back.png')} />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    padding: 20,
    alignItems: 'center',
    width: '80%',
  },
  resultImage: {
    marginTop: -40,
    // marginBottom: -40,
  },
  title: {
    fontSize: 32,
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  resultText: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
    // marginBottom: 10,
  },
  closeButton: {
    padding: 15,
    alignItems: 'center',
    width: '100%',
  },
});

export default ResultModal;