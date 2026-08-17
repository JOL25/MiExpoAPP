import { StatusBar } from "expo-status-bar";
import { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  Linking,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  // Animación de entrada
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.ease,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const openEmail = () => {
    Linking.openURL("mailto:c31982@utp.edu.pe");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {/* Encabezado */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>
              Desarrollo de Aplicaciones Móviles
            </Text>
          </View>

          {/* Card de bienvenida */}
          <View style={styles.welcomeCard}>
            <Text style={styles.welcomeEmoji}>🎓</Text>
            <Text style={styles.welcomeTitle}>¡Bienvenido!</Text>
            <Text style={styles.welcomeSubtitle}>
              Al curso de Desarrollo de Aplicaciones Móviles
            </Text>
          </View>

          {/* Información institucional */}
          <View style={styles.infoCard}>
            <Text style={styles.cardTitle}>Información del Curso</Text>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Ciclo:</Text>
              <Text style={styles.infoValue}>VIII</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Semestre:</Text>
              <Text style={styles.infoValue}>2026</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Profesor:</Text>
              <Text style={styles.infoValue}>Ing. Omar Machuca</Text>
            </View>

            <TouchableOpacity style={styles.emailButton} onPress={openEmail}>
              <Text style={styles.emailButtonText}> c23221108@utp.edu.pe</Text>
            </TouchableOpacity>
          </View>

          {/* Estudiante */}
          <View style={styles.studentCard}>
            <Text style={styles.studentLabel}>Estudiante</Text>
            <Text style={styles.studentName}>Jeankarlo Orozoco</Text>
            <Text style={styles.studentId}>Código: U23221108</Text>
          </View>

          {/* Tecnologías */}
          <View style={styles.techBadge}>
            <Text style={styles.techBadgeText}>
              React Native • Expo • JavaScript
            </Text>
          </View>

          {/* Footer */}
          <Text style={styles.footerText}>
            © 2026 - Todos los derechos reservados
          </Text>
        </Animated.View>
      </ScrollView>
      <StatusBar style="light" backgroundColor="#1a237e" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollContainer: {
    flexGrow: 1,
    paddingVertical: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  header: {
    backgroundColor: "#1a237e",
    paddingVertical: 20,
    paddingHorizontal: 25,
    borderRadius: 15,
    width: "100%",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  headerEmoji: {
    fontSize: 40,
    marginBottom: 5,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
  },
  welcomeCard: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 15,
    width: "100%",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  welcomeEmoji: {
    fontSize: 50,
    marginBottom: 10,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#e65100",
    marginBottom: 5,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  infoCard: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    width: "100%",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a237e",
    marginBottom: 15,
    textAlign: "center",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  infoLabel: {
    fontSize: 15,
    color: "#555",
    fontWeight: "500",
  },
  infoValue: {
    fontSize: 15,
    color: "#1a237e",
    fontWeight: "bold",
  },
  emailButton: {
    marginTop: 12,
    backgroundColor: "#e8eaf6",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  emailButtonText: {
    color: "#1a237e",
    fontSize: 14,
    fontWeight: "600",
  },
  studentCard: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    width: "100%",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#1a237e",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  studentLabel: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  studentName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1a237e",
    marginVertical: 5,
  },
  studentId: {
    fontSize: 14,
    color: "#888",
  },
  techBadge: {
    backgroundColor: "#e3f2fd",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#90caf9",
  },
  techBadgeText: {
    fontSize: 14,
    color: "#0d47a1",
    fontWeight: "600",
  },
  footerText: {
    fontSize: 12,
    color: "#999",
    marginTop: 10,
  },
});
