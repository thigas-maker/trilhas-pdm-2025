import { View, Text, StyleSheet, Image } from "react-native";

//Novo componente - Mensagem
function Mensagem() {
  return <Text>Bem-vindo ao meu aplicativo!</Text>;
}

//Componente ImagemPerfil
function ImagemPerfil() {
  return (
    <Image source={require("./assets/download.jpg")} style={styles.imgPerfil} />
  );
}

//Componente HEADER
function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.menu}>☰</Text>
      <Text> MeuAPP</Text>
      <ImagemPerfil />
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.container}>
      <Header />
      <Text style={styles.texto}>Thiago Henrique de Souza</Text>
      <Text style={styles.if}>IFSULDEMINAS</Text>
      <Mensagem />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "lightblue",
  },
  texto: {
    color: "darkblue",
    fontSize: 30,
    padding: 20,
  },
  if: {
    color: "green",
    fontSize: 28,
  },
  imgPerfil: {
    width: 50,
    height: 50,
    borderRadius: 150,
  },

  header: {
    backgroundColor: "white",
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },

  menu: {
    fontSize: 30,
  }
});
