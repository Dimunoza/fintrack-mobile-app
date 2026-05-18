import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

import AddTransactionScreen from "../screens/AddTransactionScreen";
import CategoriesScreen from "../screens/CategoriesScreen";
import HomeScreen from "../screens/HomeScreen";
import LoginScreen from "../screens/LoginScreen";
import TransactionsScreen from "../screens/TransactionsScreen";
import { getToken } from "../storage/authStorage";

type Screen =
  | "home"
  | "transactions"
  | "categories"
  | "addTransaction"
  | "editTransaction";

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

export default function Index() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [screen, setScreen] = useState<Screen>("home");
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);

  async function checkSession() {
    try {
      const token = await getToken();

      if (token) {
        setIsLoggedIn(true);
      }
    } catch (error) {
      console.log("Error revisando sesión:", error);
    } finally {
      setCheckingSession(false);
    }
  }

  useEffect(() => {
    checkSession();
  }, []);

  if (checkingSession) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#22C55E" />
      </View>
    );
  }

  if (!isLoggedIn) {
    return (
      <LoginScreen
        onLoginSuccess={() => {
          setIsLoggedIn(true);
          setScreen("home");
        }}
      />
    );
  }

  if (screen === "transactions") {
    return (
      <TransactionsScreen
        onBack={() => setScreen("home")}
        onGoToAddTransaction={() => setScreen("addTransaction")}
        onGoToEditTransaction={(transaction) => {
          setSelectedTransaction(transaction);
          setScreen("editTransaction");
        }}
      />
    );
  }

  if (screen === "categories") {
    return <CategoriesScreen onBack={() => setScreen("home")} />;
  }

  if (screen === "addTransaction") {
    return (
      <AddTransactionScreen
        onBack={() => setScreen("home")}
        onCreated={() => setScreen("home")}
      />
    );
  }

  if (screen === "editTransaction" && selectedTransaction) {
    return (
      <AddTransactionScreen
        onBack={() => {
          setSelectedTransaction(null);
          setScreen("transactions");
        }}
        onCreated={() => {
          setSelectedTransaction(null);
          setScreen("transactions");
        }}
        transactionToEdit={selectedTransaction}
      />
    );
  }

  return (
    <HomeScreen
      onLogout={() => {
        setIsLoggedIn(false);
        setSelectedTransaction(null);
        setScreen("home");
      }}
      onGoToTransactions={() => setScreen("transactions")}
      onGoToCategories={() => setScreen("categories")}
      onGoToAddTransaction={() => setScreen("addTransaction")}
    />
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    alignItems: "center",
  },
});