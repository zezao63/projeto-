import { createNativeStackNavigator } from "@react-navigation/native-stack";
import InicialPage from "../screens/InicialPage";
import DetalhesPages from "../screens/DetalhesPages";

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
    return (
        //Primeiro começo na Home - depois para detalhes
        <Stack.Navigator initialRouteName="Home">
            <Stack.Screen name="Home" component={InicialPage} options={{ title: "Tela Home", headerTitleAlign: "center", }} />
            <Stack.Screen name="Details" component={DetalhesPages} options={{ title: "Tela Detalhes", headerTitleAlign: "center" }} />
        </Stack.Navigator>
    );
}
