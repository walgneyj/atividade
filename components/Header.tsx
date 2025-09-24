import { Image, View } from "react-native";
import { styles } from "../styles/header";

export function Header() {
  return (
    <View style={styles.container}>
      <Image source={require("../assets/images/logo.png")} />
    </View>
  );
}