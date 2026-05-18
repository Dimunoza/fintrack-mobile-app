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
  summaryCard: {
    backgroundColor: "#0F172A",
    borderRadius: 28,
    padding: 24,
    marginBottom: 16,
  },
  summaryLabel: {
    color: "#CBD5E1",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 8,
  },
  summaryValue: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "900",
    marginBottom: 18,
  },
  summaryRow: {
    flexDirection: "row",
    gap: 10,
  },
  summaryBox: {
    flex: 1,
    backgroundColor: "#111827",
    borderRadius: 16,
    padding: 14,
  },
  summaryBoxLabel: {
    color: "#94A3B8",
    fontSize: 12,
    marginBottom: 6,
  },
  summaryIncome: {
    color: "#22C55E",
    fontSize: 20,
    fontWeight: "900",
  },
  summaryExpense: {
    color: "#EF4444",
    fontSize: 20,
    fontWeight: "900",
  },
  infoCard: {
    backgroundColor: "#ECFDF5",
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#BBF7D0",
  },
  infoTitle: {
    color: "#14532D",
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 6,
  },
  infoText: {
    color: "#166534",
    fontSize: 13,
    lineHeight: 20,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 22,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#0F172A",
  },
  formSubtitle: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 4,
    marginBottom: 16,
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
    marginBottom: 12,
    outlineStyle: "none" as never,
  },
  iconSectionTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: "#334155",
    marginBottom: 10,
  },
  iconList: {
    gap: 10,
    paddingBottom: 12,
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#E2E8F0",
    justifyContent: "center",
    alignItems: "center",
  },
  iconButtonActive: {
    backgroundColor: "#0F172A",
  },
  iconButtonText: {
    fontSize: 24,
  },
  typeRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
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
  createButton: {
    height: 54,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  createIncomeButton: {
    backgroundColor: "#22C55E",
  },
  createExpenseButton: {
    backgroundColor: "#DC2626",
  },
  createButtonDisabled: {
    opacity: 0.6,
  },
  createButtonText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 16,
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "900",
  },
  list: {
    gap: 12,
    paddingBottom: 24,
  },
  categoryCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  categoryLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    paddingRight: 12,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  incomeIcon: {
    backgroundColor: "#DCFCE7",
  },
  expenseIcon: {
    backgroundColor: "#FEE2E2",
  },
  categoryIconText: {
    fontSize: 22,
  },
  categoryName: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "900",
  },
  categoryType: {
    color: "#64748B",
    marginTop: 4,
    fontSize: 13,
  },
  categoryActions: {
    alignItems: "flex-end",
    gap: 8,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  incomeBadge: {
    backgroundColor: "#DCFCE7",
  },
  expenseBadge: {
    backgroundColor: "#FEE2E2",
  },
  badgeText: {
    color: "#0F172A",
    fontSize: 12,
    fontWeight: "900",
  },
  deleteButton: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: "#FEE2E2",
  },
  deleteButtonDisabled: {
    opacity: 0.6,
  },
  deleteButtonText: {
    color: "#DC2626",
    fontSize: 12,
    fontWeight: "900",
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#0F172A",
  },
  emptyText: {
    color: "#64748B",
    marginTop: 8,
    textAlign: "center",
    lineHeight: 20,
  },
});