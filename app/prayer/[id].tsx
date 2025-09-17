import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, ArrowRight } from "lucide-react-native";
import { baserowApi, Prayer } from "../../services/baserowApi";

export default function PrayerDetail() {
  const router = useRouter();
  const { id = "1" } = useLocalSearchParams();
  const [prayer, setPrayer] = useState<Prayer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPrayer = async (prayerId: string) => {
    try {
      setLoading(true);
      setError(null);
      const prayerData = await baserowApi.getPrayerById(parseInt(prayerId));
      if (prayerData) {
        setPrayer(prayerData);
      } else {
        setError("Doa tidak ditemukan");
      }
    } catch (err) {
      setError("Gagal memuat doa. Silakan coba lagi.");
      console.error("Error loading prayer:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      loadPrayer(id as string);
    }
  }, [id]);

  const handleBack = () => {
    router.back();
  };

  const handleNextPrayer = () => {
    if (prayer) {
      const nextId = prayer.id + 1;
      router.push(`/prayer/${nextId}`);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0ABAB5" />
        <Text style={styles.loadingText}>Memuat doa...</Text>
      </View>
    );
  }

  if (error || !prayer) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error || "Doa tidak ditemukan"}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={handleBack}>
          <Text style={styles.retryButtonText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBack}
          activeOpacity={0.7}
        >
          <ArrowLeft size={24} color="#FFEDF3" />
        </TouchableOpacity>
        <Text style={styles.prayerName} numberOfLines={2}>
          {prayer.name}
        </Text>
        <View style={styles.placeholder} />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentContainer}>
          {/* Prayer Name */}
          <Text style={styles.prayerTitle}>{prayer.name}</Text>

          {/* Arabic Text */}
          <View style={styles.arabicContainer}>
            <Text style={styles.sectionTitle}>LAFADZ:</Text>
            <Text style={styles.arabicText}>{prayer.arabic}</Text>
          </View>

          {/* Meaning */}
          <View style={styles.meaningContainer}>
            <Text style={styles.sectionTitle}>ARTI:</Text>
            <Text style={styles.meaningText}>{prayer.meaning}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Next Prayer Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.nextButton} onPress={handleNextPrayer}>
          <Text style={styles.nextButtonText}>Doa Selanjutnya</Text>
          <ArrowRight size={20} color="#FFEDF3" />
        </TouchableOpacity>
      </View>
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
    paddingVertical: 16,
    paddingHorizontal: 16,
    paddingTop: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    padding: 8,
  },
  prayerName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFEDF3",
    flex: 1,
    textAlign: "center",
    marginHorizontal: 16,
  },
  placeholder: {
    width: 40,
  },
  scrollContainer: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  prayerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0ABAB5",
    textAlign: "center",
    marginBottom: 24,
  },
  arabicContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  meaningContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0ABAB5",
    marginBottom: 12,
  },
  arabicText: {
    fontSize: 22,
    lineHeight: 40,
    textAlign: "right",
    color: "#333",
    fontWeight: "500",
  },
  meaningText: {
    fontSize: 16,
    lineHeight: 24,
    color: "#333",
    textAlign: "justify",
  },
  footer: {
    backgroundColor: "#56DFCF",
    padding: 16,
    alignItems: "center",
  },
  nextButton: {
    backgroundColor: "#0ABAB5",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 25,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  nextButtonText: {
    color: "#FFEDF3",
    fontSize: 18,
    fontWeight: "bold",
    marginRight: 8,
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
});