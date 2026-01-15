import { router } from "expo-router";
import {
  Dimensions,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function LoginScreen() {
  const handleLogin = () => {
    const success = true;
    if (success) {
      router.replace("/tabs");
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/images/c8.png")}
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.overlay} />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.logoBox} />

        <Text style={styles.title}>Welcome to Login</Text>

        <View style={styles.inputBox}>
          <TextInput
            placeholder="E-mail Address"
            placeholderTextColor="#828282"
            style={styles.input}
          />
        </View>

        <View style={styles.inputBox}>
          <TextInput
            placeholder="Password"
            placeholderTextColor="#828282"
            secureTextEntry
            style={styles.input}
          />
        </View>

        <Text style={styles.forgot}>Forgot Password?</Text>

        <TouchableOpacity style={styles.signInBtn} onPress={handleLogin}>
          <Text style={styles.signInText}>Sign in</Text>
        </TouchableOpacity>

        <Text style={styles.orText}>Or Login with</Text>

        <View style={styles.socialRow}>
          <View style={styles.socialBtn} />
          <View style={styles.socialBtn} />
          <View style={styles.socialBtn} />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Don’t have an account?{" "}
            <Text
              style={styles.register}
              onPress={() => router.push("/auth/RegisterScreen")}
            >
              Register
            </Text>
          </Text>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  container: {
    paddingTop: 80,
    paddingBottom: 40,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  logoBox: {
    width: 54,
    height: 44,
    backgroundColor: "#DD9854",
    borderRadius: 6,
    marginBottom: 30,
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 30,
  },
  inputBox: {
    width: width - 40, // full width with some margin
    height: 59,
    backgroundColor: "rgba(22,24,28,0.7)",
    borderRadius: 10,
    justifyContent: "center",
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  input: {
    color: "#fff",
    fontSize: 14,
  },
  forgot: {
    alignSelf: "flex-end",
    color: "#CE9760",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 20,
  },
  signInBtn: {
    width: width - 40,
    height: 63,
    backgroundColor: "#CE9760",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  signInText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#543A20",
  },
  orText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginVertical: 15,
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: width - 40,
    marginBottom: 40,
  },
  socialBtn: {
    width: (width - 60) / 3,
    height: 64,
    backgroundColor: "rgba(16,18,21,0.7)",
    borderRadius: 10,
  },
  footer: {
    alignSelf: "center",
  },
  footerText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "600",
  },
  register: {
    color: "#CE9760",
    fontWeight: "700",
  },
});
