import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import * as SplashScreen from "expo-splash-screen";
import UserContext from "./UserContext";
import HomeScreen from "./screens/HomeScreen";
import QuizScreen from "./screens/QuizScreen";
import ScoreScreen from "./screens/ScoreScreen";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { FontAwesome5 } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [username, setUsername] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      SplashScreen.hideAsync();
    }, 2000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor="#2196F3" />
      <UserContext.Provider value={{ username, setUsername }}>
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={{
              headerShown: true,
              tabBarActiveTintColor: "#2196F3",
              tabBarInactiveTintColor: "white",
              headerStyle: {
                backgroundColor: "#2196F3",
                elevation: 0,
                height: 70,
              },
              headerTintColor: "white",
              headerTitleStyle: {
                fontWeight: "bold",
                fontSize: 18,
              },
              tabBarStyle: {
                backgroundColor: "rgba(34, 34, 34, 0.8)",
                position: "absolute",
                elevation: 0,
              },
            }}
          >
            <Tab.Screen
              name="Home"
              component={HomeScreen}
              options={{
                tabBarLabel: "Start",
                tabBarIcon: ({ color, size }) => (
                  <FontAwesome5 name="home" size={size - 2} color={color} />
                ),
              }}
            />
            <Tab.Screen
              name="Quiz"
              component={QuizScreen}
              options={{
                tabBarLabel: "Quiz",
                tabBarIcon: ({ color, size }) => (
                  <FontAwesome5 name="flag" size={size - 2} color={color} />
                ),
              }}
            />
            <Tab.Screen
              name="Scoreboard"
              component={ScoreScreen}
              options={{
                tabBarLabel: "Scoreboard",
                tabBarIcon: ({ color, size }) => (
                  <FontAwesome5 name="table" size={size - 2} color={color} />
                ),
              }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </UserContext.Provider>
    </SafeAreaProvider>
  );
}
