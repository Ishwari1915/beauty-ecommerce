export const API_BASE_URL = "http://localhost:8080";

export const API = {
  async getOrders() {
    const response = await fetch(
      `${API_BASE_URL}/api/orders`
    );

    if (!response.ok) {
      throw new Error("Orders fetch failed");
    }

    return response.json();
  },

  async saveOrder(order) {
    const response = await fetch(
      `${API_BASE_URL}/api/orders`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(order)
      }
    );

    if (!response.ok) {
      throw new Error("Order save failed");
    }

    return response.json();
  }
};