import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import CalendarCard from "../components/CalendarCard";

export default function FeaturesScreen() {
    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Características</Text>

            <View style={styles.grid}>
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Calendario académico</Text>
                    <Text style={styles.cardDesc}>Organiza tus horarios y clases fácilmente.</Text>
                </View>
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Recordatorios</Text>
                    <Text style={styles.cardDesc}>Recibe notificaciones de tus eventos importantes.</Text>
                </View>
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Notas rápidas</Text>
                    <Text style={styles.cardDesc}>Crea, edita y guarda tus ideas.</Text>
                </View>
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Compartir eventos</Text>
                    <Text style={styles.cardDesc}>Comparte tus tareas con amigos.</Text>
                </View>
            </View>

            <View style={styles.calendar}>
                <Text style={styles.calendarTitle}>Mayo 2024</Text>

                <CalendarCard title="Examen de Entonullisación" color="#4A90E2" time="23 Mayo - 09:00 am" />
                <CalendarCard title="Citas de Brumnombrae" color="#F5A623" time="24 Mayo - 02:00 pm" />
                <CalendarCard title="Entrega de Tesis" color="#7ED321" time="25 Mayo - 10:00 am" />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { backgroundColor: "#fff", flex: 1, padding: 20 },
    title: { fontSize: 24, fontWeight: "700", textAlign: "center", marginVertical: 20 },
    grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
    card: {
        backgroundColor: "#f5f6fa",
        width: "48%",
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
    },
    cardTitle: { fontWeight: "700", fontSize: 15 },
    cardDesc: { fontSize: 13, color: "#555", marginTop: 5 },
    calendar: {
        marginTop: 15,
        padding: 15,
        backgroundColor: "#eef3ff",
        borderRadius: 10,
    },
    calendarTitle: { fontWeight: "700", fontSize: 16, marginBottom: 8 },
});
