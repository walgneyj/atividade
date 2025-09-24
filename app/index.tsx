import {
  Alert,
  FlatList,
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { styles } from "../styles/home";
import { Task } from "../components/Task";
import { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { Input } from "../components/Input";
import { Empty } from "../components/Empty";
import { TaskDetails } from "../components/TaskDetails";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface ITask {
  id: string;
  text: string;
  isCompleted: boolean;
}

export default function Home() {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [taskText, setTaskText] = useState("");

  const completedTasks = tasks.filter((task) => task.isCompleted).length;

  function handleAddTask() {
    if (!taskText.trim()) {
      return Alert.alert(
        "Adicionar Tarefa",
        "Por favor, digite uma tarefa para adicionar."
      );
    }
    const newTask = {
      id: new Date().getTime().toString(),
      text: taskText,
      isCompleted: false,
    };

    setTasks((prevState) => [...prevState, newTask]);
    setTaskText("");
    Keyboard.dismiss();
  }

  function handleRemoveTask(id: string) {
    Alert.alert("Remover Tarefa", "Deseja mesmo remover essa tarefa?", [
      {
        text: "Sim",
        onPress: () =>
          setTasks((prevState) =>
            prevState.filter((task) => task.id !== id)
          ),
      },
      {
        text: "Não",
        style: "cancel",
      },
    ]);
  }

  function handleToggleTaskCompletion(id: string) {
    setTasks((prevState) =>
      prevState.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
  }

  async function saveTasks() {
    try {
      const jsonValue = JSON.stringify(tasks);
      await AsyncStorage.setItem("@todoapp:tasks", jsonValue);
    } catch (e) {
      console.log("Failed to save tasks.");
    }
  }

  async function loadTasks() {
    try {
      const jsonValue = await AsyncStorage.getItem("@todoapp:tasks");
      if (jsonValue !== null) {
        setTasks(JSON.parse(jsonValue));
      }
    } catch (e) {
      console.log("Failed to load tasks.");
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    saveTasks();
  }, [tasks]);

  return (
    <View style={styles.container}>
      <Header />
      <Input
        taskText={taskText}
        setTaskText={setTaskText}
        handleAddTask={handleAddTask}
      />
      <TaskDetails count={tasks.length} completedCount={completedTasks} />
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Task
            task={item}
            onRemove={() => handleRemoveTask(item.id)}
            onToggleCompletion={() => handleToggleTaskCompletion(item.id)}
          />
        )}
        ListEmptyComponent={<Empty />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}