import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useNavigation, NavigationProp } from "@react-navigation/native";

// Defina o tipo das rotas principais
export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Profile: undefined;
  Matchs: undefined;
  Settings: undefined;
};

interface TabBarProps {
  active: "home" | "chat" | "profile";
}

export default function TabBar({ active }: TabBarProps) {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  return (
    <View style={styles.tabBar}>
      <TouchableOpacity
        style={styles.tabBarItem}
        onPress={() => navigation.navigate("Matchs")}
      >
        <Ionicons
          name="home"
          size={28}
          color={active === "home" ? "#e57373" : "#b0b0b0"}
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={
          styles.tabBarItem
        } /* onPress={() => navigation.navigate('Chat')} */
      >
        <MaterialIcons
          name="chat-bubble-outline"
          size={28}
          color={active === "chat" ? "#e57373" : "#b0b0b0"}
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.tabBarItem}
        onPress={() => navigation.navigate("Profile")}
      >
        <Ionicons
          name="person"
          size={28}
          color={active === "profile" ? "#e57373" : "#b0b0b0"}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#fcfaf4",
    paddingVertical: 10,
    paddingBottom: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  tabBarItem: {
    flex: 1,
    alignItems: "center",
  },
});
