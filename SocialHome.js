import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Button,
} from "react-native";
import { Ionicons } from "@expo/vector-icons"; // expo install @expo/vector-icons

export function SocialHome({ route, navigation }) {
  const joinedEvents = [
    {
      id: "e1",
      name: "Karaoke on the Rooftop",
      time: "10:00 PM",
      budget: 10,
      crew: [
        {
          emoji: "🕺",
          name: "Lucas",
          country: "🇧🇷",
          desc: "Always down for a dance & deep talk after.",
        },
        {
          emoji: "🍕",
          name: "Ana",
          country: "🇮🇹",
          desc: "Chill foodie who loves spontaneous nights.",
        },
      ],
    },
  ];

  const { userName } = route.params ?? { userName: "Guest" };
  const socialPoints = 120;
  const nextLevel = 200;
  const highlightEvent = {
    name: "Karaoke on the Rooftop",
    time: "10:00 PM",
    attendees: 22,
  };
  const friendsActivity = [
    { name: "Ana", event: "Picnic @ Montsouris" },
    { name: "Lucas", event: "Karaoke 🎤" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate("ProfileScreen")}> 
          <Ionicons name="person-circle-outline" size={40} color="#3b82f6" />
        </TouchableOpacity>
        <Text style={styles.points}>⭐ {socialPoints} pts</Text>
      </View>
      <Text style={styles.greeting}>Hi {userName} 👋, ready for tonight?</Text>
      <View style={styles.progressBox}>
        <View style={[styles.progressBar, { width: `${(socialPoints / nextLevel) * 100}%` }]} />
        <Text style={styles.progressText}>
          Level 2 Explorer ({socialPoints}/{nextLevel})
        </Text>
      </View>
      <View style={styles.highlightCard}>
        <Text style={styles.highlightTitle}>🔥 Popular Tonight</Text>
        <Text style={styles.highlightEvent}>{highlightEvent.name}</Text>
        <Text style={styles.details}>
          ⏰ {highlightEvent.time} · 👥 {highlightEvent.attendees} joined
        </Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>👥 Friends are going to</Text>
        {friendsActivity.map((f, idx) => (
          <Text key={idx} style={styles.details}>
            • {f.name} → {f.event}
          </Text>
        ))}
      </View>
      <Text style={styles.title}>🎟️ My Joined Events</Text>
      {joinedEvents.length === 0 ? (
        <Text style={styles.empty}>You haven’t joined any events yet.</Text>
      ) : (
        <FlatList
          data={joinedEvents}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={{ paddingBottom: 80 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.eventCard}
              onPress={() => navigation.navigate("SocialChat", { event: item })}
            >
              <Text style={styles.eventName}>{item.name}</Text>
              <Text style={styles.details}>⏰ {item.time}</Text>
              <Text style={styles.details}>💶 Budget: €{item.budget}</Text>
              <Text style={styles.details}>👥 Crew: {item.crew.length}</Text>
            </TouchableOpacity>
          )}
        />
      )}
      <View style={styles.joinButton}>
        <Button
          title="➕ Join a New Event"
          onPress={() => navigation.navigate("SocialForm")}
          color="#3b82f6"
        />
      </View>
      <View style={styles.joinButton}>
        <Button
          title="👥 Friends’ Events"
          onPress={() => navigation.navigate("FriendsEvents")}
          color="#f59e0b"
        />
      </View>
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("SocialRoulette")}
      >
        <Text style={styles.fabText}>🎲</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4f8", padding: 20 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  points: { fontSize: 16, fontWeight: "600", color: "#333" },
  greeting: { fontSize: 18, fontWeight: "500", marginBottom: 16 },
  progressBox: {
    backgroundColor: "#e5e7eb",
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 16,
    height: 20,
    justifyContent: "center",
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#3b82f6",
  },
  progressText: {
    position: "absolute",
    alignSelf: "center",
    fontSize: 12,
    color: "white",
    fontWeight: "600",
  },
  highlightCard: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  highlightTitle: { fontSize: 16, fontWeight: "700", marginBottom: 6 },
  highlightEvent: { fontSize: 18, fontWeight: "600", marginBottom: 4 },
  section: { marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: "700", marginBottom: 6 },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
    textAlign: "center",
  },
  empty: { textAlign: "center", marginTop: 20, fontSize: 16, color: "#666" },
  eventCard: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  eventName: { fontSize: 18, fontWeight: "600", marginBottom: 6 },
  details: { fontSize: 14, color: "#444" },
  joinButton: { marginTop: 12 },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#3b82f6",
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },
  fabText: { fontSize: 28, color: "white" },
});

export default SocialHome;
