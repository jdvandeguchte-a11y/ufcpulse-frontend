import { useState, useEffect } from "react";
import { ScrollView, View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ActivityIndicator } from "react-native";

const API_BASE = "https://ufcpulse-backend.vercel.app";

const getScoreColor = (score: number) => {
  if (score >= 8.5) return "#dc2626";
  if (score >= 7) return "#fbbf24";
  return "#60a5fa";
};

export default function RankingsScreen() {
  const [divisions, setDivisions] = useState<any[]>([]);
  const [hypeMap, setHypeMap] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [openDiv, setOpenDiv] = useState<string>("Lightweight");

  useEffect(() => {
    // Fetch rankings and hype scores in parallel
    Promise.all([
      fetch(`${API_BASE}/api/rankings`).then(r => r.json()),
      fetch(`${API_BASE}/api/hype`).then(r => r.json()),
    ])
      .then(([rankingsData, hypeData]) => {
        setDivisions(rankingsData.divisions || []);
        // Build name -> hype_score map
        const map: Record<string, number> = {};
        for (const f of (hypeData.fighters || [])) {
          map[f.name] = f.hype_score;
        }
        setHypeMap(map);
        setLoading(false);
      })
      .catch(() => { setError(true); setLoading(false); });
  }, []);

  return (
    <SafeAreaView style={s.container}>
      <ScrollView>
        <View style={s.header}>
          <Text style={s.pageTitle}>RANKINGS</Text>
          <Text style={s.pageSub}>Live from UFC.com · with HYPE scores</Text>
        </View>

        {loading && (
          <View style={s.center}>
            <ActivityIndicator color="#dc2626" size="large" />
            <Text style={s.loadingText}>Loading rankings...</Text>
          </View>
        )}

        {error && (
          <View style={s.center}>
            <Text style={s.errorText}>Couldn't load rankings. Check your connection.</Text>
          </View>
        )}

        {!loading && !error && divisions.map((div: any, i: number) => {
          const isOpen = openDiv === div.division;
          return (
            <View key={i} style={s.division}>
              <TouchableOpacity style={s.divHeader} onPress={() => setOpenDiv(isOpen ? "" : div.division)}>
                <Text style={s.divTitle}>{div.division.toUpperCase()}</Text>
                <Text style={s.chevron}>{isOpen ? "▲" : "▼"}</Text>
              </TouchableOpacity>

              {isOpen && div.fighters.map((fighter: any, j: number) => {
                const hype = hypeMap[fighter.name] ?? 7.0;
                return (
                  <View key={j} style={[s.row, fighter.rank === "C" && s.champRow]}>
                    <View style={s.rankBox}>
                      <Text style={s.rankText}>{fighter.rank === "C" ? "👑" : `#${fighter.rank}`}</Text>
                    </View>
                    <View style={s.fighterInfo}>
                      <Text style={s.fighterName}>{fighter.name}</Text>
                    </View>
                    <View style={[s.scoreBubble, { backgroundColor: getScoreColor(hype) + "20", borderColor: getScoreColor(hype) }]}>
                      <Text style={[s.scoreNum, { color: getScoreColor(hype) }]}>{hype}</Text>
                      <Text style={[s.scoreLabel, { color: getScoreColor(hype) }]}>HYPE</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          );
        })}
        <Text style={s.footer}>Rankings pulled live from UFC.com · Updates automatically</Text>
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#080808" },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  pageTitle: { fontWeight: "900", fontSize: 28, color: "#fff", letterSpacing: 3 },
  pageSub: { fontSize: 11, color: "#dc2626", letterSpacing: 1 },
  center: { padding: 40, alignItems: "center" },
  loadingText: { color: "#555", marginTop: 12, fontSize: 13 },
  errorText: { color: "#555", fontSize: 13, textAlign: "center" },
  division: { borderBottomWidth: 1, borderBottomColor: "#111" },
  divHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 16 },
  divTitle: { fontSize: 13, fontWeight: "800", letterSpacing: 3, color: "#fff" },
  chevron: { color: "#333", fontSize: 12 },
  row: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10, paddingHorizontal: 16, borderTopWidth: 1, borderTopColor: "#111" },
  champRow: { backgroundColor: "#1a000080" },
  rankBox: { width: 36 },
  rankText: { fontSize: 11, fontWeight: "800", color: "#444" },
  fighterInfo: { flex: 1 },
  fighterName: { fontSize: 14, fontWeight: "800", color: "#fff" },
  scoreBubble: { borderWidth: 1.5, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, alignItems: "center", minWidth: 48 },
  scoreNum: { fontSize: 16, fontWeight: "900" },
  scoreLabel: { fontSize: 7, fontWeight: "800", letterSpacing: 2 },
  footer: { fontSize: 10, color: "#333", textAlign: "center", margin: 16, letterSpacing: 1 },
});