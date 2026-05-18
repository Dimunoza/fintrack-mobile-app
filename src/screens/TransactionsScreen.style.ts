import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 24,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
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
  loadingBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    marginTop: 48,
    marginBottom: 20,
  },
  backText: {
    color: "#16A34A",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#0F172A",
  },
  subtitle: {
    color: "#64748B",
    marginTop: 6,
    fontSize: 15,
  },
  monthSelector: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  monthButton: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    alignItems: "center",
  },
  monthButtonText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "900",
  },
  monthLabelBox: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  monthLabel: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "900",
  },
  addTransactionButton: {
    height: 48,
    borderRadius: 16,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  addTransactionButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
  summaryCard: {
    backgroundColor: "#0F172A",
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
  },
  summaryLabel: {
    color: "#CBD5E1",
    fontSize: 14,
    marginBottom: 8,
  },
  summaryBalancePositive: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "900",
    marginBottom: 18,
  },
  summaryBalanceNegative: {
    color: "#FCA5A5",
    fontSize: 34,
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
    padding: 12,
  },
  summaryBoxLabel: {
    color: "#94A3B8",
    fontSize: 12,
    marginBottom: 6,
  },
  summaryIncome: {
    color: "#22C55E",
    fontSize: 15,
    fontWeight: "900",
  },
  summaryExpense: {
    color: "#EF4444",
    fontSize: 15,
    fontWeight: "900",
  },
  summaryCount: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
  filters: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  filterButton: {
    flex: 1,
    height: 44,
    borderRadius: 999,
    backgroundColor: "#E2E8F0",
    justifyContent: "center",
    alignItems: "center",
  },
  filterButtonActive: {
    backgroundColor: "#22C55E",
  },
  filterText: {
    color: "#334155",
    fontWeight: "800",
  },
  filterTextActive: {
    color: "#FFFFFF",
  },
  list: {
    paddingBottom: 24,
    gap: 12,
  },
  transactionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  transactionLeft: {
    flex: 1,
    paddingRight: 12,
  },
  transactionDescription: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "800",
  },
  transactionDate: {
    color: "#64748B",
    marginTop: 4,
    fontSize: 13,
  },
  transactionType: {
    color: "#94A3B8",
    marginTop: 4,
    fontSize: 13,
    fontWeight: "700",
  },
  incomeAmount: {
    color: "#16A34A",
    fontSize: 17,
    fontWeight: "900",
  },
  expenseAmount: {
    color: "#DC2626",
    fontSize: 17,
    fontWeight: "900",
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 24,
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
  },
  emptyText: {
    color: "#64748B",
    marginTop: 8,
    textAlign: "center",
  },
  transactionRight: {
  alignItems: "flex-end",
  gap: 8,
},

deleteTransactionButton: {
  paddingHorizontal: 12,
  paddingVertical: 7,
  borderRadius: 999,
  backgroundColor: "#FEE2E2",
},

deleteTransactionText: {
  color: "#DC2626",
  fontSize: 12,
  fontWeight: "900",
},
transactionActions: {
  flexDirection: "row",
  gap: 8,
},

editTransactionButton: {
  paddingHorizontal: 12,
  paddingVertical: 7,
  borderRadius: 999,
  backgroundColor: "#DBEAFE",
},

editTransactionText: {
  color: "#2563EB",
  fontSize: 12,
  fontWeight: "900",
},
});