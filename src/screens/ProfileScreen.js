import { View, Image, Text, Pressable, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import styles from "../styles";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import { firebase_auth } from "../firebaseConfig";
import * as SQLite from "expo-sqlite";
import { LinearGradient } from "expo-linear-gradient";

export default function ProfileScreen({ navigation }) {
  const [profilePic, setProfilePic] = useState(null);
  const [memory, setMemory] = useState(null);
  const cornerColor = getTimeGradient();

  function getTimeGradient() {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 10) {
      return "#D98A55";
    } else if (hour >= 10 && hour < 16) {
      return "#426DCC";
    } else if (hour >= 16 && hour < 20) {
      return "#C45B68";
    } else {
      return "#6551B8";
    }
  }
  // Load stored data on mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const savedPic = await AsyncStorage.getItem("profilePic");
        setProfilePic(savedPic);

        // Pick one event which astleast has one iage
        const db = await SQLite.openDatabaseAsync("events.db");
        const randomImages = await db.getAllAsync(
          "SELECT dateString FROM images ORDER BY RANDOM()",
        );
        if (randomImages.length === 0) return;
        const dateStrings = randomImages.map((row) => row.dateString);
        const entries = await AsyncStorage.multiGet(dateStrings);
        for (const [dateString, savedText] of entries) {
          const textData = JSON.parse(savedText);
          if (
            textData.title?.trim().length > 0 ||
            textData.notes?.trim().length > 0
          ) {
            setMemory({
              dateString,
              title: textData.title ?? "",
              notes: textData.notes ?? "",
            });
            break;
          }
        }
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
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "65%",
        }}
      >
        <LinearGradient
          colors={[
            `${cornerColor}CC`,
            `${cornerColor}88`,
            `${cornerColor}33`,
            "rgba(8, 0, 25, 0)",
          ]}
          locations={[0, 0.2, 0.4, 0.65]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </View>
      {/* mainly not to get the style.js so margin stays consistent on the profile page */}
      <View
        style={[
          styles.container,
          {
            gap: 3,
            justifyContent: "flex-start",
            backgroundColor: "transparent",
          },
        ]}
      >
        {/* Profile picture */}
        <View
          style={{
            width: 160,
            height: 160,
            borderRadius: 80,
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
            style={({ pressed }) => [
              {
                backgroundColor: "rgba(0, 0, 0, 0.60)",
                borderRadius: 20,
                padding: 16,
                gap: 10,
              },
              pressed && { backgroundColor: "#341293" },
            ]}
          >
            <Text
              style={{
                fontWeight: "bold",
                color: "#C9B8FF",
                fontSize: 24,
                letterSpacing: 1.6,
                padding: 0,
              }}
            >
              MEMORY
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
