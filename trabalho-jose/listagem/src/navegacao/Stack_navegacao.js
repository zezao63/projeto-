import { createNativeStackNavvegacao } from "@react-navigation/native-stack";
import LivroPage from "../screens/LivroPage";
import LivroDetalhePage from "../screens/LivroDetalhePage";

const Stack = createNativeStackNavvegacao();

export default function StackNavvegacao() {
  return (
    <Stack.Navigator initialRouteName="BookList">
      <Stack.Screen 
        name="BookList" 
        component={LivroPage} 
        options={{ title: "Lista de Livros", headerTitleAlign: "center" }}
      />
      <Stack.Screen 
        name="BookDetails" 
        component={LivroDetalhePage} 
        options={{ title: "Detalhes do Livro", headerTitleAlign: "center" }}
      />
    </Stack.Navigator>
  );
}
