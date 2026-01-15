import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>

  
      <View style={styles.statusBar}>
        <Text style={styles.time}>10:05 AM</Text>
        <View style={styles.statusIcons}>
          <Ionicons name="cellular" size={14} color="#fff" />
          <Ionicons name="wifi" size={14} color="#fff" />
          <Ionicons name="battery-full" size={14} color="#fff" />
        </View>
      </View>

      <View style={styles.header}>
        <Ionicons name="arrow-back" size={22} color="#CE9760" />
        <Text style={styles.headerTitle}>Profile</Text>
        <Ionicons name="notifications-outline" size={22} color="#fff" />
      </View>

      <View style={styles.profileSection}>
        <Image
          source={require("../../assets/images/Avatar.png")}
          style={styles.avatar}
        />
        <View style={styles.editIcon}>
          <Ionicons name="pencil" size={14} color="#fff" />
        </View>
        <Text style={styles.userName}>Shahzaib R.</Text>
      </View>

      <View style={styles.menu}>

        <MenuItem icon="person-outline" label="Your Profile" />
        <MenuItem icon="bag-outline" label="My Orders" />
        <MenuItem icon="settings-outline" label="Setting" />
        <MenuItem icon="shield-checkmark-outline" label="Privacy Policy" />
        <MenuItem icon="people-outline" label="Invite Friend" />
        <MenuItem icon="log-out-outline" label="Logout" />

      </View>
    </View>
  );
}

function MenuItem({ icon, label }: any) {
  return (
    <TouchableOpacity style={styles.menuItem}>
      <View style={styles.menuIcon}>
        <Ionicons name={icon} size={22} color="#fff" />
      </View>
      <Text style={styles.menuText}>{label}</Text>
      <Ionicons name="chevron-forward" size={20} color="#CE9760" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#543A20",
    paddingHorizontal: 20,
  },

  statusBar: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  time: {
    color: "#fff",
    fontSize: 11,
  },
  statusIcons: {
    flexDirection: "row",
    gap: 6,
  },

  header: {
    marginTop: 25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },

  profileSection: {
    alignItems: "center",
    marginTop: 30,
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
  },
  editIcon: {
    position: "absolute",
    right: 120,
    bottom: 30,
    backgroundColor: "#CE9760",
    padding: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#fff",
  },
  userName: {
    marginTop: 12,
    fontSize: 22,
    color: "#fff",
    fontWeight: "600",
  },

  menu: {
    marginTop: 40,
    gap: 18,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuIcon: {
    width: 49,
    height: 49,
    borderRadius: 25,
    backgroundColor: "#CE9760",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 20,
  },
  menuText: {
    flex: 1,
    color: "#fff",
    fontSize: 18,
    fontWeight: "500",
  },
});
