import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgb(0, 0, 0)",
    padding: 20,
  },

  display: {
    padding: 20,
    alignItems: "flex-end",
    marginBottom: 20,
  },

  textoDisplay: {
    fontSize: 48,
    color: "#fff",
    fontWeight: "300",
  },

  linha: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  botao: {
    backgroundColor: "#333",
    padding: 20,
    flex: 1,
    margin: 5,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    minHeight: 70,
  },

  textoBotao: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "600",
  },
});