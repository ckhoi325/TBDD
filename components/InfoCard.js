import { StyleSheet, Text, View } from "react-native";

export default function InfoCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Thông tin sinh viên</Text>
      <Text style={styles.cardText}>Email: khoi@sv.edu.vn</Text>
      <Text style={styles.cardText}>Lớp: CNTT-K24</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    padding: 16,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: "#F5F5F5",
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },
  cardText: {
    fontSize: 14,
    color: "#555",
    marginBottom: 4,
  },
});
