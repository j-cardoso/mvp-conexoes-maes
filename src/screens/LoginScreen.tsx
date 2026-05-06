import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";

type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Profile: undefined;
  Matchs: undefined;
};

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleGoogle = () => {};
  const handleApple = () => {};
  const handleEmail = () => {
    navigation.navigate("Register");
  };

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logoIcon}>👐🏻</Text>
        <Text style={styles.title}>MãeConecta</Text>
        <Text style={styles.subtitle}>
          Conectando mães por proximidade e interesses.
        </Text>
      </View>
      <TouchableOpacity style={styles.socialButton} onPress={handleGoogle}>
        <Text style={styles.socialIcon}>🌐</Text>
        <Text style={styles.socialText}>Entrar com Google</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.socialButton} onPress={handleApple}>
        <Text style={styles.socialIcon}>🍏</Text>
        <Text style={styles.socialText}>Entrar com Apple</Text>
      </TouchableOpacity>
      <View style={styles.dividerRow}>
        <View style={styles.divider} />
        <Text style={styles.dividerText}>ou</Text>
        <View style={styles.divider} />
      </View>
      <TextInput
        style={styles.input}
        placeholder="Digite seu e-mail"
        placeholderTextColor="#7c7e85"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        textContentType="emailAddress"
      />
      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: email ? "#4CAF50" : "#e0e0e0" },
        ]}
        onPress={handleEmail}
        disabled={!email}
      >
        <Text
          style={[
            styles.buttonTextDisabled,
            { color: email ? "white" : "#7c7e85" },
          ]}
        >
          Continuar com E-mail
        </Text>
      </TouchableOpacity>
      <Text style={styles.terms}>
        Ao continuar, você concorda com nossos{" "}
        <Text style={{ fontWeight: "bold", color: "#181d23" }}>
          Termos de Serviço
        </Text>{" "}
        e{" "}
        <Text style={{ fontWeight: "bold", color: "#181d23" }}>
          Política de Privacidade
        </Text>
        .
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    paddingTop: 50,
    paddingBottom: 50,
  },
  logoContainer: {
    marginBottom: 32,
  },
  logoIcon: {
    fontSize: 60,
    textAlign: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#181d23",
    marginBottom: 8,
    fontFamily: Platform.OS === "ios" ? "serif" : undefined,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 18,
    color: "#7c7e85",
    marginBottom: 24,
    textAlign: "center",
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginBottom: 16,
    width: 340,
    shadowColor: "#e5e3d8",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  socialIcon: {
    fontSize: 22,
    marginRight: 12,
    color: "#232733",
    width: 28,
    textAlign: "center",
  },
  socialText: {
    fontSize: 18,
    color: "#232733",
    fontWeight: "500",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 18,
    width: 340,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#e5e3d8",
  },
  dividerText: {
    marginHorizontal: 12,
    color: "#a0a0a0",
    fontWeight: "500",
    fontSize: 16,
  },
  input: {
    width: 340,
    height: 56,
    borderColor: "#e5e3d8",
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 18,
    marginBottom: 18,
    fontSize: 18,
    backgroundColor: "#fff",
    color: "#7c7e85",
  },
  button: {
    width: 340,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 0,
    marginBottom: 18,
    shadowColor: "#f5f3ea",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 2,
  },
  buttonTextDisabled: {
    color: "black",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    opacity: 0.8,
  },
  terms: {
    color: "#7c7e85",
    fontSize: 15,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 8,
  },
});
