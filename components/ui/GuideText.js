import { Text, StyleSheet } from "react-native";
import Colors from "../../utils/colors";
function GuideText({ children, style }) {
  return <Text style={[styles.guideText, style]}>{children}</Text>;
}
export default GuideText;

const styles = StyleSheet.create({
  guideText: {
    fontFamily: "open-sans",
    color: Colors.lightBlue,
    fontSize: 28,
  },
});
