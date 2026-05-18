import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { deleteTransaction, getTransactions } from "../api/api";
import { getToken } from "../storage/authStorage";
import { styles } from "./TransactionsScreen.style";

type Transaction = {
  id: number;
  user_id: number;
  category_id: number;
  type: "income" | "expense";
  amount: number;
  description: string | null;
  transaction_date: string;
  created_at: string;
};

type FilterType = "all" | "income" | "expense";

type TransactionsScreenProps = {
  onBack: () => void;
  onGoToAddTransaction: () => void;
  onGoToEditTransaction: (transaction: Transaction) => void;
};

const MONTH_NAMES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

export default function TransactionsScreen({
  onBack,
  onGoToAddTransaction,
  onGoToEditTransaction,
}: TransactionsScreenProps) {
  const today = new Date();

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(today.getFullYear());

  async function loadTransactions() {
    try {
      setLoading(true);

      const token = await getToken();

      if (!token) {
        Alert.alert("Sesión inválida", "Debes iniciar sesión nuevamente.");
        return;
      }

      const data = await getTransactions(token, {
        month: selectedMonth,
        year: selectedYear,
      });

      setTransactions(data);
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert("Error", error.message);
      } else {
        Alert.alert("Error", "No se pudieron cargar los movimientos.");
      }
    } finally {
      setLoading(false);
    }
  }
  async function handleDeleteTransaction(transactionId: number) {
    try {
      const token = await getToken();

      if (!token) {
        Alert.alert("Sesión inválida", "Debes iniciar sesión nuevamente.");
        return;
      }

      await deleteTransaction(token, transactionId);

      await loadTransactions();
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert("Error", error.message);
      } else {
        Alert.alert("Error", "No se pudo eliminar el movimiento.");
      }
    }
  }
  function confirmDeleteTransaction(transaction: Transaction) {
    const message = `¿Seguro que quieres eliminar "${transaction.description || "Sin descripción"
      }"?`;

    if (window.confirm) {
      const confirmed = window.confirm(message);

      if (confirmed) {
        handleDeleteTransaction(transaction.id);
      }

      return;
    }

    Alert.alert("Eliminar movimiento", message, [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: () => handleDeleteTransaction(transaction.id),
      },
    ]);
  }
  function goToPreviousMonth() {
    if (selectedMonth === 1) {
      setSelectedMonth(12);
      setSelectedYear((prev) => prev - 1);
      return;
    }

    setSelectedMonth((prev) => prev - 1);
  }

  function goToNextMonth() {
    if (selectedMonth === 12) {
      setSelectedMonth(1);
      setSelectedYear((prev) => prev + 1);
      return;
    }

    setSelectedMonth((prev) => prev + 1);
  }

  useEffect(() => {
    loadTransactions();
  }, [selectedMonth, selectedYear]);

  const filteredTransactions = useMemo(() => {
    if (filterType === "all") {
      return transactions;
    }

    return transactions.filter((item) => item.type === filterType);
  }, [transactions, filterType]);

  const summary = useMemo(() => {
    const totalIncome = filteredTransactions
      .filter((item) => item.type === "income")
      .reduce((acc, item) => acc + Number(item.amount), 0);

    const totalExpense = filteredTransactions
      .filter((item) => item.type === "expense")
      .reduce((acc, item) => acc + Number(item.amount), 0);

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      count: filteredTransactions.length,
    };
  }, [filteredTransactions]);

  function formatMoney(value: number) {
    return `$${Number(value || 0).toLocaleString("es-CL")}`;
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString("es-CL");
  }

  const selectedMonthLabel = `${MONTH_NAMES[selectedMonth - 1]} ${selectedYear}`;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backText}>← Volver</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Movimientos</Text>
        <Text style={styles.subtitle}>Historial mensual de ingresos y gastos</Text>
      </View>

      <View style={styles.monthSelector}>
        <TouchableOpacity style={styles.monthButton} onPress={goToPreviousMonth}>
          <Text style={styles.monthButtonText}>‹</Text>
        </TouchableOpacity>

        <View style={styles.monthLabelBox}>
          <Text style={styles.monthLabel}>{selectedMonthLabel}</Text>
        </View>

        <TouchableOpacity style={styles.monthButton} onPress={goToNextMonth}>
          <Text style={styles.monthButtonText}>›</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.addTransactionButton}
        onPress={onGoToAddTransaction}
      >
        <Text style={styles.addTransactionButtonText}>+ Agregar movimiento</Text>
      </TouchableOpacity>

      {loading ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#22C55E" />
          <Text style={styles.loadingText}>Cargando movimientos...</Text>
        </View>
      ) : (
        <>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Balance del mes</Text>
            <Text
              style={
                summary.balance >= 0
                  ? styles.summaryBalancePositive
                  : styles.summaryBalanceNegative
              }
            >
              {formatMoney(summary.balance)}
            </Text>

            <View style={styles.summaryRow}>
              <View style={styles.summaryBox}>
                <Text style={styles.summaryBoxLabel}>Ingresos</Text>
                <Text style={styles.summaryIncome}>
                  {formatMoney(summary.totalIncome)}
                </Text>
              </View>

              <View style={styles.summaryBox}>
                <Text style={styles.summaryBoxLabel}>Gastos</Text>
                <Text style={styles.summaryExpense}>
                  {formatMoney(summary.totalExpense)}
                </Text>
              </View>

              <View style={styles.summaryBox}>
                <Text style={styles.summaryBoxLabel}>Movs.</Text>
                <Text style={styles.summaryCount}>{summary.count}</Text>
              </View>
            </View>
          </View>

          <View style={styles.filters}>
            <TouchableOpacity
              style={[
                styles.filterButton,
                filterType === "all" && styles.filterButtonActive,
              ]}
              onPress={() => setFilterType("all")}
            >
              <Text
                style={[
                  styles.filterText,
                  filterType === "all" && styles.filterTextActive,
                ]}
              >
                Todos
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterButton,
                filterType === "income" && styles.filterButtonActive,
              ]}
              onPress={() => setFilterType("income")}
            >
              <Text
                style={[
                  styles.filterText,
                  filterType === "income" && styles.filterTextActive,
                ]}
              >
                Ingresos
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterButton,
                filterType === "expense" && styles.filterButtonActive,
              ]}
              onPress={() => setFilterType("expense")}
            >
              <Text
                style={[
                  styles.filterText,
                  filterType === "expense" && styles.filterTextActive,
                ]}
              >
                Gastos
              </Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={filteredTransactions}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.list}
            ListEmptyComponent={
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>Sin movimientos</Text>
                <Text style={styles.emptyText}>
                  No hay transacciones para este mes y filtro.
                </Text>
              </View>
            }
            renderItem={({ item }) => {
              const isIncome = item.type === "income";

              return (
                <View style={styles.transactionCard}>
                  <View style={styles.transactionLeft}>
                    <Text style={styles.transactionDescription}>
                      {item.description || "Sin descripción"}
                    </Text>

                    <Text style={styles.transactionDate}>
                      {formatDate(item.transaction_date)}
                    </Text>

                    <Text style={styles.transactionType}>
                      {isIncome ? "Ingreso" : "Gasto"}
                    </Text>
                  </View>

                  <View style={styles.transactionRight}>
                    <Text style={isIncome ? styles.incomeAmount : styles.expenseAmount}>
                      {isIncome ? "+" : "-"}
                      {formatMoney(item.amount)}
                    </Text>

                    <View style={styles.transactionActions}>
                      <TouchableOpacity
                        style={styles.editTransactionButton}
                        onPress={() => onGoToEditTransaction(item)}
                      >
                        <Text style={styles.editTransactionText}>Editar</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.deleteTransactionButton}
                        onPress={() => confirmDeleteTransaction(item)}
                      >
                        <Text style={styles.deleteTransactionText}>Eliminar</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              );
            }}
          />
        </>
      )}
    </View>
  );
}