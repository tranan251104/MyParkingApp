import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import ApiService from "../services/apiService.js";

const SlotDetailScreen = ({ route, navigation }) => {
  const { slot } = route.params;

  const [isProcessing, setIsProcessing] = useState(false);
  const [currentOccupied, setCurrentOccupied] = useState(slot.occupied);
  const [currentTime, setCurrentTime] = useState(Date.now());

  // Cập nhật đồng hồ nhảy giây cho Giờ hiện tại (Giờ ra dự kiến)
  useEffect(() => {
    let interval;
    if (currentOccupied) {
      interval = setInterval(() => {
        setCurrentTime(Date.now());
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [currentOccupied]);

  // 🔥 Hàm định dạng thời gian bền bỉ (xử lý mọi kiểu dữ liệu)
  const formatTime = (timestamp) => {
    if (!timestamp) return "--:--:--";
    
    // Ép kiểu về số để đảm bảo Date() hoạt động đúng
    const timeNum = Number(timestamp);
    const date = new Date(timeNum);
    
    if (isNaN(date.getTime())) return "--:--:--";

    return date.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  };

  const formatDuration = (value) => {
    if (!value) return "0 phút";
    let minutes = typeof value === "number" ? value : (parseInt(value.toString().replace(/\D/g, "")) || 0);
    if (minutes <= 0) return "Dưới 1 phút";
    if (minutes < 60) return `${minutes} phút`;
    const hours = Math.floor(minutes / 60);
    const remaining = minutes % 60;
    return remaining === 0 ? `${hours} giờ` : `${hours} giờ ${remaining} phút`;
  };

  const handleCheckOut = async () => {
    setIsProcessing(true);
    const checkOutTimeAtPress = currentTime;

    try {
      const result = await ApiService.checkOut(slot.id);

      // Thử lấy giờ vào từ nhiều tên phím khác nhau
      const checkInVal = slot.checkInTime || slot.checkinTime || slot.timeIn || slot.check_in;

      Alert.alert(
        "Hóa đơn thanh toán",
        `Vị trí: ${result.slot || slot.id}
Biển số: ${result.plate || slot.plate || "N/A"}
------------------------
Giờ vào: ${formatTime(checkInVal)}
Giờ ra: ${formatTime(checkOutTimeAtPress)}
Tổng thời gian: ${formatDuration(result.durationMinutes)}
------------------------
TỔNG TIỀN: ${result.amount || 0} VNĐ`,
        [
          {
            text: "XÁC NHẬN & MỞ CỔNG",
            onPress: () => {
              setCurrentOccupied(false);
              Alert.alert("Thành công", "Thanh toán thành công!");
              navigation.goBack(); // Logic: Quay lại bản đồ sau khi thanh toán xong
            },
          },
        ]
      );
    } catch (e) {
      Alert.alert("Lỗi", e.toString());
    } finally {
      setIsProcessing(false);
    }
  };

  const themeColor = currentOccupied ? "#ff4d4f" : "#2ecc71";

  // Lấy dữ liệu giờ vào để hiển thị
  const displayCheckIn = slot.checkInTime || slot.checkinTime || slot.timeIn || slot.check_in;

  return (
    <View style={[styles.container, { backgroundColor: currentOccupied ? "#ffecec" : "#eaffea" }]}>
      <Text style={[styles.title, { color: themeColor }]}>
        VỊ TRÍ: {slot.id}
      </Text>

      <Text style={[styles.status, { backgroundColor: themeColor }]}>
        {currentOccupied ? "ĐANG CÓ XE" : "ĐANG TRỐNG"}
      </Text>

      {currentOccupied && (
        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Biển số:</Text>
            <Text style={styles.detailValue}>{slot.plate || "Chưa rõ"}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Giờ vào:</Text>
            <Text style={styles.detailValue}>{formatTime(displayCheckIn)}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Giờ hiện tại (Ra):</Text>
            <Text style={[styles.detailValue, { color: "#ff4d4f" }]}>
              {formatTime(currentTime)}
            </Text>
          </View>
        </View>
      )}

      {currentOccupied ? (
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#ff4d4f" }]}
          onPress={handleCheckOut}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>
              THANH TOÁN & CHO XE RA
            </Text>
          )}
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={[styles.outlineBtn, { borderColor: "#2ecc71" }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={{ color: "#2ecc71", fontWeight: "bold" }}>
            QUAY LẠI BẢN ĐỒ
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SlotDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
  },
  status: {
    color: "white",
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 25,
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 30,
  },
  detailsContainer: {
    backgroundColor: "white",
    width: "100%",
    padding: 20,
    borderRadius: 15,
    marginBottom: 40,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: "#eee",
  },
  detailLabel: {
    fontSize: 16,
    color: "#666",
  },
  detailValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  button: {
    width: "100%",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
  outlineBtn: {
    borderWidth: 2,
    padding: 16,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },
});
