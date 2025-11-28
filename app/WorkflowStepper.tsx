import { ScrollView, StyleSheet, Text, View } from "react-native";

type Step = "requested" | "approved" | "paid" | "received";

interface Props {
  status: Step;
}

export default function WorkflowStepper({ status }: Props) {
  const steps: Step[] = ["requested", "approved", "paid", "received"];

  const labels: Record<Step, string> = {
    requested: "Worker Request",
    approved: "Admin Approved",
    paid: "Cashier Paid",
    received: "Worker Received",
  };

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.container}>
        {steps.map((step, index) => (
          <View key={step} style={styles.stepContainer}>
            <View
              style={[
                styles.circle,
                status === step || steps.indexOf(status) > index
                  ? styles.activeCircle
                  : styles.inactiveCircle,
              ]}
            >
              <Text style={styles.circleText}>{index + 1}</Text>
            </View>

            <Text
              style={[
                styles.label,
                status === step || steps.indexOf(status) > index
                  ? styles.activeLabel
                  : styles.inactiveLabel,
              ]}
            >
              {labels[step]}
            </Text>

            {index !== steps.length - 1 && (
              <View
                style={[
                  styles.line,
                  steps.indexOf(status) > index
                    ? styles.activeLine
                    : styles.inactiveLine,
                ]}
              />
            )}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
  },
  stepContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  circle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  activeCircle: { backgroundColor: "#007bff" },
  inactiveCircle: { backgroundColor: "#ccc" },
  circleText: { color: "#fff", fontWeight: "bold" },
  label: { marginHorizontal: 5, fontSize: 12, width: 100 },
  activeLabel: { color: "#000", fontWeight: "bold" },
  inactiveLabel: { color: "#999" },
  line: {
    width: 40,
    height: 3,
    marginHorizontal: 4,
  },
  activeLine: { backgroundColor: "#007bff" },
  inactiveLine: { backgroundColor: "#ccc" },
});
