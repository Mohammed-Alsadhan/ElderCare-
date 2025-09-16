import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function RegisterScreen() {
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<"elder" | "supervisor">("elder");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [agree, setAgree] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!fullName.trim()) e.fullName = "Full name is required";
    if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Invalid email address";
    if (!/^\+?\d{8,15}$/.test(phone)) e.phone = "Enter a valid phone number";
    if (password.length < 6) e.password = "At least 6 characters";
    if (password !== confirm) e.confirm = "Passwords do not match";
    if (!agree) e.agree = "You must accept terms";
    return e;
  }, [fullName, email, phone, password, confirm, agree]);

  const canSubmit = Object.keys(errors).length === 0;

  const onSubmit = () => {
    if (!canSubmit) {
      const first = Object.values(errors)[0];
      Alert.alert("Fix form", first);
      return;
    }
    // TODO: هنا تحط استدعاء API أو Firebase لإنشاء الحساب
    // بعد النجاح: نوجّه المستخدم للهوم (الـ tabs)
    router.replace("/(tabs)");
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Create account</Text>
        <Text style={styles.subtitle}>
          Choose your role, fill in your details, and start using Eldercare+
        </Text>

        {/* Role */}
        <View style={styles.roleRow}>
          <TouchableOpacity
            style={[styles.roleBtn, role === "elder" && styles.roleBtnActive]}
            onPress={() => setRole("elder")}
          >
            <Ionicons name="person-outline" size={18} color={role === "elder" ? "#fff" : "#2E86AB"} />
            <Text style={[styles.roleText, role === "elder" && styles.roleTextActive]}>Elder</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.roleBtn, role === "supervisor" && styles.roleBtnActive]}
            onPress={() => setRole("supervisor")}
          >
            <Ionicons name="shield-checkmark-outline" size={18} color={role === "supervisor" ? "#fff" : "#2E86AB"} />
            <Text style={[styles.roleText, role === "supervisor" && styles.roleTextActive]}>Supervisor</Text>
          </TouchableOpacity>
        </View>

        {/* Full name */}
        <View style={styles.field}>
          <Text style={styles.label}>Full name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Mohammed Alsadhan"
            value={fullName}
            onChangeText={setFullName}
          />
          {!!errors.fullName && <Text style={styles.err}>{errors.fullName}</Text>}
        </View>

        {/* Email */}
        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholder="name@example.com"
            value={email}
            onChangeText={setEmail}
          />
          {!!errors.email && <Text style={styles.err}>{errors.email}</Text>}
        </View>

        {/* Phone */}
        <View style={styles.field}>
          <Text style={styles.label}>Phone</Text>
          <TextInput
            style={styles.input}
            keyboardType="phone-pad"
            placeholder="+9665XXXXXXXX"
            value={phone}
            onChangeText={setPhone}
          />
          {!!errors.phone && <Text style={styles.err}>{errors.phone}</Text>}
        </View>

        {/* Password */}
        <View style={styles.field}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.inputWithIcon}>
            <TextInput
              style={[styles.input, { flex: 1, borderWidth: 0, backgroundColor: "transparent" }]}
              placeholder="******"
              secureTextEntry={!showPwd}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPwd(!showPwd)}>
              <Ionicons name={showPwd ? "eye-off-outline" : "eye-outline"} size={20} color="#7b8794" />
            </TouchableOpacity>
          </View>
          {!!errors.password && <Text style={styles.err}>{errors.password}</Text>}
        </View>

        {/* Confirm */}
        <View style={styles.field}>
          <Text style={styles.label}>Confirm password</Text>
          <View style={styles.inputWithIcon}>
            <TextInput
              style={[styles.input, { flex: 1, borderWidth: 0, backgroundColor: "transparent" }]}
              placeholder="******"
              secureTextEntry={!showConfirm}
              value={confirm}
              onChangeText={setConfirm}
            />
            <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
              <Ionicons name={showConfirm ? "eye-off-outline" : "eye-outline"} size={20} color="#7b8794" />
            </TouchableOpacity>
          </View>
          {!!errors.confirm && <Text style={styles.err}>{errors.confirm}</Text>}
        </View>

        {/* Terms */}
        <TouchableOpacity style={styles.checkboxRow} onPress={() => setAgree(!agree)} activeOpacity={0.7}>
          <View style={[styles.checkbox, agree && styles.checkboxChecked]}>
            {agree && <View style={styles.checkboxDot} />}
          </View>
          <Text style={styles.checkboxText}>I agree to the Terms & Privacy</Text>
        </TouchableOpacity>
        {!!errors.agree && <Text style={styles.err}>{errors.agree}</Text>}

        {/* Submit */}
        <TouchableOpacity
          style={[styles.submitBtn, !canSubmit && { opacity: 0.5 }]}
          onPress={onSubmit}
          activeOpacity={0.8}
          disabled={!canSubmit}
        >
          <Text style={styles.submitText}>Create account</Text>
        </TouchableOpacity>

        {/* Back to login */}
        <TouchableOpacity style={{ marginTop: 14 }} onPress={() => router.back()}>
          <Text style={{ color: "#2E86AB", fontWeight: "600" }}>Already have an account? Login</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const ACCENT = "#8EDBE3";
const BORDER = "#E2E8F0";
const TEXT = "#3d4b57";

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 26, fontWeight: "800", color: ACCENT },
  subtitle: { color: "#667", marginTop: 6, marginBottom: 14 },
  roleRow: { flexDirection: "row", gap: 10, marginBottom: 10 },
  roleBtn: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: ACCENT,
    backgroundColor: "#fff",
  },
  roleBtnActive: { backgroundColor: ACCENT },
  roleText: { color: "#2E86AB", fontWeight: "700" },
  roleTextActive: { color: "#fff" },

  field: { marginVertical: 8 },
  label: { color: TEXT, fontWeight: "700", marginBottom: 6 },
  input: {
    height: 46,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: "#F8FAFC",
  },
  inputWithIcon: {
    height: 46,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: "#F8FAFC",
    flexDirection: "row",
    alignItems: "center",
  },

  checkboxRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 8 },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.2,
    borderColor: "#c8d3dd",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: { borderColor: ACCENT },
  checkboxDot: { width: 12, height: 12, borderRadius: 3, backgroundColor: ACCENT },
  checkboxText: { color: TEXT },

  err: { color: "#e74c3c", marginTop: 4, fontSize: 12 },

  submitBtn: {
    marginTop: 14,
    backgroundColor: ACCENT,
    height: 48,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  submitText: { color: "#fff", fontWeight: "800", fontSize: 16 },
});
