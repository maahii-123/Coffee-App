import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Welcome() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Coffee App ☕</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => router.push("/auth/RegisterScreen")}
      >
        <Text style={styles.btnText}>Register</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.outlineBtn}
        onPress={() => router.push("/auth/login")}
      >
        <Text style={styles.outlineText}>Sign In</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#5A3E2B",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 40,
  },
  btn: {
    width: 250,
    height: 55,
    backgroundColor: "#CE9760",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  btnText: {
    color: "#543A20",
    fontSize: 18,
    fontWeight: "700",
  },
  outlineBtn: {
    width: 250,
    height: 55,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#CE9760",
    justifyContent: "center",
    alignItems: "center",
  },
  outlineText: {
    color: "#CE9760",
    fontSize: 18,
    fontWeight: "700",
  },
});
