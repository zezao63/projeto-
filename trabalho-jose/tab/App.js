import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import TabNavegacao from "./src/navigation/TabNavegacao";

export default function App() {
  return (
    <NavigationContainer>
      <TabNavegacao />
    </NavigationContainer>
  );
}
