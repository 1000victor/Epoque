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
    <LinearGradient
      colors={["#a32540", "#ff00f7", "#5747ec"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={{ flex: 1 }}
    >
      <LinearGradient
        colors={["#ffffff00", "#1a0036"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0.6 }}
        style={{ flex: 1 }}
      >
        <View style={styles.container}>
          <Text
            style={[styles.header, { fontWeight: "bold", marginBottom: 12 }]}
          >
            Époque
          </Text>
          <Text style={[styles.header, { fontSize: 20, fontStyle: "italic" }]}>
            Episodic memories are saved here
          </Text>

          {/* Email Input */}
          <TextInput
            style={styles.input}
            placeholder="Email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            placeholderTextColor="#787878"
          />

          {/* Password Input */}
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry={true} // hides text for security (dots/asterisks)
            value={password}
            onChangeText={setPassword}
            placeholderTextColor="#787878"
          />

          {/* Action Buttons */}

          <View style={styles.buttonContainer}>
            {/* <Button title="Sign In" onPress={handleSignIn} color="white" /> */}
            <Pressable onPress={handleSignIn}>
              <Text
                style={[
                  {
                    color: "white",
                    textAlign: "center",
                    padding: 7,
                    fontWeight: "bold",
                  },
                ]}
              >
                Sign In
              </Text>
            </Pressable>
          </View>

          <View style={styles.signUpContainer}>
            <Text style={styles.signUp}>Don't have an account?</Text>
            <Pressable onPress={handleSignUp}>
              <Text
                style={[
                  {
                    color: "white",
                    textAlign: "center",
                    padding: 7,
                    fontWeight: "bold",
                  },
                ]}
              >
                Register an account
              </Text>
            </Pressable>
          </View>
        </View>
      </LinearGradient>
    </LinearGradient>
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
    height: 30,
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
});
