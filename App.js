import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  SafeAreaView,
} from "react-native";
import { StatusBar } from "expo-status-bar";

const ANSWERS = [
  "Chắc chắn rồi.",
  "Không nghi ngờ gì.",
  "Có — hãy tin như vậy.",
  "Có thể dự đoán được: có.",
  "Hầu như chắc chắn.",
  "Có vẻ tốt.",
  "Có khả năng cao.",
  "Dấu hiệu trỏ về có.",
  "Trả lời mơ hồ, thử lại.",
  "Hỏi lại sau.",
  "Đừng nói với tôi bây giờ.",
  "Không thể dự đoán lúc này.",
  "Tập trung và hỏi lại.",
  "Đừng trông chờ.",
  "Câu trả lời của tôi là không.",
  "Nguồn tin nói không.",
  "Triển vọng không tốt lắm.",
  "Rất đáng ngờ.",
];

function pickRandomAnswer() {
  const i = Math.floor(Math.random() * ANSWERS.length);
  return ANSWERS[i];
}

export default function App() {
  const [answer, setAnswer] = useState(
    "Hãy nghĩ câu hỏi rồi chạm vào quả cầu."
  );

  function handleAsk() {
    setAnswer(pickRandomAnswer());
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.root}>
        <View style={styles.header}>
          <Text style={styles.title}>Magic 8 Ball</Text>
          <Text style={styles.subtitle}>
            Dự đoán tương lai — chạm quả cầu để hỏi
          </Text>
        </View>

        <View style={styles.ballCenter}>
          <Pressable
            style={({ pressed }) => [
              styles.ballOuter,
              pressed && styles.ballPressed,
            ]}
            onPress={handleAsk}
            android_ripple={{ color: "#ffffff22" }}
            accessibilityRole="button"
            accessibilityLabel="Hỏi quả cầu Magic 8"
          >
            <View style={styles.ballInner}>
              <View style={styles.window}>
                <Text
                  style={styles.answerInBall}
                  numberOfLines={6}
                  adjustsFontSizeToFit
                  minimumFontScale={0.75}
                >
                  {answer}
                </Text>
              </View>
            </View>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#1a1a2e",
  },
  root: {
    flex: 1,
  },
  header: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 12,
  },
  ballCenter: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#eaeaea",
    marginBottom: 4,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#a0a0b8",
    textAlign: "center",
  },
  ballPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.97 }],
  },
  ballOuter: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#0f0f1a",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 12,
  },
  ballInner: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#12121f",
    alignItems: "center",
    justifyContent: "center",
  },
  window: {
    width: 132,
    height: 132,
    borderRadius: 66,
    backgroundColor: "#1e3a5f",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#2d5a8a",
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  answerInBall: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: "700",
    color: "#ffffff",
    textAlign: "center",
    width: "100%",
  },
});
