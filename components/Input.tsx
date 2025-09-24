import { TextInput, TouchableOpacity, View } from "react-native";
import { styles } from "../styles/input";
import { Ionicons } from "@expo/vector-icons";

interface InputProps {
  taskText: string;
  setTaskText: (text: string) => void;
  handleAddTask: () => void;
}

export function Input({ taskText, setTaskText, handleAddTask }: InputProps) {
  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Adicione uma nova tarefa"
        placeholderTextColor="#808080"
        value={taskText}
        onChangeText={setTaskText}
      />
      <TouchableOpacity style={styles.button} onPress={handleAddTask}>
        <Ionicons name="add-circle-outline" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}