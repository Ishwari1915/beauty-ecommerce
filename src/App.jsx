import React, { useEffect, useState } from "react";
import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

// IMAGE PATH
const IMAGE_BASE = import.meta.env.BASE_URL + "images/";

// IMAGE PATH FIX FUNCTION
const getImageUrl = (image) => {
  if (!image) return IMAGE_BASE + "faceserum.jpeg";

  if (image.startsWith("/images/")) {
    return IMAGE_BASE + image.replace("/images/", "");
  }

  if (image.startsWith("images/")) {
    return IMAGE_BASE + image.replace("images/", "");
  }

  return image;
};

// INITIAL PRODUCTS
const initialProducts = [
  { id: 1, name: "Face Serum", category: "Skincare", price: 499, image: IMAGE_BASE + "faceserum.jpeg" },
  { id: 2, name: "Face Wash", category: "Skincare", price: 299, image: IMAGE_BASE + "facewash.jpeg" },
  { id: 3, name: "Face Toner", category: "Skincare", price: 349, image: IMAGE_BASE + "facetoner.jpeg" },
  { id: 4, name: "Sunscreen", category: "Skincare", price: 399, image: IMAGE_BASE + "sunscreen.jpeg" },
  { id: 5, name: "Face Cream", category: "Skincare", price: 450, image: IMAGE_BASE + "face_cream.jpeg" },
  { id: 6, name: "Foundation", category: "Makeup", price: 699, image: IMAGE_BASE + "foundation.jpeg" },
  { id: 7, name: "Blush", category: "Makeup", price: 399, image: IMAGE_BASE + "blush.jpeg" },
  { id: 8, name: "Eyeshadow", category: "Makeup", price: 599, image: IMAGE_BASE + "eyeshadow.jpeg" },
  { id: 9, name: "Mascara", category: "Makeup", price: 299, image: IMAGE_BASE + "mascara.jpeg" },
  { id: 10, name: "Compact Powder", category: "Makeup", price: 449, image: IMAGE_BASE + "compact.jpeg" },
  { id: 11, name: "Eyebrow Pencil", category: "Makeup", price: 199, image: IMAGE_BASE + "eyebrow_pencil.jpeg" },
  { id: 12, name: "Shampoo", category: "Haircare", price: 349, image: IMAGE_BASE + "shampoo.jpeg" },
  { id: 13, name: "Conditioner", category: "Haircare", price: 299, image: IMAGE_BASE + "conditioner.jpeg" },
  { id: 14, name: "Hair Serum", category: "Haircare", price: 399, image: IMAGE_BASE + "hairserum.jpeg" },
  { id: 15, name: "Hair Mask", category: "Haircare", price: 499, image: IMAGE_BASE + "hairmask.jpeg" },
  { id: 16, name: "Hair Oil", category: "Haircare", price: 249, image: IMAGE_BASE + "hairoil.jpeg" },
  { id: 17, name: "Makeup Brush", category: "Accessories", price: 299, image: IMAGE_BASE + "brushes.jpeg" },
  { id: 18, name: "Beauty Blender", category: "Accessories", price: 199, image: IMAGE_BASE + "blender.jpeg" },
  { id: 19, name: "Makeup Remover", category: "Accessories", price: 349, image: IMAGE_BASE + "makeup_remover.jpeg" },
  { id: 20, name: "Nail Polish", category: "Accessories", price: 149, image: IMAGE_BASE + "nailpolish.jpeg" },
  { id: 21, name: "Lipstick", category: "Makeup", price: 299, image: IMAGE_BASE + "lipstick.jpeg" },
  { id: 22, name: "Lip Gloss", category: "Makeup", price: 249, image: IMAGE_BASE + "lipgloss.jpeg" },
  { id: 23, name: "Highlighter", category: "Makeup", price: 399, image: IMAGE_BASE + "highlighter.jpeg" },
  { id: 24, name: "Kajal", category: "Makeup", price: 199, image: IMAGE_BASE + "kajal.jpeg" },
  { id: 25, name: "Makeup Primer", category: "Makeup", price: 449, image: IMAGE_BASE + "primer.jpeg" },
  { id: 26, name: "Moisturizer", category: "Skincare", price: 349, image: IMAGE_BASE + "moisturizer.jpeg" },
  { id: 27, name: "Aloe Vera Gel", category: "Skincare", price: 199, image: IMAGE_BASE + "aloevera.jpeg" },
  { id: 28, name: "Face Scrub", category: "Skincare", price: 249, image: IMAGE_BASE + "facescrub.jpeg" },
  { id: 29, name: "Face Mask", category: "Skincare", price: 299, image: IMAGE_BASE + "facemask.jpeg" },
  { id: 30, name: "Under Eye Cream", category: "Skincare", price: 399, image: IMAGE_BASE + "undereye.jpeg" },
  { id: 31, name: "Hair Spray", category: "Haircare", price: 299, image: IMAGE_BASE + "hairspray.jpeg" },
  { id: 32, name: "Dry Shampoo", category: "Haircare", price: 349, image: IMAGE_BASE + "dryshampoo.jpeg" },
  { id: 33, name: "Conditioner Spray", category: "Haircare", price: 299, image: IMAGE_BASE + "conditionerspray.jpeg" },
  { id: 34, name: "Hair Gel", category: "Haircare", price: 199, image: IMAGE_BASE + "hairgel.jpeg" },
  { id: 35, name: "Hair Growth Oil", category: "Haircare", price: 399, image: IMAGE_BASE + "hairgrowthoil.jpeg" },
  { id: 36, name: "Nail File", category: "Accessories", price: 99, image: IMAGE_BASE + "nailfile.jpeg" },
  { id: 37, name: "Nail Cutter", category: "Accessories", price: 149, image: IMAGE_BASE + "nailcutter.jpeg" },
  { id: 38, name: "Eyelash Curler", category: "Accessories", price: 199, image: IMAGE_BASE + "eyelashcurler.jpeg" },
  { id: 39, name: "Makeup Pouch", category: "Accessories", price: 299, image: IMAGE_BASE + "makeuppouch.jpeg" },
  { id: 40, name: "Hair Brush", category: "Accessories", price: 249, image: IMAGE_BASE + "hairbrush.jpeg" }
];

