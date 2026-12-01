import { View, Image, Text, Pressable } from "react-native";
import { useState, useEffect } from "react";
import styles from "../styles";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import { firebase_auth } from "../firebaseConfig";
import * as SQLite from "expo-sqlite";

export default function ProfileScreen({ navigation }) {
  const [profilePic, setProfilePic] = useState(null);
  const [memory, setMemory] = useState(null);

  // Load stored data on mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const savedPic = await AsyncStorage.getItem("profilePic");
        setProfilePic(savedPic);

        // Pick one event which astleast has one iage
        const db = await SQLite.openDatabaseAsync("events.db");
        const randomImages = await db.getAllAsync(
          "SELECT dateString FROM images ORDER BY RANDOM() LIMIT 1",
        );
        if (randomImages.length === 0) return;
        const dateString = randomImages[0].dateString;

        const savedText = await AsyncStorage.getItem(`${dateString}`);
        const parsedText = savedText
          ? JSON.parse(savedText)
          : { title: "", notes: "" };
        setMemory({
          dateString: dateString,
          title: parsedText.title,
          notes: parsedText.notes,
        });
      } catch (error) {
        console.error("Failed to load profile data:", error);
      }
    };
    loadProfile();
  }, []);

  // brings up the gallery for profile picture
  const pickProfilePic = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync(true);
    if (!permission.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setProfilePic(uri);
      await AsyncStorage.setItem("profilePic", uri);
    }
  };

  return (
    <SafeAreaView
      edges={["bottom"]}
      style={{ flex: 1, backgroundColor: "#0A0A0A" }}
    >
      {/* mainly not to get the style.js so margin stays consistent on the profile page */}
      <View
        style={[styles.container, { gap: 3, justifyContent: "flex-start" }]}
      >
        {/* Profile picture */}
        <View
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            alignSelf: "center",
            overflow: "hidden",
            borderWidth: 2,
            borderColor: "#ffffff",
            backgroundColor: "#333",
          }}
        >
          {profilePic && (
            <Image source={{ uri: profilePic }} style={styles.image} />
          )}
        </View>
        <Text
          style={{ fontWeight: "bold", color: "#eee", textAlign: "center" }}
        >
          {firebase_auth.currentUser?.email}
        </Text>
        <Pressable
          style={({ pressed }) => [
            styles.buttonContainer,
            { marginTop: 4, marginBottom: 15 },
            pressed && { backgroundColor: "#341293" },
          ]}
          onPress={pickProfilePic}
        >
          <Text
            style={{
              color: "white",
              textAlign: "center",
              padding: 4,
              fontWeight: "bold",
            }}
          >
            Change picture
          </Text>
        </Pressable>

        {/* Random memory */}
        {memory && (
          <Pressable
            onPress={() =>
              navigation.navigate("EditEventScreen", {
                dateString: memory.dateString,
              })
            }
            style={{
              borderWidth: 1,
              borderColor: "white",
              padding: 30,
              borderRadius: 30,
              gap: 6,
            }}
          >
            <Text style={{ fontWeight: "bold", color: "#eeeeee" }}>
              Memory:
            </Text>
            <Text style={{ color: "#eeeeee" }}>
              {new Date(memory.dateString + "T00:00:00").toDateString()}
            </Text>
            <Text style={[styles.eventDayText, { color: "#eee" }]}>
              {memory.title}
            </Text>
            <Text style={{ color: "#bbbbbb" }} numberOfLines={3}>
              {memory.notes}
            </Text>
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
}
