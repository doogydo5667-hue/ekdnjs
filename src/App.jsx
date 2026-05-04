import { useState } from "react";

const C = {
  canvasDark: "#0b0e11",
  cardDark: "#1e2329",
  elevatedDark: "#2b3139",
  primary: "#FCD535",
  onPrimary: "#181a20",
  onDark: "#ffffff",
  body: "#eaecef",
  muted: "#707a8a",
  mutedStrong: "#929aa5",
  hairlineDark: "#2b3139",
  tradingUp: "#0ecb81",
  tradingDown: "#f6465d",
};

const UPPER_TEETH = [18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28];
const LOWER_TEETH = [48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38];

const ORDER_TYPES = [
  "Surgical Guide",
  "Temporary Denture",
  "Clear Aligner",
];

const MATERIALS = ["Zirconia","PMMA","Resin","Denture Base","Other"];
const SHADES = ["A1","A2","A3","A3.5","B1","B2","C2","D2","Other"];

const TERMS = `* $500 for each fixture over 6 for pkg A-D.
* Maximum # of fixtures for pkg B and C will be limited to 4.
* Abutment screws will be provided with the first temporary only.
* All components used in temporary should be returned for additional temporary.
* Final prosthetics warranty (Zirconia: 3 years, Acrylic: 2 years)
* The warranty includes up to two free final replacements within the coverage period.
* We are not liable if the required files or information are not provided.
* Full Payment is required within 30 days of the invoice being issued.
* If the full fee is paid before cancellation, the remainder will be refunded after deduction of used items/shipping fees.
* Returning spare items for credit is the sole responsibility of the assigned doctors and clinic.
* If you request a due date earlier than our standard turnaround time, an urgent fee will apply.
* In case of cancellation or change of the original planning after approval, 50% of guide/temp fee will be charged.
* After-warranty pricing: Acrylic (2k), Zirconia (3k).`;

const emptyForm = () => ({
  email: "", businessName: "", postcode: "", address: "", mobile: "",
  contactName: "", patientName: "", dueDate: "",
  selectedTeeth: [],
  orderType: "",
  material: "", shade: "", crownUnits: "", note: "",
  agreed: false,
});

const STEP_LABELS = ["General Info","Select Teeth","Order Type","Case Details","Agreement"];

