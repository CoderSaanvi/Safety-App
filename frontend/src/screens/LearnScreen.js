import React, { useState, useEffect, useRef } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView, Platform, Image
} from "react-native";

const API_URL = "http://localhost:3000";

const SCENARIOS = [
  {
    id: 1,
    image: { uri: "http://localhost:8081/assets/assets/images/loose_items.png" },
    imageLabel: "Crib with toys & blankets",
    problem: "Loose items like toys and blankets",
  },
  {
    id: 2,
    image: { uri: "http://localhost:8081/assets/assets/images/crib_bumpers.png" },
    imageLabel: "Crib with padded bumpers",
    problem: "Crib Bumpers",
  },
  {
    id: 3,
    image: { uri: "http://localhost:8081/assets/assets/images/bedsharing.png" },
    imageLabel: "Mom sleeping with baby",
    problem: "Bedsharing",
  },
];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function LearnScreen() {
  const [images, setImages] = useState(shuffle(SCENARIOS));
  const [labels, setLabels] = useState(shuffle(SCENARIOS));
  const [selectedImage, setSelectedImage] = useState(null);
  const [matched, setMatched] = useState([]);
  const [attempts, setAttempts] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [sessionId, setSessionId] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [feedback, setFeedback] = useState("");
  const startTime = useRef(Date.now());

  useEffect(() => {
    // Start a new session when screen loads
    fetch(`${API_URL}/sessions`, { method: "POST" })
      .then((r) => r.json())
      .then((data) => setSessionId(data.id))
      .catch(() => console.log("Backend not reachable"));
  }, []);

  const handleImagePress = (scenario) => {
    if (matched.includes(scenario.id)) return;
    setSelectedImage(scenario);
    setFeedback("");
  };

  const handleLabelPress = (scenario) => {
    if (!selectedImage) {
      setFeedback("👆 Tap an image first!");
      return;
    }
    if (matched.includes(scenario.id)) return;

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (selectedImage.id === scenario.id) {
      const newCorrect = correct + 1;
      const newMatched = [...matched, scenario.id];
      setCorrect(newCorrect);
      setMatched(newMatched);
      setSelectedImage(null);
      setFeedback("✅ Correct!");

      if (newMatched.length === SCENARIOS.length) {
        finishGame(newCorrect, newAttempts);
      }
    } else {
      setFeedback("❌ Wrong! Try again.");
      setSelectedImage(null);
    }
  };

  const finishGame = (finalCorrect, finalAttempts) => {
    setGameOver(true);
    if (sessionId) {
      fetch(`${API_URL}/sessions/${sessionId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          correct_answers: finalCorrect,
          total_attempts: finalAttempts,
        }),
      }).catch(() => console.log("Could not save session"));
    }
  };

  const resetGame = () => {
    setImages(shuffle(SCENARIOS));
    setLabels(shuffle(SCENARIOS));
    setSelectedImage(null);
    setMatched([]);
    setAttempts(0);
    setCorrect(0);
    setGameOver(false);
    setFeedback("");
    startTime.current = Date.now();
    fetch(`${API_URL}/sessions`, { method: "POST" })
      .then((r) => r.json())
      .then((data) => setSessionId(data.id))
      .catch(() => {});
  };

  if (gameOver) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>🎉 Game Over!</Text>
        <Text style={styles.stat}>Correct: {correct} / {SCENARIOS.length}</Text>
        <Text style={styles.stat}>Attempts: {attempts}</Text>
        <Text style={styles.stat}>Score: {Math.round((correct / attempts) * 100)}%</Text>
        <TouchableOpacity style={styles.button} onPress={resetGame}>
          <Text style={styles.buttonText}>Play Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🔍 Spot the Safety Problem</Text>
      <Text style={styles.subtitle}>Tap an image, then tap the matching problem</Text>
      {feedback ? <Text style={styles.feedback}>{feedback}</Text> : null}

      <Text style={styles.sectionHeader}>📸 Images</Text>
      {images.map((s) => (
      <TouchableOpacity
        key={s.id}
        style={[
          styles.imageCard,
          selectedImage?.id === s.id && styles.selected,
          matched.includes(s.id) && styles.matchedCard,
        ]}
        onPress={() => handleImagePress(s)}
        disabled={matched.includes(s.id)}
      >
        <Image source={s.image} style={styles.cardImage} resizeMode="cover" />
        {matched.includes(s.id) && <Text style={styles.checkmark}>✅</Text>}
      </TouchableOpacity>
    ))}

      <Text style={styles.sectionHeader}>⚠️ Problems</Text>
      {labels.map((s) => (
        <TouchableOpacity
          key={s.id}
          style={[styles.labelCard, matched.includes(s.id) && styles.matchedCard]}
          onPress={() => handleLabelPress(s)}
          disabled={matched.includes(s.id)}
        >
          <Text style={styles.labelText}>{s.problem}</Text>
          {matched.includes(s.id) && <Text>✅</Text>}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 40 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 8, textAlign: "center" },
  subtitle: { fontSize: 14, color: "#666", marginBottom: 12, textAlign: "center" },
  feedback: { fontSize: 16, textAlign: "center", marginBottom: 10 },
  sectionHeader: { fontSize: 16, fontWeight: "600", marginTop: 16, marginBottom: 8 },
  imageCard: {
    alignItems: "center",
    overflow: "hidden",
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "#ddd",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  cardImage: {
    width: 160,
    height: 140,
    borderRadius: 8,
  },
  checkmark: {
    fontSize: 24,
    marginTop: 6,
  },
  selected: { borderColor: "#4A90E2", backgroundColor: "#EAF3FF" },
  matchedCard: { borderColor: "#27ae60", backgroundColor: "#eafaf1", opacity: 0.7 },
  emoji: { fontSize: 32, marginRight: 12 },
  imageLabel: { fontSize: 14, flex: 1, color: "#333" },
  labelCard: {
    padding: 14, backgroundColor: "#fff", borderRadius: 10,
    marginBottom: 10, borderWidth: 2, borderColor: "#ddd",
  },
  labelText: { fontSize: 14, color: "#333" },
  stat: { fontSize: 18, marginBottom: 8 },
  button: {
    marginTop: 20, backgroundColor: "#4A90E2", padding: 14,
    borderRadius: 10, width: 200, alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});