import { router, useLocalSearchParams } from "expo-router";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { spanishWorldLocations } from "../src/data/world";
import { languageConfigs } from "../src/data/languageConfig";
import { theme } from "../src/theme/theme";

export default function LanguageWorldScreen() {
  const params = useLocalSearchParams<{ learning?: "en" | "es" }>();
  const learningCode = params.learning ?? "es";
  const learningConfig = languageConfigs[learningCode];

  function openLocation(route?: string) {
    if (!route) return;
    router.push({ pathname: route as any, params });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.eyebrow}>YOUR FIRST WORLD</Text>
            <Text style={styles.title}>{learningConfig.worldName}</Text>
          </View>
          <View style={styles.levelBadge}>
            <Text style={styles.levelText}>START</Text>
          </View>
        </View>

        <Text style={styles.subtitle}>
          Your world grows as your ability grows. Start small, speak often, and unlock real-life situations.
        </Text>

        <View style={styles.journeyCard}>
          <Text style={styles.journeyEyebrow}>FIRST JOURNEY</Text>
          <Text style={styles.journeyTitle}>{learningCode === "en" ? "Meet Alex" : "Meet Sofia"}</Text>
          <Text style={styles.journeyCopy}>
            Your first conversation is waiting at the Café.
          </Text>
          <View style={styles.path}>
            <View style={styles.pathNodeActive}><Text style={styles.pathIcon}>🏠</Text></View>
            <View style={styles.pathLineActive} />
            <View style={styles.pathNodeActive}><Text style={styles.pathIcon}>☕</Text></View>
            <View style={styles.pathLine} />
            <View style={styles.pathNode}><Text style={styles.pathIconMuted}>🛒</Text></View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Explore</Text>

        <View style={styles.grid}>
          {spanishWorldLocations.map((location) => {
            const locked = location.status === "locked";
            return (
              <Pressable
                key={location.id}
                disabled={locked}
                accessibilityRole="button"
                accessibilityState={{ disabled: locked }}
                onPress={() => openLocation(location.route)}
                style={({ pressed }) => [
                  styles.locationCard,
                  locked && styles.locationCardLocked,
                  pressed && !locked && styles.locationCardPressed,
                ]}
              >
                <View style={[styles.iconWrap, !locked && styles.iconWrapActive]}>
                  <Text style={locked ? styles.iconLocked : styles.icon}>{location.icon}</Text>
                </View>
                <Text style={locked ? styles.locationTitleLocked : styles.locationTitle}>
                  {location.title}
                </Text>
                <Text style={styles.locationSubtitle}>{location.subtitle}</Text>
                <Text style={locked ? styles.statusLocked : styles.statusUnlocked}>
                  {locked ? "LOCKED" : "OPEN"}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.footerMessage}>
          <Text style={styles.footerTitle}>Ya casi.</Text>
          <Text style={styles.footerCopy}>
            Every conversation brings more of the world within reach.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen:{flex:1,backgroundColor:theme.colors.background},
  content:{padding:theme.spacing.lg,paddingBottom:theme.spacing.xxl},
  topRow:{flexDirection:"row",alignItems:"center",justifyContent:"space-between"},
  eyebrow:{color:theme.colors.accent,fontSize:12,fontWeight:"800",letterSpacing:1.2},
  title:{marginTop:theme.spacing.xs,color:theme.colors.textPrimary,fontSize:36,fontWeight:"800"},
  levelBadge:{paddingHorizontal:12,paddingVertical:7,borderRadius:theme.radius.pill,backgroundColor:theme.colors.surfaceRaised,borderWidth:1,borderColor:theme.colors.border},
  levelText:{color:theme.colors.accent,fontSize:11,fontWeight:"800",letterSpacing:1},
  subtitle:{marginTop:theme.spacing.md,color:theme.colors.textSecondary,fontSize:16,lineHeight:24,maxWidth:390},
  journeyCard:{marginTop:theme.spacing.xl,padding:theme.spacing.lg,borderRadius:theme.radius.lg,backgroundColor:theme.colors.surfaceRaised,borderWidth:1,borderColor:theme.colors.accent},
  journeyEyebrow:{color:theme.colors.accent,fontSize:11,fontWeight:"800",letterSpacing:1},
  journeyTitle:{marginTop:6,color:theme.colors.textPrimary,fontSize:24,fontWeight:"800"},
  journeyCopy:{marginTop:6,color:theme.colors.textSecondary,fontSize:14,lineHeight:20},
  path:{marginTop:theme.spacing.lg,flexDirection:"row",alignItems:"center",justifyContent:"center"},
  pathNodeActive:{width:54,height:54,borderRadius:27,alignItems:"center",justifyContent:"center",backgroundColor:theme.colors.surface,borderWidth:2,borderColor:theme.colors.accent},
  pathNode:{width:54,height:54,borderRadius:27,alignItems:"center",justifyContent:"center",backgroundColor:theme.colors.surface,borderWidth:1,borderColor:theme.colors.border},
  pathLineActive:{width:52,height:3,backgroundColor:theme.colors.accent},
  pathLine:{width:52,height:3,backgroundColor:theme.colors.border},
  pathIcon:{fontSize:24},
  pathIconMuted:{fontSize:22,opacity:.35},
  sectionTitle:{marginTop:theme.spacing.xl,marginBottom:theme.spacing.md,color:theme.colors.textPrimary,fontSize:20,fontWeight:"800"},
  grid:{flexDirection:"row",flexWrap:"wrap",gap:theme.spacing.sm},
  locationCard:{width:"48%",minHeight:176,padding:theme.spacing.md,borderRadius:theme.radius.md,backgroundColor:theme.colors.surface,borderWidth:1,borderColor:theme.colors.border},
  locationCardLocked:{opacity:.5},
  locationCardPressed:{transform:[{scale:.98}],borderColor:theme.colors.accent},
  iconWrap:{width:48,height:48,borderRadius:15,alignItems:"center",justifyContent:"center",backgroundColor:theme.colors.surfaceRaised},
  iconWrapActive:{borderWidth:1,borderColor:theme.colors.accent},
  icon:{fontSize:25},
  iconLocked:{fontSize:23,opacity:.55},
  locationTitle:{marginTop:theme.spacing.md,color:theme.colors.textPrimary,fontSize:17,fontWeight:"800"},
  locationTitleLocked:{marginTop:theme.spacing.md,color:theme.colors.textSecondary,fontSize:17,fontWeight:"800"},
  locationSubtitle:{marginTop:4,color:theme.colors.textSecondary,fontSize:12,lineHeight:17,flex:1},
  statusUnlocked:{marginTop:theme.spacing.sm,color:theme.colors.accent,fontSize:10,fontWeight:"800",letterSpacing:1},
  statusLocked:{marginTop:theme.spacing.sm,color:theme.colors.textSecondary,fontSize:10,fontWeight:"800",letterSpacing:1},
  footerMessage:{marginTop:theme.spacing.xl,padding:theme.spacing.lg,borderRadius:theme.radius.md,backgroundColor:theme.colors.surface},
  footerTitle:{color:theme.colors.textPrimary,fontSize:20,fontWeight:"800"},
  footerCopy:{marginTop:4,color:theme.colors.textSecondary,fontSize:14,lineHeight:20},
});
