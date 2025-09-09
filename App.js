import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

const LOGO = { uri: "https://i.imgur.com/z7Z6Smb.png" };

// Simulação de usuários em memória
let usuarios = [];

// ================= HOME =================
function HomeScreen({ navigation }) {
  return (
    <View style={styles.homeWrap}>
      <View style={styles.redTop} />
      <View style={styles.redBottom} />

      <View style={styles.homeContent}>
        <Text style={[styles.pixelTitle, { marginBottom: 8 }]}>App</Text>
        <Text style={styles.pixelTitle}>Agenda pet</Text>

        <Image source={LOGO} style={styles.logo} />

        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={() => navigation.navigate("Acesso", { mode: "login" })}
        >
          <Text style={styles.btnPrimaryText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btnGhost}
          onPress={() => navigation.navigate("Acesso", { mode: "cadastro" })}
        >
          <Text style={styles.btnGhostText}>Cadastro</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ================= ACESSO =================
function AcessoScreen({ route, navigation }) {
  const startMode = route?.params?.mode === "cadastro" ? "cadastro" : "login";
  const [mode, setMode] = useState(startMode);

  const [nome, setNome] = useState("");
  const [palavraChave, setPalavraChave] = useState("");
  const [senha, setSenha] = useState("");

  const validar = () => {
    if (!nome.trim()) {
      Alert.alert("Atenção", "Digite o nome.");
      return false;
    }
    if (!senha.trim()) {
      Alert.alert("Atenção", "Digite a senha.");
      return false;
    }
    if (senha.length < 4) {
      Alert.alert("Atenção", "A senha deve ter pelo menos 4 caracteres.");
      return false;
    }
    if (mode === "cadastro" && !palavraChave.trim()) {
      Alert.alert("Atenção", "Digite a palavra-chave para recuperação.");
      return false;
    }
    return true;
  };

  const enviar = () => {
    if (!validar()) return;

    if (mode === "cadastro") {
      usuarios.push({ nome, senha, palavraChave });
      Alert.alert("Cadastro", `Bem-vindo(a), ${nome}! Agora faça login.`);
      setMode("login");
      setNome("");
      setSenha("");
      setPalavraChave("");
    } else {
      const user = usuarios.find(u => u.nome === nome && u.senha === senha);
      if (user) {
        Alert.alert("Login", "Acesso liberado!");
        navigation.goBack();
      } else {
        Alert.alert("Erro", "Nome ou senha incorretos.");
      }
    }
  };

  const recuperarSenha = () => {
    if (!palavraChave.trim()) {
      Alert.alert("Atenção", "Digite sua palavra-chave para recuperar.");
      return;
    }
    const user = usuarios.find(u => u.palavraChave === palavraChave);
    if (user) {
      Alert.alert("Recuperação", `Sua senha é: ${user.senha}`);
    } else {
      Alert.alert("Erro", "Palavra-chave não encontrada.");
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#fff" }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.accessWrap}>
        <Text style={[styles.pixelTitle, { color: "#000", textShadowColor: "#0000" }]}>
          {mode === "login" ? "Login" : "Cadastro"}
        </Text>

        <View style={{ width: "100%", marginTop: 8 }}>
          <Text style={styles.label}>Nome:</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu nome"
            value={nome}
            onChangeText={setNome}
          />

          {mode === "cadastro" && (
            <>
              <Text style={styles.label}>Palavra-chave:</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex.: meuPet123"
                value={palavraChave}
                onChangeText={setPalavraChave}
              />
            </>
          )}

          <Text style={styles.label}>Senha:</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          {mode === "login" && (
            <TouchableOpacity onPress={recuperarSenha}>
              <Text style={styles.forgot}>esqueci minha senha</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={[styles.btnPrimary, { marginTop: 16 }]} onPress={enviar}>
            <Text style={styles.btnPrimaryText}>{mode === "login" ? "Login" : "Cadastrar"}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setMode(mode === "login" ? "cadastro" : "login")}
            style={{ marginTop: 18, alignSelf: "center" }}
          >
            <Text style={styles.switchText}>
              {mode === "login" ? "Não tenho conta — Cadastrar" : "Já tenho conta — Fazer login"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const Stack = createStackNavigator();
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: "#7b0000" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" }
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Início" }} />
        <Stack.Screen name="Acesso" component={AcessoScreen} options={{ title: "Acesso" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ================= ESTILOS =================
const styles = StyleSheet.create({
  homeWrap: { flex: 1, backgroundColor: "#7b0000" },
  redTop: { position: "absolute", top: 0, left: 0, right: 0, height: "60%", backgroundColor: "#9c0000" },
  redBottom: { position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", backgroundColor: "#2b0000", borderTopLeftRadius: 40, borderTopRightRadius: 40 },
  homeContent: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  pixelTitle: {
    fontSize: 36,
    fontWeight: "900",
    color: "#fff",
    textAlign: "center",
    textShadowColor: "#000",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0
  },
  logo: { width: 160, height: 160, marginVertical: 24, resizeMode: "contain" },
  btnPrimary: {
    width: "85%",
    backgroundColor: "#b30000",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
    elevation: 2
  },
  btnPrimaryText: { color: "#fff", fontSize: 18, fontWeight: "700" },
  btnGhost: {
    width: "85%",
    backgroundColor: "transparent",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
    borderWidth: 2,
    borderColor: "#b30000"
  },
  btnGhostText: { color: "#fff", fontSize: 18, fontWeight: "700" },
  accessWrap: { flexGrow: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  label: { fontSize: 16, marginBottom: 6, marginTop: 10, color: "#222" },
  input: {
    width: "100%",
    backgroundColor: "#eee",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12
  },
  forgot: { alignSelf: "flex-end", marginTop: 8, color: "#7b0000" },
  switchText: { color: "#7b0000", fontWeight: "600" }
});
