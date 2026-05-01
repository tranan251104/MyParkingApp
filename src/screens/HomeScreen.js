import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity,  StyleSheet, 
  SafeAreaView, 
  StatusBar 
} from 'react-native';

const HomeScreen = ({ navigation }) => {
  
  // Hàm phụ để tạo nút bấm (tương đương _buildMenuButton trong Flutter)
  const MenuButton = ({ title, color, onPress, icon }) => (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.buttonText}>{icon} {title}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.content}>
        <Text style={styles.welcomeText}>Xin chào!</Text>
        <Text style={styles.subText}>Chào mừng bạn đến với hệ thống gửi xe thông minh</Text>
        
        <View style={styles.buttonContainer}>
          <MenuButton
            title="XEM BÃI XE REALTIME"
            color="#2196F3" // Màu Blue giống Flutter
            icon="🚗"
            onPress={() => navigation.navigate('ParkingMap')}
          />

          <View style={{ height: 20 }} />

          <MenuButton
            title="THỐNG KÊ SỬ DỤNG"
            color="#4CAF50" // Màu Green giống Flutter
            icon="📊"
            onPress={() => navigation.navigate('Stats')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
  },
  subText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
    marginBottom: 50,
    marginTop: 10,
  },
  buttonContainer: {
    width: '100%',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 15,
    // Đổ bóng cho Android
    elevation: 5,
    // Đổ bóng cho iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default HomeScreen;