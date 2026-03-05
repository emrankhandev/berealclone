import { Text, View, StyleSheet, TextInput, ActivityIndicator } from "react-native";
import { Image } from "expo-image"
import { Link } from "expo-router"

export default function Index() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: "https://upload.wikimedia.org/wikipedia/en/thumb/2/2b/F9_film_poster.jpg/250px-F9_film_poster.jpg" }}
        style={{ width: 200, height: 200 }}
      />
      <Text style={styles.textColor}>Fast & Furious!</Text>
      <TextInput placeholder="Your email..." />
      <ActivityIndicator size={"large"} color={"red"} />
      <Link href={"./about"}>Go to about page</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  textColor: {
    color: "red"
  },
});
