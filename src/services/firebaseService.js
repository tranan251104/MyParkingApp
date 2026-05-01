import database from "@react-native-firebase/database";

const FirebaseService = {
  getSlots: (callback) => {
    const ref = database().ref("/");

    const listener = ref.on("value", (snapshot) => {
      const data = snapshot.val();
      console.log("DEBUG FIREBASE DATA:", data);

      if (!data) {
        callback([]);
        return;
      }

      let targetMap = {};

      // 🔥 giống logic Dart của bạn
      if (typeof data === "object") {
        const hasSlotsAtRoot = Object.keys(data).some((k) =>
          k.startsWith("S")
        );

        if (hasSlotsAtRoot) {
          targetMap = data;
        } else {
          // tìm trong node con
          Object.keys(data).forEach((key) => {
            const value = data[key];
            if (
              typeof value === "object" &&
              Object.keys(value).some((k) => k.startsWith("S"))
            ) {
              targetMap = { ...value };
            }
          });
        }
      }

      // 🔥 convert sang list giống ParkingSlot
      const slots = [];

      Object.keys(targetMap).forEach((key) => {
        if (key.startsWith("S")) {
          slots.push({
            id: key,
            ...targetMap[key],
          });
        }
      });

      callback(slots);
    });

    // cleanup listener
    return () => ref.off("value", listener);
  },
};

export default FirebaseService;