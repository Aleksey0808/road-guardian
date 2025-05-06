
import { View, Image, StyleSheet, StatusBar } from "react-native";
import React, { useEffect } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { FontProvider } from "./src/context/FontContext";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import RulesScreen from "./src/screens/RulesScreen";
import RulesCategoryScreen from "./src/screens/RulesCategoryScreen";
import RulesInfoScreen from "./src/screens/RulesInfoScreen";
import QuizScreen from "./src/screens/QuizScreen";
import GameScreen from "./src/screens/GameScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const rules = require("./assets/tab/rulesActive.png");
const quiz = require("./assets/tab/quizActive.png");
const seetings = require("./assets/tab/settingsActive.png");

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon;
          let iconOpacity = focused ? 1 : 0.6;

          if (route.name === "RulesTab") {
            icon = rules;
          } else if (route.name === "Quiz") {
            icon = quiz;
          } else if (route.name === "Settings") {
            icon = seetings;
          } 
          
          return (
            <View style={styles.iconWrapper}>
               <Image source={icon} style={[styles.icon, { opacity: iconOpacity }]} />
            </View>
          );
        },
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      })}
    >
      <Tab.Screen name="RulesTab" component={RulesScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Quiz" component={QuizScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

export default function App() {

  return (
    <FontProvider>
      <NavigationContainer>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Rules" component={TabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="RulesCategory" component={RulesCategoryScreen} options={{ headerShown: false }} />
          <Stack.Screen name="RulesInfo" component={RulesInfoScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </FontProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#2D2D43", 
    position: "absolute",
    height: 70,
  },
  iconWrapper: {
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {
    width: 92,
    height: 6,
    backgroundColor: "#BD286B",
    borderRadius: 3,
    marginTop: 20,
  },
});
