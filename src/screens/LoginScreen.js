import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useState } from "react";
import {
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
} from "react-native";
import { firebase_auth } from "../firebaseConfig";
import { LinearGradient } from "expo-linear-gradient";
import { useFonts, Caveat_400Regular } from "@expo-google-fonts/caveat";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [theme, setTheme] = useState("dark");

  const auth = firebase_auth;

  async function handleSignUp() {
    try {
      navigation.navigate("RegisterScreen");
    } catch (error) {
      console.log(error.message);
      alert(error.message);
    }
  }
  /* fonts */
  const [fontsLoaded] = useFonts({
    Caveat: Caveat_400Regular,
  });

  if (!fontsLoaded) {
    return null;
  }

  async function handleSignIn() {
    try {
      const response = await signInWithEmailAndPassword(auth, email, password);

      navigation.navigate("CalendarScreen", {
        user: response.user,
        theme: theme,
      });
    } catch (error) {
      console.log(error.message);
      alert(error.message);
    }
  }

  return (
    <View style={styles.screen}>
      {/* Gradient background for the app*/}
      <View pointerEvents="none" style={styles.gradientBackground}>
        <LinearGradient
          colors={["#8F173B", "#D000D8", "#5142D9"]}
          locations={[0, 0.52, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
        <LinearGradient
          colors={["rgba(8, 0, 25, 0)", "rgba(8, 0, 25, 0.2)", "#080019"]}
          locations={[0, 0.48, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </View>

      {/* Login content */}
      <View style={styles.container}>
        <Text style={[styles.header, { fontWeight: "bold", marginBottom: 12 }]}>
          Époque
        </Text>

        <Text style={[styles.header, { fontSize: 20, fontStyle: "italic" }]}>
          Episodic memories are saved here
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          placeholderTextColor="#787878"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry={true}
          value={password}
          onChangeText={setPassword}
          placeholderTextColor="#787878"
        />

        <View style={styles.buttonContainer}>
          <Pressable onPress={handleSignIn}>
            <Text
              style={{
                color: "white",
                textAlign: "center",
                padding: 7,
                fontWeight: "bold",
              }}
            >
              Sign In
            </Text>
          </Pressable>
        </View>

        <View style={styles.signUpContainer}>
          <Text style={styles.signUp}>Don't have an account?</Text>
          <Pressable onPress={handleSignUp}>
            <Text
              style={{
                color: "white",
                textAlign: "center",
                padding: 7,
                fontWeight: "bold",
              }}
            >
              Register an account
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 16,
    // backgroundColor: "#0F0F0F",
  },
  header: {
    fontSize: 50,
    marginBottom: 24,
    textAlign: "center",
    color: "white",
    fontFamily: "Caveat",
    textShadowColor: "rgba(0, 0, 0)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  input: {
    height: 40,
    marginBottom: 12,
    paddingHorizontal: 8,
    borderRadius: 20,
    backgroundColor: "rgba(0, 0, 0, 0.60)",
    color: "white",
    paddingLeft: 20,
  },
  buttonContainer: {
    marginTop: 15,
    marginBottom: 15,
    padding: 5,
    borderColor: "rgba(105, 105, 105, 0.19)",
    borderWidth: 1,
    color: "white",
    borderRadius: 40,
    backgroundColor: "rgba(105, 105, 105, 0.17)",
    width: 200,
    alignSelf: "center",
  },
  footer: {
    marginTop: 20,
    textAlign: "center",
    color: "#888",
  },
  signUpContainer: {
    textAlign: "center",
    alignSelf: "center",
    top: 120,
  },
  signUp: {
    color: "white",
    textAlign: "center",
    alignSelf: "center",
  },
  screen: {
    flex: 1,
    backgroundColor: "#080019",
  },

  gradientBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "68%",
  },
});
