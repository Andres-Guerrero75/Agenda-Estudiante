import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

export default function AuthScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.appTitle}>AGENDA DE ESTUDIANTES</Text>
            <Text style={styles.subtitle}>
                Organiza tus tareas y eventos académicos de manera fácil y eficiente.
            </Text>

            <TouchableOpacity style={styles.buttonPrimary}>
                <Text style={styles.buttonText}>Iniciar sesión</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonSecondary}>
                <Text style={styles.buttonSecondaryText}>Registrarse</Text>
            </TouchableOpacity>

            <Text style={styles.link}>Ver características</Text>

            <Image
                source={{ uri: "https://i.imgur.com/yTRR4pR.png" }}
                style={styles.image}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#fff" },
    appTitle: { fontSize: 24, fontWeight: "700", marginBottom: 10 },
    subtitle: { textAlign: "center", color: "#555", marginBottom: 25 },
    buttonPrimary: {
        backgroundColor: "#007bff",
        paddingVertical: 12,
        width: "80%",
        borderRadius: 10,
        alignItems: "center",
        marginBottom: 10,
    },
    buttonText: { color: "#fff", fontWeight: "600" },
    buttonSecondary: {
        borderWidth: 1,
        borderColor: "#007bff",
        paddingVertical: 12,
        width: "80%",
        borderRadius: 10,
        alignItems: "center",
        marginBottom: 20,
    },
    buttonSecondaryText: { color: "#007bff", fontWeight: "600" },
    link: { color: "#007bff", textDecorationLine: "underline", marginBottom: 20 },
    image: { width: 250, height: 180, resizeMode: "contain" },
});
