import React from "react";
import { TouchableOpacity, Text } from "react-native";
import styles from "../styles/styles";

export default function Botao({ texto, onPress }) {
  return (
    <TouchableOpacity style={styles.botao} onPress={onPress}>
      <Text style={styles.textoBotao}>{texto}</Text>
    </TouchableOpacity>
  );
}