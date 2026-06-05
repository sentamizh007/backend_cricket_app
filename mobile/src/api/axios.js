import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// In Expo, localhost points to the emulator device. We need to use our machine's IP address.
// You should update this to your local Wi-Fi IP address or use 10.0.2.2 for Android Emulator.
const BASE_URL = 'http://10.0.2.2:5000/api'; // Android Emulator alias for localhost
// const BASE_URL = 'http://localhost:5000/api'; // iOS Simulator
// const BASE_URL = 'http://192.168.1.XX:5000/api'; // Physical device

const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export { BASE_URL };
export default api;
