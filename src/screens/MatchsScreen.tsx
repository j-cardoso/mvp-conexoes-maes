import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialIcons, FontAwesome } from "@expo/vector-icons";
import TabBar from "../components/TabBar";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

const MOCK_MOTHERS = [
  {
    name: "Ana",
    age: 30,
    child: "1 ano e 3 meses",
    distance: "3 km de você",
    tags: ["Yoga", "Mãe Solo", "Rotinas"],
    // profileImage: 'url',
  },
  {
    name: "Beatriz",
    age: 28,
    child: "2 anos",
    distance: "1 km de você",
    tags: ["Cozinha", "Leitura", "Trabalho"],
  },
  {
    name: "Carla",
    age: 35,
    child: "6 meses",
    distance: "5 km de você",
    tags: ["Caminhada", "Mãe Solo", "Música"],
  },
  {
    name: "Daniela",
    age: 32,
    child: "3 anos",
    distance: "2 km de você",
    tags: ["Rotinas", "Yoga", "Café"],
  },
];

type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Profile: undefined;
  Matchs: undefined;
  Settings: undefined;
};

export default function MatchsScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [index, setIndex] = useState(0);
  const [matches, setMatches] = useState([]); // para guardar matches se quiser
  type RootStackParamList = {
    Login: undefined;
    Register: undefined;
    Profile: undefined;
    Matchs: undefined;
    Settings: undefined;
  };

  const current = MOCK_MOTHERS[index];

  const handleNope = () => {
    if (index < MOCK_MOTHERS.length - 1) setIndex(index + 1);
  };

  const handleLike = () => {
    setMatches([...matches, current] as any);
    if (index < MOCK_MOTHERS.length - 1) setIndex(index + 1);
  };

  const goToSettings = () => {
    navigation.navigate("Settings");
  };

  const goToProfile = () => {
    navigation.navigate("Profile");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Topo */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MãeConecta</Text>
        <TouchableOpacity onPress={goToSettings}>
          <Ionicons name="settings-sharp" size={28} color="#232323" />
        </TouchableOpacity>
      </View>

      {/* Card */}
      <View style={styles.cardContainer}>
        {current ? (
          <View style={styles.card}>
            {/* <Image source={{ uri: current.profileImage }} style={styles.cardImage} /> */}
            <View style={styles.cardImageMock} />
            <View style={styles.cardInfoOverlay}>
              <Text style={styles.cardName}>Mãe {current.name}</Text>
              <Text style={styles.cardDetails}>
                <Text style={styles.cardDetailsBold}>
                  {current.name}, {current.age}
                </Text>
              </Text>
              <Text style={styles.cardDetails}>Filho(a): {current.child}</Text>
              <View style={styles.cardRow}>
                <Ionicons
                  name="location-sharp"
                  size={16}
                  color="#fff"
                  style={{ marginRight: 4 }}
                />
                <Text style={styles.cardDistance}>{current.distance}</Text>
              </View>
              <View style={styles.tagsRow}>
                {current.tags.map((tag) => (
                  <View key={tag} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.card}>
            <View
              style={[
                styles.cardImageMock,
                {
                  backgroundColor: "#eee",
                  justifyContent: "center",
                  alignItems: "center",
                },
              ]}
            >
              <Text style={{ color: "#aaa", fontSize: 22 }}>
                Acabaram os perfis!
              </Text>
            </View>
          </View>
        )}
      </View>

      {/* Rodapé */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerButton} onPress={handleNope}>
          <FontAwesome name="times" size={32} color="#b0b0b0" />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.footerButton, styles.footerButtonMain]}
          onPress={handleLike}
        >
          <FontAwesome name="heart" size={32} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Barra de navegação */}
      <TabBar active="home" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fcfaf4",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: "#fcfaf4",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#181d23",
  },
  cardContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: 340,
    height: 420,
    borderRadius: 24,
    backgroundColor: "#cbe3fa",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 4,
    overflow: "hidden",
    marginBottom: 16,
  },
  cardImageMock: {
    flex: 1,
    backgroundColor: "#b3d8f6",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  cardInfoOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 24,
    backgroundColor: "rgba(34, 40, 49, 0.55)",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  cardName: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#f5f5f5",
    marginBottom: 8,
    textAlign: "center",
  },
  cardDetails: {
    color: "#fff",
    fontSize: 20,
    marginBottom: 2,
    textAlign: "left",
  },
  cardDetailsBold: {
    fontWeight: "bold",
    color: "#fff",
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  cardDistance: {
    color: "#fff",
    fontSize: 16,
  },
  tagsRow: {
    flexDirection: "row",
    marginTop: 8,
    flexWrap: "wrap",
  },
  tag: {
    backgroundColor: "#5a5e66",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 6,
  },
  tagText: {
    color: "#fff",
    fontSize: 15,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginBottom: 55,
    marginTop: 8,
  },
  footerButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#b0b0b0",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  footerButtonMain: {
    backgroundColor: "#f5e9d7",
    borderWidth: 2,
    borderColor: "#fff",
    width: 80,
    height: 80,
    borderRadius: 40,
    marginHorizontal: 12,
    shadowColor: "#f5e9d7",
    elevation: 4,
  },
  // ...
});
