import { createDrawerNavegacao } from "@react-navigation/drawer";
import HomeScreen from "../screens/Inicial_page";
import DetailsScreen from "../screens/detalhes_page";

const Drawer = createDrawerNavegacao();

export default function DrawerNavegacao() {
  return (
    <Drawer.Navigator initialRouteName="Home">
      <Drawer.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: "Tela Home" }} 
      />
      <Drawer.Screen 
        name="Details" 
        component={DetailsScreen} 
        options={{ title: "Tela Detalhes" }} 
      />
    </Drawer.Navigator>
  );
}
