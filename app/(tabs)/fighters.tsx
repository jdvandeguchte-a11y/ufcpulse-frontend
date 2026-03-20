import { useState, useEffect } from "react";
import {
  View, Text, StyleSheet, FlatList, TextInput,
  TouchableOpacity, ActivityIndicator, ScrollView
} from "react-native";

const BACKEND = "https://ufcpulse-backend.vercel.app";

export default function FightersScreen() {
  const [fighters, setFighters] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any>(null);

  useEffect(() => {
    fetch(`${BACKEND}/api/hype`)
      .then(r => r.json())
      .then(d => {
        const sorted = (d.fighters || []).sort((a: any, b: any) => b.hype_score - a.hype_score);
        setFighters(sorted);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = fighters.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  const hypeColor = (score: number) => {
    if (score >= 8) return "#e53e3e";
    if (score >= 6) return "#dd6b20";
    if (score >= 4) return "#d69e2e";
    return "#718096";
  };

  if (selected) {
    return (
      <ScrollView style={styles.container}>
        <TouchableOpacity onPress={() => setSelected(null)} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.profileName}>{selected.name}</Text>
        <Text style={styles.profileClass}>{selected.weight_class}</Text>
        <View style={styles.hypeBox}>
          <Text style={styles.hypeLabel}>HYPE SCORE</Text>
          <Text style={[styles.hypeScore, { color: hypeColor(selected.hype_score) }]}>
            {selected.hype_score}/10
          </Text>
        </View>
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{selected.total_wins}-{selected.total_losses}</Text>
            <Text style={styles.statLabel}>Record</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{selected.ko_wins}</Text>
            <Text style={styles.statLabel}>KO Wins</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{selected.sub_wins}</Text>
            <Text style={styles.statLabel}>Sub Wins</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{selected.sig_strikes_per_min}</Text>
            <Text style={styles.statLabel}>Strikes/Min</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>#{selected.ranking}</Text>
            <Text style={styles.statLabel}>Ranking</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{selected.ppv_appearances}</Text>
            <Text style={styles.statLabel}>PPV Appearances</Text>
          </View>
        </View>
        <Text style={styles.sectionTitle}>Last 5 Fights</Text>
        <View style={styles.last5}>
          {(selected.last5_results || "").split("").map((r: string, i: number) => (
            <View key={i} style={[styles.resultDot, { backgroundColor: r === "W" ? "#48bb78" : "#e53e3e" }]}>
              <Text style={styles.resultText}>{r}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.sectionTitle}>Bonuses</Text>
        <Text style={styles.bonusText}>
          🏆 Fight of the Night: {selected.fight_of_night_count}{"   "}
          💥 KO: {selected.ko_of_night_count}{"   "}
          🔒 Sub: {selected.sub_of_night_count}{"   "}
          ⭐ Perf: {selected.perf_of_night_count}
        </Text>
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FIGHTERS</Text>
      <TextInput
        style={styles.search}
        placeholder="Search fighters..."
        placeholderTextColor="#718096"
        value={search}
        onChangeText={setSearch}
      />
      {loading ? (
        <ActivityIndicator color="#e53e3e" size="large" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item, index }) => (
            <TouchableOpacity style={styles.row} onPress={() => setSelected(item)}>
              <Text style={styles.rank}>#{index + 1}</Text>
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.weightClass}>{item.weight_class}</Text>
              </View>
              <Text style={[styles.hype, { color: hypeColor(item.hype_score) }]}>
                {item.hype_score}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1a1a2e", padding: 16 },
  title: { color: "#e53e3e", fontSize: 22, fontWeight: "bold", marginBottom: 12, marginTop: 8 },
  search: { backgroundColor: "#2d2d44", color: "#fff", borderRadius: 8, padding: 10, marginBottom: 12 },
  row: { flexDirection: "row", alignItems: "center", backgroundColor: "#2d2d44", borderRadius: 8, padding: 12, marginBottom: 8 },
  rank: { color: "#718096", width: 30, fontSize: 13 },
  info: { flex: 1 },
  name: { color: "#fff", fontWeight: "bold", fontSize: 15 },
  weightClass: { color: "#a0aec0", fontSize: 12 },
  hype: { fontSize: 20, fontWeight: "bold" },
  backBtn: { marginBottom: 16, marginTop: 8 },
  backText: { color: "#e53e3e", fontSize: 16 },
  profileName: { color: "#fff", fontSize: 26, fontWeight: "bold" },
  profileClass: { color: "#a0aec0", fontSize: 14, marginBottom: 16 },
  hypeBox: { backgroundColor: "#2d2d44", borderRadius: 12, padding: 20, alignItems: "center", marginBottom: 16 },
  hypeLabel: { color: "#a0aec0", fontSize: 12, letterSpacing: 2 },
  hypeScore: { fontSize: 48, fontWeight: "bold" },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 },
  statBox: { backgroundColor: "#2d2d44", borderRadius: 8, padding: 12, width: "31%", alignItems: "center" },
  statVal: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  statLabel: { color: "#a0aec0", fontSize: 10, textAlign: "center" },
  sectionTitle: { color: "#a0aec0", fontSize: 13, letterSpacing: 1, marginBottom: 8 },
  last5: { flexDirection: "row", gap: 8, marginBottom: 16 },
  resultDot: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  resultText: { color: "#fff", fontWeight: "bold" },
  bonusText: { color: "#fff", fontSize: 13, lineHeight: 24 },
});
