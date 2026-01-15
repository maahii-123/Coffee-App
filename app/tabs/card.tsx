
import { useLocalSearchParams } from "expo-router";
import React from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function CardPage() {
  const { name, desc, price, image } = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Cart</Text>
        </View>

        <Text style={styles.title}>My Order</Text>
        <Text style={styles.subtitle}>
          You have <Text style={styles.highlight}>3 items</Text> in your cart
        </Text>

        <View style={styles.card}>
          <Image
            source={require("../../assets/images/c1.png")}
            style={styles.image}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.itemName}>Robusta</Text>
            <Text style={styles.itemDesc}>With Milk</Text>
            <Text style={styles.price}>$20</Text>
          </View>

          <View style={styles.qtyBox}>
            <TouchableOpacity style={styles.qtyBtn}>
              <Text style={styles.qtyText}>-</Text>
            </TouchableOpacity>

            <Text style={styles.qty}>1</Text>

            <TouchableOpacity style={styles.qtyBtn}>
              <Text style={styles.qtyText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.summary}>
          <Row label="Sub-total" value="$44" />
          <Row label="Shipping" value="$6" />
          <Row label="Total" value="$50" bold />
        </View>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Finalize Order</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, value, bold }: any) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowText, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.rowText, bold && styles.bold]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#543A20",
  },
  container: {
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "700",
  },
  title: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "600",
  },
  subtitle: {
    fontSize: 12,
    color: "#fff",
    marginBottom: 20,
  },
  highlight: {
    color: "#CE9760",
    fontWeight: "700",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#CE9760",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  image: {
    width: 70,
    height: 70,
    marginRight: 10,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
  itemDesc: {
    fontSize: 12,
    color: "#543A20",
  },
  price: {
    fontSize: 14,
    fontWeight: "600",
    color: "#39260B",
  },
  qtyBox: {
    alignItems: "center",
  },
  qtyBtn: {
    backgroundColor: "#543A20",
    width: 25,
    height: 25,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  qtyText: {
    color: "#fff",
    fontSize: 16,
  },
  qty: {
    color: "#fff",
    marginVertical: 4,
    fontWeight: "600",
  },
  summary: {
    backgroundColor: "#CE9760",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  rowText: {
    color: "#39260B",
    fontSize: 13,
  },
  bold: {
    fontWeight: "700",
  },
  button: {
    backgroundColor: "#543A20",
    paddingVertical: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#CE9760",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});