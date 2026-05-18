import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  container: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingBottom: 32,
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    color: "#CBD5E1",
    marginTop: 12,
  },

  header: {
    marginTop: 48,
    marginBottom: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#0F172A",
  },

  subtitle: {
    fontSize: 15,
    color: "#64748B",
    marginTop: 4,
  },

  tagsButton: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: "#E2E8F0",
    justifyContent: "center",
    alignItems: "center",
  },

  tagsButtonText: {
    fontSize: 21,
  },

  balanceCard: {
    backgroundColor: "#0F172A",
    borderRadius: 28,
    padding: 24,
    marginBottom: 16,
  },

  balanceLabel: {
    color: "#CBD5E1",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 8,
  },

  balanceValuePositive: {
    color: "#FFFFFF",
    fontSize: 40,
    fontWeight: "900",
  },

  balanceValueNegative: {
    color: "#FCA5A5",
    fontSize: 40,
    fontWeight: "900",
  },

  balanceHint: {
    color: "#94A3B8",
    marginTop: 10,
    fontSize: 13,
    lineHeight: 20,
  },

  grid: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },

  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 18,
  },

  cardLabel: {
    color: "#64748B",
    fontSize: 14,
    marginBottom: 8,
    fontWeight: "700",
  },

  income: {
    color: "#16A34A",
    fontSize: 22,
    fontWeight: "900",
  },

  expense: {
    color: "#DC2626",
    fontSize: 22,
    fontWeight: "900",
  },

  quickActions: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },

  primaryAction: {
    flex: 1.2,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#22C55E",
    justifyContent: "center",
    alignItems: "center",
  },

  primaryActionText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },

  secondaryAction: {
    flex: 1,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#E2E8F0",
    justifyContent: "center",
    alignItems: "center",
  },

  secondaryActionText: {
    color: "#0F172A",
    fontSize: 15,
    fontWeight: "900",
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#0F172A",
  },

  sectionAction: {
    color: "#16A34A",
    fontSize: 14,
    fontWeight: "900",
  },

  latestCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 16,
  },

  latestItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },

  latestLeft: {
    flex: 1,
    paddingRight: 12,
  },

  latestDescription: {
    color: "#0F172A",
    fontSize: 15,
    fontWeight: "900",
  },

  latestDate: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 4,
  },

  latestIncome: {
    color: "#16A34A",
    fontSize: 16,
    fontWeight: "900",
  },

  latestExpense: {
    color: "#DC2626",
    fontSize: 16,
    fontWeight: "900",
  },

  emptyLatest: {
    alignItems: "center",
    paddingVertical: 20,
  },

  emptyLatestTitle: {
    color: "#0F172A",
    fontSize: 17,
    fontWeight: "900",
  },

  emptyLatestText: {
    color: "#64748B",
    marginTop: 6,
    textAlign: "center",
    lineHeight: 20,
  },

  footerActions: {
    marginTop: 24,
    gap: 10,
  },

  logoutButton: {
    height: 48,
    borderRadius: 16,
    backgroundColor: "#E2E8F0",
    justifyContent: "center",
    alignItems: "center",
  },

  logoutText: {
    color: "#0F172A",
    fontSize: 15,
    fontWeight: "900",
  },
});