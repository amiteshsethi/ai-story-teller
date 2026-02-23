import { LinearGradient } from "expo-linear-gradient";

import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View, KeyboardAvoidingView, Platform, SafeAreaView, Alert } from "react-native";

export default function HomeScreen() {
  const [seed, setSeed] = useState("");
  const [loading, setLoading] = useState(false);

  const GenerateStory = async () => {
    if (!seed.trim()) {
      Alert.alert("Error", "Please enter a sentence");
      return;
    }
    try {
      setLoading(true);
      const res = await fetch("/api/story", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ seed }),
      });
      if (!res.ok) {
        Alert.alert("Error", "Failed to generate story");
        return;
      }
      const data = await res.json();

      Alert.alert("Story", JSON.stringify(data.story));

      // router.push({
      //   pathname: "/story",
      //   params: {
      //     story: JSON.stringify(data.story),
      //   },
      // });
    } catch (error) {
      Alert.alert("Error", "Failed to generate story");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={["#e0f7fa", "#b2ebf2", "#e8f5e9"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.gradient}>
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : "height"}>
          {/* Header */}
          <View style={styles.headerContainer}>
            <Text style={styles.header}>AI Storyteller for You ✨</Text>
            <Text style={styles.subheader}>Stories made from ur ideas</Text>
          </View>

          {/* Input */}
          <View style={styles.inputContainer}>
            <TextInput style={styles.input} placeholder="Type your story idea here..." placeholderTextColor="#90a4ae" multiline numberOfLines={5} value={seed} onChangeText={setSeed} textAlignVertical="top" editable={!loading} />
          </View>

          {/* Button */}
          <TouchableOpacity disabled={loading} style={styles.button} activeOpacity={0.85} onPress={GenerateStory}>
            <LinearGradient colors={["#26c6da", "#00897b"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.buttonGradient}>
              <Text style={styles.buttonText}>{loading ? "Generating..." : "Generate Story 🚀"}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 32,
    justifyContent: "center",
  },
  headerContainer: {
    marginBottom: 40,
    alignItems: "center",
  },
  header: {
    fontSize: 30,
    fontWeight: "800",
    color: "#004d40",
    textAlign: "center",
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  subheader: {
    fontSize: 16,
    color: "#00695c",
    textAlign: "center",
    fontStyle: "italic",
    letterSpacing: 0.3,
  },
  inputContainer: {
    backgroundColor: "rgba(255,255,255,0.75)",
    borderRadius: 20,
    padding: 4,
    shadowColor: "#00897b",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
    marginBottom: 28,
  },
  input: {
    padding: 16,
    fontSize: 16,
    color: "#263238",
    minHeight: 150,
    borderRadius: 18,
  },
  button: {
    borderRadius: 50,
    overflow: "hidden",
    shadowColor: "#00897b",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  buttonGradient: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: "center",
    borderRadius: 50,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
