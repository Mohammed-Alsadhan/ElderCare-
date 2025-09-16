import { router } from "expo-router";
import React, { useState } from "react";
import {
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // بعد التحقق أو API → يوديك للهوم
    router.replace("/(tabs)");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.headingTop}>health comes{"\n"}first</Text>

        <Image
          source={require("../../assets/images/Screenshot_19.png")}
          style={styles.illustration}
          resizeMode="contain"
        />

        <View style={styles.card}>
          <View style={styles.field}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#9aa4ad"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#9aa4ad"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          {/* زر Login */}
          <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin} activeOpacity={0.9}>
            <Text style={styles.primaryBtnText}>Login</Text>
          </TouchableOpacity>

          {/* رابط Register */}
          <TouchableOpacity onPress={() => router.push("/register")} style={{ marginTop: 14 }}>
            <Text style={{ color: "#2E86AB", fontWeight: "600" }}>
              Don’t have an account? Register
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const ACCENT = "#8EDBE3";
const CARD_BG = "#ffffff";
const BG = "#ffffff";
const TEXT_DARK = "#3d4b57";

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 24,
    backgroundColor: BG,
    alignItems: "center",
  },
  headingTop: {
    textAlign: "center",
    fontSize: 34,
    lineHeight: 36,
    fontWeight: "800",
    color: ACCENT,
    marginBottom: 10,
    textTransform: "lowercase",
  },
  illustration: {
    width: "85%",
    height: 220,
    marginVertical: 8,
  },
  card: {
    width: "100%",
    backgroundColor: CARD_BG,
    borderRadius: 14,
    padding: 16,
    marginTop: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  field: { marginBottom: 12 },
  label: {
    color: TEXT_DARK,
    fontSize: 13,
    marginBottom: 6,
    fontWeight: "600",
    opacity: 0.85,
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: "#F8FAFC",
  },
  primaryBtn: {
    height: 46,
    backgroundColor: ACCENT,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  primaryBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
