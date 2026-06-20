import { useState, useCallback } from "react";
import Image from "next/image";
import DemoBanner from "@/components/DemoBanner";
import Receipt from "@/components/Receipt";
import { PRODUCTS, BUSINESS, genOrderId } from "@/lib/constants";
import { saveOrder } from "@/lib/orders";

const INITIAL_DETAILS = { name: "", phone: "", deliveryDate: "", deliveryTime: "" };

export default function OrderPage() {
  const [details, setDetails] = useState(INITIAL_DETAILS);
  const [cart, setCart] = useState([]);
  const [addIndex, setAddIndex] = useState(0);
  const [addQty, setAddQty] = useState(1);
  const [errors, setErrors] = useState({});
  const [receipt, setReceipt] = useState(null);

  const setDetail = useCallback((k, v) => setDetails((f) => ({ ...f, [k]: v })), []);

  const addToCart = () => {
    setCart((prev) => {
      const ex = prev.findIndex((i) => i.productIndex === addIndex);
      if (ex >= 0) return prev.map((it, i) => i === ex ? { ...it, qty: it.qty + addQty } : it);
      return [...prev, { productIndex: addIndex, qty: addQty }];
    });
    setAddQty(1);
  };
  const removeItem = (i) => setCart((prev) => prev.filter((_, idx) => idx !== i));
  const updateQty = (i, qty) => setCart((prev) => prev.map((it, idx) => idx === i ? { ...it, qty: Math.max(1, qty) } : it));

  const items = cart.map((c) => ({ ...c, product: PRODUCTS[c.productIndex] }));
  const total = items.reduce((s, i) => s + (i.product.price * i.qty), 0);

  const validate = () => {
    const e = {};
    if (!details.name.trim()) e.name = "Required";
    if (!details.phone.trim()) e.phone = "Required";
    if (!details.deliveryDate) e.deliveryDate = "Required";
    if (!details.deliveryTime) e.deliveryTime = "Required";
    if (cart.length === 0) e.cart = "Add at least one item";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    const order = {
      ...details,
      items: items.map((i) => ({ name: i.product.name, price: i.product.price, qty: i.qty, subtotal: i.product.price * i.qty })),
      orderId: genOrderId(),
      status: "New",
      createdAt: new Date().toISOString(),
    };
    saveOrder(order);
    setReceipt(order);
    setDetails(INITIAL_DETAILS);
    setCart([]);
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)" }}>
      <DemoBanner />

      <div style={{ background: "white", borderBottom: "1px solid var(--border)", padding: "0 16px" }}>
        <div style={{ maxWidth: 560, margin: "0 auto", display: "flex", alignItems: "center", gap: 10, height: 56 }}>
          <Image src="/logo.png" alt="Sylvia's Cupcakes" width={36} height={36}
            style={{ borderRadius: "50%", objectFit: "cover" }} />
          <div>
            <div style={{ fontFamily: "Fredoka, sans-serif", fontSize: 16, fontWeight: 600, color: "var(--pink-dark)", lineHeight: 1.2 }}>
              Sylvia's Cupcakes
            </div>
            <div style={{ fontSize: 10, color: "var(--text-muted)" }}>FAIRFIELD WEST · SYDNEY</div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 560, margin: "0 auto", padding: "0 16px 48px" }}>
        <div style={{ textAlign: "center", padding: "36px 0 24px" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
            <Image src="/logo.png" alt="Sylvia's Cupcakes" width={92} height={92}
              style={{ borderRadius: "50%", objectFit: "cover", border: "4px solid var(--cream-dark)", boxShadow: "0 8px 24px rgba(47,59,57,.15)" }} />
          </div>
          <h1 style={{ fontSize: 30, color: "var(--pink-dark)", marginBottom: 6 }}>Sylvia's Cupcakes</h1>
          <p style={{ color: "var(--text-muted)", fontSize: 13.5, lineHeight: 1.6 }}>
            No more DMs to track 💌 — order straight from here,<br />
            get an instant receipt, we get an organized order.
          </p>
        </div>

        <div className="card" style={{ boxShadow: "0 8px 30px rgba(232,114,154,.1)" }}>
          <h2 style={{ fontSize: 18, color: "var(--pink-dark)", marginBottom: 18 }}>Place your order</h2>

          <div className="form-row">
            <div className="form-group">
              <label>Your name</label>
              <input value={details.name} onChange={(e) => setDetail("name", e.target.value)} placeholder="Your name"
                style={errors.name ? { borderColor: "#c0392b" } : {}} />
              {errors.name && <p style={{ color: "#c0392b", fontSize: 12, marginTop: 4 }}>{errors.name}</p>}
            </div>
            <div className="form-group">
              <label>Phone / Instagram</label>
              <input value={details.phone} onChange={(e) => setDetail("phone", e.target.value)} placeholder="04XX XXX XXX"
                style={errors.phone ? { borderColor: "#c0392b" } : {}} />
              {errors.phone && <p style={{ color: "#c0392b", fontSize: 12, marginTop: 4 }}>{errors.phone}</p>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Pickup/delivery date</label>
              <input type="date" value={details.deliveryDate} onChange={(e) => setDetail("deliveryDate", e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                style={errors.deliveryDate ? { borderColor: "#c0392b" } : {}} />
              {errors.deliveryDate && <p style={{ color: "#c0392b", fontSize: 12, marginTop: 4 }}>{errors.deliveryDate}</p>}
            </div>
            <div className="form-group">
              <label>Time</label>
              <input type="time" value={details.deliveryTime} onChange={(e) => setDetail("deliveryTime", e.target.value)}
                style={errors.deliveryTime ? { borderColor: "#c0392b" } : {}} />
              {errors.deliveryTime && <p style={{ color: "#c0392b", fontSize: 12, marginTop: 4 }}>{errors.deliveryTime}</p>}
            </div>
          </div>

          <div style={{ height: 1, background: "var(--border)", margin: "18px 0" }} />

          <div style={{ background: "var(--cream)", border: "1.5px solid var(--border)", borderRadius: 14, padding: 14, marginBottom: 12 }}>
            <label style={{ marginBottom: 8 }}>Pick your cupcakes</label>
            <select value={addIndex} onChange={(e) => setAddIndex(Number(e.target.value))} style={{ marginBottom: 10 }}>
              {PRODUCTS.map((p, i) => (
                <option key={i} value={i}>{p.name} {p.price > 0 ? `— $${p.price}` : "— custom quote"}</option>
              ))}
            </select>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", border: "1.5px solid var(--border)", borderRadius: 10, overflow: "hidden", background: "white" }}>
                <button onClick={() => setAddQty((q) => Math.max(1, q - 1))} style={{ width: 34, height: 38, border: "none", background: "transparent", fontSize: 18, color: "var(--pink)" }}>−</button>
                <span style={{ width: 30, textAlign: "center", fontWeight: 600 }}>{addQty}</span>
                <button onClick={() => setAddQty((q) => q + 1)} style={{ width: 34, height: 38, border: "none", background: "transparent", fontSize: 18, color: "var(--pink)" }}>+</button>
              </div>
              <button className="btn-primary" onClick={addToCart} style={{ flex: 1, padding: 10, fontSize: 13.5 }}>+ Add to order</button>
            </div>
          </div>

          {errors.cart && <p style={{ color: "#c0392b", fontSize: 12, marginBottom: 10 }}>⚠ {errors.cart}</p>}

          {items.length > 0 && (
            <div style={{ border: "1.5px solid var(--border)", borderRadius: 14, overflow: "hidden", marginBottom: 18 }}>
              {items.map((it, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", borderBottom: i < items.length - 1 ? "1px solid var(--cream-dark)" : "none" }}>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 13 }}>{it.product.name}</p>
                    <p style={{ fontSize: 11.5, color: "var(--text-muted)" }}>Qty {it.qty}</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontWeight: 700, color: "var(--pink-dark)", fontSize: 13 }}>
                      {it.product.price > 0 ? `$${(it.product.price * it.qty).toFixed(2)}` : "TBD"}
                    </span>
                    <button onClick={() => removeItem(i)} style={{ width: 24, height: 24, borderRadius: 7, border: "none", background: "var(--pink-light)", color: "var(--pink-dark)", fontSize: 14 }}>×</button>
                  </div>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", padding: "11px 14px", background: "var(--cream)", borderTop: "1.5px solid var(--border)" }}>
                <span style={{ fontWeight: 700, fontSize: 14 }}>Total</span>
                <span style={{ fontWeight: 800, fontSize: 17, color: "var(--pink-dark)" }}>${total.toFixed(2)}</span>
              </div>
            </div>
          )}

          <button className="btn-primary" onClick={submit} style={{ width: "100%", padding: 13, fontSize: 15 }}>
            🧁 Place order
          </button>
        </div>

        <p style={{ textAlign: "center", marginTop: 18, fontSize: 11.5, color: "var(--text-muted)" }}>
          This is a live, working demo — try placing a test order above 💕
        </p>

        <div style={{ textAlign: "center", marginTop: 16 }}>
          <a href={BUSINESS.instagramUrl} target="_blank" rel="noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none",
              background: "linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
              color: "white", padding: "8px 16px", borderRadius: 12, fontWeight: 600, fontSize: 13 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            {BUSINESS.instagram}
          </a>
        </div>
      </div>

      {receipt && <Receipt order={receipt} onClose={() => setReceipt(null)} />}
    </div>
  );
}
