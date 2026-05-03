import { AppRegistry } from 'react-native';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import SplashScreen from './src/screens/SplashScreen';
import HomeScreen from './src/screens/HomeScreen';
import ParkingMapScreen from './src/screens/ParkingMapScreen';
import SlotDetailScreen from './src/screens/SlotDetailScreen';
import StatsScreen from './src/screens/StatsScreen'; // Đảm bảo đã import

const Stack = createStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash"> 
        <Stack.Screen 
          name="Splash" 
          component={SplashScreen} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Trang chủ' }} 
        />
        <Stack.Screen 
          name="ParkingMap" 
          component={ParkingMapScreen} 
          options={{ title: 'Sơ đồ bãi xe' }} 
        />
        <Stack.Screen 
          name="SlotDetail" 
          component={SlotDetailScreen} 
          options={{ title: 'Chi tiết ô đỗ' }} 
        />
        <Stack.Screen
          name="Stats"
          component={StatsScreen}
          options={{ title: 'Thống kê sử dụng' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

AppRegistry.registerComponent('MyParkingApp', () => App);