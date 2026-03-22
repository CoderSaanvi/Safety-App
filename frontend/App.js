import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import LearnScreen from "./src/screens/LearnScreen";
import EarnScreen from "./src/screens/EarnScreen";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Learn 🎮" component={LearnScreen} />
        <Tab.Screen name="Progress 📊" component={EarnScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}