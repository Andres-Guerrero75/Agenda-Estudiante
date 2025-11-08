import React from "react";
import { View, Text, StyleSheet } from "react-native";

type CalendarCardProps = {
    title: string;
    color?: string;
    time?: string;
};

export default function CalendarCard({ title, color = "#007bff", time }: CalendarCardProps) {
    return (
        <View style={[styles.card, { backgroundColor: color + "22", borderLeftColor: color }]}>
            <View style={[styles.indicator, { backgroundColor: color }]} />
            <View style={{ flex: 1 }}>
                <Text style={[styles.title, { color }]}>{title}</Text>
                {time && <Text style={styles.time}>{time}</Text>}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 10,
        borderLeftWidth: 4,
        marginBottom: 10,
    },
    indicator: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: 10,
    },
    title: {
        fontWeight: "600",
        fontSize: 15,
    },
    time: {
        fontSize: 13,
        color: "#555",
    },
});
