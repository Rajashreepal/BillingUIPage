import { useState, useEffect } from "react";

// ── Custom Hook for Responsive Design ──────────────────────────────────────

function useResponsive() {
  const [screenSize, setScreenSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false,
    isTablet: typeof window !== 'undefined' ? window.innerWidth >= 768 && window.innerWidth < 1024 : false,
    isDesktop: typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  });

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setScreenSize({
        width,
        isMobile: width < 768,
        isTablet: width >= 768 && width < 1024,
        isDesktop: width >= 1024,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return screenSize;
}

// ── Sub-components ──────────────────────────────────────────────────────────

function TopBar() {
  const { isMobile } = useResponsive();
  
  return (
    <header style={{...styles.topBar, ...(isMobile && styles.topBarMobile)}}>
      <div style={{...styles.searchWrapper, ...(isMobile && styles.searchWrapperMobile)}}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
        <input 
          style={{...styles.searchInput, ...(isMobile && styles.searchInputMobile)}} 
          placeholder={isMobile ? "Find influencers..." : "Find influencers to collaborate with"} 
        />
      </div>
      <div style={{...styles.topBarActions, ...(isMobile && styles.topBarActionsMobile)}}>
        {!isMobile && (
          <button style={styles.upgradeBtn}>
            <span style={{ fontSize: 14 }}>✦</span> Upgrade
          </button>
        )}
        <button style={{...styles.createBtn, ...(isMobile && styles.createBtnMobile)}}>
          {isMobile ? "+" : "+ Create Campaign"}
        </button>
        <div style={styles.avatar} />
        <button style={styles.menuBtn}>☰</button>
      </div>
    </header>
  );
}

function FormInput({ label, placeholder, optional, value, onChange, type = "text" }) {
  const { isMobile } = useResponsive();
  
  return (
    <div style={{...styles.fieldWrapper, ...(isMobile && styles.fieldWrapperMobile)}}>
      <label style={styles.fieldLabel}>
        {label}
        {optional && <span style={styles.optionalTag}> (Optional)</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{...styles.input, ...(isMobile && styles.inputMobile)}}
        onFocus={e => (e.target.style.borderColor = "#2563eb")}
        onBlur={e => (e.target.style.borderColor = "#e5e7eb")}
      />
    </div>
  );
}

function FormSelect({ label, placeholder, value, onChange, optional }) {
  const { isMobile } = useResponsive();
  
  return (
    <div style={{...styles.fieldWrapper, ...(isMobile && styles.fieldWrapperMobile)}}>
      <label style={styles.fieldLabel}>
        {label}
        {optional && <span style={styles.optionalTag}> (Optional)</span>}
      </label>
      <div style={{ position: "relative" }}>
        <select
          value={value}
          onChange={onChange}
          style={{ 
            ...styles.input, 
            ...(isMobile && styles.inputMobile),
            appearance: "none", 
            cursor: "pointer", 
            color: value ? "#111827" : "#9ca3af" 
          }}
        >
          <option value="" disabled>{placeholder}</option>
          <option value="delhi">Delhi</option>
          <option value="maharashtra">Maharashtra</option>
          <option value="karnataka">Karnataka</option>
          <option value="up">Uttar Pradesh</option>
          <option value="tamil">Tamil Nadu</option>
        </select>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  );
}

function BillingForm({ form, setForm }) {
  const { isMobile } = useResponsive();
  const upd = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <section style={{...styles.formSection, ...(isMobile && styles.formSectionMobile)}}>
      <h1 style={{...styles.pageTitle, ...(isMobile && styles.pageTitleMobile)}}>Review your details</h1>
      <h2 style={styles.sectionTitle}>Billing Information</h2>

      <div style={{...styles.row, ...(isMobile && styles.rowMobile)}}>
        <FormInput label="Company Name" placeholder="abhigyan" value={form.company} onChange={upd("company")} />
        <FormInput label="Email" placeholder="abhigyan.pandey@getreelax.com" value={form.email} onChange={upd("email")} type="email" />
      </div>

      <div style={{...styles.row, ...(isMobile && styles.rowMobile)}}>
        <FormInput label="GST Number" placeholder="GST Number" optional value={form.gst} onChange={upd("gst")} />
        <FormInput label="PAN Number" placeholder="PAN Number" optional value={form.pan} onChange={upd("pan")} />
      </div>

      <div style={{...styles.row, ...(isMobile && styles.rowMobile)}}>
        <FormInput label="Premise/House no." placeholder="Premise/House no." value={form.premise} onChange={upd("premise")} />
        <FormInput label="Street" placeholder="Street" value={form.street} onChange={upd("street")} />
      </div>

      <div style={{...styles.row, ...(isMobile && styles.rowMobile)}}>
        <FormSelect label="State" placeholder="Select state" value={form.state} onChange={upd("state")} />
        <FormSelect label="City" placeholder="Select city" value={form.city} onChange={upd("city")} />
      </div>

      <div style={{...styles.row, ...(isMobile && styles.rowMobile)}}>
        <FormInput label="Country" placeholder="India" value={form.country} onChange={upd("country")} />
        <FormInput label="Pin Code" placeholder="Pincode" value={form.pincode} onChange={upd("pincode")} />
      </div>

      <div style={{...styles.formActions, ...(isMobile && styles.formActionsMobile)}}>
        <button 
          style={{...styles.cancelBtn, ...(isMobile && styles.cancelBtnMobile)}} 
          onMouseOver={e => (e.target.style.background = "#f3f4f6")} 
          onMouseOut={e => (e.target.style.background = "transparent")}
        >
          Cancel
        </button>
        <button 
          style={{...styles.saveBtn, ...(isMobile && styles.saveBtnMobile)}} 
          onMouseOver={e => (e.target.style.background = "#1d4ed8")} 
          onMouseOut={e => (e.target.style.background = "#2563eb")}
        >
          Save Details
        </button>
      </div>
    </section>
  );
}

