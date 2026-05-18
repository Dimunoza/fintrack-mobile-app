const API_URL = "http://127.0.0.1:8000";

export async function loginUser(email: string, password: string) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error al iniciar sesión");
  }

  return data;
}

export async function getDashboardSummary(token: string) {
  const response = await fetch(`${API_URL}/dashboard/summary`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error al obtener el resumen");
  }

  return data;
}

export async function getTransactions(
  token: string,
  filters?: {
    type?: "income" | "expense";
    month?: number;
    year?: number;
  }
) {
  const params = new URLSearchParams();

  if (filters?.type) {
    params.append("type", filters.type);
  }

  if (filters?.month) {
    params.append("month", String(filters.month));
  }

  if (filters?.year) {
    params.append("year", String(filters.year));
  }

  const queryString = params.toString();
  const url = queryString
    ? `${API_URL}/transactions/?${queryString}`
    : `${API_URL}/transactions/`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error al obtener transacciones");
  }

  return data;
}

export async function getCategories(token: string) {
  const response = await fetch(`${API_URL}/categories/`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error al obtener categorías");
  }

  return data;
}

export async function createCategory(
  token: string,
  name: string,
  type: "income" | "expense",
  icon: string
) {
  const response = await fetch(`${API_URL}/categories/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      name,
      type,
      icon,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error al crear categoría");
  }

  return data;
}

export async function createTransaction(
  token: string,
  payload: {
    category_id: number;
    type: "income" | "expense";
    amount: number;
    description?: string;
    transaction_date: string;
  }
) {
  const response = await fetch(`${API_URL}/transactions/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error al crear movimiento");
  }

  return data;
}

export async function deleteCategory(token: string, categoryId: number) {
  const response = await fetch(`${API_URL}/categories/${categoryId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error al eliminar categoría");
  }

  return data;
}

export async function deleteTransaction(token: string, transactionId: number) {
  const response = await fetch(`${API_URL}/transactions/${transactionId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error al eliminar movimiento");
  }

  return data;
}

export async function updateTransaction(
  token: string,
  transactionId: number,
  payload: {
    category_id?: number;
    type?: "income" | "expense";
    amount?: number;
    description?: string;
    transaction_date?: string;
  }
) {
  const response = await fetch(`${API_URL}/transactions/${transactionId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error al editar movimiento");
  }

  return data;
}