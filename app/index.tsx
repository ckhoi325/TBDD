import React, { useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, View } from "react-native";

import ActionButton from "../components/ActionButton";
import Header from "../components/Header";
import InfoCard from "../components/InfoCard";
import SearchField from "../components/SearchField";
import UserProfile from "../components/UserProfile";

export default function HomeScreen() {
  const [searchText, setSearchText] = useState("");
  const [buttonStatus, setButtonStatus] = useState("normal");

  const handlePress = () => {
    if (buttonStatus !== "normal") return;

    setButtonStatus("loading");

    setTimeout(() => {
      setButtonStatus("saved");
    }, 3000);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.phoneFrame}>
          <Header />
          <View style={styles.bodyContent}>
            <UserProfile />
            <SearchField value={searchText} onChangeText={setSearchText} />
            <InfoCard />
            <ActionButton onPress={handlePress} type={buttonStatus} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContainer: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  phoneFrame: {
    width: "100%",
    maxWidth: 380,
    borderWidth: 2,
    borderColor: "#333",
    borderRadius: 24,
    backgroundColor: "#fff",
    overflow: "hidden",
    paddingBottom: 20,
  },
  bodyContent: {
    padding: 16,
  },
});
