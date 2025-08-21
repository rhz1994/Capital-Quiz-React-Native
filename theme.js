import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff52",
    alignItems: "center",
  },
  centered: {
    justifyContent: "center",
  },
  menuButtons: {
    padding: 20,
    borderRadius: 8,
    backgroundColor: "darkgreen",
    marginVertical: 5,
    alignItems: "center",
    width: 300,
    elevation: 5,
  },
  optionButtons: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#2196F3",
    marginVertical: 7,
    alignItems: "center",
    width: 330,
    elevation: 5,
  },
  selected: { borderColor: "blue", borderWidth: 2 },
  correct: { backgroundColor: "green" },
  wrong: { backgroundColor: "red" },
  optionsContainer: { alignItems: "center" },

  // Titlar och text
  title: {
    backgroundColor: "rgba(0,0,0,0.7)",
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 5,
    padding: 5,
    width: 330,
  },
  item: { fontSize: 18, marginBottom: 10 },
  input: { width: 200, backgroundColor: "white", margin: 20 },

  // Quiz-knappar
  quizButtonsContainer: {
    flexDirection: "row",
    marginBottom: 90,
  },
  userSettings: { marginBottom: 180 },

  // ScoreCard och PostGameMessage

  postGameContainer: {
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.7)",
    borderRadius: 10,
    margin: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
  },

  scoreCard: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
    width: 330,
    alignItems: "center",
    justifyContent: "center",
  },
  scoreCardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  scoreCardText: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  scoreCardButton: {
    backgroundColor: "darkgreen",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  scoreCardButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },

  // Övrigt
  points: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2196F3",
    textAlign: "center",
  },
  date: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
});
