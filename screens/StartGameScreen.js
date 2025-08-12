import { useState } from "react";
import { TextInput, View, StyleSheet, Alert } from "react-native";
import MainButton from "../components/ui/MainButton";
import Colors from "../utils/colors";
import Title from "../components/ui/Title";
import Card from "../components/ui/Card";
import GuideText from "../components/ui/GuideText";

function StartGameScreen({ onPickNumber }) {
  const [enterdNumber, setEnterdNumber] = useState("");

  function numberInputHandler(enterdText) {
    setEnterdNumber(enterdText);
  }

  function resetInputHandler() {
    setEnterdNumber("");
  }

  function confirmInputHandler() {
    const chosenNumber = parseInt(enterdNumber);

    if (isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99) {
      Alert.alert("Invalid number!", "Choose number between 1 and 99.", [
        { text: "Okay", style: "destructive", onPress: resetInputHandler },
      ]);
      return;
    }
    onPickNumber(chosenNumber);
  }

  return (
    <View style={styles.rootContainer}>
      <Title>Guess my number</Title>
      <Card>
        <GuideText>Enter a number</GuideText>
        <TextInput
          style={styles.numberInbut}
          maxLength={2}
          keyboardType="number-pad"
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={numberInputHandler}
          value={enterdNumber}
        />
        <View style={styles.buttonsContainer}>
          <View style={styles.buttonContainer}>
            <MainButton onPress={resetInputHandler}>Reset</MainButton>
          </View>
          <View style={styles.buttonContainer} r>
            <MainButton onPress={confirmInputHandler}>Confirm</MainButton>
          </View>
        </View>
      </Card>
    </View>
  );
}

export default StartGameScreen;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    marginTop: 100,
    alignItems: "center",
  },

  numberInbut: {
    fontFamily: "open-sans-bold",
    height: 55,
    width: 55,
    marginVertical: 8,
    fontSize: 38,
    //fontWeight: "bold",
    borderBottomColor: Colors.lightBlue,
    borderBottomWidth: 2,
    textAlign: "center",
    color: Colors.lightBlue,
  },
  buttonsContainer: {
    flexDirection: "row",
  },
  buttonContainer: {
    flex: 1,
  },
});
