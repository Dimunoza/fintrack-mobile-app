import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { createCategory, deleteCategory, getCategories } from "../api/api";
import { getToken } from "../storage/authStorage";
import { styles } from "./CategoriesScreen.styles";

type Category = {
  id: number;
  user_id: number;
  name: string;
  type: "income" | "expense";
  icon: string;
  is_default: boolean;
  created_at: string;
};

type CategoriesScreenProps = {
  onBack: () => void;
};

const CATEGORY_ICONS = [
  "📌",
  "🍔",
  "🚌",
  "🏠",
  "💼",
  "💰",
  "🎂",
  "🛒",
  "💊",
  "📚",
  "🐶",
  "🎮",
  "⚡",
  "🚗",
  "☕",
  "👕",
  "🏋️",
  "🎁",
];

export default function CategoriesScreen({ onBack }: CategoriesScreenProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [icon, setIcon] = useState("📌");
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const customCategories = useMemo(() => {
    return categories.filter((category) => !category.is_default);
  }, [categories]);

  const incomeCount = useMemo(() => {
    return customCategories.filter((category) => category.type === "income")
      .length;
  }, [customCategories]);

  const expenseCount = useMemo(() => {
    return customCategories.filter((category) => category.type === "expense")
      .length;
  }, [customCategories]);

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

  async function handleCreateCategory() {
    try {
      if (!name.trim()) {
        Alert.alert("Campo requerido", "Ingresa el nombre de la categoría.");
        return;
      }

      setCreating(true);

      const token = await getToken();

      if (!token) {
        Alert.alert("Sesión inválida", "Debes iniciar sesión nuevamente.");
        return;
      }

      await createCategory(token, name.trim(), type, icon);

      setName("");
      setIcon("📌");
      await loadCategories();
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert("Error", error.message);
      } else {
        Alert.alert("Error", "No se pudo crear la categoría.");
      }
    } finally {
      setCreating(false);
    }
  }

  async function handleDeleteCategory(categoryId: number) {
    try {
      setDeletingId(categoryId);

      const token = await getToken();

      if (!token) {
        Alert.alert("Sesión inválida", "Debes iniciar sesión nuevamente.");
        return;
      }

      await deleteCategory(token, categoryId);
      await loadCategories();
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert("No se pudo eliminar", error.message);
      } else {
        Alert.alert("Error", "No se pudo eliminar la categoría.");
      }
    } finally {
      setDeletingId(null);
    }
  }

  function confirmDeleteCategory(category: Category) {
    if (Platform.OS === "web") {
      const confirmed = window.confirm(
        `¿Seguro que quieres eliminar "${category.name}"?`
      );

      if (confirmed) {
        handleDeleteCategory(category.id);
      }

      return;
    }

    Alert.alert(
      "Eliminar categoría",
      `¿Seguro que quieres eliminar "${category.name}"?`,
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: () => handleDeleteCategory(category.id),
        },
      ]
    );
  }

  useEffect(() => {
    loadCategories();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#22C55E" />
        <Text style={styles.loadingText}>Cargando categorías...</Text>
      </View>
    );
  }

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

          <Text style={styles.title}>Categorías</Text>
          <Text style={styles.subtitle}>
            Crea categorías personalizadas solo si las categorías base no cubren
            tu caso.
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Categorías personalizadas</Text>
          <Text style={styles.summaryValue}>{customCategories.length}</Text>

          <View style={styles.summaryRow}>
            <View style={styles.summaryBox}>
              <Text style={styles.summaryBoxLabel}>Ingresos</Text>
              <Text style={styles.summaryIncome}>{incomeCount}</Text>
            </View>

            <View style={styles.summaryBox}>
              <Text style={styles.summaryBoxLabel}>Gastos</Text>
              <Text style={styles.summaryExpense}>{expenseCount}</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Categorías base ya disponibles</Text>
          <Text style={styles.infoText}>
            Comida, Transporte, Vivienda, Servicios, Salud, Educación,
            Entretenimiento, Trabajo / Negocio, Ahorro, Deudas, Compras,
            Mascotas, Regalos y Otros ya están listas para usar al agregar
            movimientos.
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Nueva categoría personalizada</Text>
          <Text style={styles.formSubtitle}>
            Úsala solo si necesitas una categoría que no existe en las base.
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Ej: Pastelería, Proyecto personal"
            placeholderTextColor="#94A3B8"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.iconSectionTitle}>Ícono</Text>

          <FlatList
            data={CATEGORY_ICONS}
            keyExtractor={(item, index) => `${item}-${index}`}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.iconList}
            renderItem={({ item }) => {
              const selected = icon === item;

              return (
                <TouchableOpacity
                  style={[
                    styles.iconButton,
                    selected && styles.iconButtonActive,
                  ]}
                  onPress={() => setIcon(item)}
                >
                  <Text style={styles.iconButtonText}>{item}</Text>
                </TouchableOpacity>
              );
            }}
          />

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

          <TouchableOpacity
            style={[
              styles.createButton,
              creating && styles.createButtonDisabled,
              type === "income"
                ? styles.createIncomeButton
                : styles.createExpenseButton,
            ]}
            onPress={handleCreateCategory}
            disabled={creating}
          >
            <Text style={styles.createButtonText}>
              {creating ? "Creando..." : "Crear categoría"}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Tus categorías personalizadas</Text>
        </View>

        <FlatList
          data={customCategories}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>
                Sin categorías personalizadas
              </Text>
              <Text style={styles.emptyText}>
                Ya tienes categorías base disponibles al agregar movimientos.
                Crea una personalizada solo si necesitas una categoría especial.
              </Text>
            </View>
          }
          renderItem={({ item }) => {
            const isIncome = item.type === "income";
            const isDeleting = deletingId === item.id;

            return (
              <View style={styles.categoryCard}>
                <View style={styles.categoryLeft}>
                  <View
                    style={[
                      styles.categoryIcon,
                      isIncome ? styles.incomeIcon : styles.expenseIcon,
                    ]}
                  >
                    <Text style={styles.categoryIconText}>
                      {item.icon || "📌"}
                    </Text>
                  </View>

                  <View style={styles.categoryInfo}>
                    <Text style={styles.categoryName}>{item.name}</Text>
                    <Text style={styles.categoryType}>
                      {isIncome ? "Ingreso" : "Gasto"}
                    </Text>
                  </View>
                </View>

                <View style={styles.categoryActions}>
                  <View
                    style={[
                      styles.badge,
                      isIncome ? styles.incomeBadge : styles.expenseBadge,
                    ]}
                  >
                    <Text style={styles.badgeText}>
                      {isIncome ? "Ingreso" : "Gasto"}
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={[
                      styles.deleteButton,
                      isDeleting && styles.deleteButtonDisabled,
                    ]}
                    onPress={() => confirmDeleteCategory(item)}
                    disabled={isDeleting}
                  >
                    <Text style={styles.deleteButtonText}>
                      {isDeleting ? "Eliminando..." : "Eliminar"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          }}
        />
      </View>
    </ScrollView>
  );
}