import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 32,
  },
  container: {
    flex: 1,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    paddingHorizontal: 24,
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
    marginBottom: 20,
  },
  backText: {
    color: "#16A34A",
    fontSize: 16,
    fontWeight: "900",
    marginBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "900",
    color: "#0F172A",
  },
  subtitle: {
    color: "#64748B",
    marginTop: 6,
    fontSize: 15,
    lineHeight: 22,
  },
  heroCard: {
    backgroundColor: "#0F172A",
    borderRadius: 28,
    padding: 24,
    marginBottom: 16,
  },
  heroLabel: {
    color: "#CBD5E1",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 10,
  },
  amountRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  currencySymbol: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "900",
    marginRight: 6,
  },
  amountInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "900",
    paddingVertical: 0,
    outlineStyle: "none" as never,
  },
  heroHint: {
    color: "#94A3B8",
    marginTop: 10,
    fontSize: 14,
    fontWeight: "800",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: "#334155",
    marginBottom: 10,
    marginTop: 14,
  },
  typeRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 6,
  },
  typeButton: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    backgroundColor: "#E2E8F0",
    justifyContent: "center",
    alignItems: "center",
  },
  typeExpenseActive: {
    backgroundColor: "#DC2626",
  },
  typeIncomeActive: {
    backgroundColor: "#22C55E",
  },
  typeButtonText: {
    color: "#334155",
    fontWeight: "900",
    fontSize: 15,
  },
  typeButtonTextActive: {
    color: "#FFFFFF",
  },
  categoryList: {
    gap: 10,
    paddingVertical: 4,
  },
  categoryChip: {
    minWidth: 96,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    backgroundColor: "#E2E8F0",
    justifyContent: "center",
    alignItems: "center",
  },
  categoryChipActive: {
    backgroundColor: "#0F172A",
  },
  categoryChipIcon: {
    fontSize: 22,
    marginBottom: 4,
  },
  categoryChipText: {
    color: "#334155",
    fontWeight: "900",
    fontSize: 13,
    textAlign: "center",
  },
  categoryChipTextActive: {
    color: "#FFFFFF",
  },
  emptyCategoryBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  emptyCategoryTitle: {
    color: "#0F172A",
    fontWeight: "900",
    fontSize: 15,
    textAlign: "center",
  },
  emptyCategoryText: {
    color: "#64748B",
    marginTop: 6,
    textAlign: "center",
    lineHeight: 20,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 16,
    paddingHorizontal: 16,
    backgroundColor: "#F8FAFC",
    fontSize: 15,
    color: "#0F172A",
    outlineStyle: "none" as never,
  },
  saveButton: {
    height: 54,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
  },
  saveIncomeButton: {
    backgroundColor: "#22C55E",
  },
  saveExpenseButton: {
    backgroundColor: "#DC2626",
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 16,
  },
});