const trackingSteps = [
  "Order Placed",
  "Order Confirmed",
  "Shipped",
  "Out for Delivery",
  "Delivered"
];

// CUSTOMER WEBSITE
function Home({ products, orders }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("beautyBlissCart") || "[]")
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showCheckout, setShowCheckout] = useState(false);

  const [loggedInUser, setLoggedInUser] = useState(() =>
    JSON.parse(localStorage.getItem("beautyBlissLoggedIn") || "null")
  );

  useEffect(() => {
    localStorage.setItem("beautyBlissCart", JSON.stringify(cart));
  }, [cart]);

  // LOGIN NANTAR CHECKOUT OPEN KARNE
  useEffect(() => {
    if (location.state?.openCheckout && loggedInUser) {
      setShowCheckout(true);
      window.history.replaceState({}, document.title);
    }
  }, [location.state, loggedInUser]);

  // CHECKOUT OPEN ZALYAVAR AUTOMATIC SCROLL
  useEffect(() => {
    if (showCheckout) {
      const checkoutTimer = setTimeout(() => {
        const checkoutElement = document.getElementById("checkout-section");

        if (checkoutElement) {
          checkoutElement.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      }, 150);

      return () => clearTimeout(checkoutTimer);
    }
  }, [showCheckout]);

  const addToCart = (product) => {
    const productToAdd = {
      ...product,
      image: getImageUrl(product.image)
    };

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...productToAdd, quantity: 1 }]);
    }

    alert(product.name + " added to cart!");
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || product.category === category)
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1), 0
  );

  const proceedToCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const user = JSON.parse(
      localStorage.getItem("beautyBlissLoggedIn") || "null"
    );

    if (!user) {
      alert("Please Login or Register before placing your order.");
      navigate("/login", { state: { checkout: true } });
      return;
    }

    setShowCheckout(true);
  };

  // PLACE ORDER
  const placeOrder = (e) => {
    e.preventDefault();

    const user = JSON.parse(
      localStorage.getItem("beautyBlissLoggedIn") || "null"
    );

    if (!user) {
      navigate("/login", { state: { checkout: true } });
      return;
    }

    const formData = new FormData(e.currentTarget);

    const newOrder = {
      orderId: "BB" + Date.now(),
      orderDate: new Date().toLocaleString(),

      customer: {
        fullName: formData.get("fullName"),
        mobile: formData.get("mobile"),
        email: user.email,
        house: formData.get("house"),
        street: formData.get("street"),
        city: formData.get("city"),
        state: formData.get("state"),
        pinCode: formData.get("pinCode")
      },

      paymentMethod: formData.get("payment"),
      items: cart.map(item => ({
        ...item,
        image: getImageUrl(item.image)
      })),
      totalAmount: total,

      status: "Order Placed",
      courierName: "",
      trackingNumber: "",
      shippingDate: "",
      expectedDeliveryDate: "",

      statusHistory: [
        {
          status: "Order Placed",
          date: new Date().toLocaleString()
        }
      ]
    };

    const updatedOrders = [
      newOrder,
      ...JSON.parse(localStorage.getItem("beautyBlissOrders") || "[]")
    ];

    localStorage.setItem(
      "beautyBlissOrders",
      JSON.stringify(updatedOrders)
    );

    window.dispatchEvent(new Event("ordersUpdated"));

    alert("Order Placed Successfully! Your Order ID: " + newOrder.orderId);

    setCart([]);
    setShowCheckout(false);
    localStorage.removeItem("beautyBlissCart");
  };

  const logout = () => {
    localStorage.removeItem("beautyBlissLoggedIn");
    setLoggedInUser(null);
    alert("Logged out successfully!");
  };

  const myOrders = orders.filter(
    order => order.customer?.email === loggedInUser?.email
  );

  return (
    <div>
      {/* NAVBAR */}
      <nav className="navbar">
        <h2>Beauty Bliss</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#cart">Cart ({cart.length})</a>

          {loggedInUser && <a href="#my-orders">My Orders</a>}

          {loggedInUser ? (
            <>
              <span>Hi, {loggedInUser.name}</span>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}

          {/* CUSTOMER NAVBAR MADHE ADMIN LINK NAHI */}
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <h1>Discover Your Beauty</h1>
        <p>Explore the best beauty, makeup and skincare products.</p>
        <a href="#products">
          <button>Shop Now</button>
        </a>
      </section>

      {/* PRODUCTS */}
      <section className="products" id="products">
        <h1>Our Beauty Collection</h1>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="search-box"
        />

        <div className="categories">
          {["All", "Makeup", "Skincare", "Haircare", "Accessories"].map(item => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={category === item ? "active" : ""}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="product-container">
          {filteredProducts.map(product => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img
                  src={getImageUrl(product.image)}
                  alt={product.name}
                  onError={e => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = IMAGE_BASE + "faceserum.jpeg";
                  }}
                />
              </div>

              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <h4>₹{product.price}</h4>

              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}

          {filteredProducts.length === 0 && <p>No products found.</p>}
        </div>
      </section>

      {/* SHOPPING CART */}
      <section className="cart-section" id="cart">
        <h1>My Shopping Cart</h1>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div>
            {cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img
                  src={getImageUrl(item.image)}
                  alt={item.name}
                  className="cart-item-image"
                  onError={e => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = IMAGE_BASE + "faceserum.jpeg";
                  }}
                />

                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>Price: ₹{item.price}</p>

                  <div className="quantity-controls">
                    <button onClick={() =>
                      setCart(prev => prev.map(p =>
                        p.id === item.id
                          ? { ...p, quantity: Math.max(1, (p.quantity || 1) - 1) }
                          : p
                      ))
                    }>-</button>

                    <span>{item.quantity || 1}</span>

                    <button onClick={() =>
                      setCart(prev => prev.map(p =>
                        p.id === item.id
                          ? { ...p, quantity: (p.quantity || 1) + 1 }
                          : p
                      ))
                    }>+</button>
                  </div>

                  <p>Total: ₹{item.price * (item.quantity || 1)}</p>

                  <button
                    className="remove-btn"
                    onClick={() => setCart(prev =>
                      prev.filter(p => p.id !== item.id)
                    )}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="order-summary">
              <h2>Order Summary</h2>
              <p>Subtotal: ₹{total}</p>
              <h3>Total Amount: ₹{total}</h3>

              <button onClick={proceedToCheckout}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </section>

      {/* CHECKOUT */}
      {showCheckout && (
        <section
          className="checkout-section"
          id="checkout-section"
          style={{ scrollMarginTop: "25px" }}
        >
          <h2>Checkout</h2>

          <form onSubmit={placeOrder}>
            <h3>Customer Details</h3>

            <input
              name="fullName"
              placeholder="Full Name"
              defaultValue={loggedInUser?.name || ""}
              required
            />

            <input
              name="mobile"
              type="tel"
              placeholder="Mobile Number"
              pattern="[0-9]{10}"
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={loggedInUser?.email || ""}
              readOnly
              required
            />

            <h3>Delivery Address</h3>

            <input name="house" placeholder="House / Flat Number" required />
            <input name="street" placeholder="Street / Area" required />
            <input name="city" placeholder="City" required />
            <input name="state" placeholder="State" required />

            <input
              name="pinCode"
              placeholder="PIN Code"
              pattern="[0-9]{6}"
              required
            />

            <h3>Payment Method</h3>

            <label>
              <input type="radio" name="payment" value="COD" required />
              Cash on Delivery
            </label>

            <label>
              <input type="radio" name="payment" value="UPI" />
              UPI
            </label>

            <label>
              <input type="radio" name="payment" value="Card" />
              Debit / Credit Card
            </label>

            <h3>Total Amount: ₹{total}</h3>

            <button type="submit">Place Order</button>

            <button
              type="button"
              onClick={() => setShowCheckout(false)}
            >
              Cancel
            </button>
          </form>
        </section>
      )}

      {/* MY ORDERS AND ORDER TRACKING */}
      {loggedInUser && (
        <section className="cart-section order-tracking-section" id="my-orders">
          <h1>My Orders & Track Order</h1>

          {myOrders.length === 0 ? (
            <p>You have not placed any orders yet.</p>
          ) : (
            myOrders.map(order => {
              const currentStep = trackingSteps.indexOf(order.status);

              return (
                <div
                  key={order.orderId}
                  className="order-tracking-card"
                >
                  <h2>Order ID: {order.orderId}</h2>
                  <p>Order Date: {order.orderDate}</p>
                  <h3>Current Status: {order.status}</h3>
                  <p>Total Amount: ₹{order.totalAmount}</p>

                  {order.courierName && (
                    <p>Courier: {order.courierName}</p>
                  )}

                  {order.trackingNumber && (
                    <p>Tracking Number: {order.trackingNumber}</p>
                  )}

                  {order.shippingDate && (
                    <p>Shipping Date: {order.shippingDate}</p>
                  )}

                  {order.expectedDeliveryDate && (
                    <p>Expected Delivery: {order.expectedDeliveryDate}</p>
                  )}

                  <h3>Track Your Order</h3>

                  <div style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "10px",
                    margin: "15px 0"
                  }}>
                    {trackingSteps.map((step, index) => (
                      <div
                        key={step}
                        style={{
                          padding: "10px",
                          borderRadius: "8px",
                          background: index <= currentStep ? "#c64f78" : "#eee",
                          color: index <= currentStep ? "white" : "#555",
                          fontSize: "13px"
                        }}
                      >
                        {index <= currentStep ? "✓ " : "○ "}
                        {step}
                      </div>
                    ))}
                  </div>

                  <h3 className="ordered-products-title">Products in this Order</h3>

                  <div className="ordered-products-grid">
                    {(order.items || []).map((item, index) => {
                      const matchingProduct = products.find(
                        product => String(product.id) === String(item.id)
                      );

                      const productImage = matchingProduct?.image || item.image;
                      const productPrice = item.price ?? matchingProduct?.price;

                      return (
                        <div
                          className="ordered-product-card"
                          key={`${item.id || item.name}-${index}`}
                        >
                          {productImage ? (
                            <img
                              src={getImageUrl(productImage)}
                              alt={item.name || "Ordered product"}
                              onError={e => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.style.display = "none";
                              }}
                            />
                          ) : (
                            <div className="ordered-product-no-image">No Image</div>
                          )}

                          <div className="ordered-product-details">
                            <h4>{item.name}</h4>
                            <p>Quantity: {item.quantity || 1}</p>
                            {productPrice !== undefined && (
                              <p>Price: ₹{productPrice}</p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </section>
      )}

      {/* ABOUT */}
      <section
        className="about"
        id="about"
        style={{
          backgroundImage: `url("${IMAGE_BASE}abt_banner.jpeg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      >
        <h1>About Beauty Bliss</h1>
        <p>
          Beauty Bliss is an online beauty store offering
          makeup, skincare, haircare and beauty accessories.
          Our goal is to provide quality beauty products
          at affordable prices.
        </p>
      </section>

      {/* CONTACT */}
      <footer id="contact">
        <h2>Beauty Bliss</h2>
        <p>Contact: 9876543210</p>
        <p>Mail: beautybliss@gmail.com</p>
        <p>© 2026 Beauty Bliss. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

// LOGIN AND REGISTRATION
function LoginRegister() {
  const navigate = useNavigate();
  const location = useLocation();

  const isRegisterPage = location.pathname === "/register";
  const checkoutRequested = location.state?.checkout || false;

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    password: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(
      localStorage.getItem("beautyBlissUsers") || "[]"
    );

    if (isRegisterPage) {
      const existingUser = users.find(
        user => user.email.toLowerCase() === form.email.toLowerCase()
      );

      if (existingUser) {
        alert("This email is already registered. Please Login.");
        navigate("/login", {
          state: { checkout: checkoutRequested }
        });
        return;
      }

      const newUser = {
        name: form.name,
        mobile: form.mobile,
        email: form.email,
        password: form.password
      };

      users.push(newUser);

      localStorage.setItem(
        "beautyBlissUsers",
        JSON.stringify(users)
      );

      localStorage.setItem(
        "beautyBlissLoggedIn",
        JSON.stringify({
          name: newUser.name,
          email: newUser.email,
          mobile: newUser.mobile
        })
      );

      alert("Registration Successful!");

      navigate("/", {
        state: { openCheckout: checkoutRequested }
      });

      return;
    }

    const existingUser = users.find(
      user =>
        user.email.toLowerCase() === form.email.toLowerCase() &&
        user.password === form.password
    );

    if (!existingUser) {
      alert("Invalid Email or Password!");
      return;
    }

    localStorage.setItem(
      "beautyBlissLoggedIn",
      JSON.stringify({
        name: existingUser.name,
        email: existingUser.email,
        mobile: existingUser.mobile
      })
    );

    alert("Login Successful!");

    navigate("/", {
      state: { openCheckout: checkoutRequested }
    });
  };

  return (
    <div className="auth-container">
      <style>{`
        .auth-container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #fff0f5;
          padding: 20px;
          font-family: Arial, sans-serif;
          box-sizing: border-box;
        }
        .auth-box {
          width: 100%;
          max-width: 420px;
          background: white;
          padding: 35px;
          border-radius: 15px;
          box-shadow: 0 5px 25px rgba(0,0,0,0.12);
          text-align: center;
          box-sizing: border-box;
        }
        .auth-box h1 { color: #c64f78; margin-bottom: 10px; }
        .auth-box h2 { color: #444; margin-bottom: 25px; }
        .auth-box form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .auth-box input {
          width: 100%;
          box-sizing: border-box;
          padding: 13px;
          border: 1px solid #ddd;
          border-radius: 7px;
          font-size: 15px;
        }
        .auth-box form button {
          padding: 13px;
          background: #c64f78;
          color: white;
          border: none;
          border-radius: 7px;
          font-size: 16px;
          cursor: pointer;
        }
        .auth-box p { margin: 20px 0; color: #555; }
        .auth-box .switch-auth {
          border: none;
          background: none;
          color: #c64f78;
          font-weight: bold;
          cursor: pointer;
          margin-left: 5px;
        }
        .auth-box a { color: #c64f78; text-decoration: none; }
      `}</style>

      <div className="auth-box">
        <h1>Beauty Bliss</h1>

        <h2>
          {isRegisterPage ? "Create Your Account" : "Welcome Back!"}
        </h2>

        <p>
          {isRegisterPage
            ? "Register to continue shopping"
            : "Login to your Beauty Bliss account"}
        </p>

        <form onSubmit={handleSubmit}>
          {isRegisterPage && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                value={form.name}
                onChange={e =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />

              <input
                type="tel"
                placeholder="Mobile Number"
                pattern="[0-9]{10}"
                value={form.mobile}
                onChange={e =>
                  setForm({ ...form, mobile: e.target.value })
                }
                required
              />
            </>
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={e =>
              setForm({ ...form, email: e.target.value })
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            minLength="6"
            value={form.password}
            onChange={e =>
              setForm({ ...form, password: e.target.value })
            }
            required
          />

          <button type="submit">
            {isRegisterPage ? "Register" : "Login"}
          </button>
        </form>

        <p>
          {isRegisterPage
            ? "Already have an account?"
            : "New to Beauty Bliss?"}

          {isRegisterPage ? (
            <Link
              className="switch-auth"
              to="/login"
              state={{ checkout: checkoutRequested }}
            >
              Login
            </Link>
          ) : (
            <Link
              className="switch-auth"
              to="/register"
              state={{ checkout: checkoutRequested }}
            >
              Create Account
            </Link>
          )}
        </p>

        <Link to="/">← Back to Home</Link>
      </div>
    </div>
  );
}

// ADMIN DASHBOARD
function Admin({ products, setProducts }) {
  const [activePage, setActivePage] = useState("Dashboard");

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    category: "",
    image: ""
  });

  const [showOrders, setShowOrders] = useState(() =>
    JSON.parse(localStorage.getItem("beautyBlissOrders") || "[]")
  );

  useEffect(() => {
    const updateOrders = () => {
      setShowOrders(
        JSON.parse(localStorage.getItem("beautyBlissOrders") || "[]")
      );
    };

    window.addEventListener("ordersUpdated", updateOrders);
    window.addEventListener("storage", updateOrders);

    return () => {
      window.removeEventListener("ordersUpdated", updateOrders);
      window.removeEventListener("storage", updateOrders);
    };
  }, []);

  const addProduct = (e) => {
    e.preventDefault();

    const product = {
      id: Date.now(),
      name: newProduct.name,
      price: Number(newProduct.price),
      category: newProduct.category,
      image: getImageUrl(newProduct.image || "faceserum.jpeg")
    };

    setProducts(prev => [...prev, product]);

    setNewProduct({
      name: "",
      price: "",
      category: "",
      image: ""
    });

    alert("Product added successfully!");
    setActivePage("Products");
  };

  const deleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  // UPDATE ORDER DETAILS
  const updateOrder = (orderId, field, value) => {
    const allOrders = JSON.parse(
      localStorage.getItem("beautyBlissOrders") || "[]"
    );

    const updatedOrders = allOrders.map(order => {
      if (order.orderId !== orderId) return order;

      const updatedOrder = {
        ...order,
        [field]: value
      };

      if (field === "status" && value !== order.status) {
        updatedOrder.statusHistory = [
          ...(order.statusHistory || []),
          {
            status: value,
            date: new Date().toLocaleString()
          }
        ];
      }

      return updatedOrder;
    });

    localStorage.setItem(
      "beautyBlissOrders",
      JSON.stringify(updatedOrders)
    );

    setShowOrders(updatedOrders);
    window.dispatchEvent(new Event("ordersUpdated"));
  };

  const revenue = showOrders.reduce(
    (sum, order) => sum + Number(order.totalAmount || 0), 0
  );

  const registeredUsers = JSON.parse(
    localStorage.getItem("beautyBlissUsers") || "[]"
  );

  return (
    <div className="admin-container">
      <style>{`
        .admin-container {
          display: flex;
          min-height: 100vh;
          background: #fff5f8;
          font-family: Arial, sans-serif;
        }
        .admin-sidebar {
          width: 240px;
          flex-shrink: 0;
          background: #c64f78;
          color: white;
          padding: 25px 15px;
        }
        .admin-sidebar h2 { font-size: 25px; }
        .admin-sidebar button {
          display: block;
          width: 100%;
          padding: 14px;
          margin: 10px 0;
          border: none;
          border-radius: 7px;
          background: transparent;
          color: white;
          text-align: left;
          font-size: 15px;
          cursor: pointer;
        }
        .admin-sidebar button:hover,
        .admin-sidebar button.active { background: #a93862; }
        .admin-main { flex: 1; min-width: 0; padding: 30px; }
        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 30px;
        }
        .admin-header h2 { color: #a93862; }
        .admin-cards {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 30px;
        }
        .admin-card {
          background: white;
          padding: 22px;
          border-radius: 12px;
          box-shadow: 0 3px 12px #00000010;
        }
        .admin-card h3 { color: #777; font-size: 14px; }
        .admin-card h1 { color: #c64f78; }
        .admin-content {
          background: white;
          padding: 25px;
          border-radius: 12px;
          overflow-x: auto;
        }
        .admin-form {
          display: flex;
          flex-direction: column;
          gap: 15px;
          max-width: 500px;
        }
        .admin-form input, .admin-form select {
          padding: 13px;
          border: 1px solid #ddd;
          border-radius: 7px;
          font-size: 15px;
        }
        .admin-form button, .admin-action {
          background: #c64f78;
          color: white;
          padding: 12px;
          border: none;
          border-radius: 7px;
          cursor: pointer;
        }
        .admin-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 550px;
        }
        .admin-table th, .admin-table td {
          padding: 13px;
          border-bottom: 1px solid #eee;
          text-align: left;
        }
        .admin-table th { background: #ffe4ed; }
        .admin-delete {
          background: #e74c3c;
          color: white;
          padding: 8px 12px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }
        .admin-back {
          color: white;
          display: inline-block;
          margin-top: 25px;
        }
        @media(max-width: 900px) {
          .admin-cards { grid-template-columns: repeat(2, 1fr); }
        }
        @media(max-width: 600px) {
          .admin-sidebar { width: 135px; padding: 15px 8px; }
          .admin-main { padding: 12px; }
          .admin-cards { grid-template-columns: 1fr; }
          .admin-content { padding: 12px; }
        }
      `}</style>

      <aside className="admin-sidebar">
        <h2>Beauty Bliss</h2>
        <p>Admin Panel</p>

        {["Dashboard", "Products", "Add Product", "Orders", "Customers"].map(item => (
          <button
            key={item}
            className={activePage === item ? "active" : ""}
            onClick={() => setActivePage(item)}
          >
            {item}
          </button>
        ))}

        <Link className="admin-back" to="/">
          ← Back to Website
        </Link>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <h2>{activePage}</h2>
          <span>Welcome, Admin 👋</span>
        </header>

        {/* DASHBOARD */}
        {activePage === "Dashboard" && (
          <>
            <div className="admin-cards">
              <div className="admin-card">
                <h3>Total Products</h3>
                <h1>{products.length}</h1>
              </div>

              <div className="admin-card">
                <h3>Total Orders</h3>
                <h1>{showOrders.length}</h1>
              </div>

              <div className="admin-card">
                <h3>Total Customers</h3>
                <h1>{registeredUsers.length}</h1>
              </div>

              <div className="admin-card">
                <h3>Total Revenue</h3>
                <h1>₹{revenue}</h1>
              </div>
            </div>

            <div className="admin-content">
              <h2>Welcome to Beauty Bliss Admin Dashboard</h2>
              <p>Manage your beauty products, orders and customers here.</p>
            </div>
          </>
        )}

        {/* ADD PRODUCT */}
        {activePage === "Add Product" && (
          <div className="admin-content">
            <h2>Add New Product</h2>

            <form className="admin-form" onSubmit={addProduct}>
              <input
                placeholder="Product Name"
                value={newProduct.name}
                onChange={e =>
                  setNewProduct({ ...newProduct, name: e.target.value })
                }
                required
              />

              <input
                type="number"
                min="1"
                placeholder="Product Price"
                value={newProduct.price}
                onChange={e =>
                  setNewProduct({ ...newProduct, price: e.target.value })
                }
                required
              />

              <select
                value={newProduct.category}
                onChange={e =>
                  setNewProduct({ ...newProduct, category: e.target.value })
                }
                required
              >
                <option value="">Select Category</option>
                <option value="Makeup">Makeup</option>
                <option value="Skincare">Skincare</option>
                <option value="Haircare">Haircare</option>
                <option value="Accessories">Accessories</option>
              </select>

              <input
                placeholder="Product Image Path (optional)"
                value={newProduct.image}
                onChange={e =>
                  setNewProduct({ ...newProduct, image: e.target.value })
                }
              />

              <button className="admin-action" type="submit">
                Add Product
              </button>
            </form>
          </div>
        )}

        {/* MANAGE PRODUCTS */}
        {activePage === "Products" && (
          <div className="admin-content">
            <h2>Manage Products</h2>

            <table className="admin-table">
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
                {products.map(product => (
                  <tr key={product.id}>
                    <td>{product.id}</td>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>₹{product.price}</td>
                    <td>
                      <button
                        className="admin-delete"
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

        {/* ORDERS AND DELIVERY MANAGEMENT */}
        {activePage === "Orders" && (
          <div className="admin-content">
            <h2>Customer Orders & Delivery Management</h2>

            {showOrders.length === 0 ? (
              <p>No orders available.</p>
            ) : (
              showOrders.map(order => (
                <div
                  key={order.orderId}
                  style={{
                    background: "#fff7fa",
                    border: "1px solid #f0c5d4",
                    borderRadius: "10px",
                    padding: "18px",
                    marginBottom: "20px"
                  }}
                >
                  <h3>Order ID: {order.orderId}</h3>

                  <p>
                    <strong>Customer:</strong>{" "}
                    {order.customer?.fullName} | {order.customer?.mobile}
                  </p>

                  <p>
                    <strong>Email:</strong> {order.customer?.email}
                  </p>

                  <p>
                    <strong>Payment:</strong> {order.paymentMethod}
                    {" | "}
                    <strong>Total:</strong> ₹{order.totalAmount}
                  </p>

                  <p>
                    <strong>Delivery Address:</strong>{" "}
                    {order.customer?.house}, {order.customer?.street},{" "}
                    {order.customer?.city}, {order.customer?.state} -{" "}
                    {order.customer?.pinCode}
                  </p>

                  <label><strong>Update Order Status:</strong></label>

                  <select
                    value={order.status || "Order Placed"}
                    onChange={e =>
                      updateOrder(order.orderId, "status", e.target.value)
                    }
                    style={{
                      padding: "9px",
                      margin: "8px",
                      borderRadius: "6px"
                    }}
                  >
                    {[
                      "Order Placed",
                      "Order Confirmed",
                      "Shipped",
                      "Out for Delivery",
                      "Delivered",
                      "Cancelled"
                    ].map(status => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>

                  <div className="admin-form" style={{ marginTop: "12px" }}>
                    <label>Courier Name</label>
                    <input
                      placeholder="e.g. Delhivery"
                      defaultValue={order.courierName || ""}
                      onBlur={e =>
                        updateOrder(order.orderId, "courierName", e.target.value)
                      }
                    />

                    <label>Tracking Number</label>
                    <input
                      placeholder="Enter Tracking Number"
                      defaultValue={order.trackingNumber || ""}
                      onBlur={e =>
                        updateOrder(order.orderId, "trackingNumber", e.target.value)
                      }
                    />

                    <label>Shipping Date</label>
                    <input
                      type="date"
                      defaultValue={order.shippingDate || ""}
                      onBlur={e =>
                        updateOrder(order.orderId, "shippingDate", e.target.value)
                      }
                    />

                    <label>Expected Delivery Date</label>
                    <input
                      type="date"
                      defaultValue={order.expectedDeliveryDate || ""}
                      onBlur={e =>
                        updateOrder(order.orderId, "expectedDeliveryDate", e.target.value)
                      }
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* CUSTOMERS */}
        {activePage === "Customers" && (
          <div className="admin-content">
            <h2>Registered Customers</h2>

            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
                </tr>
              </thead>

              <tbody>
                {registeredUsers.map((user, index) => (
                  <tr key={index}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.mobile}</td>
                  </tr>
                ))}

                {registeredUsers.length === 0 && (
                  <tr>
                    <td colSpan="3">No customers registered.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

// MAIN APP
function App() {
  const [products, setProducts] = useState(() => {
    const savedProducts = JSON.parse(
      localStorage.getItem("beautyBlissProducts") || "null"
    );

    if (!savedProducts) {
      return initialProducts;
    }

    // UPDATE OLD IMAGE PATHS IN SAVED PRODUCTS
    const initialProductsById = new Map(
      initialProducts.map(product => [String(product.id), product])
    );

    const updatedProducts = savedProducts.map(saved => {
      const originalProduct = initialProductsById.get(String(saved.id));

      return {
        ...saved,
        image: originalProduct
          ? originalProduct.image
          : getImageUrl(saved.image)
      };
    });

    // ADD ANY MISSING INITIAL PRODUCTS
    initialProducts.forEach(product => {
      const exists = updatedProducts.some(
        saved => String(saved.id) === String(product.id)
      );

      if (!exists) {
        updatedProducts.push(product);
      }
    });

    return updatedProducts;
  });

  useEffect(() => {
    localStorage.setItem("beautyBlissProducts", JSON.stringify(products));
  }, [products]);

  const [orders, setOrders] = useState(() =>
    JSON.parse(localStorage.getItem("beautyBlissOrders") || "[]")
  );

  useEffect(() => {
    const updateOrders = () => {
      setOrders(
        JSON.parse(localStorage.getItem("beautyBlissOrders") || "[]")
      );
    };

    window.addEventListener("ordersUpdated", updateOrders);
    window.addEventListener("storage", updateOrders);

    return () => {
      window.removeEventListener("ordersUpdated", updateOrders);
      window.removeEventListener("storage", updateOrders);
    };
  }, []);

  return (
    <BrowserRouter basename="/beauty-ecommerce">
      <Routes>
        <Route
          path="/"
          element={<Home products={products} orders={orders} />}
        />

        <Route
          path="/login"
          element={<LoginRegister />}
        />

        <Route
          path="/register"
          element={<LoginRegister />}
        />

        {/* HIDDEN ADMIN URL - CUSTOMER NAVBAR MADHE LINK NAHI */}
        <Route
          path="/bb-owner-control-7391"
          element={
            <Admin
              products={products}
              setProducts={setProducts}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;