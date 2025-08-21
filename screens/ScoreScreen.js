import AsyncStorage from "@react-native-async-storage/async-storage";
import { Text, View, FlatList } from "react-native";
import { useContext, useEffect, useState } from "react";
import React from "react";
import UserContext from "../UserContext";
import { styles } from "../theme";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ScoreScreen() {
  const [results, setResults] = useState([]);
  const { username } = useContext(UserContext);

  async function getResults() {
    const storedResults = await AsyncStorage.getItem("quizResults");

    const parsedResults = JSON.parse(storedResults);

    const myUserResults = parsedResults.filter(
      (user) => user.username === username.trim()
    );
    const sorted = [...myUserResults].sort((a, b) => b.score - a.score);
    setResults(sorted);
  }

  useEffect(() => {
    getResults();
  }, [results]);

  return (
    <SafeAreaView style={[styles.container, styles.centered]}>
      {results.length >= 1 && username && (
        <>
          <Text style={styles.title}>Results for {username}</Text>
          <FlatList
            data={results}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={{ paddingBottom: 120 }}
            renderItem={({ item }) => (
              <View style={styles.scoreCard}>
                <Text style={styles.points}>{item.score} points</Text>
                <Text>{item.continent}</Text>
                <Text>{item.difficulty}</Text>
                <Text style={styles.date}>{item.date}</Text>
              </View>
            )}
          />
        </>
      )}

      {!username && (
        <View>
          <Text style={[styles.title, { marginBottom: 200 }]}>
            Please submit your username in order to save your results
          </Text>
        </View>
      )}

      {results.length ===
      (
        <View>
          <Text style={styles.title}>No saved results</Text>
        </View>
      )}
    </SafeAreaView>
  );
}
