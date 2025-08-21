import {
  Text,
  Button,
  TextInput,
  View,
  ToastAndroid,
  ImageBackground,
  ActivityIndicator,
} from "react-native";
import React, { useContext, useState } from "react";
import UserContext from "../UserContext";
import { styles } from "../theme";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const { username, setUsername } = useContext(UserContext);
  const [usernameChoosen, setUsernameChoosen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    setIsLoading(true);
    setTimeout(() => {
      ToastAndroid.showWithGravityAndOffset(
        ` Username has been saved `,
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50
      );
      setUsernameChoosen(true);
      setIsLoading(false);
    }, 1000);
  };

  const resetUser = () => {
    setUsernameChoosen(false);
    setUsername("");
  };

  return (
    <ImageBackground
      source={require("../assets/pexels-david-bartus-43782-586687.jpg")}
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
          {!usernameChoosen && (
            <View style={styles.userSettings}>
              <TextInput
                style={styles.input}
                placeholder="Enter your name"
                value={username}
                onChangeText={setUsername}
              />
              <Button title="Submit" onPress={handleSubmit} />
              {isLoading && (
                <ActivityIndicator
                  size="large"
                  color="#ffffff"
                  style={{ marginTop: 20 }}
                />
              )}
            </View>
          )}
          {usernameChoosen && (
            <View style={styles.userSettings}>
              <Text
                style={{
                  color: "white",
                  fontSize: 34,
                  fontWeight: "bold",
                  textAlign: "center",
                  margin: 10,
                }}
              >
                Welcome, {username}!
              </Text>
              <Button onPress={resetUser} title={"Change username"} />
            </View>
          )}
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}
