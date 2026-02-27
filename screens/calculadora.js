import React, { useState } from "react";
import { View, Button } from "react-native";
import Display from "../components/Display";
import Botao from "../components/Botao";
import styles from "../styles/styles";

export default function Calculadora({ navigation }) {
  const [valor, setValor] = useState("");

  function adicionarNumero(numero) {
    setValor(valor + numero);
  }

  function limpar() {
    setValor("");
  }

  function calcular() {
    try {
      setValor(String(eval(valor)));
    } catch {
      setValor("Erro");
    }
  }

  return (
    <View style={styles.container}>
      
      <Button
        title="Voltar ao Menu"
        onPress={() => navigation.goBack()}
      />

      <Display valor={valor} />

      <View style={styles.linha}>
        <Botao texto="1" onPress={() => adicionarNumero("1")} />
        <Botao texto="2" onPress={() => adicionarNumero("2")} />
        <Botao texto="3" onPress={() => adicionarNumero("3")} />
        <Botao texto="+" onPress={() => adicionarNumero("+")} />
      </View>

      <View style={styles.linha}>
        <Botao texto="4" onPress={() => adicionarNumero("4")} />
        <Botao texto="5" onPress={() => adicionarNumero("5")} />
        <Botao texto="6" onPress={() => adicionarNumero("6")} />
        <Botao texto="-" onPress={() => adicionarNumero("-")} />
      </View>

      <View style={styles.linha}>
        <Botao texto="7" onPress={() => adicionarNumero("7")} />
        <Botao texto="8" onPress={() => adicionarNumero("8")} />
        <Botao texto="9" onPress={() => adicionarNumero("9")} />
        <Botao texto="*" onPress={() => adicionarNumero("*")} />
      </View>

      <View style={styles.linha}>
        <Botao texto="C" onPress={limpar} />
        <Botao texto="0" onPress={() => adicionarNumero("0")} />
        <Botao texto="=" onPress={calcular} />
        <Botao texto="/" onPress={() => adicionarNumero("/")} />
      </View>

    </View>
  );
}