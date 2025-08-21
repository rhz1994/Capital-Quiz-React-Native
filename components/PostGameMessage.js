import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import PropTypes from "prop-types";
import { styles } from "../theme";
const PostGameMessage = ({
  correctAnswers,
  userScore,
  bonus,
  saveResults,
  resetQuiz,
}) => {
  const getMessage = () => {
    if (correctAnswers >= 7) {
      return {
        title: `🎉 Fantastic job!`,
        text: `You answered ${correctAnswers} out of 9 capitals correctly and scored ${
          userScore + bonus
        } points.\nYou're a true geography whiz!`,
      };
    } else if (correctAnswers >= 4) {
      return {
        title: `👍 Good effort!`,
        text: `You got ${correctAnswers} out of 9 capitals right and earned ${userScore} points.\nKeep practicing and you'll be a pro in no time!`,
      };
    } else {
      return {
        title: `💡 Don't give up!`,
        text: `You answered ${correctAnswers} out of 9 capitals correctly and scored ${userScore} points.\nTry again and see if you can beat your score!`,
      };
    }
  };

  const message = getMessage();

  return (
    <View style={styles.postGameContainer}>
      <Text style={[styles.scoreCardTitle, { color: "white" }]}>
        {message.title}
      </Text>
      <Text style={[styles.scoreCardText, { color: "white" }]}>
        {message.text}
      </Text>
      <TouchableOpacity
        style={styles.scoreCardButton}
        onPress={() => {
          saveResults();
          resetQuiz();
        }}
      >
        <Text style={styles.scoreCardButtonText}>
          Save your result and play again!
        </Text>
      </TouchableOpacity>
    </View>
  );
};

PostGameMessage.propTypes = {
  correctAnswers: PropTypes.number.isRequired,
  userScore: PropTypes.number.isRequired,
  bonus: PropTypes.number,
  saveResults: PropTypes.func.isRequired,
  resetQuiz: PropTypes.func.isRequired,
};

// const styles = StyleSheet.create({

//   title: {
//     fontSize: 20,
//     fontWeight: "bold",
//     marginBottom: 10,
//     textAlign: "center",
//   },
//   text: {
//     fontSize: 16,
//     textAlign: "center",
//     marginBottom: 20,
//     color: "white",
//   },
//   button: {
//     backgroundColor: "darkgreen",
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 5,
//   },
//   buttonText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
// });

export default PostGameMessage;
