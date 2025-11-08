import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ImageBackground,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function LoginScreen() {
    const navigation = useNavigation<any>();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        if (email === "user@gmail.com" && password === "123") {
            navigation.navigate("Home");
        } else {
            Alert.alert("Error", "Correo o contraseña incorrectos");
        }
    };

    return (
        <ImageBackground
            source={{
                uri: "https://i.imgur.com/XE3SULk.jpeg",
            }}
            style={styles.background}
            resizeMode="cover"
        >
            <View style={styles.overlay}>
                <View style={styles.container}>
                    <Text style={styles.title}>Iniciar Sesión</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Correo electrónico"
                        placeholderTextColor="#777"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Contraseña"
                        placeholderTextColor="#777"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />

                    <TouchableOpacity style={styles.button} onPress={handleLogin}>
                        <Text style={styles.buttonText}>Entrar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => navigation.navigate("Welcome")}>
                        <Text style={styles.link}>← Volver al inicio</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        justifyContent: "center",
    },
    overlay: {
        flex: 1,
        backgroundColor: "rgba(255,255,255,0.88)",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
    },
    container: {
        width: "100%",
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 24,
        elevation: 6,
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
    },
    title: {
        fontSize: 26,
        fontWeight: "700",
        color: "#2d2d2d",
        textAlign: "center",
        marginBottom: 24,
    },
    input: {
        backgroundColor: "#f3f3f3",
        borderRadius: 10,
        padding: 14,
        fontSize: 16,
        color: "#333",
        marginBottom: 14,
    },
    button: {
        backgroundColor: "#4a6cf7",
        borderRadius: 10,
        paddingVertical: 14,
        marginTop: 6,
    },
    buttonText: {
        textAlign: "center",
        color: "#fff",
        fontWeight: "600",
        fontSize: 16,
    },
    link: {
        marginTop: 20,
        color: "#4a6cf7",
        textAlign: "center",
        fontWeight: "500",
        fontSize: 15,
    },
});
