import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { CharacterCard } from "@/components/CharacterCard";
import { CharacterModal } from "@/components/CharacterModal";
import { fetchCharacters } from "@/services/rickAndMortyApi";
import {
  Character,
  CharacterResponse,
  StatusFilter,
} from "@/types/character";

const STATUS_FILTERS: StatusFilter[] = ["All", "Alive", "Dead", "unknown"];

export default function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null,
  );

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const loadCharacters = useCallback(
    async (targetPage = 1, shouldAppend = false) => {
      try {
        setError("");

        if (targetPage === 1 && !isRefreshing) {
          setIsLoading(true);
        }

        if (targetPage > 1) {
          setIsLoadingMore(true);
        }

        const data: CharacterResponse = await fetchCharacters({
          page: targetPage,
          name: search,
          status: statusFilter,
        });

        setCharacters((current) =>
          shouldAppend ? [...current, ...data.results] : data.results,
        );

        setPage(targetPage);
        setTotalPages(data.info.pages);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Unexpected error. Please try again.";

        setError(message);

        if (!shouldAppend) {
          setCharacters([]);
        }
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
        setIsLoadingMore(false);
      }
    },
    [search, statusFilter, isRefreshing],
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      loadCharacters(1, false);
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [loadCharacters]);

  function handleRefresh() {
    setIsRefreshing(true);
    loadCharacters(1, false);
  }

  function handleLoadMore() {
    if (isLoadingMore || isLoading || page >= totalPages || error) return;

    loadCharacters(page + 1, true);
  }

  function handleSearchSubmit() {
    loadCharacters(1, false);
  }

  function handleRetry() {
    loadCharacters(1, false);
  }

  function handleStatusChange(status: StatusFilter) {
    setStatusFilter(status);
    setPage(1);
  }

  const showEmptyState = !isLoading && !error && characters.length === 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />

      <View style={styles.header}>
        <Text style={styles.title}>Rick and Morty Explorer</Text>
        <Text style={styles.subtitle}>
          Browse characters from the Rick and Morty API
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          onSubmitEditing={handleSearchSubmit}
          placeholder="Search character name..."
          placeholderTextColor="#94a3b8"
          returnKeyType="search"
          style={styles.searchInput}
        />

        <Pressable style={styles.searchButton} onPress={handleSearchSubmit}>
          <Text style={styles.searchButtonText}>Search</Text>
        </Pressable>
      </View>

      <View style={styles.filters}>
        {STATUS_FILTERS.map((status) => {
          const isActive = statusFilter === status;

          return (
            <Pressable
              key={status}
              style={[styles.filterButton, isActive && styles.activeFilter]}
              onPress={() => handleStatusChange(status)}
            >
              <Text
                style={[styles.filterText, isActive && styles.activeFilterText]}
              >
                {status === "unknown" ? "Unknown" : status}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {isLoading ? (
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color="#22c55e" />
          <Text style={styles.stateText}>Loading characters...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerState}>
          <Text style={styles.errorTitle}>Oops!</Text>
          <Text style={styles.errorText}>{error}</Text>

          <Pressable style={styles.retryButton} onPress={handleRetry}>
            <Text style={styles.retryButtonText}>Try Again</Text>
          </Pressable>
        </View>
      ) : showEmptyState ? (
        <View style={styles.centerState}>
          <Text style={styles.errorTitle}>No Results</Text>
          <Text style={styles.errorText}>
            Try searching for another character.
          </Text>
        </View>
      ) : (
        <FlatList
          data={characters}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <CharacterCard
              character={item}
              onPress={(character) => setSelectedCharacter(character)}
            />
          )}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
            />
          }
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.4}
          ListFooterComponent={
            isLoadingMore ? (
              <View style={styles.footerLoader}>
                <ActivityIndicator color="#22c55e" />
                <Text style={styles.footerText}>Loading more...</Text>
              </View>
            ) : null
          }
        />
      )}

      <CharacterModal
        visible={!!selectedCharacter}
        character={selectedCharacter}
        onClose={() => setSelectedCharacter(null)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#e2e8f0",
  },
  header: {
    backgroundColor: "#0f172a",
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 24,
  },
  title: {
    color: "#ffffff",
    fontSize: 27,
    fontWeight: "900",
  },
  subtitle: {
    color: "#cbd5e1",
    fontSize: 14,
    marginTop: 6,
  },
  searchContainer: {
    flexDirection: "row",
    gap: 10,
    padding: 16,
    backgroundColor: "#0f172a",
  },
  searchInput: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 14,
    paddingHorizontal: 14,
    color: "#0f172a",
    fontSize: 15,
    fontWeight: "600",
  },
  searchButton: {
    backgroundColor: "#22c55e",
    borderRadius: 14,
    paddingHorizontal: 18,
    justifyContent: "center",
  },
  searchButtonText: {
    color: "#052e16",
    fontWeight: "900",
  },
  filters: {
    flexDirection: "row",
    padding: 14,
    gap: 8,
    backgroundColor: "#f8fafc",
  },
  filterButton: {
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderRadius: 999,
    backgroundColor: "#e2e8f0",
  },
  activeFilter: {
    backgroundColor: "#2563eb",
  },
  filterText: {
    color: "#334155",
    fontWeight: "800",
    fontSize: 13,
  },
  activeFilterText: {
    color: "#ffffff",
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  centerState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  stateText: {
    marginTop: 12,
    color: "#334155",
    fontWeight: "700",
  },
  errorTitle: {
    fontSize: 26,
    fontWeight: "900",
    color: "#0f172a",
    marginBottom: 8,
  },
  errorText: {
    color: "#475569",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 18,
  },
  retryButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 13,
    paddingHorizontal: 26,
    borderRadius: 999,
  },
  retryButtonText: {
    color: "#ffffff",
    fontWeight: "900",
  },
  footerLoader: {
    paddingVertical: 18,
    alignItems: "center",
  },
  footerText: {
    marginTop: 8,
    color: "#475569",
    fontWeight: "700",
  },
});
