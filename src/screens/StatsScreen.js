import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import FirebaseService from "../services/firebaseService";

const StatsScreen = () => {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = FirebaseService.getSlots((data) => {
      setSlots(data);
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

  const totalSlots = slots.length;
  const occupiedSlots = slots.filter((s) => s.occupied).length;
  const availableSlots = totalSlots - occupiedSlots;
  const occupancyRate =
    totalSlots > 0 ? (occupiedSlots / totalSlots) * 100 : 0;

  const progress = totalSlots > 0 ? occupiedSlots / totalSlots : 0;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Tổng quan hiện tại</Text>

      <View style={styles.row}>
        <StatCard title="Tổng số chỗ" value={totalSlots} color="#2196F3" />
        <StatCard title="Đang trống" value={availableSlots} color="#2ecc71" />
      </View>

      <View style={styles.row}>
        <StatCard title="Đã có xe" value={occupiedSlots} color="#ff4d4f" />
        <StatCard
          title="Tỉ lệ lấp đầy"
          value={`${occupancyRate.toFixed(1)}%`}
          color="#f39c12"
        />
      </View>

      {/* 🔥 Fake circular chart */}
      <View style={styles.chartBox}>
        <Text style={styles.chartTitle}>Biểu đồ lấp đầy</Text>

        <View style={styles.circleWrapper}>
          <View
            style={[
              styles.circle,
              {
                borderColor: occupancyRate > 80 ? "#ff4d4f" : "#2196F3",
              },
            ]}
          />
          <Text style={styles.percentText}>
            {Math.floor(occupancyRate)}%
          </Text>
        </View>

        <Text style={styles.note}>
          Bãi xe đang hoạt động ổn định
        </Text>
      </View>
    </ScrollView>
  );
};

export default StatsScreen;

/* 🔥 Stat Card Component */
const StatCard = ({ title, value, color }) => (
  <View style={styles.card}>
    <Text style={[styles.value, { color }]}>{value}</Text>
    <Text style={styles.title}>{title}</Text>
  </View>
);

/* 🔥 Styles */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 16,
  },
  header: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    marginBottom: 12,
    gap: 10,
  },
  card: {
    flex: 1,
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
  },
  value: {
    fontSize: 22,
    fontWeight: "bold",
  },
  title: {
    color: "#777",
    fontSize: 12,
  },
  chartBox: {
    marginTop: 30,
    backgroundColor: "white",
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
  },
  chartTitle: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 20,
  },
  circleWrapper: {
    width: 150,
    height: 150,
    justifyContent: "center",
    alignItems: "center",
  },
  circle: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 12,
    borderColor: "#2196F3",
  },
  percentText: {
    fontSize: 26,
    fontWeight: "bold",
  },
  note: {
    marginTop: 20,
    color: "#888",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});