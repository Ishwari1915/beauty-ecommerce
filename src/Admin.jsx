
import React, { useState } from "react";
import "./Admin.css";

function Admin() {
    const [adminLoggedIn, setAdminLoggedIn] = useState(false);

const [adminPassword, setAdminPassword] = useState("");

const loginAdmin = (e) => {
  e.preventDefault();

  if (adminPassword === "Beauty@123") {
    sessionStorage.setItem("beautyBlissAdmin", "true");
    setAdminLoggedIn(true);
  } else {
    alert("Incorrect Admin Password!");
  }
};

const logoutAdmin = () => {
  sessionStorage.removeItem("beautyBlissAdmin");
  setAdminLoggedIn(false);
};
  const [products, setProducts] = useState([
    { id: 1, name: "Lakme Foundation", price: 599, category: "Makeup" },
    { id: 2, name: "Mamaearth Face Wash", price: 299, category: "Skincare" },
    { id: 3, name: "Maybelline Lipstick", price: 399, category: "Makeup" }
  ]);

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    category: ""
  });

  const [activePage, setActivePage] = useState("Dashboard");

  const addProduct = (e) => {
    e.preventDefault();

    if (!newProduct.name || !newProduct.price || !newProduct.category) {
      alert("Please fill all fields");
      return;
    }

    setProducts([
      ...products,
      {
        id: Date.now(),
        ...newProduct,
        price: Number(newProduct.price)
      }
    ]);

    setNewProduct({ name: "", price: "", category: "" });
    alert("Product added successfully!");
    setActivePage("Products");
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  if (!adminLoggedIn) {
  return (
    <div className="admin-login">
      <h2>Beauty Bliss Admin Login</h2>

      <form onSubmit={loginAdmin}>
        <input
          type="password"
          placeholder="Enter Admin Password"
          value={adminPassword}
          onChange={(e) => setAdminPassword(e.target.value)}
        />

        <button type="submit">Login as Admin</button>
      </form>
    </div>
  );
}

  return (
    <div className="admin-container">

      <aside className="admin-sidebar">
        <h2>Beauty Bliss</h2>
        <p>Admin Panel</p>

        {["Dashboard", "Products", "Add Product", "Orders", "Customers"].map(
          (item) => (
            <button
              key={item}
              className={activePage === item ? "active" : ""}
              onClick={() => setActivePage(item)}
            >
              {item}
            </button>
          )
        )}
      </aside>

      <main className="admin-main">

       <header className="admin-header">
  <h2>{activePage}</h2>
  <span>Welcome, Admin 👋</span>

  <button onClick={logoutAdmin}>
    Logout
  </button>
</header>
        {activePage === "Dashboard" && (
          <>
            <div className="admin-cards">
              <div className="admin-card">
                <h3>Total Products</h3>
                <h1>{products.length}</h1>
              </div>

              <div className="admin-card">
                <h3>Total Orders</h3>
                <h1>125</h1>
              </div>

              <div className="admin-card">
                <h3>Total Customers</h3>
                <h1>89</h1>
              </div>

              <div className="admin-card">
                <h3>Total Revenue</h3>
                <h1>₹45,000</h1>
              </div>
            </div>

            <h2>Welcome to Beauty Bliss Admin Dashboard</h2>
            <p>Manage your beauty products, orders and customers here.</p>
          </>
        )}

        {activePage === "Add Product" && (
          <div className="admin-form">
            <h2>Add New Product</h2>

            <form onSubmit={addProduct}>
              <input
                type="text"
                placeholder="Product Name"
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, name: e.target.value })
                }
              />

              <input
                type="number"
                placeholder="Product Price"
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, price: e.target.value })
                }
              />

              <select
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, category: e.target.value })
                }
              >
                <option value="">Select Category</option>
                <option value="Makeup">Makeup</option>
                <option value="Skincare">Skincare</option>
                <option value="Haircare">Haircare</option>
                <option value="Fragrance">Fragrance</option>
              </select>

              <button type="submit">Add Product</button>
            </form>
          </div>
        )}

        {activePage === "Products" && (
          <div className="admin-table">
            <h2>Manage Products</h2>

            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.id}</td>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>₹{product.price}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => deleteProduct(product.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activePage === "Orders" && (
          <div className="admin-table">
            <h2>Recent Orders</h2>
            <p>Order management will be connected to your database.</p>
          </div>
        )}

        {activePage === "Customers" && (
          <div className="admin-table">
            <h2>Customer Management</h2>
            <p>Customer details will appear here.</p>
          </div>
        )}

      </main>
    </div>
  );
}

export default Admin;
