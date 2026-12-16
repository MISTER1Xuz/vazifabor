import { useState } from "react";

export default function CartDrawer({ isOpen, onClose, cart, onRemove, onClearCart }) {
  const [phone, setPhone] = useState("");
  const [ordered, setOrdered] = useState(false);

  if (!isOpen) return null;

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.days, 0);

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!phone.trim()) {
      alert("Iltimos, bog'lanish uchun telefon raqamingizni kiriting!");
      return;
    }
    setOrdered(true);
    setTimeout(() => {
      onClearCart();
      setOrdered(false);
      setPhone("");
      onClose();
    }, 2500);
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>🛒 Ijara Savati</h2>
          <button onClick={onClose} className="close-x">✕</button>
        </div>

        {ordered ? (
          <div className="order-success">
            <div className="check-icon">🎉</div>
            <h3>Buyurtma rasmiylashtirildi!</h3>
            <p>Operatorlarimiz tez orada siz bilan bog'lanishadi.</p>
          </div>
        ) : cart.length === 0 ? (
          <p className="empty-cart">Savatingiz hozircha bo'sh. Katalogdan mashina tanlang!</p>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-info">
                    <h4>{item.name}</h4>
                    <p>{item.days} kun × {item.price.toLocaleString()} so'm</p>
                    <b>{(item.days * item.price).toLocaleString()} so'm</b>
                  </div>
                  <button onClick={() => onRemove(item.id)} className="remove-item">🗑️</button>
                </div>
              ))}
            </div>

            <form onSubmit={handleCheckout} className="checkout-box">
              <div className="total-line">
                <span>Umumiy to'lov:</span>
                <b>{totalAmount.toLocaleString()} so'm</b>
              </div>
              <input
                type="tel"
                placeholder="Telefon raqamingiz (+998 90 ...)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <button type="submit" className="btn-primary full-width">
                ✅ Rasmiylashtirish
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
