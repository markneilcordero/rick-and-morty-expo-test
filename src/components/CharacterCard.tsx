import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Character } from "../types/character";

interface CharacterCardProps {
  character: Character;
  onPress: (character: Character) => void;
}

export function CharacterCard({ character, onPress }: CharacterCardProps) {
  const statusColor =
    character.status === "Alive"
      ? "#22c55e"
      : character.status === "Dead"
        ? "#ef4444"
        : "#94a3b8";

  return (
    <Pressable style={styles.card} onPress={() => onPress(character)}>
      <Image source={{ uri: character.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {character.name}
        </Text>

        <View style={styles.statusRow}>
          <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
          <Text style={styles.statusText}>
            {character.status} - {character.species}
          </Text>
        </View>

        <Text style={styles.label}>Last known location:</Text>
        <Text style={styles.value} numberOfLines={1}>
          {character.location.name}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    marginBottom: 14,
    overflow: "hidden",
    flexDirection: "row",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.08)",
    elevation: 3,
  },
  image: {
    width: 110,
    height: 130,
    backgroundColor: "#e2e8f0",
  },
  content: {
    flex: 1,
    padding: 14,
  },
  name: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 8,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 99,
    marginRight: 7,
  },
  statusText: {
    color: "#334155",
    fontWeight: "600",
  },
  label: {
    color: "#64748b",
    fontSize: 12,
    marginBottom: 3,
  },
  value: {
    color: "#0f172a",
    fontWeight: "700",
  },
});
