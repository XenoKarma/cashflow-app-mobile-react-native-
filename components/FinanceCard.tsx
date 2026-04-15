import { StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  amount: number;
  color: string;
};

export default function FinanceCard({ title, amount, color }: Props) {
  return (
    <View style={styles.box}>
      <Text>{title}</Text>
      <Text style={[styles.amount, { color }]}>${amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    width: 140,
    alignItems: "center",
  },

  amount: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 5,
  },
});