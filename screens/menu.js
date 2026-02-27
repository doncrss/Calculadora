import React from "react";
import { View, Button, StyleSheet, Text } from "react-native";

export default function Menu({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>MENU</Text>

      <Button
        title="Abrir Calculadora"
        onPress={() => navigation.navigate("Calculadora")}
      />
        <Button
        title="Foto legal"
        onPress={() => navigation.navigate("Foto")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  titulo: {
    fontSize: 28,
    marginBottom: 20,
  },
});