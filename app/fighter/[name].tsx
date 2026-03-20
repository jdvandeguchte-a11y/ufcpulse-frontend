import { ScrollView, View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

const fighterData: Record<string, any> = {
  "Max Holloway": {
    record: "26-7-0", age: 33, nationality: "🇺🇸 American", hometown: "Waianae, Hawaii",
    stance: "Orthodox", weightClass: "Lightweight",
    style: "Striker", styleTags: ["Volume Striker", "Pressure Fighter", "Iron Chin", "Championship Pedigree"],
    finishRate: "54%", koRate: "31%", subRate: "0%", decRate: "46%",
    summary: "The most prolific volume striker in UFC history. Holloway throws in combinations that never stop, breaking opponents mentally before physically.",
    excitementScore: 9.6,
  },
  "Charles Oliveira": {
    record: "34-9-0", age: 35, nationality: "🇧🇷 Brazilian", hometown: "São Paulo, Brazil",
    stance: "Orthodox", weightClass: "Lightweight",
    style: "Submission Grappler", styleTags: ["Submission Hunter", "Comeback King", "Ground Wizard", "Never Quit"],
    finishRate: "89%", koRate: "32%", subRate: "57%", decRate: "11%",
    summary: "The most dangerous submission fighter in UFC history. Do Bronx has been finished multiple times but always finds a way back — and usually wins by finish.",
    excitementScore: 9.2,
  },
  "Caio Borralho": {
    record: "17-1-0", age: 31, nationality: "🇧🇷 Brazilian", hometown: "Rio de Janeiro, Brazil",
    stance: "Orthodox", weightClass: "Middleweight",
    style: "Wrestler", styleTags: ["Pressure Wrestler", "Ground & Pound", "Cardio Machine", "Unbeaten Contender"],
    finishRate: "71%", koRate: "35%", subRate: "35%", decRate: "29%",
    summary: "Relentless pressure wrestler who smothers opponents and grinds them down. Still unbeaten in the UFC and climbing fast.",
    excitementScore: 7.8,
  },
  "Reinier de Ridder": {
    record: "17-1-0", age: 33, nationality: "🇳🇱 Dutch", hometown: "Sittard, Netherlands",
    stance: "Orthodox", weightClass: "Middleweight",
    style: "Submission Grappler", styleTags: ["Jiu-Jitsu Specialist", "Long & Rangy", "Choke Artist", "Unbeaten Record"],
    finishRate: "76%", koRate: "12%", subRate: "65%", decRate: "24%",
    summary: "Dominant submission grappler who choked out every opponent in ONE Championship. His UFC debut showed he belongs at the top level.",
    excitementScore: 7.9,
  },
  "Rob Font": {
    record: "20-7-0", age: 36, nationality: "🇺🇸 American", hometown: "Boston, Massachusetts",
    stance: "Orthodox", weightClass: "Bantamweight",
    style: "Striker", styleTags: ["Technical Boxer", "Veteran Presence", "Durable Chin", "Fight IQ"],
    finishRate: "60%", koRate: "50%", subRate: "10%", decRate: "40%",
    summary: "Technically sound boxer with heavy hands and a durable chin. Font is never in a boring fight and always brings it.",
    excitementScore: 7.4,
  },
  "Raul Rosas Jr": {
    record: "10-2-0", age: 19, nationality: "🇲🇽 Mexican", hometown: "San Diego, California",
    stance: "Orthodox", weightClass: "Bantamweight",
    style: "Submission Grappler", styleTags: ["Teen Prodigy", "Submission Artist", "Dana's Favorite", "Future Star"],
    finishRate: "80%", koRate: "10%", subRate: "70%", decRate: "20%",
    summary: "The youngest fighter in UFC history. Rosas Jr submits nearly everyone he faces and has the mat IQ of someone twice his age.",
    excitementScore: 8.3,
  },
  "Drew Dober": {
    record: "26-12-0", age: 34, nationality: "🇺🇸 American", hometown: "Omaha, Nebraska",
    stance: "Orthodox", weightClass: "Lightweight",
    style: "Striker", styleTags: ["Explosive Starter", "KO Power", "Fast Finisher", "Fan Favorite"],
    finishRate: "77%", koRate: "54%", subRate: "23%", decRate: "23%",
    summary: "One of the most explosive starters in the division. Dober goes for the finish from the opening bell and rarely disappoints.",
    excitementScore: 7.2,
  },
  "Michael Johnson": {
    record: "23-18-0", age: 38, nationality: "🇺🇸 American", hometown: "St. Louis, Missouri",
    stance: "Orthodox", weightClass: "Lightweight",
    style: "Striker", styleTags: ["Veteran Journeyman", "Dangerous on Any Night", "Tough as Nails", "Never Easy"],
    finishRate: "52%", koRate: "35%", subRate: "17%", decRate: "48%",
    summary: "A dangerous veteran who has beaten multiple champions. Johnson is never an easy night and always shows up ready to fight.",
    excitementScore: 6.8,
  },
  "Gregory Rodrigues": {
    record: "15-4-0", age: 31, nationality: "🇧🇷 Brazilian", hometown: "São Paulo, Brazil",
    stance: "Southpaw", weightClass: "Middleweight",
    style: "Striker", styleTags: ["Explosive Power", "KO Artist", "Southpaw Danger", "Highlight Reel"],
    finishRate: "87%", koRate: "67%", subRate: "20%", decRate: "13%",
    summary: "One of the most explosive knockout artists in the middleweight division. Rodrigues ends fights dramatically and always delivers highlights.",
    excitementScore: 8.5,
  },
  "Brunno Ferreira": {
    record: "10-2-0", age: 29, nationality: "🇧🇷 Brazilian", hometown: "Minas Gerais, Brazil",
    stance: "Orthodox", weightClass: "Middleweight",
    style: "Striker", styleTags: ["Heavy Hands", "Brazilian Power", "Rising Star", "Knockout Threat"],
    finishRate: "90%", koRate: "70%", subRate: "20%", decRate: "10%",
    summary: "Ferreira finishes nearly everyone he fights with devastating power. A rising star who could shake up the middleweight division.",
    excitementScore: 8.1,
  },
  "Cody Garbrandt": {
    record: "14-6-0", age: 33, nationality: "🇺🇸 American", hometown: "Uhrichsville, Ohio",
    stance: "Orthodox", weightClass: "Bantamweight",
    style: "Striker", styleTags: ["Former Champion", "One Punch KO Power", "Explosive Athlete", "Emotional Fighter"],
    finishRate: "79%", koRate: "71%", subRate: "7%", decRate: "21%",
    summary: "Former bantamweight champion with some of the most one-punch KO power in the division. When Garbrandt lands clean, fights end.",
    excitementScore: 7.6,
  },
  "Xiao Long": {
    record: "18-4-0", age: 27, nationality: "🇨🇳 Chinese", hometown: "Chongqing, China",
    stance: "Southpaw", weightClass: "Bantamweight",
    style: "Striker", styleTags: ["Rising Star", "Southpaw Striker", "Chinese MMA", "Aggressive Style"],
    finishRate: "67%", koRate: "44%", subRate: "22%", decRate: "33%",
    summary: "One of China's brightest MMA prospects. Long is an aggressive southpaw striker looking to make a massive statement in the UFC.",
    excitementScore: 7.1,
  },
};

const getScoreColor = (score: number) => {
  if (score >= 8.5) return "#dc2626";
  if (score >= 7) return "#fbbf24";
  return "#60a5fa";
};

export default function FighterScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const router = useRouter();
  const fighter = fighterData[name || ""];

  if (!fighter) {
    return (
      <SafeAreaView style={s.container}>
        <View style={s.notFound}>
          <Text style={s.notFoundText}>Fighter not found</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={s.backLink}>← Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.container}>
      <ScrollView>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backBtnText}>← BACK</Text>
        </TouchableOpacity>

        <View style={s.header}>
          <View style={s.headerTop}>
            <View style={s.avatar}>
              <Text style={s.avatarText}>{name?.charAt(0)}</Text>
            </View>
            <View style={s.headerInfo}>
              <Text style={s.fighterName}>{name}</Text>
              <Text style={s.nationality}>{fighter.nationality}</Text>
              <Text style={s.weightClass}>{fighter.weightClass}</Text>
            </View>
          </View>
          <View style={s.excitementRow}>
            <View style={[s.scoreBubble, { backgroundColor: getScoreColor(fighter.excitementScore) + "20", borderColor: getScoreColor(fighter.excitementScore) }]}>
              <Text style={[s.scoreNumber, { color: getScoreColor(fighter.excitementScore) }]}>{fighter.excitementScore}</Text>
              <Text style={[s.scoreLabel, { color: getScoreColor(fighter.excitementScore) }]}>HYPE</Text>
            </View>
            <Text style={s.summary}>{fighter.summary}</Text>
          </View>
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>FIGHTER TYPE</Text>
          <View style={s.styleTagRow}>
            <View style={s.styleMainTag}>
              <Text style={s.styleMainText}>{fighter.style}</Text>
            </View>
          </View>
          <View style={s.tagRow}>
            {fighter.styleTags.map((tag: string, i: number) => (
              <View key={i} style={s.tag}>
                <Text style={s.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>STATS</Text>
          <View style={s.statsGrid}>
            {[
              { label: "RECORD", value: fighter.record },
              { label: "STANCE", value: fighter.stance },
              { label: "AGE", value: fighter.age },
              { label: "FINISH RATE", value: fighter.finishRate },
              { label: "KO RATE", value: fighter.koRate },
              { label: "SUB RATE", value: fighter.subRate },
            ].map((stat, i) => (
              <View key={i} style={s.statBox}>
                <Text style={s.statLabel}>{stat.label}</Text>
                <Text style={s.statValue}>{stat.value}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#080808" },
  backBtn: { padding: 16, paddingBottom: 0 },
  backBtnText: { color: "#dc2626", fontWeight: "800", fontSize: 12, letterSpacing: 2 },
  header: { padding: 16, borderBottomWidth: 1, borderBottomColor: "#1a1a1a" },
  headerTop: { flexDirection: "row", gap: 16, marginBottom: 16 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: "#1a0000", borderWidth: 2, borderColor: "#dc2626", alignItems: "center", justifyContent: "center" },
  avatarText: { fontSize: 28, fontWeight: "900", color: "#dc2626" },
  headerInfo: { flex: 1, justifyContent: "center" },
  fighterName: { fontSize: 22, fontWeight: "900", color: "#fff", letterSpacing: 0.5, marginBottom: 4 },
  nationality: { fontSize: 13, color: "#888", marginBottom: 2 },
  weightClass: { fontSize: 11, color: "#555", letterSpacing: 1 },
  excitementRow: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  scoreBubble: { borderWidth: 1.5, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 6, alignItems: "center", minWidth: 56 },
  scoreNumber: { fontSize: 20, fontWeight: "900" },
  scoreLabel: { fontSize: 8, fontWeight: "800", letterSpacing: 2 },
  summary: { flex: 1, fontSize: 13, color: "#666", lineHeight: 19, fontStyle: "italic" },
  section: { padding: 16, borderBottomWidth: 1, borderBottomColor: "#1a1a1a" },
  sectionTitle: { fontSize: 11, fontWeight: "800", letterSpacing: 3, color: "#555", marginBottom: 12 },
  styleTagRow: { marginBottom: 10 },
  styleMainTag: { backgroundColor: "#dc262620", borderWidth: 1, borderColor: "#dc2626", borderRadius: 6, paddingHorizontal: 12, paddingVertical: 6, alignSelf: "flex-start" },
  styleMainText: { color: "#dc2626", fontWeight: "800", fontSize: 14, letterSpacing: 1 },
  tagRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: { backgroundColor: "#1a1a1a", borderRadius: 6, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: "#2a2a2a" },
  tagText: { color: "#888", fontSize: 12, fontWeight: "600" },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  statBox: { backgroundColor: "#111", borderRadius: 10, padding: 14, borderWidth: 1, borderColor: "#1e1e1e", width: "47%" },
  statLabel: { fontSize: 9, letterSpacing: 2, color: "#555", fontWeight: "700", marginBottom: 6 },
  statValue: { fontSize: 18, fontWeight: "900", color: "#fff" },
  notFound: { flex: 1, alignItems: "center", justifyContent: "center", padding: 40 },
  notFoundText: { color: "#666", fontSize: 16, marginBottom: 16 },
  backLink: { color: "#dc2626", fontSize: 14, fontWeight: "700" },
});