function CouponRadio({ code, description, selected, onSelect }) {
  return (
    <div
      onClick={onSelect}
      style={{
        ...styles.couponOption,
        border: selected ? "1.5px solid #2563eb" : "1.5px solid #e5e7eb",
        background: selected ? "#eff6ff" : "#fff",
        cursor: "pointer",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span style={{ fontWeight: 600, fontSize: 13, color: "#111827" }}>{code}</span>
        <span style={{ fontSize: 12, color: "#6b7280" }}>{description}</span>
      </div>
      <div style={{
        width: 18, height: 18, borderRadius: "50%",
        border: selected ? "5px solid #2563eb" : "1.5px solid #d1d5db",
        background: "#fff",
        flexShrink: 0,
        boxSizing: "border-box",
      }} />
    </div>
  );
}

function OrderSummary() {
  const { isMobile } = useResponsive();
  const [couponCode, setCouponCode] = useState("");
  const [selectedCoupon, setSelectedCoupon] = useState("WELCOME20");
  const [walletApplied, setWalletApplied] = useState(false);

  const subtotal = 14999;
  const gst = 1079.64;
  const walletBalance = 500;
  const discount = selectedCoupon === "WELCOME20" ? subtotal * 0.2 : selectedCoupon === "ANNUAL50" ? subtotal * 0.5 : 0;
  const afterDiscount = subtotal - discount - (walletApplied ? walletBalance : 0);
  const total = (afterDiscount + gst).toFixed(2);

  return (
    <aside style={{...styles.summaryCard, ...(isMobile && styles.summaryCardMobile)}}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111827", margin: "0 0 16px" }}>Order Summary</h2>

      {/* Plan block */}
      <div style={{...styles.planBlock, ...(isMobile && styles.planBlockMobile)}}>
        <div>
          <div style={{ fontSize: isMobile ? 22 : 26, fontWeight: 800, color: "#111827" }}>
            ₹4,999 <span style={{ fontSize: isMobile ? 11 : 13, fontWeight: 400, color: "#6b7280" }}>/month</span>
          </div>
          <div style={{ fontSize: isMobile ? 11 : 12, color: "#6b7280", marginTop: 2 }}>Includes 5,000 credits/mo.</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: "#6b7280", letterSpacing: "0.08em", textTransform: "uppercase" }}>Selected Plan</div>
          <div style={{ fontSize: isMobile ? 13 : 15, fontWeight: 700, color: "#111827" }}>Startup</div>
        </div>
      </div>

      {/* Upgrade to Growth */}
      <button style={{...styles.upgradeGrowthBtn, ...(isMobile && styles.upgradeGrowthBtnMobile)}}>
        <span style={{ fontSize: 14 }}>⊙</span> Upgrade to Growth Plan
      </button>

      {/* Wallet */}
      <div style={{...styles.walletRow, ...(isMobile && styles.walletRowMobile)}}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round"><path d="M20 12V8H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12v4"/><path d="M4 5v14a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z"/></svg>
          <div>
            <div style={{ fontSize: isMobile ? 12 : 13, fontWeight: 600, color: "#111827" }}>Wallet Balance</div>
            <div style={{ fontSize: isMobile ? 10 : 11, color: "#6b7280" }}>₹500.00 available</div>
          </div>
        </div>
        <button
          onClick={() => setWalletApplied(!walletApplied)}
          style={{ ...styles.applyBtn, color: walletApplied ? "#dc2626" : "#2563eb" }}
        >
          {walletApplied ? "Remove" : "Apply"}
        </button>
      </div>

      {/* Coupon */}
      <div style={styles.couponSection}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 600, fontSize: isMobile ? 12 : 13, color: "#111827" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
            Apply Coupon
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2"><path d="m18 15-6-6-6 6"/></svg>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 10, flexDirection: isMobile ? "column" : "row" }}>
          <input
            value={couponCode}
            onChange={e => setCouponCode(e.target.value)}
            placeholder="Enter coupon code"
            style={{ 
              ...styles.input, 
              flex: 1, 
              fontSize: 12, 
              height: 36,
              ...(isMobile && { marginBottom: 8 })
            }}
          />
          <button style={{...styles.applyBtn, ...(isMobile && styles.applyBtnMobile)}}>Apply</button>
        </div>

        <CouponRadio code="WELCOME20" description="20% off on your first month" selected={selectedCoupon === "WELCOME20"} onSelect={() => setSelectedCoupon("WELCOME20")} />
        <CouponRadio code="ANNUAL50" description="50% off on annual plans" selected={selectedCoupon === "ANNUAL50"} onSelect={() => setSelectedCoupon("ANNUAL50")} />
      </div>

      {/* Totals */}
      <div style={styles.totalsSection}>
        <div style={styles.totalRow}>
          <span style={{ fontSize: isMobile ? 12 : 13, color: "#374151" }}>Subtotal</span>
          <span style={{ fontSize: isMobile ? 12 : 13, color: "#111827", fontWeight: 500 }}>₹{subtotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
        </div>
        {discount > 0 && (
          <div style={styles.totalRow}>
            <span style={{ fontSize: isMobile ? 12 : 13, color: "#16a34a" }}>Discount ({selectedCoupon === "WELCOME20" ? "20%" : "50%"})</span>
            <span style={{ fontSize: isMobile ? 12 : 13, color: "#16a34a" }}>−₹{discount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
          </div>
        )}
        {walletApplied && (
          <div style={styles.totalRow}>
            <span style={{ fontSize: isMobile ? 12 : 13, color: "#16a34a" }}>Wallet</span>
            <span style={{ fontSize: isMobile ? 12 : 13, color: "#16a34a" }}>−₹500.00</span>
          </div>
        )}
        <div style={styles.totalRow}>
          <span style={{ fontSize: isMobile ? 12 : 13, color: "#374151" }}>Tax (18% GST)</span>
          <span style={{ fontSize: isMobile ? 12 : 13, color: "#111827", fontWeight: 500 }}>₹{gst.toFixed(2)}</span>
        </div>
      </div>

      <div style={styles.grandTotalRow}>
        <span style={{ fontSize: isMobile ? 13 : 14, fontWeight: 600, color: "#111827" }}>Total due today</span>
        <span style={{ fontSize: isMobile ? 18 : 20, fontWeight: 800, color: "#2563eb" }}>
          ₹{Number(total).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      </div>

      <button style={{...styles.proceedBtn, ...(isMobile && styles.proceedBtnMobile)}}>Proceed to Payment</button>
    </aside>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────

export default function BillingReviewPage() {
  const { isMobile, isTablet } = useResponsive();
  const [form, setForm] = useState({
    company: "abhigyan",
    email: "abhigyan.pandey@getreelax.com",
    gst: "", pan: "", premise: "", street: "",
    state: "", city: "", country: "", pincode: "",
  });

  return (
    <div style={styles.page}>
      <TopBar />
      <div style={{...styles.content, ...(isMobile && styles.contentMobile)}}>
        <button style={{...styles.backLink, ...(isMobile && styles.backLinkMobile)}} onClick={() => console.log('Navigate back to plans')}>
          ← Back to plans
        </button>
        <div style={{
          ...styles.mainGrid,
          ...(isMobile && styles.mainGridMobile),
          ...(isTablet && styles.mainGridTablet)
        }}>
          <BillingForm form={form} setForm={setForm} />
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────

const styles = {
  page: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    background: "#f3f4f6",
    minHeight: "100vh",
    color: "#111827",
  },
  topBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
    height: 52,
    background: "#fff",
    borderBottom: "1px solid #e5e7eb",
    gap: 16,
  },
  topBarMobile: {
    padding: "0 12px",
    height: 48,
    gap: 8,
  },
  searchWrapper: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    border: "1.5px solid #e879f9",
    borderRadius: 8,
    padding: "6px 12px",
    flex: 1,
    maxWidth: 380,
    background: "#fff",
  },
  searchWrapperMobile: {
    maxWidth: "none",
    padding: "4px 8px",
  },
  searchInput: {
    border: "none",
    outline: "none",
    fontSize: 13,
    color: "#374151",
    background: "transparent",
    flex: 1,
    minWidth: 0,
  },
  searchInputMobile: {
    fontSize: 12,
  },
  topBarActions: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  topBarActionsMobile: {
    gap: 4,
  },
  upgradeBtn: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    padding: "6px 14px",
    fontSize: 13,
    fontWeight: 500,
    background: "linear-gradient(135deg, #f59e0b, #ef4444)",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  createBtn: {
    padding: "6px 14px",
    fontSize: 13,
    fontWeight: 600,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  createBtnMobile: {
    padding: "6px 8px",
    fontSize: 12,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: "50%",
    background: "#d1d5db",
  },
  menuBtn: {
    background: "none",
    border: "none",
    fontSize: 18,
    cursor: "pointer",
    color: "#374151",
    padding: "4px 6px",
  },
  content: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "24px 20px 48px",
  },
  contentMobile: {
    padding: "16px 12px 32px",
  },
  backLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    fontSize: 13,
    color: "#374151",
    background: "none",
    border: "none",
    marginBottom: 20,
    fontWeight: 500,
    cursor: "pointer",
    padding: 0,
  },
  backLinkMobile: {
    fontSize: 12,
    marginBottom: 16,
  },
  mainGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 340px",
    gap: 24,
    alignItems: "start",
  },
  mainGridMobile: {
    gridTemplateColumns: "1fr",
    gap: 16,
  },
  mainGridTablet: {
    gridTemplateColumns: "1fr",
    gap: 20,
  },
  formSection: {
    background: "#fff",
    borderRadius: 12,
    padding: "28px 32px 28px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
  },
  formSectionMobile: {
    padding: "20px 16px",
    borderRadius: 8,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: 700,
    color: "#111827",
    margin: "0 0 20px",
  },
  pageTitleMobile: {
    fontSize: 18,
    margin: "0 0 16px",
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 600,
    color: "#111827",
    margin: "0 0 18px",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 16,
    marginBottom: 16,
  },
  rowMobile: {
    gridTemplateColumns: "1fr",
    gap: 12,
    marginBottom: 12,
  },
  fieldWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  fieldWrapperMobile: {
    gap: 4,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: 500,
    color: "#374151",
  },
  optionalTag: {
    fontWeight: 400,
    color: "#9ca3af",
  },
  input: {
    height: 40,
    border: "1px solid #e5e7eb",
    borderRadius: 6,
    padding: "0 12px",
    fontSize: 13,
    color: "#111827",
    background: "#fff",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
    transition: "border-color 0.15s",
    "::placeholder": { color: "#9ca3af" },
  },
  inputMobile: {
    height: 36,
    padding: "0 10px",
    fontSize: 12,
  },
  formActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 12,
    marginTop: 8,
  },
  formActionsMobile: {
    flexDirection: "column-reverse",
    gap: 8,
  },
  cancelBtn: {
    padding: "10px 24px",
    fontSize: 14,
    fontWeight: 500,
    background: "transparent",
    color: "#374151",
    border: "1px solid #e5e7eb",
    borderRadius: 7,
    cursor: "pointer",
    transition: "background 0.15s",
  },
  cancelBtnMobile: {
    padding: "12px",
    fontSize: 13,
  },
  saveBtn: {
    padding: "10px 24px",
    fontSize: 14,
    fontWeight: 600,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 7,
    cursor: "pointer",
    transition: "background 0.15s",
  },
  saveBtnMobile: {
    padding: "12px",
    fontSize: 13,
  },

  // Order Summary
  summaryCard: {
    background: "#fff",
    borderRadius: 12,
    padding: "24px 22px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
    position: "sticky",
    top: 20,
  },
  summaryCardMobile: {
    position: "static",
    padding: "20px 16px",
    borderRadius: 8,
    order: -1, // Show summary first on mobile
  },
  planBlock: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    padding: "14px 16px",
    marginBottom: 14,
  },
  planBlockMobile: {
    padding: "12px 14px",
    marginBottom: 12,
  },
  upgradeGrowthBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    width: "100%",
    padding: "10px",
    fontSize: 13,
    fontWeight: 500,
    color: "#374151",
    background: "#fff",
    border: "1px solid #d1d5db",
    borderRadius: 8,
    cursor: "pointer",
    marginBottom: 16,
  },
  upgradeGrowthBtnMobile: {
    padding: "8px",
    fontSize: 12,
    marginBottom: 12,
  },
  walletRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 0",
    borderTop: "1px solid #f3f4f6",
    borderBottom: "1px solid #f3f4f6",
    marginBottom: 14,
  },
  walletRowMobile: {
    padding: "10px 0",
    marginBottom: 12,
  },
  applyBtn: {
    background: "none",
    border: "none",
    fontSize: 13,
    fontWeight: 600,
    color: "#2563eb",
    cursor: "pointer",
    padding: "4px 8px",
  },
  applyBtnMobile: {
    padding: "8px 16px",
    border: "1px solid #2563eb",
    borderRadius: 6,
    fontSize: 12,
  },
  couponSection: {
    marginBottom: 4,
  },
  couponOption: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    border: "1.5px solid #e5e7eb",
    borderRadius: 8,
    padding: "10px 12px",
    marginBottom: 8,
    transition: "all 0.15s",
  },
  totalsSection: {
    borderTop: "1px solid #f3f4f6",
    paddingTop: 14,
    marginTop: 8,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  grandTotalRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid #e5e7eb",
    paddingTop: 14,
    marginTop: 12,
  },
  proceedBtn: {
    display: "block",
    width: "100%",
    marginTop: 16,
    padding: "13px",
    fontSize: 14,
    fontWeight: 700,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    letterSpacing: "0.01em",
  },
  proceedBtnMobile: {
    padding: "12px",
    fontSize: 13,
    marginTop: 12,
  },
};
