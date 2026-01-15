// // import { Ionicons } from "@expo/vector-icons";

// import { Ionicons } from "@expo/vector-icons";
// import { Tabs } from "expo-router";


// export default function Layout() {
//   return (
//     <Tabs
//       screenOptions={{
//         headerShown: false,
//         tabBarShowLabel: false,
//         tabBarStyle: {
//           backgroundColor: "#CE9760",
//           height: 65,
//           borderTopLeftRadius: 30,
//           borderTopRightRadius: 30,
//           position: "absolute",
//         },
//       }}
//     >
//       <Tabs.Screen
//         name="index"
//         options={{
//           tabBarIcon: ({ focused }) => (
//             <Ionicons
//               name="home-outline"
//               size={26}
//               color={focused ? "#000" : "#333"}
//             />
//           ),
//         }}
//       />

//       <Tabs.Screen
//         name="card"
//         options={{
//           tabBarIcon: ({ focused }) => (
//             <Ionicons
//               name="cart-outline"
//               size={26}
//               color={focused ? "#000" : "#333"}
//             />
//           ),
//         }}
//       />

//       <Tabs.Screen
//   name="favorite"
//   options={{
//     tabBarIcon: ({ focused }) => (
//       <Ionicons
//         name="heart-outline"
//         size={26}
//         color={focused ? "#000" : "#333"} // visible on orange background
//       />
//     ),
//   }}
// />

//       <Tabs.Screen
//         name="profile"
//         options={{
//           tabBarIcon: () => (
//             <Ionicons name="person-outline" size={26} />
//           ),
//         }}
//       />
//     </Tabs>
//   );
// }
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#CE9760",
          height: 65,
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          position: "absolute",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="home-outline"
              size={26}
              color={focused ? "#000" : "#333"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="card"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="cart-outline"
              size={26}
              color={focused ? "#000" : "#333"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favorite"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="heart-outline"
              size={26}
              color={focused ? "#000" : "#333"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="person-outline"
              size={26}
              color={focused ? "#000" : "#333"}
            />
          ),
        }}
      />
    </Tabs>
  );
}
