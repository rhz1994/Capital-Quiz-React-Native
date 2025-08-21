import {
  Text,
  View,
  Pressable,
  FlatList,
  Image,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import React, { useContext } from "react";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import PostGameMessage from "../components/PostGameMessage";
import UserContext from "../UserContext";
import { styles } from "../theme";

export default function QuizScreen() {
  console.log(require("../assets/cityImage.jpg"));
  // Quizprogression
  const [hasStartedQuiz, setHasStartedQuiz] = useState(false);
  const [questionCounter, setQuestionCounter] = useState(0);
  const [hasGuessed, setHasGuessed] = useState(false);
  const [hasGuessedCounter, setHasGuessedCounter] = useState(0);

  // Quizfråga
  const [randomCountry, setRandomCountry] = useState(null);
  const [capitalOptions, setCapitalOptions] = useState([]);
  const [correctCapital, setCorrectCapital] = useState("");
  const [userCapital, setUserCapital] = useState("");

  // Poäng
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [userScore, setUserScore] = useState(0);

  // Quizalternativ
  const [continent, setContinent] = useState("");
  const [difficulty, setDifficulty] = useState("");

  // Filtrering av alternativ
  const [usedCountries, setUsedCountries] = useState([]);
  const [, setUnUsedCountries] = useState([]);

  // Kontext - Användarnamn
  const { username } = useContext(UserContext);

  // Variabler
  const bonus = correctAnswers === 9 ? 5 : 0;
  const continents = ["Africa", "Americas", "Asia", "Europe", "Oceania"];
  const difficulties = ["Easy", "Intermediate", "Hard"];

  async function getCountriesAndRandomize() {
    const res = await fetch(
      `https://restcountries.com/v3.1/region/${continent}?fields=name,population,capital,flags,independent`,
      {
        headers: {
          "Accept-Language": "en",
        },
      }
    );
    const data = await res.json();

    setHasGuessed(false);
    setHasStartedQuiz(true);

    let smallCountries = [];
    let intermediateCountries = [];
    let largeCountries = [];
    let countriesByDifficulty = [];

    if (continent === "Oceania") {
      smallCountries = data.filter((country) => country.independent === true);
    } else {
      smallCountries = data.filter(
        (country) =>
          country.population < 5000000 && country.independent === true
      );

      intermediateCountries = data.filter(
        (country) =>
          country.population > 5000000 && country.population < 15000000
      );

      largeCountries = data.filter((country) => country.population > 15000000);
    }
    switch (difficulty) {
      case "Hard":
        countriesByDifficulty = smallCountries;
        break;
      case "Intermediate":
        countriesByDifficulty = intermediateCountries;
        break;
      case "Easy":
        countriesByDifficulty = largeCountries;
        break;
      default:
        countriesByDifficulty = [];
    }
    if (countriesByDifficulty.length > 0) {
      const newCountries = countriesByDifficulty.filter(
        (country) => !usedCountries.includes(country.name.common)
      );

      setUnUsedCountries(newCountries);
      randomizeCountry(newCountries, countriesByDifficulty);
    }
    setHasGuessedCounter((count) => count + 1);
  }

  function handlePoints(selectedCapital) {
    if (hasGuessed) return;
    setHasGuessed(true);
    setQuestionCounter((count) => count + 1);

    if (randomCountry && randomCountry.capital?.[0] === selectedCapital) {
      setCorrectAnswers((count) => count + 1);
      switch (difficulty) {
        case "Hard":
          setUserScore((count) => count + 3);
          break;
        case "Intermediate":
          setUserScore((count) => count + 2);
          break;
        case "Easy":
          setUserScore((count) => count + 1);
      }
    }

    setUserCapital(selectedCapital);
  }
  function resetQuiz() {
    setQuestionCounter(0);
    setCorrectAnswers(0);
    setUserScore(0);
    setHasGuessed(false);
    setUserCapital("");
    setRandomCountry(null);
    setHasStartedQuiz(false);
    setUsedCountries([]);
    setUnUsedCountries([]);
    setDifficulty("");
    setContinent("");
    setHasGuessedCounter(0);
  }

  function randomizeCountry(unUsedCountries, countriesByDifficulty) {
    const randomIndex = Math.floor(Math.random() * unUsedCountries.length);

    const chosenCountry = unUsedCountries[randomIndex];

    setCorrectCapital(chosenCountry.capital[0]);
    setRandomCountry(chosenCountry);

    let options = [chosenCountry.capital[0]];

    options = Array.from(new Set(options));
    while (options.length < 4) {
      const random =
        countriesByDifficulty[
          Math.floor(Math.random() * countriesByDifficulty.length)
        ];
      const capital = random.capital[0];
      if (!options.includes(capital)) {
        options.push(capital);
      }
    }

    options = options.sort(() => Math.random() - 0.5);

    setCapitalOptions(options);

    setUsedCountries((usedCountries) => [
      ...usedCountries,
      chosenCountry.name.common,
    ]);

    setUserCapital("");
  }

  async function saveResults() {
    const bonus = correctAnswers === 9 ? 5 : 0;

    const result = {
      username: username,
      score: userScore + bonus,
      correctAnswers: correctAnswers,
      date: new Date().toLocaleString(),
      difficulty,
      continent,
    };

    const storedResults = await AsyncStorage.getItem("quizResults");
    const localResults = storedResults ? JSON.parse(storedResults) : [];

    localResults.push(result);

    await AsyncStorage.setItem("quizResults", JSON.stringify(localResults));
  }

  useEffect(() => {
    if (continent && difficulty) {
      getCountriesAndRandomize();
    }
  }, [continent, difficulty]);

  return (
    <ImageBackground
      source={require("../assets/cityImage.jpg")}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <SafeAreaView style={{ flex: 1 }} edges={[]}>
        <View
          style={[
            styles.container,
            styles.centered,
            { backgroundColor: "rgba(0,0,0,0.7)" },
          ]}
        >
          {!hasStartedQuiz && username && (
            <View style={{ alignItems: "center" }}>
              <Text style={[styles.title]}>
                Choose continent and difficulty
              </Text>
              {difficulty === "" && (
                <View>
                  {difficulties.map((diff) => (
                    <TouchableOpacity
                      style={styles.menuButtons}
                      key={diff}
                      onPress={() => setDifficulty(diff)}
                    >
                      <Text style={{ color: "white", fontSize: 30 }}>
                        {diff}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
              {difficulty && (
                <View>
                  {continents
                    .filter(
                      (cont) => cont !== "Oceania" || difficulty === "Hard"
                    )
                    .map((cont) => (
                      <TouchableOpacity
                        style={styles.menuButtons}
                        key={cont}
                        onPress={() => {
                          setContinent(cont);
                        }}
                      >
                        <Text style={{ color: "white", fontSize: 30 }}>
                          {cont}
                        </Text>
                      </TouchableOpacity>
                    ))}
                </View>
              )}
            </View>
          )}
          {hasStartedQuiz && questionCounter < 9 && (
            <View style={styles.optionsContainer}>
              <Text style={{ color: "white", marginTop: 40 }}>
                {hasGuessedCounter}/9
              </Text>
              <Text style={[styles.title, { fontSize: 40, marginTop: 10 }]}>
                {randomCountry?.name?.common}
              </Text>
              {randomCountry?.flags?.png && (
                <Image
                  source={{ uri: randomCountry.flags.png }}
                  style={{
                    width: 180,
                    height: 100,
                    resizeMode: "contain",
                  }}
                />
              )}
              <FlatList
                data={capitalOptions}
                keyExtractor={(item) => item}
                contentContainerStyle={{
                  flexGrow: 1,
                  justifyContent: "center",
                  alignItems: "center",
                  width: "100%",
                }}
                renderItem={({ item }) => {
                  const isSelected = userCapital === item;
                  const isCorrect = hasGuessed && item === correctCapital;
                  const isWrong =
                    hasGuessed &&
                    userCapital === item &&
                    item !== correctCapital;
                  return (
                    <TouchableOpacity
                      disabled={hasGuessed}
                      onPress={() => handlePoints(item)}
                      style={[
                        styles.optionButtons,
                        isSelected && styles.selected,
                        isCorrect && styles.correct,
                        isWrong && styles.wrong,
                        hasGuessed && styles.disabled,
                      ]}
                    >
                      <Text style={{ color: "white", fontSize: 30 }}>
                        {item}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
              />
              <View style={styles.quizButtonsContainer}>
                <Pressable
                  style={{
                    backgroundColor: "red",
                    padding: 10,
                    margin: 5,
                    borderRadius: 5,
                    alignItems: "center",
                  }}
                  onPress={resetQuiz}
                >
                  <Text style={{ color: "white", fontSize: 16 }}>
                    Reset quiz
                  </Text>
                </Pressable>

                <Pressable
                  style={{
                    backgroundColor:
                      !hasGuessed || !userCapital ? "grey" : "darkgreen",
                    padding: 10,
                    margin: 5,
                    borderRadius: 5,
                    alignItems: "center",
                  }}
                  disabled={!hasGuessed || !userCapital}
                  onPress={getCountriesAndRandomize}
                >
                  <Text style={{ color: "white", fontSize: 16 }}>Next</Text>
                </Pressable>
              </View>
            </View>
          )}
          {questionCounter === 9 && (
            <PostGameMessage
              correctAnswers={correctAnswers}
              userScore={userScore}
              bonus={bonus}
              saveResults={saveResults}
              resetQuiz={resetQuiz}
            />
          )}
          {!username && (
            <View>
              <Text
                style={[
                  styles.title,
                  {
                    color: "white",
                    backgroundColor: "rgba(0,0,0,0.7)",
                    marginBottom: 190,
                  },
                ]}
              >
                Please submit your username in order to save your results
              </Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}
