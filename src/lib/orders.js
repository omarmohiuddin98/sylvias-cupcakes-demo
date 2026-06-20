// Demo storage — uses localStorage so the demo works instantly with zero setup.
// For the real production version, this gets swapped for Firebase (same as Cakexplode).

const KEY = "sylvias_demo_orders";

export function loadOrders() {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
  catch { return []; }
}

export function saveOrder(order) {
  const orders = loadOrders();
  orders.unshift(order);
  localStorage.setItem(KEY, JSON.stringify(orders));
  return order;
}

export function updateStatus(orderId, status) {
  const orders = loadOrders().map((o) => o.orderId === orderId ? { ...o, status } : o);
  localStorage.setItem(KEY, JSON.stringify(orders));
  return orders;
}
