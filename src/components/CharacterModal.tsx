import { Image, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Character } from "../types/character";

interface CharacterModalProps {
  character: Character | null;
  visible: boolean;
  onClose: () => void;
}

export function CharacterModal({
  character,
  visible,
  onClose,
}: CharacterModalProps) {
  if (!character) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Image source={{ uri: character.image }} style={styles.image} />

          <Text style={styles.name}>{character.name}</Text>

          <View style={styles.infoBox}>
            <Text style={styles.info}>Status: {character.status}</Text>
            <Text style={styles.info}>Species: {character.species}</Text>
            <Text style={styles.info}>Gender: {character.gender}</Text>
            <Text style={styles.info}>Origin: {character.origin.name}</Text>
            <Text style={styles.info}>Location: {character.location.name}</Text>
            <Text style={styles.info}>
              Episodes: {character.episode.length}
            </Text>
          </View>

          <Pressable style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeText}>Close</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.7)",
    justifyContent: "center",
    padding: 20,
  },
  modal: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 20,
    alignItems: "center",
  },
  image: {
    width: 190,
    height: 190,
    borderRadius: 95,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: "900",
    color: "#0f172a",
    textAlign: "center",
    marginBottom: 16,
  },
  infoBox: {
    width: "100%",
    backgroundColor: "#f8fafc",
    borderRadius: 16,
    padding: 16,
    marginBottom: 18,
  },
  info: {
    fontSize: 15,
    color: "#334155",
    marginBottom: 8,
    fontWeight: "600",
  },
  closeButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 13,
    paddingHorizontal: 36,
    borderRadius: 999,
  },
  closeText: {
    color: "#ffffff",
    fontWeight: "800",
    fontSize: 16,
  },
});
