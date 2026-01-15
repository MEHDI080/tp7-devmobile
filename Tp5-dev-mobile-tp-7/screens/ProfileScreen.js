import { useContext } from "react";
import { View, Text, Button } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function ProfileScreen() {
  const { user, logout } = useContext(AuthContext);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 8 }}>
        Utilisateur : {user.username}
      </Text>
      <Text style={{ fontSize: 18, marginBottom: 24 }}>
        TP Mobile - Mehdi Azddou
      </Text>
      <Button title="Se déconnecter" onPress={logout} />
    </View>
  );
}
