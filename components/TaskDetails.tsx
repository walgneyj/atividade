import { Text, View } from "react-native";
import { styles } from "../styles/task-details";

interface TaskDetailsProps {
  count: number;
  completedCount: number;
}

export function TaskDetails({ count, completedCount }: TaskDetailsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.createdText}>Criadas</Text>
        <View style={styles.counter}>
          <Text style={styles.counterText}>{count}</Text>
        </View>
      </View>
      <View style={styles.content}>
        <Text style={styles.completedText}>Concluídas</Text>
        <View style={styles.counter}>
          <Text style={styles.counterText}>{completedCount}</Text>
        </View>
      </View>
    </View>
  );
}