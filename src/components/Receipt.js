import Image from "next/image";
import { BUSINESS } from "@/lib/constants";

export default function Receipt({ order, onClose }) {
  const grandTotal = order.items.reduce((s, i) => s + i.subtotal, 0);

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(61,36,51,.55)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ background: "white", borderRadius: 22, maxWidth: 420, width: "100%", maxHeight: "88vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,.2)" }}>

        <div style={{ background: "linear-gradient(135deg, #5c706d, #2f3b39)", padding: "26px 24px 18px", borderRadius: "22px 22px 0 0", color: "white", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
            <Image src="/logo.png" alt="Sylvia's Cupcakes" width={56} height={56}
              style={{ borderRadius: "50%", border: "3px solid rgba(255,255,255,0.4)", objectFit: "cover" }} />
          </div>
          <h2 style={{ fontFamily: "Fredoka, sans-serif", fontSize: 21, marginBottom: 6 }}>Order confirmed!</h2>
          <div style={{ background: "rgba(255,255,255,0.22)", borderRadius: 10, padding: "8px 12px", fontSize: 12.5, lineHeight: 1.5 }}>
            Please send this receipt + payment screenshot to our WhatsApp to confirm 💕
          </div>
        </div>

        <div style={{ padding: 20 }}>
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <span style={{ fontFamily: "monospace", background: "var(--cream)", border: "1px solid var(--border)", padding: "5px 14px", borderRadius: 8, fontSize: 12, color: "var(--pink-dark)", fontWeight: 600 }}>
              #{order.orderId}
            </span>
          </div>

          <div style={{ border: "1.5px solid var(--border)", borderRadius: 14, overflow: "hidden", marginBottom: 14 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 36px 80px", gap: 8, padding: "8px 12px", background: "var(--cream)", fontSize: 10, fontWeight: 600, color: "var(--text-muted)" }}>
              <span>ITEM</span><span style={{ textAlign: "center" }}>QTY</span><span style={{ textAlign: "right" }}>SUBTOTAL</span>
            </div>
            {order.items.map((it, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 36px 80px", gap: 8, padding: "9px 12px", borderBottom: i < order.items.length - 1 ? "1px solid var(--cream-dark)" : "none", alignItems: "center" }}>
                <span style={{ fontWeight: 600, fontSize: 12.5 }}>{it.name}</span>
                <span style={{ textAlign: "center", fontWeight: 600, fontSize: 13 }}>{it.qty}</span>
                <span style={{ textAlign: "right", fontWeight: 700, color: "var(--pink-dark)", fontSize: 13 }}>
                  {it.price > 0 ? `$${it.subtotal.toFixed(2)}` : "TBD"}
                </span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "11px 12px", background: "var(--cream)", borderTop: "1.5px solid var(--border)" }}>
              <span style={{ fontWeight: 700, fontSize: 14 }}>Total</span>
              <span style={{ fontWeight: 800, fontSize: 17, color: "var(--pink-dark)" }}>${grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <div style={{ fontSize: 12.5, color: "var(--text)", lineHeight: 1.9, marginBottom: 14 }}>
            <div><span style={{ color: "var(--text-muted)" }}>Name: </span><strong>{order.name}</strong></div>
            <div><span style={{ color: "var(--text-muted)" }}>Phone: </span><strong>{order.phone}</strong></div>
            <div><span style={{ color: "var(--text-muted)" }}>Pickup/Delivery: </span><strong>{order.deliveryDate} at {order.deliveryTime}</strong></div>
          </div>

          <div style={{ background: "var(--plum)", color: "white", borderRadius: 12, padding: "12px 14px", fontSize: 12 }}>
            <p style={{ fontWeight: 600, marginBottom: 6 }}>💳 Payment Details</p>
            <p style={{ opacity: 0.9, lineHeight: 1.8 }}>
              Bank: {BUSINESS.bankName}<br />
              Account: {BUSINESS.accountTitle}<br />
              BSB: {BUSINESS.bsb} · Acc: {BUSINESS.accountNumber}
            </p>
          </div>
        </div>

        <div style={{ padding: "0 20px 20px", display: "flex", gap: 8 }}>
          <button className="btn-secondary btn-small" onClick={onClose} style={{ width: "100%" }}>Close</button>
        </div>
      </div>
    </div>
  );
}
