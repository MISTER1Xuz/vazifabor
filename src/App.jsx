import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { initialCars } from "./data/initialCars";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import AuthPage from "./pages/AuthPage";
import CatalogPage from "./pages/CatalogPage";
import AddCarPage from "./pages/AddCarPage";
import AdminPanel from "./pages/AdminPanel";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);

  const [cars, setCars] = useState(() => {
    const saved = localStorage.getItem("avtoijara_cars");
    return saved ? JSON.parse(saved) : initialCars;
  });

  const [requests, setRequests] = useState(() => {
    const saved = localStorage.getItem("avtoijara_requests");
    return saved ? JSON.parse(saved) : [];
  });

  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("avtoijara_cars", JSON.stringify(cars));
  }, [cars]);

  useEffect(() => {
    localStorage.setItem("avtoijara_requests", JSON.stringify(requests));
  }, [requests]);

  const handleAddToCart = (car, days) => {
    const exists = cart.find((item) => item.id === car.id);
    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === car.id ? { ...item, days: item.days + days } : item
        )
      );
    } else {
      setCart([...cart, { ...car, days }]);
    }
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleSubmitRequest = (newCarRequest) => {
    setRequests([...requests, newCarRequest]);
  };

  const handleApproveRequest = (req) => {
    setCars([...cars, req]);
    setRequests(requests.filter((r) => r.id !== req.id));
  };

  const handleRejectRequest = (id) => {
    setRequests(requests.filter((r) => r.id !== id));
  };

  if (!user) {
    return <AuthPage onLogin={(u) => setUser(u)} />;
  }

  return (
    <BrowserRouter>
      <Navbar
        user={user}
        onLogout={() => setUser(null)}
        cartCount={cart.length}
        onOpenCart={() => setIsCartOpen(true)}
        pendingCount={requests.length}
      />

      <Routes>
        <Route
          path="/"
          element={<CatalogPage cars={cars} onAddToCart={handleAddToCart} />}
        />
        <Route
          path="/add"
          element={
            <AddCarPage
              cars={cars}
              setCars={setCars}
              user={user}
              onSubmitRequest={handleSubmitRequest}
            />
          }
        />
        <Route
          path="/admin"
          element={
            user.role === "admin" ? (
              <AdminPanel
                cars={cars}
                setCars={setCars}
                requests={requests}
                onApproveRequest={handleApproveRequest}
                onRejectRequest={handleRejectRequest}
              />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemove={handleRemoveFromCart}
        onClearCart={() => setCart([])}
      />
    </BrowserRouter>
  );
}
