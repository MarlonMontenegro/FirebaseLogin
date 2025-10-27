import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { auth } from "../firebase";

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  const WEB_CLIENT_ID =
    "935340056457-2cb6imc08fjv0urgo95dcsqrb78i7977.apps.googleusercontent.com";

  const [request, response, promptAsync] = Google.useAuthRequest({
    expoClientId: WEB_CLIENT_ID,
    androidClientId: WEB_CLIENT_ID,
    webClientId: WEB_CLIENT_ID,
  });

  useEffect(() => {
    const finishGoogleSignIn = async () => {
      if (response?.type !== "success") return;
      const idToken =
        response.authentication?.idToken || response.params?.id_token;
      if (!idToken) {
        Alert.alert("Google", "No se recibió idToken.");
        return;
      }
      const credential = GoogleAuthProvider.credential(idToken);
      await signInWithCredential(auth, credential);
    };
    finishGoogleSignIn();
  }, [response]);

  const handleAuth = async () => {
    if (!email.trim() || !password)
      return Alert.alert("Campos requeridos", "Ingresa email y contraseña.");
    if (password.length < 6)
      return Alert.alert("Contraseña", "Debe tener al menos 6 caracteres.");
    setBusy(true);
    try {
      if (mode === "login")
        await signInWithEmailAndPassword(auth, email.trim(), password);
      else await createUserWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      let msg = "Ocurrió un error.";
      if (err.code === "auth/invalid-email") msg = "Email inválido.";
      else if (err.code === "auth/user-not-found")
        msg = "Usuario no encontrado.";
      else if (err.code === "auth/wrong-password")
        msg = "Contraseña incorrecta.";
      else if (err.code === "auth/email-already-in-use")
        msg = "Este email ya está en uso.";
      else if (err.code === "auth/weak-password")
        msg = "La contraseña es muy débil.";
      Alert.alert("Error de autenticación", msg);
    } finally {
      setBusy(false);
    }
  };

  const signInWithGoogle = async () => {
    if (Platform.OS === "web") {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } else {
      await promptAsync({ useProxy: true });
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
    >
      <View
        style={{
          flex: 1,
          padding: 24,
          justifyContent: "center",
          backgroundColor: "#fff",
        }}
      >
        <Text style={{ fontSize: 28, fontWeight: "800", marginBottom: 6 }}>
          {mode === "login" ? "Bienvenido" : "Crea tu cuenta"}
        </Text>
        <Text style={{ color: "#6b7280", marginBottom: 24 }}>
          {mode === "login"
            ? "Inicia sesión para continuar"
            : "Regístrate con tu email"}
        </Text>

        <Text style={{ fontSize: 14, marginBottom: 6 }}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          placeholder="tu@email.com"
          placeholderTextColor="#9ca3af"
          style={{
            borderWidth: 1,
            borderColor: "#e5e7eb",
            borderRadius: 12,
            padding: 12,
            marginBottom: 14,
          }}
        />

        <Text style={{ fontSize: 14, marginBottom: 6 }}>Contraseña</Text>
        <View
          style={{
            borderWidth: 1,
            borderColor: "#e5e7eb",
            borderRadius: 12,
            paddingHorizontal: 12,
            marginBottom: 16,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPwd}
            placeholder="••••••••"
            placeholderTextColor="#9ca3af"
            style={{ flex: 1, paddingVertical: 12 }}
          />
          <TouchableOpacity
            onPress={() => setShowPwd(!showPwd)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={{ color: "#2563eb", fontWeight: "600" }}>
              {showPwd ? "Ocultar" : "Ver"}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={handleAuth}
          disabled={busy}
          style={{
            backgroundColor: "#111827",
            padding: 14,
            borderRadius: 12,
            alignItems: "center",
          }}
        >
          {busy ? (
            <ActivityIndicator />
          ) : (
            <Text style={{ color: "#fff", fontWeight: "700" }}>
              {mode === "login" ? "Entrar" : "Crear cuenta"}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setMode(mode === "login" ? "signup" : "login")}
          disabled={busy}
          style={{ marginTop: 16, alignItems: "center" }}
        >
          <Text style={{ color: "#2563eb", fontWeight: "600" }}>
            {mode === "login"
              ? "¿No tienes cuenta? Regístrate"
              : "¿Ya tienes cuenta? Inicia sesión"}
          </Text>
        </TouchableOpacity>

        {/* Divider */}
        <View
          style={{
            marginVertical: 22,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <View style={{ flex: 1, height: 1, backgroundColor: "#e5e7eb" }} />
          <Text style={{ marginHorizontal: 12, color: "#6b7280" }}>o</Text>
          <View style={{ flex: 1, height: 1, backgroundColor: "#e5e7eb" }} />
        </View>

        <TouchableOpacity
          onPress={signInWithGoogle}
          disabled={busy || !request}
          style={{
            padding: 14,
            borderRadius: 12,
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#e5e7eb",
          }}
        >
          <Text style={{ fontWeight: "700" }}>Continuar con Google</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
