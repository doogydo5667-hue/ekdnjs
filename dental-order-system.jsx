import { useState } from "react";

const STATUS_COLORS = {
  "주문접수": { bg: "#FFF3CD", text: "#856404", dot: "#FFC107" },
  "제작중": { bg: "#CCE5FF", text: "#004085", dot: "#3B82F6" },
  "납품완료": { bg: "#D4EDDA", text: "#155724", dot: "#28A745" },
};

const INITIAL_ORDERS = [
  { id: "ORD-001", doctor: "Dr. Kim", type: "수술가이드", patient: "P-2341", date: "2026-05-01", status: "납품완료", note: "" },
  { id: "ORD-002", doctor: "Dr. Park", type: "상부구조물", patient: "P-2342", date: "2026-05-02", status: "제작중", note: "올온4" },
  { id: "ORD-003", doctor: "Dr. Lee", type: "수술가이드", patient: "P-2343", date: "2026-05-03", status: "주문접수", note: "" },
  { id: "ORD-004", doctor: "Dr. Choi", type: "상부구조물", patient: "P-2344", date: "2026-05-04", status: "주문접수", note: "올온6" },
];

const DOCTORS = ["Dr. Kim", "Dr. Park", "Dr. Lee", "Dr. Choi", "Dr. Wong"];
const TYPES = ["수술가이드", "상부구조물", "레진", "덴처재료"];

