
import { useRouter } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require("../../assets/images/Avatar.png")}
          style={styles.avatar}
        />
        <View>
          <Text style={styles.userName}>Shahzaib</Text>
          <Text style={styles.greeting}>Good Morning!</Text>
        </View>
      </View>

      {/* Offer */}
      <View style={styles.offerCard}>
        <View style={{ width: "60%" }}>
          <Text style={styles.offerTitle}>
            Get 20% Discount On your First Order!
          </Text>
          <Text style={styles.offerDesc}>
            Lorem ipsum dolor sit amet consectetur.
          </Text>
        </View>
        <Image
          source={require("../../assets/images/c6.png")}
          style={styles.offerImage}
        />
      </View>

      
      <View style={styles.grid}>
        {coffeeData.map((item, index) => (
          <Pressable
            key={index}
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/tabs/card",
                params: item,
              })
            }
          >
            <Image source={item.image} style={styles.cardImage} />
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardDesc}>{item.desc}</Text>
            <Text style={styles.price}>{item.price}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const coffeeData = [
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

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#543A20",
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 14,
  },
  userName: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "600",
  },
  greeting: {
    color: "#E3E3E3",
  },
  offerCard: {
    backgroundColor: "rgba(206,151,96,0.5)",
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  offerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  offerDesc: {
    color: "#fff",
    fontSize: 12,
    marginTop: 6,
  },
  offerImage: {
    width: 110,
    height: 110,
    resizeMode: "contain",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 20,
  },
  card: {
    width: "48%",
    backgroundColor: "#CE9760",
    borderRadius: 12,
    padding: 10,
    marginBottom: 16,
  },
  cardImage: {
    width: "100%",
    height: 90,
    resizeMode: "contain",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },
  cardDesc: {
    fontSize: 11,
    color: "#39260B",
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
    color: "#39260B",
    alignSelf: "flex-end",
  },
});
