import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { createTransaction, getCategories, updateTransaction } from "../api/api";
import { getToken } from "../storage/authStorage";
import { styles } from "./AddTransactionScreen.style";

type Category = {
  id: number;
  user_id: number;
  name: string;
  type: "income" | "expense";
  icon: string;
  is_default: boolean;
  created_at: string;
};

type TransactionToEdit = {
  id: number;
  user_id?: number;
  category_id: number;
  type: "income" | "expense";
  amount: number;
  description: string | null;
  transaction_date: string;
  created_at?: string;
};

type AddTransactionScreenProps = {
  onBack: () => void;
  onCreated: () => void;
  transactionToEdit?: TransactionToEdit | null;
};

export default function AddTransactionScreen({
  onBack,
  onCreated,
  transactionToEdit = null,
}: AddTransactionScreenProps) {
  const isEditing = Boolean(transactionToEdit);

  const [categories, setCategories] = useState<Category[]>([]);
  const [type, setType] = useState<"income" | "expense">(
    transactionToEdit?.type || "expense"
  );
  const [categoryId, setCategoryId] = useState<number | null>(
    transactionToEdit?.category_id || null
  );
  const [amount, setAmount] = useState(
    transactionToEdit ? String(transactionToEdit.amount) : ""
  );
  const [description, setDescription] = useState(
    transactionToEdit?.description || ""
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const filteredCategories = useMemo(() => {
    return categories.filter((category) => category.type === type);
  }, [categories, type]);

  const selectedCategory = useMemo(() => {
    return categories.find((category) => category.id === categoryId);
  }, [categories, categoryId]);

  async function loadCategories() {
    try {
      const token = await getToken();

      if (!token) {
        Alert.alert("Sesión inválida", "Debes iniciar sesión nuevamente.");
        return;
      }

      const data = await getCategories(token);
      setCategories(data);
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert("Error", error.message);
      } else {
        Alert.alert("Error", "No se pudieron cargar las categorías.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveTransaction() {
    try {
      if (!categoryId) {
        Alert.alert("Categoría requerida", "Selecciona una categoría.");
        return;
      }

      const numericAmount = Number(amount.replace(",", "."));

      if (!numericAmount || numericAmount <= 0) {
        Alert.alert("Monto inválido", "Ingresa un monto mayor a cero.");
        return;
      }

      setSaving(true);

      const token = await getToken();

      if (!token) {
        Alert.alert("Sesión inválida", "Debes iniciar sesión nuevamente.");
        return;
      }

      const payload = {
        category_id: categoryId,
        type,
        amount: numericAmount,
        description: description.trim() || undefined,
        transaction_date:
          transactionToEdit?.transaction_date || new Date().toISOString(),
      };

      if (isEditing && transactionToEdit) {
        await updateTransaction(token, transactionToEdit.id, payload);
      } else {
        await createTransaction(token, payload);
      }

      setAmount("");
      setDescription("");
      setCategoryId(null);

      onCreated();
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert("Error", error.message);
      } else {
        Alert.alert(
          "Error",
          isEditing
            ? "No se pudo actualizar el movimiento."
            : "No se pudo crear el movimiento."
        );
      }
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    if (!isEditing) {
      setCategoryId(null);
    }
  }, [type]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#22C55E" />
        <Text style={styles.loadingText}>Cargando categorías...</Text>
      </View>
    );
  }

  const isIncome = type === "income";

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <Text style={styles.backText}>← Volver</Text>
          </TouchableOpacity>

          <Text style={styles.title}>
            {isEditing ? "Editar movimiento" : "Agregar movimiento"}
          </Text>

          <Text style={styles.subtitle}>
            {isEditing
              ? "Modifica los datos del movimiento seleccionado."
              : "Registra ingresos o gastos usando categorías base o personalizadas."}
          </Text>
        </View>

        <View style={styles.heroCard}>
          <Text style={styles.heroLabel}>
            {isIncome ? "Ingreso" : "Gasto"}
          </Text>

          <View style={styles.amountRow}>
            <Text style={styles.currencySymbol}>$</Text>

            <TextInput
              style={styles.amountInput}
              placeholder="0"
              placeholderTextColor="#94A3B8"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
            />
          </View>

          <Text style={styles.heroHint}>
            {selectedCategory
              ? `${selectedCategory.icon || "📌"} ${selectedCategory.name}`
              : "Selecciona una categoría para continuar"}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Tipo de movimiento</Text>

          <View style={styles.typeRow}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                type === "expense" && styles.typeExpenseActive,
              ]}
              onPress={() => setType("expense")}
            >
              <Text
                style={[
                  styles.typeButtonText,
                  type === "expense" && styles.typeButtonTextActive,
                ]}
              >
                Gasto
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.typeButton,
                type === "income" && styles.typeIncomeActive,
              ]}
              onPress={() => setType("income")}
            >
              <Text
                style={[
                  styles.typeButtonText,
                  type === "income" && styles.typeButtonTextActive,
                ]}
              >
                Ingreso
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Categoría</Text>

          {filteredCategories.length === 0 ? (
            <View style={styles.emptyCategoryBox}>
              <Text style={styles.emptyCategoryTitle}>
                No tienes categorías de {isIncome ? "ingreso" : "gasto"}.
              </Text>
              <Text style={styles.emptyCategoryText}>
                Revisa que existan categorías base o crea una categoría
                personalizada.
              </Text>
            </View>
          ) : (
            <FlatList
              data={filteredCategories}
              keyExtractor={(item) => item.id.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryList}
              renderItem={({ item }) => {
                const selected = categoryId === item.id;

                return (
                  <TouchableOpacity
                    style={[
                      styles.categoryChip,
                      selected && styles.categoryChipActive,
                    ]}
                    onPress={() => setCategoryId(item.id)}
                  >
                    <Text
                      style={[
                        styles.categoryChipIcon,
                        selected && styles.categoryChipTextActive,
                      ]}
                    >
                      {item.icon || "📌"}
                    </Text>

                    <Text
                      style={[
                        styles.categoryChipText,
                        selected && styles.categoryChipTextActive,
                      ]}
                    >
                      {item.name}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          )}

          <Text style={styles.sectionTitle}>Descripción</Text>

          <TextInput
            style={styles.input}
            placeholder={
              isIncome
                ? "Ej: Sueldo, venta pastel, pago freelance..."
                : "Ej: Almuerzo, Uber, huevos para torta..."
            }
            placeholderTextColor="#94A3B8"
            value={description}
            onChangeText={setDescription}
          />

          <TouchableOpacity
            style={[
              styles.saveButton,
              saving && styles.saveButtonDisabled,
              isIncome ? styles.saveIncomeButton : styles.saveExpenseButton,
            ]}
            onPress={handleSaveTransaction}
            disabled={saving}
          >
            <Text style={styles.saveButtonText}>
              {saving
                ? isEditing
                  ? "Actualizando..."
                  : "Guardando..."
                : isEditing
                  ? "Actualizar movimiento"
                  : "Guardar movimiento"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}