export default function DentalOrderSystem() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [view, setView] = useState("dashboard"); // dashboard | order | admin
  const [form, setForm] = useState({ doctor: "", type: "", patient: "", note: "" });
  const [submitted, setSubmitted] = useState(false);
  const [filter, setFilter] = useState("전체");

  const submitOrder = () => {
    if (!form.doctor || !form.type || !form.patient) return;
    const newOrder = {
      id: `ORD-${String(orders.length + 1).padStart(3, "0")}`,
      doctor: form.doctor,
      type: form.type,
      patient: form.patient,
      date: new Date().toISOString().split("T")[0],
      status: "주문접수",
      note: form.note,
    };
    setOrders([...orders, newOrder]);
    setSubmitted(true);
    setForm({ doctor: "", type: "", patient: "", note: "" });
    setTimeout(() => { setSubmitted(false); setView("dashboard"); }, 2000);
  };

  const updateStatus = (id, status) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
  };

  const filtered = filter === "전체" ? orders : orders.filter(o => o.status === filter);
  const counts = {
    "주문접수": orders.filter(o => o.status === "주문접수").length,
    "제작중": orders.filter(o => o.status === "제작중").length,
    "납품완료": orders.filter(o => o.status === "납품완료").length,
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#F8F7F4",
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Playfair+Display:wght@600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .btn { cursor: pointer; border: none; transition: all 0.15s ease; }
        .btn:hover { opacity: 0.85; transform: translateY(-1px); }
        .card { background: #fff; border-radius: 16px; border: 1px solid #EBEBEB; }
        .nav-btn { cursor: pointer; padding: 8px 16px; border-radius: 99px; border: none; font-size: 13px; font-weight: 500; transition: all 0.15s; }
        .row:hover { background: #FAFAFA; }
        input, select, textarea { outline: none; border: 1.5px solid #E5E5E5; border-radius: 10px; padding: 10px 14px; font-family: inherit; font-size: 14px; width: 100%; transition: border 0.15s; background: #fff; }
        input:focus, select:focus, textarea:focus { border-color: #2D2D2D; }
      `}</style>

      {/* Header */}
      <div style={{ background: "#fff", borderBottom: "1px solid #EBEBEB", padding: "0 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 28, height: 28, background: "#2D2D2D", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#fff", fontSize: 14 }}>🦷</span>
            </div>
            <span style={{ fontFamily: "'Playfair Display'", fontSize: 16, fontWeight: 600, color: "#2D2D2D" }}>DentalFlow</span>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {[["dashboard", "현황판"], ["order", "주문하기"], ["admin", "관리"]].map(([v, label]) => (
              <button key={v} className="nav-btn" onClick={() => setView(v)} style={{
                background: view === v ? "#2D2D2D" : "transparent",
                color: view === v ? "#fff" : "#888",
              }}>{label}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "28px 24px" }}>

        {/* DASHBOARD */}
        {view === "dashboard" && (
          <div>
            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 24 }}>
              {Object.entries(counts).map(([status, count]) => (
                <div key={status} className="card" style={{ padding: "18px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: STATUS_COLORS[status].dot }} />
                    <span style={{ fontSize: 12, color: "#888", fontWeight: 500 }}>{status}</span>
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 700, color: "#2D2D2D" }}>{count}</div>
                </div>
              ))}
            </div>

            {/* Filter */}
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              {["전체", "주문접수", "제작중", "납품완료"].map(f => (
                <button key={f} className="nav-btn" onClick={() => setFilter(f)} style={{
                  background: filter === f ? "#2D2D2D" : "#fff",
                  color: filter === f ? "#fff" : "#888",
                  border: "1px solid #EBEBEB",
                  fontSize: 12,
                }}>{f}</button>
              ))}
            </div>

            {/* Orders */}
            <div className="card" style={{ overflow: "hidden" }}>
              <div style={{ padding: "14px 20px", borderBottom: "1px solid #F0F0F0", display: "grid", gridTemplateColumns: "80px 90px 1fr 90px 110px", gap: 12 }}>
                {["주문번호", "닥터", "종류 / 환자", "날짜", "상태"].map(h => (
                  <span key={h} style={{ fontSize: 11, color: "#aaa", fontWeight: 600, letterSpacing: "0.05em" }}>{h}</span>
                ))}
              </div>
              {filtered.map((order, i) => (
                <div key={order.id} className="row" style={{
                  padding: "14px 20px",
                  borderBottom: i < filtered.length - 1 ? "1px solid #F7F7F7" : "none",
                  display: "grid",
                  gridTemplateColumns: "80px 90px 1fr 90px 110px",
                  gap: 12,
                  alignItems: "center",
                }}>
                  <span style={{ fontSize: 12, color: "#aaa", fontFamily: "monospace" }}>{order.id}</span>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{order.doctor}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{order.type}</div>
                    <div style={{ fontSize: 11, color: "#aaa" }}>{order.patient}{order.note && ` · ${order.note}`}</div>
                  </div>
                  <span style={{ fontSize: 12, color: "#aaa" }}>{order.date}</span>
                  <span style={{
                    fontSize: 11, fontWeight: 600,
                    background: STATUS_COLORS[order.status].bg,
                    color: STATUS_COLORS[order.status].text,
                    padding: "4px 10px", borderRadius: 99,
                    display: "inline-block",
                  }}>{order.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ORDER FORM */}
        {view === "order" && (
          <div className="card" style={{ padding: 28, maxWidth: 480, margin: "0 auto" }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
                <div style={{ fontSize: 16, fontWeight: 600 }}>주문이 접수됐어요!</div>
                <div style={{ fontSize: 13, color: "#aaa", marginTop: 6 }}>잠시 후 현황판으로 이동해요</div>
              </div>
            ) : (
              <>
                <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>새 주문</h2>
                <p style={{ fontSize: 13, color: "#aaa", marginBottom: 24 }}>주문 내용을 입력해주세요</p>

                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: "#555", display: "block", marginBottom: 6 }}>닥터 선택</label>
                    <select value={form.doctor} onChange={e => setForm({ ...form, doctor: e.target.value })}>
                      <option value="">선택하세요</option>
                      {DOCTORS.map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: "#555", display: "block", marginBottom: 6 }}>주문 종류</label>
                    <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                      <option value="">선택하세요</option>
                      {TYPES.map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: "#555", display: "block", marginBottom: 6 }}>환자 ID</label>
                    <input placeholder="예: P-2345" value={form.patient} onChange={e => setForm({ ...form, patient: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: "#555", display: "block", marginBottom: 6 }}>메모 (선택)</label>
                    <input placeholder="예: 올온4, 특이사항 등" value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} />
                  </div>
                  <button className="btn" onClick={submitOrder} style={{
                    background: form.doctor && form.type && form.patient ? "#2D2D2D" : "#ddd",
                    color: "#fff", padding: "13px", borderRadius: 12,
                    fontSize: 14, fontWeight: 600, marginTop: 6,
                  }}>주문 접수하기</button>
                </div>
              </>
            )}
          </div>
        )}

        {/* ADMIN */}
        {view === "admin" && (
          <div className="card" style={{ overflow: "hidden" }}>
            <div style={{ padding: "18px 20px", borderBottom: "1px solid #F0F0F0" }}>
              <h2 style={{ fontSize: 16, fontWeight: 700 }}>상태 관리</h2>
              <p style={{ fontSize: 12, color: "#aaa", marginTop: 2 }}>주문 상태를 업데이트하세요</p>
            </div>
            {orders.map((order, i) => (
              <div key={order.id} className="row" style={{
                padding: "14px 20px",
                borderBottom: i < orders.length - 1 ? "1px solid #F7F7F7" : "none",
                display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
              }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{order.doctor} · {order.type}</div>
                  <div style={{ fontSize: 11, color: "#aaa" }}>{order.id} · {order.patient}</div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  {["주문접수", "제작중", "납품완료"].map(s => (
                    <button key={s} className="btn" onClick={() => updateStatus(order.id, s)} style={{
                      padding: "5px 10px", borderRadius: 8, border: "1.5px solid",
                      fontSize: 11, fontWeight: 600,
                      borderColor: order.status === s ? STATUS_COLORS[s].dot : "#E5E5E5",
                      background: order.status === s ? STATUS_COLORS[s].bg : "#fff",
                      color: order.status === s ? STATUS_COLORS[s].text : "#aaa",
                    }}>{s}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
