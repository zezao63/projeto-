import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import InicialPage from "../screens/InicialPage";
import FavoritoPage from "../screens/FavoritoPage";
import ProfissionalPage from "../screens/ProfissionalPage";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerTitleAlign: "center",
        tabBarActiveTintColor: "#6200EE",
        tabBarInactiveTintColor: "#777",
      }}
    >
      <Tab.Screen name="Home" component={InicialPage} options={{ title: "Home" }} />
      <Tab.Screen name="Favorites" component={FavoritoPage} options={{ title: "Favoritos" }} />
      <Tab.Screen name="Profile" component={ProfissionalPage} options={{ title: "Perfil" }} />
    </Tab.Navigator>
  );
}
