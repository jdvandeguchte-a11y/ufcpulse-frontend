import { useEffect, useState } from "react";
import { ScrollView, View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ActivityIndicator, Linking, Image } from "react-native";

const API = "https://ufcpulse-backend.vercel.app/api/news";

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function tagColor(category: string) {
  const c = category.toUpperCase();
  if (c.includes("UFC 3") || c.includes("UFC 4") || c.includes("UFC 5")) return "#dc2626";
  if (c.includes("WEIGHT") || c.includes("WEIGH")) return "#60a5fa";
  if (c.includes("ODDS") || c.includes("BETTING")) return "#fbbf24";
  if (c.includes("INTERVIEW") || c.includes("EXCLUSIVE")) return "#a78bfa";
  if (c.includes("RANKING")) return "#34d399";
  if (c.includes("BREAKING") || c.includes("INJURY")) return "#f97316";
  return "#888";
}

type Article = {
  id: string;
  headline: string;
  description: string;
  published: string;
  thumbnail: string | null;
  link: string | null;
  category: string;
};

export default function HomeScreen() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API)
      .then(r => r.json())
      .then(d => setArticles(d.articles || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <SafeAreaView style={s.container}>
      <ScrollView>
        <View style={s.header}>
          <View style={s.logoRow}>
            <View style={s.logoIcon}><Text style={{ fontSize: 18 }}>🥊</Text></View>
            <Text style={s.logoText}>UFC<Text style={s.red}>PULSE</Text></Text>
          </View>
          <Text style={s.tagline}>EXCITEMENT-FIRST UFC COVERAGE</Text>
        </View>

        {/* Breaking banner */}
        <View style={s.breakingWrap}>
          <View style={s.breaking}>
            <Text style={s.breakingLabel}>🔴 LIVE</Text>
            <Text style={s.breakingText}>LATEST UFC NEWS & UPDATES</Text>
          </View>
        </View>

        {/* News feed */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>LATEST NEWS</Text>

          {loading && (
            <ActivityIndicator color="#dc2626" style={{ marginTop: 40 }} />
          )}

          {!loading && articles.map((item) => {
            const color = tagColor(item.category);
            return (
              <TouchableOpacity
                key={item.id}
                style={s.newsCard}
                onPress={() => item.link && Linking.openURL(item.link)}
                activeOpacity={0.75}
              >
                {item.thumbnail && (
                  <Image source={{ uri: item.thumbnail }} style={s.thumbnail} />
                )}
                <View style={s.newsTop}>
                  <View style={[s.tagBadge, { backgroundColor: color + "25" }]}>
                    <Text style={[s.tagText, { color }]}>{item.category.toUpperCase()}</Text>
                  </View>
                  <Text style={s.newsTime}>{timeAgo(item.published)}</Text>
                </View>
                <Text style={s.newsTitle}>{item.headline}</Text>
                {item.description ? (
                  <Text style={s.newsBody}>{item.description}</Text>
                ) : null}
              </TouchableOpacity>
            );
          })}
        </View>
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#080808" },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  logoRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 4 },
  logoIcon: { width: 32, height: 32, backgroundColor: "#dc2626", borderRadius: 6, alignItems: "center", justifyContent: "center" },
  logoText: { fontWeight: "900", fontSize: 28, color: "#fff", letterSpacing: 3 },
  red: { color: "#dc2626" },
  tagline: { fontSize: 11, color: "#555", letterSpacing: 1 },
  breakingWrap: { paddingHorizontal: 16, marginTop: 12, marginBottom: 4 },
  breaking: { backgroundColor: "#1a0000", borderWidth: 1, borderColor: "#3a0a0a", borderRadius: 10, padding: 12, flexDirection: "row", alignItems: "center", gap: 10 },
  breakingLabel: { fontSize: 10, fontWeight: "800", color: "#dc2626", letterSpacing: 2 },
  breakingText: { fontSize: 11, fontWeight: "700", color: "#fff", letterSpacing: 1 },
  section: { padding: 16 },
  sectionTitle: { fontSize: 13, fontWeight: "800", letterSpacing: 3, color: "#fff", marginBottom: 14 },
  newsCard: { backgroundColor: "#111", borderWidth: 1, borderColor: "#1e1e1e", borderRadius: 12, overflow: "hidden", marginBottom: 10 },
  thumbnail: { width: "100%", height: 180, backgroundColor: "#1a1a1a" },
  newsTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8, paddingHorizontal: 14, paddingTop: 14 },
  tagBadge: { borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3 },
  tagText: { fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  newsTime: { fontSize: 10, color: "#444" },
  newsTitle: { fontSize: 15, fontWeight: "800", color: "#fff", lineHeight: 21, marginBottom: 6, paddingHorizontal: 14 },
  newsBody: { fontSize: 12, color: "#666", lineHeight: 18, paddingHorizontal: 14, paddingBottom: 14 },
});