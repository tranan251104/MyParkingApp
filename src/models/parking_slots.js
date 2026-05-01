class ParkingSlot {
    constructor(id, occupied) {
      this.id = id;
      this.occupied = occupied;
    }
  
    /**
     * Dùng cho dữ liệu từ Firebase Realtime Database
     * Tương đương: factory ParkingSlot.fromMap(String key, dynamic value)
     */
    static fromMap(key, value) {
      let isOccupied = false;
  
      if (value && typeof value === 'object') {
        // Ưu tiên lấy giá trị 'occupied' từ Object/Map
        isOccupied = 
          value.occupied === true || 
          value.occupied === 1 || 
          value.occupied === 'true';
      } else if (typeof value === 'boolean') {
        isOccupied = value;
      } else if (typeof value === 'number') {
        isOccupied = value === 1;
      }
  
      return new ParkingSlot(key.toString(), isOccupied);
    }
  
    /**
     * Dùng cho dữ liệu từ API JSON (Backend Java)
     * Tương đương: factory ParkingSlot.fromJson(Map<String, dynamic> json, [int? index])
     */
    static fromJson(json, index = null) {
      // Xác định ID: Ưu tiên slotId -> id -> index + 1 -> N/A
      const id = 
        json.slotId?.toString() || 
        json.id?.toString() || 
        (index !== null ? (index + 1).toString() : "N/A");
  
      let isOccupied = false;
      if (json.occupied !== undefined && json.occupied !== null) {
        isOccupied = 
          json.occupied === true || 
          json.occupied === 1 || 
          json.occupied.toString() === 'true';
      }
  
      return new ParkingSlot(id, isOccupied);
    }
  }
  
  export default ParkingSlot;