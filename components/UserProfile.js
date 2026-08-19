import { Image, StyleSheet, Text, View } from "react-native";

export default function UserProfile() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: "https://via.placeholder.com/60" }}
        style={styles.avatar}
      />
      <View style={styles.info}>
        <Text style={styles.name}>Chu Anh Khoi</Text>
        <Text style={styles.subText}>Mã SV: 23636941</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginVertical: 12,
    backgroundColor: "#fff",
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30, // Bo tròn thành hình tròn hoàn hảo
    borderWidth: 1,
    borderColor: "#1E88E5",
    backgroundColor: "#E3F2FD",
  },
  info: {
    marginLeft: 16,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  subText: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
});
