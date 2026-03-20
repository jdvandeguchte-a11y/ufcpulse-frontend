import { useState, useEffect } from "react";
import { ScrollView, View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ActivityIndicator } from "react-native";

const API_BASE = "https://ufcpulse-backend.vercel.app";

const getScoreColor = (score: number) => {
  if (score >= 8.5) return "#dc2626";
  if (score >= 7) return "#fbbf24";
  return "#60a5fa";
};

const weightClassColors: Record<string, string> = {
  "Flyweight": "#60a5fa", "Bantamweight": "#a78bfa", "Featherweight": "#f472b6",
  "Lightweight": "#fbbf24", "Welterweight": "#34d399", "Middleweight": "#f87171",
  "Light Heavyweight": "#fb923c", "Heavyweight": "#ef4444",
};

const getWeightColor = (wc: string) => {
  for (const key of Object.keys(weightClassColors)) {
    if (wc.toLowerCase().includes(key.toLowerCase())) return weightClassColors[key];
  }
  return "#888";
};

export default function EventsScreen() {
  const [events, setEvents] = useState<any[]>([]);
  const [hypeMap, setHypeMap] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      fetch(`${API_BASE}/api/events`).then(r => r.json()),
      fetch(`${API_BASE}/api/hype`).then(r => r.json()),
    ])
      .then(([eventsData, hypeData]) => {
        setEvents(eventsData.events || []);
        if (eventsData.events?.length > 0) setExpanded(eventsData.events[0].name);
        const map: Record<string, number> = {};
        for (const f of (hypeData.fighters || [])) {
          map[f.name] = f.hype_score;
        }
        setHypeMap(map);
        setLoading(false);
      })
      .catch(() => { setError(true); setLoading(false); });
  }, []);

  const getHype = (f1: string, f2: string) => {
    const s1 = hypeMap[f1] || 7.0;
    const s2 = hypeMap[f2] || 7.0;
    return Math.round(((s1 + s2) / 2) * 10) / 10;
  };

  const renderFight = (fight: any, j: number, isMain: boolean) => {
    const hype = getHype(fight.fighter1, fight.fighter2);
    const wColor = getWeightColor(fight.weightClass);
    return (
      <View key={j} style={[s.fightRow, isMain && j === 0 && s.mainFightRow]}>
        {isMain && j === 0 && <Text style={s.mainTag}>★ MAIN EVENT</Text>}
        <View style={s.fightNames}>
          <Text style={s.fighterName}>{fight.fighter1}</Text>
          <View style={s.vsCircle}><Text style={s.vsText}>VS</Text></View>
          <Text style={[s.fighterName, { textAlign: "right" }]}>{fight.fighter2}</Text>
        </View>
        <View style={s.fightMeta}>
          <View style={[s.weightBadge, { backgroundColor: wColor + "25" }]}>
            <Text style={[s.weightText, { color: wColor }]}>{fight.weightClass.toUpperCase()}</Text>
          </View>
          <View style={[s.hypeBubble, { backgroundColor: getScoreColor(hype) + "20", borderColor: getScoreColor(hype) }]}>
            <Text style={[s.hypeNum, { color: getScoreColor(hype) }]}>{hype}</Text>
            <Text style={[s.hypeLabel, { color: getScoreColor(hype) }]}>HYPE</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={s.container}>
      <ScrollView>
        <View style={s.header}>
          <Text style={s.pageTitle}>EVENTS</Text>
          <Text style={s.pageSub}>Live from UFC.com</Text>
        </View>

        {loading && (
          <View style={s.center}>
            <ActivityIndicator color="#dc2626" size="large" />
            <Text style={s.loadingText}>Loading events...</Text>
          </View>
        )}

        {error && (
          <View style={s.center}>
            <Text style={s.errorText}>Couldn't load events. Check your connection.</Text>
          </View>
        )}

        {!loading && !error && (
          <View style={s.section}>
            {events.map((event: any, i: number) => {
              const isOpen = expanded === event.name;
              const isNumbered = /ufc \d{3}/i.test(event.name);
              const mainCard = event.mainCard || [];
              const prelims = event.prelims || [];
              const earlyPrelims = event.earlyPrelims || [];
              const hasCard = mainCard.length > 0 || prelims.length > 0 || earlyPrelims.length > 0;

              return (
                <View key={i} style={[s.card, isNumbered && s.numberedCard]}>
                  <TouchableOpacity onPress={() => setExpanded(isOpen ? null : event.name)}>
                    <View style={s.cardTop}>
                      <View style={s.cardLeft}>
                        {isNumbered && <Text style={s.numberedTag}>★ NUMBERED EVENT</Text>}
                        <Text style={s.eventName}>{event.name}</Text>
                        <Text style={s.eventDate}>{event.date}</Text>
                        <Text style={s.eventLocation}>{event.location}</Text>
                      </View>
                      <Text style={s.chevron}>{isOpen ? "▲" : "▼"}</Text>
                    </View>
                  </TouchableOpacity>

                  {isOpen && (
                    <View style={s.fightList}>
                      {!hasCard && <Text style={s.noFights}>Full card not yet announced</Text>}

                      {mainCard.length > 0 && (
                        <View>
                          <Text style={s.segmentLabel}>MAIN CARD</Text>
                          {mainCard.map((fight: any, j: number) => renderFight(fight, j, true))}
                        </View>
                      )}

                      {prelims.length > 0 && (
                        <View>
                          <Text style={s.segmentLabel}>PRELIMS</Text>
                          {prelims.map((fight: any, j: number) => renderFight(fight, j, false))}
                        </View>
                      )}

                      {earlyPrelims.length > 0 && (
                        <View>
                          <Text style={s.segmentLabel}>EARLY PRELIMS</Text>
                          {earlyPrelims.map((fight: any, j: number) => renderFight(fight, j, false))}
                        </View>
                      )}
                    </View>
                  )}
                </View>
              );
            })}
            <Text style={s.footer}>Data pulled live from UFC.com · Updates automatically</Text>
          </View>
        )}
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
  section: { padding: 16 },
  card: { backgroundColor: "#111", borderWidth: 1, borderColor: "#1e1e1e", borderRadius: 14, padding: 16, marginBottom: 10 },
  numberedCard: { borderColor: "#3a0a0a", backgroundColor: "#140000" },
  cardTop: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between" },
  cardLeft: { flex: 1 },
  numberedTag: { fontSize: 9, letterSpacing: 2, color: "#dc2626", fontWeight: "800", marginBottom: 6 },
  eventName: { fontSize: 16, fontWeight: "800", color: "#fff", marginBottom: 4 },
  eventDate: { fontSize: 12, color: "#888", marginBottom: 2 },
  eventLocation: { fontSize: 11, color: "#555" },
  chevron: { color: "#333", fontSize: 12, marginLeft: 8 },
  fightList: { marginTop: 14, borderTopWidth: 1, borderTopColor: "#1e1e1e", paddingTop: 14, gap: 10 },
  segmentLabel: { fontSize: 10, fontWeight: "800", letterSpacing: 2, color: "#dc2626", paddingVertical: 6, paddingHorizontal: 4 },
  fightRow: { backgroundColor: "#0a0a0a", borderRadius: 10, padding: 12, borderWidth: 1, borderColor: "#1a1a1a", marginBottom: 8 },
  mainFightRow: { borderColor: "#3a0a0a", backgroundColor: "#110000" },
  mainTag: { fontSize: 8, letterSpacing: 2, color: "#dc2626", fontWeight: "800", marginBottom: 8 },
  fightNames: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  fighterName: { flex: 1, fontSize: 13, fontWeight: "800", color: "#fff" },
  vsCircle: { width: 28, height: 28, borderRadius: 14, backgroundColor: "#1e1e1e", alignItems: "center", justifyContent: "center", marginHorizontal: 6 },
  vsText: { fontSize: 8, fontWeight: "900", color: "#555" },
  fightMeta: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  weightBadge: { borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3 },
  weightText: { fontSize: 9, letterSpacing: 1, fontWeight: "700" },
  hypeBubble: { borderWidth: 1.5, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, flexDirection: "row", alignItems: "center", gap: 4 },
  hypeNum: { fontSize: 13, fontWeight: "900" },
  hypeLabel: { fontSize: 7, fontWeight: "800", letterSpacing: 1 },
  noFights: { color: "#444", fontSize: 12, fontStyle: "italic", textAlign: "center", paddingVertical: 10 },
  footer: { fontSize: 10, color: "#333", textAlign: "center", marginTop: 16, letterSpacing: 1 },
});