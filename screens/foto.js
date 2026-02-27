import { Image, View } from "react-native";
import React, { useState } from "react";
import { Button } from "react-native";
import Display from "../components/Display";
import Botao from "../components/Botao";
import styles from "../styles/styles";

export default function Foto({navigation}) {
  return (
    <View>
      {/* Imagem remota */}
      <Image
  source={{
    uri: "https://th.bing.com/th/id/OIP.q0Abbcf5qNPidpNxpanwgAHaEo?w=231&h=180&c=7&r=0&o=7&pid=1.7&rm=3"}}
  style={{ width: 400, height: 700 }}
/>
    </View>
  );
}