import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#262626",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "#333333",
  },
  textCreated: {
    flex: 1,
    fontSize: 14,
    color: "#F2F2F2",
    marginLeft: 8,
  },
  textCompleted: {
    flex: 1,
    fontSize: 14,
    color: "#808080",
    marginLeft: 8,
    textDecorationLine: "line-through",
  },
});