import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { getDashboardSummary, getTransactions } from "../api/api";
import { deleteToken, getToken } from "../storage/authStorage";
import { styles } from "./HomeScreen.styles";

type DashboardSummary = {
  total_income: number;
  total_expense: number;
  balance: number;
  transactions_count: number;
};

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

type HomeScreenProps = {
  onLogout: () => void;
  onGoToTransactions: () => void;
  onGoToCategories: () => void;
  onGoToAddTransaction: () => void;
};

export default function HomeScreen({
  onLogout,
  onGoToTransactions,
  onGoToCategories,
  onGoToAddTransaction,
}: HomeScreenProps) {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [latestTransactions, setLatestTransactions] = useState<Transaction[]>(
    []
  );
  const [loading, setLoading] = useState(true);

  async function loadHomeData() {
    try {
      const token = await getToken();

      if (!token) {
        Alert.alert("Sesión inválida", "Debes iniciar sesión nuevamente.");
        onLogout();
        return;
      }

      const summaryData = await getDashboardSummary(token);
      const transactionsData = await getTransactions(token);

      setSummary(summaryData);
      setLatestTransactions(transactionsData.slice(0, 3));
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert("Error", error.message);
      } else {
        Alert.alert("Error", "No se pudo cargar el dashboard.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await deleteToken();
    onLogout();
  }

  function formatMoney(value: number) {
    return `$${Number(value || 0).toLocaleString("es-CL")}`;
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString("es-CL");
  }

  useEffect(() => {
    loadHomeData();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#22C55E" />
        <Text style={styles.loadingText}>Cargando dashboard...</Text>
      </View>
    );
  }

  const balance = summary?.balance || 0;
  const balanceIsPositive = balance >= 0;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>FinTrack</Text>
          <Text style={styles.subtitle}>Resumen de tus finanzas</Text>
        </View>

        <TouchableOpacity style={styles.tagsButton} onPress={onGoToCategories}>
          <Text style={styles.tagsButtonText}>🏷️</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Balance actual</Text>

        <Text
          style={
            balanceIsPositive
              ? styles.balanceValuePositive
              : styles.balanceValueNegative
          }
        >
          {formatMoney(balance)}
        </Text>

        <Text style={styles.balanceHint}>
          {balanceIsPositive
            ? "Vas en positivo. Sigue controlando tus gastos."
            : "Balance negativo. Revisa tus gastos del mes."}
        </Text>
      </View>

      <View style={styles.grid}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Ingresos</Text>
          <Text style={styles.income}>
            {formatMoney(summary?.total_income || 0)}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Gastos</Text>
          <Text style={styles.expense}>
            {formatMoney(summary?.total_expense || 0)}
          </Text>
        </View>
      </View>

      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.primaryAction}
          onPress={onGoToAddTransaction}
        >
          <Text style={styles.primaryActionText}>+ Agregar movimiento</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryAction}
          onPress={onGoToTransactions}
        >
          <Text style={styles.secondaryActionText}>Ver historial</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Últimos movimientos</Text>
      </View>

      <View style={styles.latestCard}>
        {latestTransactions.length === 0 ? (
          <View style={styles.emptyLatest}>
            <Text style={styles.emptyLatestTitle}>Sin movimientos</Text>
            <Text style={styles.emptyLatestText}>
              Agrega tu primer ingreso o gasto para comenzar.
            </Text>
          </View>
        ) : (
          latestTransactions.map((item) => {
            const isIncome = item.type === "income";

            return (
              <View key={item.id} style={styles.latestItem}>
                <View style={styles.latestLeft}>
                  <Text style={styles.latestDescription}>
                    {item.description || "Sin descripción"}
                  </Text>

                  <Text style={styles.latestDate}>
                    {formatDate(item.transaction_date)}
                  </Text>
                </View>

                <Text
                  style={isIncome ? styles.latestIncome : styles.latestExpense}
                >
                  {isIncome ? "+" : "-"}
                  {formatMoney(item.amount)}
                </Text>
              </View>
            );
          })
        )}
      </View>

      <View style={styles.footerActions}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}