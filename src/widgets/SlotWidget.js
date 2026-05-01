import React from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";

const SlotWidget = ({ slot, onTap }) => {
  return (
    <TouchableOpacity onPress={onTap} style={styles.wrapper}>
      <View
        style={[
          styles.card,
          { backgroundColor: slot.occupied ? "#ff4d4f" : "#2ecc71" },
        ]}
      >
        <Text style={styles.text}>{slot.id}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default SlotWidget;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    margin: 6,
  },
  card: {
    height: 80,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});