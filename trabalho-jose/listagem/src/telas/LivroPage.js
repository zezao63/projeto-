import React from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from "react-native";

export default function LivroPage({ navigation }) {
  const books = [
    { id: "1", title: "A Arte da Guerra", image: "https://link-da-imagem1.jpg" },
    { id: "2", title: "Moby Dick", image: "https://link-da-imagem2.jpg" },
    { id: "3", title: "Orgulho e Preconceito", image: "https://link-da-imagem3.jpg" },
    { id: "4", title: "O Grande Gatsby", image: "https://link-da-imagem4.jpg" },
    { id: "5", title: "Frankenstein", image: "https://link-da-imagem5.jpg" },
    { id: "6", title: "1984", image: "https://link-da-imagem6.jpg" },
    { id: "7", title: "O Morro dos Ventos Uivantes", image: "https://link-da-imagem7.jpg" },
  ];

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("BookDetails", { id: item.id, title: item.title })}
        >
          <Text style={styles.buttonText}>Ver Detalhes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <FlatList
      data={books}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      contentContainerStyle={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f4f4f9", 
  },
  item: {
    flexDirection: "row",
    marginBottom: 20,
    padding: 18,
    borderRadius: 12,
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  image: {
    width: 80,
    height: 120,
    borderRadius: 8,
    marginRight: 18,
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "500",
    marginBottom: 10,
    color: "#333",
  },
  button: {
    backgroundColor: "#6200ee", // Cor de botão mais moderna
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
