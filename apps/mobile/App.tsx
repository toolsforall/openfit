import { Text, View } from "react-native";

export default function App() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f7f7f2",
        padding: 24
      }}
    >
      <Text style={{ fontSize: 28, fontWeight: "600", color: "#10231a", marginBottom: 8 }}>
        OpenFit Mobile
      </Text>
      <Text style={{ textAlign: "center", color: "#5c6f65" }}>
        Mobile-first logging, barcode scanning, and one-handed diary flows will live here.
      </Text>
    </View>
  );
}

