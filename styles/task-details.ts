import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    marginTop: 32,
    marginBottom: 20,
  },
  content: {
    flexDirection: "row",
  },
  createdText: {
    color: "#4EA8DE",
    fontWeight: "bold",
    fontSize: 14,
  },
  completedText: {
    color: "#8284FA",
    fontWeight: "bold",
    fontSize: 14,
  },
  counter: {
    backgroundColor: "#333333",
    borderRadius: 999,
    marginLeft: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  counterText: {
    color: "#D9D9D9",
    fontWeight: "bold",
    fontSize: 12,
  },
});