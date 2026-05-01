import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import FirebaseService from "../services/firebaseService"; // bạn tự viết tương tự Dart
import { useNavigation } from "@react-navigation/native";

const ParkingMapScreen = () => {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    const unsubscribe = FirebaseService.getSlots((data) => {
      // sort giống Flutter
      const sorted = data.sort((a, b) => {
        const aNum = parseInt(a.id.replace(/\D/g, "")) || 0;
        const bNum = parseInt(b.id.replace(/\D/g, "")) || 0;
        return aNum - bNum;
      });

      setSlots(sorted);
      setLoading(false);
    });

    return () => unsubscribe && unsubscribe();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!slots.length) {
    return (
      <View style={styles.center}>
        <Text>Không có dữ liệu ô đỗ xe</Text>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.slot,
        { backgroundColor: item.occupied ? "#ff4d4f" : "#2ecc71" },
      ]}
      onPress={() => navigation.navigate("SlotDetail", { slot: item })}
    >
      <Text style={styles.slotId}>{item.id.toUpperCase()}</Text>
      <Text style={styles.icon}>
        {item.occupied ? "🚗" : "🔑"}
      </Text>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={slots}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      numColumns={3}
      contentContainerStyle={styles.container}
    />
  );
};

export default ParkingMapScreen;

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  slot: {
    flex: 1,
    margin: 6,
    height: 100,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  slotId: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  icon: {
    color: "white",
    marginTop: 5,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});