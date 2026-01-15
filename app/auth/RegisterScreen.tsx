import { router } from "expo-router";
import React from "react";
import {
    Dimensions,
    ImageBackground,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const { width, height } = Dimensions.get("window");

export default function RegisterScreen() {
  const handleRegister = () => {
    const success = true;
    if (success) {
      router.replace("/tabs"); 
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../../assets/images/c8.png")}
        style={styles.background}
        resizeMode="cover"
      >

        <View style={styles.overlay} />

        <View style={styles.logo} />

        <Text style={styles.title}>Register your Account</Text>

        <View style={[styles.inputBox, { top: 220 }]}>
          <TextInput
            placeholder="Full Name"
            placeholderTextColor="#828282"
            style={styles.input}
          />
        </View>

        <View style={[styles.inputBox, { top: 287 }]}>
          <TextInput
            placeholder="E-mail Address"
            placeholderTextColor="#828282"
            style={styles.input}
          />
        </View>

        <View style={[styles.inputBox, { top: 356 }]}>
          <TextInput
            placeholder="Password"
            secureTextEntry
            placeholderTextColor="#828282"
            style={styles.input}
          />
        </View>

        <View style={[styles.inputBox, { top: 424 }]}>
          <TextInput
            placeholder="Confirm Password"
            secureTextEntry
            placeholderTextColor="#828282"
            style={styles.input}
          />
        </View>

        <TouchableOpacity style={styles.registerBtn} onPress={handleRegister}>
          <Text style={styles.registerText}>Register</Text>
        </TouchableOpacity>

        <Text style={styles.orText}>Or Register with</Text>

        <View style={styles.socialRow}>
          <View style={styles.socialBtn} />
          <View style={styles.socialBtn} />
          <View style={styles.socialBtn} />
        </View>

        <Text style={styles.footerText}>
          Already have an account?{" "}
          <Text
            style={styles.loginText}
            onPress={() => router.replace("/auth/login")} // Navigate to login
          >
            Login
          </Text>
        </Text>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#5A3E2B" },
  background: { width: width, height: height },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.5)" },
  logo: { width: 54, height: 44, backgroundColor: "#DD9854", alignSelf: "center", marginTop: 90, borderRadius: 6 },
  title: { color: "#fff", fontSize: 24, fontWeight: "600", textAlign: "center", marginTop: 20 },
  inputBox: { position: "absolute", left: 20, width: width - 40, height: 59, backgroundColor: "rgba(21,24,28,0.7)", borderRadius: 10, justifyContent: "center", paddingHorizontal: 15 },
  input: { color: "#fff", fontSize: 14 },
  registerBtn: { position: "absolute", top: 512, left: 20, width: width - 40, height: 63, backgroundColor: "#CE9760", borderRadius: 10, justifyContent: "center", alignItems: "center" },
  registerText: { color: "#543A20", fontSize: 20, fontWeight: "700" },
  orText: { position: "absolute", top: 608, alignSelf: "center", color: "#fff", fontSize: 16, fontWeight: "600" },
  socialRow: { position: "absolute", top: 660, flexDirection: "row", justifyContent: "space-between", width: width - 40, alignSelf: "center" },
  socialBtn: { width: 98, height: 64, backgroundColor: "rgba(16,18,21,0.7)", borderRadius: 10 },
  footerText: { position: "absolute", bottom: 40, alignSelf: "center", color: "#fff", fontSize: 16, fontWeight: "600" },
  loginText: { color: "#CE9760", fontWeight: "700" },
});
