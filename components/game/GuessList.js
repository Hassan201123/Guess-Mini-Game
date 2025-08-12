import { Text, View, StyleSheet } from "react-native";
import Colors from "../../utils/colors";

function GuessList({ roundNumber, guess }) {
  return (
    <View style={styles.listItem}>
      <Text style={styles.itemText}>#{roundNumber} </Text>
      <Text style={styles.itemText}>Opponent's Guess: {guess} </Text>
    </View>
  );
}
export default GuessList;
const styles = StyleSheet.create({
  listItem: {
    borderColor: Colors.lightBlue,
    borderWidth: 1,
    borderRadius: 40,
    padding: 12,
    marginVertical: 8,
    backgroundColor: Colors.lightBlue3,
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    elevation: 4,
    shadowOffset: { width: 0, height: 0 },
    shadowColor: "black",
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },
  itemText: {
    fontFamily: "open-sans",
  },
});
