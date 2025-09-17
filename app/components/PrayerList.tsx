import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { Search } from "lucide-react-native";
import { baserowApi, Prayer } from "../../services/baserowApi";

interface PrayerListProps {
  prayers?: Prayer[];
  searchQuery?: string;
}

export default function PrayerList({
  prayers: propPrayers,
  searchQuery: propSearchQuery = "",
}: PrayerListProps) {
  const router = useRouter();
  const [prayers, setPrayers] = useState<Prayer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState(propSearchQuery);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const loadPrayers = async (page: number = 1) => {
    try {
      setLoading(true);
      setError(null);
      const response = await baserowApi.getPrayers(page, 6);
      setPrayers(response.results);
      setTotalCount(response.count);
      setCurrentPage(page);
    } catch (err) {
      setError("Gagal memuat doa. Silakan coba lagi.");
      console.error("Error loading prayers:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!propPrayers) {
      loadPrayers();
    } else {
      setPrayers(propPrayers);
      setLoading(false);
    }
  }, [propPrayers]);

  // Filter prayers based on search query
  const filteredPrayers = prayers.filter((prayer) =>
    prayer.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handlePrayerPress = (id: number) => {
    router.push(`/prayer/${id}`);
  };

  const handlePageChange = (page: number) => {
    loadPrayers(page);
  };

  const renderPrayerItem = ({ item }: { item: Prayer }) => (
    <TouchableOpacity
      style={styles.prayerItem}
      onPress={() => handlePrayerPress(item.id)}
      activeOpacity={0.7}
    >
      <Text style={styles.prayerName}>{item.name}</Text>
      <Text style={styles.prayerPreview}>Ketuk untuk membaca doa</Text>
    </TouchableOpacity>
  );

  const renderPagination = () => {
    const totalPages = Math.ceil(totalCount / 6);
    if (totalPages <= 1) return null;

    return (
      <View style={styles.paginationContainer}>
        {[1, 2, 3].map((page) => (
          <TouchableOpacity
            key={page}
            style={[
              styles.pageButton,
              currentPage === page && styles.activePageButton,
            ]}
            onPress={() => handlePageChange(page)}
            disabled={loading}
          >
            <Text
              style={[
                styles.pageButtonText,
                currentPage === page && styles.activePageButtonText,
              ]}
            >
              {page}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0ABAB5" />
        <Text style={styles.loadingText}>Memuat doa...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => loadPrayers(currentPage)}
        >
          <Text style={styles.retryButtonText}>Coba Lagi</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header with Search */}
      <View style={styles.header}>
        <Text style={styles.title}>BukuDoa 17</Text>
        
        <View style={styles.searchContainer}>
          <Search size={20} color="#0ABAB5" />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari Doa..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Prayer List */}
      <View style={styles.listContainer}>
        {filteredPrayers.length > 0 ? (
          <FlatList
            data={filteredPrayers}
            renderItem={renderPrayerItem}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Tidak ada doa yang ditemukan</Text>
          </View>
        )}
      </View>

      {/* Pagination */}
      {renderPagination()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFEDF3",
  },
  header: {
    backgroundColor: "#0ABAB5",
    paddingVertical: 20,
    paddingHorizontal: 16,
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFEDF3",
    textAlign: "center",
    marginBottom: 16,
  },
  searchContainer: {
    backgroundColor: "#FFEDF3",
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: "#333",
  },
  listContainer: {
    flex: 1,
    paddingTop: 16,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  prayerItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: "#0ABAB5",
  },
  prayerName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0ABAB5",
    marginBottom: 4,
  },
  prayerPreview: {
    fontSize: 14,
    color: "#666",
  },
  paginationContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: "#ADEED9",
  },
  pageButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginHorizontal: 4,
    minWidth: 40,
    alignItems: "center",
  },
  activePageButton: {
    backgroundColor: "#0ABAB5",
  },
  pageButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0ABAB5",
  },
  activePageButtonText: {
    color: "#FFFFFF",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFEDF3",
    padding: 20,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#0ABAB5",
  },
  errorText: {
    fontSize: 16,
    color: "#0ABAB5",
    textAlign: "center",
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: "#0ABAB5",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#0ABAB5",
    textAlign: "center",
  },
});