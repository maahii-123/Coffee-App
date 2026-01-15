import {
    ImageBackground,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../../assets/images/c7.png")}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.overlay} />

        <View style={styles.indicatorContainer}>
          <View style={styles.indicatorSmall}>
            <View style={styles.indicatorDot} />
            <View style={styles.indicatorDot} />
          </View>
          <View style={styles.indicatorActive} />
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>Unlock bean secrets</Text>
          <Text style={styles.subtitle}>
            Lorem ipsum dolor sit amet consectetur. Vestibulum eget blandit
            mattis
          </Text>
        </View>

        <TouchableOpacity style={styles.registerBtn}>
          <Text style={styles.registerText}>Register</Text>
        </TouchableOpacity>

        
        <TouchableOpacity style={styles.signInBtn}>
          <Text style={styles.signInText}>Sign in</Text>
        </TouchableOpacity>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#5A3E2B",
  },

  background: {
    flex: 1,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  indicatorContainer: {
    marginTop: 60,
    marginLeft: 40,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  indicatorSmall: {
    flexDirection: "row",
    gap: 4,
  },

  indicatorDot: {
    width: 12,
    height: 3,
    backgroundColor: "#D9D9D9",
    borderRadius: 2,
  },

  indicatorActive: {
    width: 25,
    height: 3,
    backgroundColor: "#CE9760",
    borderRadius: 2,
  },

  content: {
    alignItems: "center",
    marginTop: 120,
    paddingHorizontal: 38,
  },

  title: {
    fontSize: 36,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
    lineHeight: 37,
  },

  subtitle: {
    marginTop: 16,
    fontSize: 14,
    color: "#CE9760",
    textAlign: "center",
    lineHeight: 22,
  },

  registerBtn: {
    backgroundColor: "#CE9760",
    marginHorizontal: 20,
    height: 63,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  registerText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#543A20",
  },

  signInBtn: {
    marginHorizontal: 20,
    height: 63,
    borderRadius: 10,
    borderWidth: 3,
    borderColor: "#CE9760",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },

  signInText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#CE9760",
  },
});
