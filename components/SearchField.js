import { StyleSheet, TextInput, View } from "react-native";

export default function SearchField({ value, onChangeText }) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Tìm kiếm thông tin..."
        placeholderTextColor="#888"
        value={value}
        onChangeText={onChangeText}
        accessibilityRole="search"
        accessibilityLabel="Ô tìm kiếm thông tin"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: 12,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: "#F9F9F9",
  },
});
