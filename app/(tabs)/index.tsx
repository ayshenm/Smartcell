import React, { useState } from "react";
import { Image } from "expo-image";
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
  Alert, // Alert'i import etməyi unutmayın
} from "react-native";

export default function HomeScreen() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  // Domen və API açarını burada təyin edirik
  const BASE_URL = "https://soft.tripocell.com";
  const API_KEY = "11c1c995-b042-451d-aff8-b66841d73bf3";

  const handleSubmit = async () => {
    // Boş sahələrin olub-olmadığını yoxlayın
    if (!name || !message) {
      Alert.alert("Xəta", "Ad və mesaj sahələri boş ola bilməz.");
      return;
    }

    const payload = {
      name: name,
      message: message,
      type: 2,
    };

    try {
      const response = await fetch(`${BASE_URL}/api/smartcell`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": API_KEY, // API açarını başlığa əlavə edin
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Xəta baş verdi");
      }

      const data = await response.json();
      Alert.alert("Uğurlu", "Mesajınız uğurla göndərildi!");
      console.log("API Cavabı:", data);

      // Sahələri təmizləyin
      setName("");
      setMessage("");
    } catch (error) {
      console.error("Göndərmə xətası:", error);
      Alert.alert(
        "Xəta",
        `Mesaj göndərilərkən bir xəta baş verdi: ${error.message}`
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Logo */}
      <Image
        source={require("@/assets/images/smartcell.png")}
        style={styles.logo}
      />

      {/* Input - ad yazmaq üçün */}
      <TextInput
        style={styles.input}
        placeholder="Adınızı yazın"
        value={name}
        onChangeText={setName}
      />

      {/* TextArea - mesaj yazmaq üçün */}
      <TextInput
        style={[styles.input, styles.textarea]}
        placeholder="Mesajınızı yazın"
        value={message}
        onChangeText={setMessage}
        multiline
        numberOfLines={5}
      />

      {/* Göndər düyməsi */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Göndər</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 30,
    resizeMode: "contain",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
  },
  textarea: {
    height: 120,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginTop: 10,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
