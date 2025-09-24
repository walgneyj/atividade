import { Image, Text, View } from "react-native";
import { styles } from "../styles/empty";

export function Empty() {
  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={require("../assets/images/clipboard.png")}
      />
      <Text style={styles.textBold}>Você ainda não tem tarefas cadastradas</Text>
      <Text style={styles.textRegular}>
        Crie tarefas e organize seus itens a fazer
      </Text>
    </View>
  );
}