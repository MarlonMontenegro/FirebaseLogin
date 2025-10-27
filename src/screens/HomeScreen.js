import { Text, TouchableOpacity, View } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function HomeScreen() {
  const { user, logout } = useAuth();

  return (
    <View
      style={{
        flex: 1,
        padding: 24,
        justifyContent: "center",
        backgroundColor: "#fff",
      }}
    >
      <Text style={{ fontSize: 24, fontWeight: "800", marginBottom: 8 }}>
        Hola, {user?.email || "usuario"}
      </Text>

      <Text style={{ color: "#6b7280", marginBottom: 24 }}>
        Ya estás autenticad@ con Firebase. 🎉
      </Text>

      <TouchableOpacity
        onPress={logout}
        style={{
          backgroundColor: "#ef4444",
          padding: 14,
          borderRadius: 12,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "700" }}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}
