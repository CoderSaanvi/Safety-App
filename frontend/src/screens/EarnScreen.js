import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

const API_URL = "http://localhost:3000";

export default function EarnScreen() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchStats = () => {
    setLoading(true);
    setError(false);
    fetch(`${API_URL}/stats`)
      .then((r) => r.json())
      .then((data) => { setStats(data); setLoading(false); })
      .catch(() => { setError(true); setLoading(false); });
  };

  // Refetch every time this tab is focused
  useFocusEffect(useCallback(() => { fetchStats(); }, []));

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#4A90E2" /></View>;
  if (error) return (
    <View style={styles.center}>
      <Text style={styles.errorText}>⚠️ Could not load stats</Text>
      <TouchableOpacity style={styles.button} onPress={fetchStats}>
        <Text style={styles.buttonText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Your Progress</Text>
      <View style={styles.card}>
        <Text style={styles.label}>🎮 Total Games Played</Text>
        <Text style={styles.value}>{stats.totalGames}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>✅ Total Correct Answers</Text>
        <Text style={styles.value}>{stats.totalCorrectAnswers}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>🔢 Total Attempts</Text>
        <Text style={styles.value}>{stats.totalAttempts}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>🏆 Average Score</Text>
        <Text style={styles.value}>{stats.averageScore}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  card: {
    backgroundColor: "#fff", borderRadius: 12, padding: 18,
    marginBottom: 14, flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", elevation: 2, shadowColor: "#000", shadowOpacity: 0.06, shadowRadius: 4,
  },
  label: { fontSize: 15, color: "#555" },
  value: { fontSize: 22, fontWeight: "bold", color: "#4A90E2" },
  errorText: { fontSize: 16, color: "#e74c3c", marginBottom: 12 },
  button: { backgroundColor: "#4A90E2", padding: 12, borderRadius: 8 },
  buttonText: { color: "#fff", fontWeight: "bold" },
});