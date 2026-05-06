import React, { useState } from "react";
import { View, Text, StyleSheet, Switch, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import SliderRN from "@react-native-community/slider";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
export default function SettingsScreen() {
  const [radius, setRadius] = useState(5);
  const [showProfile, setShowProfile] = useState(true);
  type RootStackParamList = {
    Login: undefined;
    Register: undefined;
    Profile: undefined;
    Matchs: undefined;
  };
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const handleLogout = () => {
    // lógica de logout
    navigation.navigate("Login");
  };

  return (
    <View style={styles.container}>
      {/* Botão de voltar */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate("Matchs")}
      >
        <Ionicons name="arrow-back" size={28} color="#232323" />
      </TouchableOpacity>
      <Text style={styles.title}>Configurações</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Raio de busca ({radius} km)</Text>
        <SliderRN
          style={{ width: "100%", height: 40 }}
          minimumValue={1}
          maximumValue={30}
          step={1}
          value={radius}
          onValueChange={setRadius}
          minimumTrackTintColor="#007AFF"
          maximumTrackTintColor="#ccc"
          thumbTintColor="#007AFF"
        />
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.label}>Mostrar meu perfil</Text>
        <Switch
          value={showProfile}
          onValueChange={setShowProfile}
          trackColor={{ false: "#ccc", true: "#007AFF" }}
          thumbColor={showProfile ? "#007AFF" : "#f4f3f4"}
        />
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Sair da conta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingTop: 64,
    paddingBottom: 0,
    justifyContent: "flex-start",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 32,
    color: "#181d23",
    textAlign: "center",
  },
  section: {
    marginBottom: 32,
  },
  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  label: {
    fontSize: 18,
    color: "#232323",
    marginBottom: 8,
  },
  logoutButton: {
    backgroundColor: "#ff3b30",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: "auto",
    marginBottom: 32,
  },
  logoutButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  backButton: {
    position: "absolute",
    top: 40,
    left: 16,
    zIndex: 10,
    backgroundColor: "#f5f5f5",
    borderRadius: 20,
    padding: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
});
