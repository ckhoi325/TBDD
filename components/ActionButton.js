import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

export default function ActionButton({ onPress, type = "normal" }) {
  const isDisabled =
    type === "disabled" || type === "loading" || type === "saved";

  return (
    <Pressable
      style={[
        styles.button,
        type === "pressed" && styles.buttonPressed,
        type === "loading" && styles.buttonLoading,
        (type === "disabled" || type === "saved") && styles.buttonDisabled,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel="Lưu hồ sơ"
      accessibilityState={{ disabled: isDisabled }}
    >
      <Text
        style={[
          styles.buttonText,
          (type === "disabled" || type === "saved") && styles.textDisabled,
        ]}
      >
        {type === "saved"
          ? "ĐÃ LƯU THÀNH CÔNG"
          : type === "loading"
            ? "ĐANG LƯU..."
            : type === "disabled"
              ? "VÔ HIỆU"
              : "LƯU HỒ SƠ"}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: 48,
    backgroundColor: "#0D47A1",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    marginVertical: 6,
  },
  buttonPressed: {
    backgroundColor: "#002171",
  },
  buttonLoading: {
    backgroundColor: "#42A5F5",
  },
  buttonDisabled: {
    backgroundColor: "#D1D5DB",
    opacity: 0.8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  textDisabled: {
    color: "#6B7280",
  },
});
