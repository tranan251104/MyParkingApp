import axios from "axios";

const BASE_URL = "http://192.168.1.145:8080/api/parking";

const ApiService = {
  // 🔥 Lấy danh sách slot
  getSlots: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/slots/detail`);
      return response.data?.data || [];
    } catch (error) {
      throw new Error("Không thể tải danh sách ô đỗ");
    }
  },

  // 🔥 CHECK-IN
  checkIn: async (slotId, plate) => {
    try {
      const response = await axios.get(
        `${BASE_URL}/checkin?slotId=${slotId}&plate=${plate}`
      );

      const result = response.data;

      if (response.status !== 200 || result.success === false) {
        throw new Error(result.message || "Check-in thất bại");
      }
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // 🔥 CHECK-OUT
  checkOut: async (slotId) => {
    try {
      const response = await axios.get(
        `${BASE_URL}/checkout?slotId=${slotId}`
      );

      const result = response.data;

      if (response.status === 200 && result.success === true) {
        return result.data;
      } else {
        throw new Error(result.message || "Lỗi thanh toán");
      }
    } catch (error) {
      throw new Error(error.message);
    }
  },
};

export default ApiService;