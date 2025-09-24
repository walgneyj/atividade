import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "../styles/task";
import { ITask } from "../app";
import { Ionicons } from "@expo/vector-icons";

interface TaskProps {
  task: ITask;
  onRemove: () => void;
  onToggleCompletion: () => void;
}

export function Task({ task, onRemove, onToggleCompletion }: TaskProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onToggleCompletion}>
        <Ionicons
          name={
            task.isCompleted
              ? "checkmark-circle"
              : "radio-button-off-outline"
          }
          size={24}
          color={task.isCompleted ? "#5E60CE" : "#4EA8DE"}
        />
      </TouchableOpacity>
      <Text
        style={task.isCompleted ? styles.textCompleted : styles.textCreated}
      >
        {task.text}
      </Text>
      <TouchableOpacity onPress={onRemove}>
        <Ionicons name="trash-outline" size={20} color="#808080" />
      </TouchableOpacity>
    </View>
  );
}