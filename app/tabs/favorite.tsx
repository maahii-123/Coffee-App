import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

const favoriteData = [
  {
    name: "Arabica",
    desc: "Lorem ipsum dolor sit amet",
    price: "$18",
    image: require("../../assets/images/c1.png"),
  },
  {
    name: "Robusta",
    desc: "Lorem ipsum dolor sit amet",
    price: "$20",
    image: require("../../assets/images/c2.png"),
  },
  {
    name: "Excelsa",
    desc: "Lorem ipsum dolor sit amet",
    price: "$15",
    image: require("../../assets/images/c3.png"),
  },
  {
    name: "Liberica",
    desc: "Lorem ipsum dolor sit amet",
    price: "$12",
    image: require("../../assets/images/c4.png"),
  },
];

export default function FavoriteScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favorite</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Text style={styles.searchPlaceholder}>Search Your Favorite Product</Text>
        </View>
      </View>

      {/* Favorites Grid */}
      <View style={styles.grid}>
        {favoriteData.map((item, index) => (
          <View key={index} style={styles.card}>
            <Image source={item.image} style={styles.cardImage} />
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardDesc}>{item.desc}</Text>
            <Text style={styles.price}>{item.price}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#543A20",
    padding: 20,
  },
  header: {
    marginTop: 20,
    marginBottom: 20,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
  },
  searchContainer: {
    marginBottom: 20,
  },
  searchBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  searchPlaceholder: {
    color: "#543A20",
    fontSize: 14,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: "#CE9760",
    borderRadius: 12,
    padding: 10,
    marginBottom: 16,
    alignItems: "center",
  },
  cardImage: {
    width: "100%",
    height: 100,
    resizeMode: "contain",
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },
  cardDesc: {
    fontSize: 12,
    color: "#39260B",
    textAlign: "center",
    marginBottom: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
    color: "#39260B",
  },
});
