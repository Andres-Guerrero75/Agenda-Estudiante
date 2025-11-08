import React from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const HomeScreen = ({ navigation }: any) => {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                <Image
                    source={{
                        uri: "https://i.imgur.com/zYIlgBl.png",
                    }}
                    style={styles.headerImage}
                />
                <Text style={styles.headerText}>Bienvenido a SmartNotes</Text>
                <Text style={styles.subText}>
                    Gestiona tus tareas, notas y calendario fácilmente.
                </Text>
            </View>


            <View style={styles.sectionsContainer}>
                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navigation.navigate("Login")}
                >
                    <Ionicons name="log-in-outline" size={40} color="#2563EB" />
                    <Text style={styles.cardTitle}>Iniciar Sesión</Text>
                    <Text style={styles.cardSubtitle}>
                        Accede a tu cuenta para sincronizar tus datos.
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navigation.navigate("Calendar")}
                >
                    <Ionicons name="calendar-outline" size={40} color="#16A34A" />
                    <Text style={styles.cardTitle}>Calendario</Text>
                    <Text style={styles.cardSubtitle}>
                        Organiza tus tareas y eventos diarios.
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navigation.navigate("Notes")}
                >
                    <Ionicons name="document-text-outline" size={40} color="#F59E0B" />
                    <Text style={styles.cardTitle}>Notas</Text>
                    <Text style={styles.cardSubtitle}>
                        Guarda tus ideas y recordatorios importantes.
                    </Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={styles.startButton}
                onPress={() => navigation.navigate("Login")}
            >
                <Text style={styles.startButtonText}>Comenzar ahora</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        paddingVertical: 30,
        paddingHorizontal: 20,
        backgroundColor: "#F8FAFC",
    },
    header: {
        alignItems: "center",
        marginBottom: 30,
    },
    headerImage: {
        width: 220,
        height: 160,
        borderRadius: 20,
        marginBottom: 15,
    },
    headerText: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#1E293B",
    },
    subText: {
        fontSize: 16,
        color: "#475569",
        textAlign: "center",
        marginTop: 5,
    },
    sectionsContainer: {
        gap: 20,
        marginBottom: 30,
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 15,
        padding: 20,
        elevation: 4,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 5,
        alignItems: "center",
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#1E293B",
        marginTop: 10,
    },
    cardSubtitle: {
        fontSize: 14,
        color: "#64748B",
        textAlign: "center",
        marginTop: 5,
    },
    startButton: {
        backgroundColor: "#2563EB",
        borderRadius: 12,
        paddingVertical: 15,
        alignItems: "center",
        marginHorizontal: 20,
    },
    startButtonText: {
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: "bold",
    },
});