export default function OrderForm() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(emptyForm());
  const [submitted, setSubmitted] = useState(false);

  const f = (field, val) => setForm(p => ({ ...p, [field]: val }));

  const toggleTooth = (n) => setForm(p => ({
    ...p,
    selectedTeeth: p.selectedTeeth.includes(n)
      ? p.selectedTeeth.filter(t => t !== n)
      : [...p.selectedTeeth, n]
  }));

  const S = {
    input: {
      background: C.elevatedDark, border: `1px solid ${C.hairlineDark}`,
      borderRadius: 6, padding: "9px 14px", fontFamily: "inherit",
      fontSize: 13, width: "100%", color: C.onDark, outline: "none",
    },
    label: {
      fontSize: 11, fontWeight: 600, color: C.mutedStrong,
      display: "block", marginBottom: 5, letterSpacing: "0.04em", textTransform: "uppercase",
    },
    sectionTag: {
      fontSize: 11, fontWeight: 700, color: C.primary,
      letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 18,
    },
    btnPrimary: {
      background: C.primary, color: C.onPrimary, border: "none",
      borderRadius: 6, padding: "11px 28px", fontSize: 14,
      fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
    },
    btnSecondary: {
      background: "transparent", color: C.body,
      border: `1px solid ${C.hairlineDark}`, borderRadius: 6,
      padding: "11px 28px", fontSize: 14, fontWeight: 600,
      cursor: "pointer", fontFamily: "inherit",
    },
  };

  const StepBar = () => (
    <div style={{ display: "flex", alignItems: "center", marginBottom: 32 }}>
      {STEP_LABELS.map((label, i) => {
        const s = i + 1;
        const active = step === s;
        const done = step > s;
        return (
          <div key={s} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{
                width: 30, height: 30, borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 700,
                background: active ? C.primary : done ? C.primary + "33" : C.elevatedDark,
                color: active ? C.onPrimary : done ? C.primary : C.muted,
                border: `2px solid ${active || done ? C.primary : C.hairlineDark}`,
                transition: "all 0.2s",
              }}>{done ? "✓" : s}</div>
              <span style={{ fontSize: 10, color: active ? C.primary : C.muted, fontWeight: active ? 600 : 400, whiteSpace: "nowrap" }}>{label}</span>
            </div>
            {i < STEP_LABELS.length - 1 && (
              <div style={{ width: 48, height: 2, background: done ? C.primary + "55" : C.hairlineDark, margin: "0 4px", marginBottom: 20 }} />
            )}
          </div>
        );
      })}
    </div>
  );

  const ToothChart = () => (
    <div style={{ background: C.elevatedDark + "55", borderRadius: 12, padding: "20px 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <span style={{ fontSize: 12, color: C.muted }}>Click to select implant positions</span>
        <span style={{ fontSize: 12, color: C.muted }}>One arch per each order</span>
      </div>

      <div style={{ textAlign: "center", fontSize: 10, color: C.muted, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Upper</div>

      <div style={{ display: "flex", justifyContent: "center", gap: 3, marginBottom: 6 }}>
        {UPPER_TEETH.map(n => {
          const selected = form.selectedTeeth.includes(n);
          return (
            <button key={n} onClick={() => toggleTooth(n)} style={{
              width: 34, height: 44, borderRadius: "50% 50% 38% 38%",
              border: `1.5px solid ${selected ? C.primary : C.hairlineDark}`,
              background: selected ? C.primary + "22" : C.cardDark,
              color: selected ? C.primary : C.muted,
              fontSize: 10, fontWeight: 600, cursor: "pointer",
              fontFamily: "inherit", transition: "all 0.12s",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>{n}</button>
          );
        })}
      </div>

      <div style={{ height: 12, borderTop: `1px dashed ${C.hairlineDark}`, borderBottom: `1px dashed ${C.hairlineDark}`, margin: "4px 0" }} />

      <div style={{ display: "flex", justifyContent: "center", gap: 3, marginTop: 6, marginBottom: 8 }}>
        {LOWER_TEETH.map(n => {
          const selected = form.selectedTeeth.includes(n);
          return (
            <button key={n} onClick={() => toggleTooth(n)} style={{
              width: 34, height: 44, borderRadius: "38% 38% 50% 50%",
              border: `1.5px solid ${selected ? C.primary : C.hairlineDark}`,
              background: selected ? C.primary + "22" : C.cardDark,
              color: selected ? C.primary : C.muted,
              fontSize: 10, fontWeight: 600, cursor: "pointer",
              fontFamily: "inherit", transition: "all 0.12s",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>{n}</button>
          );
        })}
      </div>

      <div style={{ textAlign: "center", fontSize: 10, color: C.muted, letterSpacing: "0.08em", textTransform: "uppercase" }}>Lower</div>

      <div style={{ marginTop: 14, padding: "10px 14px", background: C.cardDark, borderRadius: 8, minHeight: 38 }}>
        {form.selectedTeeth.length === 0
          ? <span style={{ fontSize: 12, color: C.muted }}>No teeth selected</span>
          : <span style={{ fontSize: 12, color: C.primary, fontWeight: 600 }}>
              Selected: {[...form.selectedTeeth].sort((a,b)=>a-b).join(", ")}
            </span>
        }
      </div>

      <div style={{ fontSize: 11, color: C.tradingDown, marginTop: 10, textAlign: "center" }}>
        If this case includes a bridge, please indicate this in the Additional Requests section.
      </div>
    </div>
  );

  const NavRow = ({ onBack, onNext, nextLabel = "Next →", nextDisabled = false }) => (
    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28 }}>
      {onBack ? <button onClick={onBack} style={S.btnSecondary}>← Back</button> : <div />}
      <button onClick={onNext} disabled={nextDisabled} style={{
        ...S.btnPrimary,
        background: nextDisabled ? C.elevatedDark : C.primary,
        color: nextDisabled ? C.muted : C.onPrimary,
        cursor: nextDisabled ? "not-allowed" : "pointer",
      }}>{nextLabel}</button>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: C.canvasDark, fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", color: C.body }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input::placeholder, textarea::placeholder { color: ${C.muted}; }
        select option { background: ${C.cardDark}; color: ${C.onDark}; }
        input:focus, select:focus, textarea:focus { border-color: ${C.primary} !important; outline: none; }
      `}</style>

      {/* Header */}
      <div style={{ background: C.canvasDark, borderBottom: `1px solid ${C.hairlineDark}`, padding: "0 40px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", height: 72, display: "flex", alignItems: "center" }}>
          <div style={{ paddingTop: 8 }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.primary, letterSpacing: "-0.5px", lineHeight: 1 }}>SPARK</div>
            <div style={{ fontSize: 9, color: C.muted, letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 3 }}>ENTERPRISE TRUST</div>
            <div style={{ height: 1, background: C.hairlineDark, margin: "4px 0" }} />
            <div style={{ fontSize: 9, color: C.muted, letterSpacing: "0.08em" }}>Dental Solutions · Australia</div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "36px 40px" }}>

        {submitted ? (
          <div style={{ background: C.cardDark, borderRadius: 16, border: `1px solid ${C.hairlineDark}`, padding: 56, textAlign: "center" }}>
            <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.onDark, marginBottom: 8 }}>Order Submitted!</div>
            <div style={{ fontSize: 14, color: C.muted, marginBottom: 28 }}>We'll be in touch shortly to confirm your case details.</div>
            <button onClick={() => { setSubmitted(false); setStep(1); setForm(emptyForm()); }} style={S.btnPrimary}>Submit Another Order</button>
          </div>
        ) : (
          <div style={{ background: C.cardDark, borderRadius: 16, border: `1px solid ${C.hairlineDark}`, padding: 36 }}>
            <StepBar />

            {/* STEP 1 — General Info */}
            {step === 1 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={S.sectionTag}>01 — General Information</div>

                <div>
                  <label style={S.label}>Email *</label>
                  <input style={S.input} placeholder="clinic@example.com" value={form.email} onChange={e => f("email", e.target.value)} />
                </div>

                <div>
                  <label style={S.label}>Business Name *</label>
                  <input style={S.input} placeholder="e.g. Sydney Dental Clinic" value={form.businessName} onChange={e => f("businessName", e.target.value)} />
                </div>

                <div>
                  <label style={S.label}>Contact Name *</label>
                  <input style={S.input} placeholder="Your full name" value={form.contactName} onChange={e => f("contactName", e.target.value)} />
                </div>

                <div>
                  <label style={S.label}>Mobile *</label>
                  <input style={S.input} placeholder="+61 4XX XXX XXX" value={form.mobile} onChange={e => f("mobile", e.target.value)} />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 12 }}>
                  <div>
                    <label style={S.label}>Postcode</label>
                    <input style={S.input} placeholder="2000" value={form.postcode} onChange={e => f("postcode", e.target.value)} />
                  </div>
                  <div>
                    <label style={S.label}>Address</label>
                    <input style={S.input} placeholder="Street, Suburb, State" value={form.address} onChange={e => f("address", e.target.value)} />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>
                    <label style={S.label}>Patient Name *</label>
                    <input style={S.input} placeholder="Patient full name" value={form.patientName} onChange={e => f("patientName", e.target.value)} />
                  </div>
                  <div>
                    <label style={S.label}>Due Date</label>
                    <input style={S.input} placeholder="DD-MM-YYYY" value={form.dueDate} onChange={e => f("dueDate", e.target.value)} />
                  </div>
                </div>

                <NavRow
                  onNext={() => setStep(2)}
                  nextDisabled={!form.email || !form.businessName || !form.contactName || !form.mobile || !form.patientName}
                />
              </div>
            )}

            {/* STEP 2 — Select Teeth */}
            {step === 2 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={S.sectionTag}>02 — Select Teeth</div>
                <ToothChart />
                <NavRow onBack={() => setStep(1)} onNext={() => setStep(3)} />
              </div>
            )}

            {/* STEP 3 — Order Type */}
            {step === 3 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={S.sectionTag}>03 — Order Type</div>

                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {ORDER_TYPES.map(t => (
                    <label key={t} style={{
                      display: "flex", alignItems: "center", gap: 14,
                      padding: "14px 18px", borderRadius: 10, cursor: "pointer",
                      background: form.orderType === t ? C.primary + "12" : C.elevatedDark,
                      border: `1px solid ${form.orderType === t ? C.primary : C.hairlineDark}`,
                      transition: "all 0.12s",
                    }}>
                      <input type="radio" name="orderType" style={{ accentColor: C.primary, width: 16, height: 16 }} checked={form.orderType === t} onChange={() => f("orderType", t)} />
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: form.orderType === t ? C.primary : C.onDark }}>{t}</div>
                        <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>
                          {t === "Surgical Guide" && "Implant surgical guide design & milling"}
                          {t === "Temporary Denture" && "Provisional prosthetics for implant cases"}
                          {t === "Clear Aligner" && "Custom clear aligner fabrication"}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>

                <div style={{ padding: "12px 16px", background: C.elevatedDark + "88", borderRadius: 8, border: `1px dashed ${C.hairlineDark}` }}>
                  <div style={{ fontSize: 11, color: C.muted }}>💡 Pricing will be updated soon. Contact us for a quote.</div>
                </div>

                <NavRow onBack={() => setStep(2)} onNext={() => setStep(4)} nextDisabled={!form.orderType} />
              </div>
            )}

            {/* STEP 4 — Case Details */}
            {step === 4 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={S.sectionTag}>04 — Case Details</div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>
                    <label style={S.label}>Material</label>
                    <select style={S.input} value={form.material} onChange={e => f("material", e.target.value)}>
                      <option value="">Select...</option>
                      {MATERIALS.map(m => <option key={m}>{m}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={S.label}>Shade</label>
                    <select style={S.input} value={form.shade} onChange={e => f("shade", e.target.value)}>
                      <option value="">Select...</option>
                      {SHADES.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label style={S.label}>Crown Units</label>
                  <input style={S.input} placeholder="e.g. 3" value={form.crownUnits} onChange={e => f("crownUnits", e.target.value)} />
                </div>

                <div>
                  <label style={S.label}>File Upload *</label>
                  <div style={{ border: `2px dashed ${C.hairlineDark}`, borderRadius: 10, padding: "28px", textAlign: "center", background: C.elevatedDark + "44", cursor: "pointer" }}>
                    <div style={{ fontSize: 28, marginBottom: 8 }}>📁</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.body }}>Browse Files</div>
                    <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>Drag and drop files here</div>
                  </div>
                  <div style={{ fontSize: 11, color: C.muted, marginTop: 6 }}>Must include 'constructioninfo' of exocad or 'pts' and 'ImplantDirectionPosition' of 3Shape.</div>
                </div>

                <div>
                  <label style={S.label}>Additional Requests</label>
                  <textarea style={{ ...S.input, minHeight: 90, resize: "vertical", lineHeight: 1.6 }} placeholder="Any special notes or requests..." value={form.note} onChange={e => f("note", e.target.value)} />
                </div>

                <NavRow onBack={() => setStep(3)} onNext={() => setStep(5)} />
              </div>
            )}

            {/* STEP 5 — Agreement */}
            {step === 5 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={S.sectionTag}>Contract — Agreement</div>

                <div>
                  <label style={S.label}>Terms & Conditions</label>
                  <textarea readOnly value={TERMS} style={{ ...S.input, minHeight: 220, resize: "none", fontSize: 12, lineHeight: 1.7, color: C.muted }} />
                </div>

                <label style={{
                  display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer",
                  padding: "14px 16px", background: C.elevatedDark, borderRadius: 8,
                  border: `1px solid ${form.agreed ? C.primary : C.hairlineDark}`,
                }}>
                  <input type="checkbox" style={{ accentColor: C.primary, width: 16, height: 16, marginTop: 2, flexShrink: 0 }} checked={form.agreed} onChange={e => f("agreed", e.target.checked)} />
                  <span style={{ fontSize: 13, color: C.body }}>Tick this box to sign this declaration and agree to our <span style={{ color: C.primary }}>terms and conditions</span>.</span>
                </label>

                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                  <button onClick={() => setStep(4)} style={S.btnSecondary}>← Back</button>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button style={S.btnSecondary}>Print</button>
                    <button onClick={() => form.agreed && setSubmitted(true)} style={{
                      ...S.btnPrimary,
                      background: form.agreed ? C.primary : C.elevatedDark,
                      color: form.agreed ? C.onPrimary : C.muted,
                      cursor: form.agreed ? "pointer" : "not-allowed",
                    }}>Submit Order</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
