import { useState, useContext } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function LoginScreen() {
  const [name, setName] = useState("");
  const { login } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TP Mobile - Mehdi Azddou</Text>
      <TextInput
        style={styles.input}
        placeholder="Votre nom"
        value={name}
        onChangeText={setName}
      />
      <Button title="Se connecter" onPress={() => login(name)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#0f172a",
  },
  title: {
    fontSize: 26,
    marginBottom: 24,
    textAlign: "center",
    color: "#e5e7eb",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#4b5563",
    marginBottom: 20,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#111827",
    color: "#e5e7eb",
  },
});
