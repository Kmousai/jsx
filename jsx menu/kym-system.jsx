import { useState, useEffect } from "react";

// ── STORAGE KEY & UID ──────────────────────────────────────────────────────────
const SK  = "kym-v1";
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// ── PALETTE ───────────────────────────────────────────────────────────────────
const P = {
  od:"#2e3328", o:"#4a5240", ol:"#6b7260",
  k:"#c2b280",  kl:"#e8dfc0", cr:"#f5f0e8",
  r:"#8b2020",  tx:"#1e1e18", br:"#8a8a72",
  ab:"#0e1209", ap:"#181c17", ap2:"#1e2219",
  ab3:"#252a20", bd:"#2a2f24",
};

// ── DEFAULT DATA ──────────────────────────────────────────────────────────────
const DEFAULTS = {
  categories: [
    { id:"rofimata", label:"Ροφήματα" },
    { id:"snacks",   label:"Σνακ & Τοστ" },
    { id:"gluka",    label:"Γλυκά" },
    { id:"krio",     label:"Κρύα" },
    { id:"allis",    label:"Άλλα" },
  ],
  items: [
    { id:"i1",  cat:"rofimata", name:"Ελληνικός Καφές",      desc:"Σκέτος, μέτριος ή γλυκός",       price:"1.00", badge:"popular", vis:true },
    { id:"i2",  cat:"rofimata", name:"Φραπέ",                desc:"Κλασικός ή με γάλα",              price:"1.50", badge:"",        vis:true },
    { id:"i3",  cat:"rofimata", name:"Espresso",             desc:"Μονό ή διπλό",                    price:"1.20", badge:"",        vis:true },
    { id:"i4",  cat:"rofimata", name:"Freddo Cappuccino",    desc:"Παγωμένος με αφρόγαλα",           price:"2.00", badge:"new",     vis:true },
    { id:"i5",  cat:"rofimata", name:"Τσάι",                 desc:"Διάφορα αρώματα",                 price:"0.80", badge:"",        vis:true },
    { id:"i6",  cat:"rofimata", name:"Ζεστή Σοκολάτα",      desc:"Πλούσια και κρεμώδης",            price:"1.50", badge:"",        vis:true },
    { id:"i7",  cat:"snacks",   name:"Τοστ Κλαμπ",          desc:"Τυρί, γαλοπούλα, ντομάτα",        price:"2.50", badge:"popular", vis:true },
    { id:"i8",  cat:"snacks",   name:"Τοστ Απλό",            desc:"Τυρί και βούτυρο",                price:"1.80", badge:"",        vis:true },
    { id:"i9",  cat:"snacks",   name:"Κρουασάν Βουτύρου",   desc:"Φρέσκο κρουασάν",                price:"1.20", badge:"",        vis:true },
    { id:"i10", cat:"snacks",   name:"Κουλούρι Θεσσαλονίκης",desc:"Με σουσάμι",                    price:"0.50", badge:"",        vis:true },
    { id:"i11", cat:"snacks",   name:"Σάντουιτς Κοτόπουλου",desc:"Ψητό κοτόπουλο, λαχανικά",       price:"3.00", badge:"new",     vis:true },
    { id:"i12", cat:"snacks",   name:"Τυρόπιτα",            desc:"Σφολιάτα, χωριάτικη",             price:"1.50", badge:"",        vis:true },
    { id:"i13", cat:"gluka",    name:"Μπισκότο",             desc:"Διάφορα είδη",                    price:"0.50", badge:"",        vis:true },
    { id:"i14", cat:"gluka",    name:"Κέικ Σοκολάτας",      desc:"Φέτα, σπιτική συνταγή",           price:"1.50", badge:"popular", vis:true },
    { id:"i15", cat:"gluka",    name:"Μπάρα Δημητριακών",   desc:"Βρώμη, μέλι, ξηροί καρποί",      price:"0.80", badge:"",        vis:true },
    { id:"i16", cat:"gluka",    name:"Σοκολάτα",             desc:"Διάφορα είδη",                    price:"1.00", badge:"",        vis:true },
    { id:"i17", cat:"krio",     name:"Νερό 500ml",           desc:"Εμφιαλωμένο",                     price:"0.50", badge:"",        vis:true },
    { id:"i18", cat:"krio",     name:"Αναψυκτικό",           desc:"Κόλα, σόδα, πορτοκάλι",          price:"1.00", badge:"popular", vis:true },
    { id:"i19", cat:"krio",     name:"Χυμός Κουτί",          desc:"Πορτοκάλι, ροδάκινο, ανανάς",    price:"1.20", badge:"",        vis:true },
    { id:"i20", cat:"krio",     name:"Ice Tea",              desc:"Ροδάκινο ή λεμόνι",               price:"1.00", badge:"",        vis:true },
    { id:"i21", cat:"krio",     name:"Ενεργειακό",           desc:"250ml",                           price:"1.50", badge:"new",     vis:true },
    { id:"i22", cat:"allis",    name:"Τσιγάρα",              desc:"Διάφορα πακέτα",                  price:"5.00", badge:"",        vis:true },
    { id:"i23", cat:"allis",    name:"Αναπτήρας",            desc:"—",                               price:"0.50", badge:"",        vis:true },
    { id:"i24", cat:"allis",    name:"Τηλεκάρτα",            desc:"5€ / 10€",                        price:"5.00", badge:"",        vis:true },
    { id:"i25", cat:"allis",    name:"Κάρτα Φόρτισης",      desc:"Διάφορα ποσά",                    price:"5.00", badge:"",        vis:true },
  ],
  settings: {
    unitName: "Στρατόπεδο",
    hours: "Καθημερινά 07:00–22:00  ·  Σ/Κ 08:00–20:00",
    password: "κψμ2024",
  },
};

// ── GLOBAL STYLES ─────────────────────────────────────────────────────────────
const GS = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans:wght@300;400;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    ::-webkit-scrollbar { width: 5px; height: 5px; }
    ::-webkit-scrollbar-track { background: #1e2219; }
    ::-webkit-scrollbar-thumb { background: #4a5240; border-radius: 3px; }
    input, select, textarea { font-family: 'IBM Plex Sans', sans-serif; }
    input:focus, select:focus, textarea:focus { outline: 1px solid #c2b280 !important; }

    .menu-card  { transition: transform .15s, box-shadow .15s; }
    .menu-card:hover { transform: translateY(-2px); box-shadow: 4px 6px 24px rgba(0,0,0,.13); }
    .nav-btn:hover  { opacity:1 !important; color:#c2b280 !important; }
    .adm-tab:hover  { background:#252a20 !important; }
    .adm-row:hover  { background:#1a1f18 !important; }
    .btn-pri { transition:filter .15s; }
    .btn-pri:hover  { filter: brightness(1.12); }
    .btn-sec:hover  { background:#252a20 !important; color:#c2b280 !important; }
    .icon-btn:hover { border-color:#c2b280 !important; }
    .del-btn:hover  { border-color:#8b2020 !important; background:rgba(139,32,32,.08) !important; }
    .foot-admin:hover { color:#c2b280 !important; }

    @keyframes fadeIn  { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:none} }
    @keyframes slideIn { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:none} }
    @keyframes pulse   { 0%,100%{opacity:1} 50%{opacity:.3} }
    @keyframes toastIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:none} }
    .fade-in  { animation: fadeIn  .3s ease; }
    .slide-in { animation: slideIn .25s ease; }
    .toast    { animation: toastIn .3s ease; }
  `}</style>
);

// ══════════════════════════════════════════════════════════════════════════════
// APP ROOT
// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [data,    setData]   = useState(null);
  const [view,    setView]   = useState("menu"); // menu | login | admin
  const [loading, setLoading]= useState(true);

  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get(SK);
        setData(r ? JSON.parse(r.value) : DEFAULTS);
      } catch { setData(DEFAULTS); }
      setLoading(false);
    })();
  }, []);

  async function save(d) {
    setData(d);
    try { await window.storage.set(SK, JSON.stringify(d)); } catch {}
  }

  if (loading) return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100vh",background:P.ab,color:P.k,fontFamily:"'IBM Plex Mono',monospace",fontSize:13,letterSpacing:3}}>
      ΦΟΡΤΩΣΗ...
    </div>
  );

  return (
    <>
      <GS />
      {view==="menu"  && <CustomerMenu data={data} onAdmin={() => setView("login")} />}
      {view==="login" && <AdminLogin   data={data} onSuccess={() => setView("admin")} onBack={() => setView("menu")} />}
      {view==="admin" && <AdminPanel   data={data} onSave={save} onBack={() => setView("menu")} />}
    </>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// CUSTOMER MENU
// ══════════════════════════════════════════════════════════════════════════════
function CustomerMenu({ data, onAdmin }) {
  const { categories, items, settings } = data;
  const visCats = categories.filter(c => items.some(i => i.cat===c.id && i.vis));
  const [active, setActive] = useState(visCats[0]?.id || "");
  const catItems = items.filter(i => i.cat===active && i.vis);

  return (
    <div style={{minHeight:"100vh", background:P.cr, fontFamily:"'IBM Plex Sans',sans-serif"}}>

      {/* HEADER */}
      <header style={{background:P.od, position:"relative", overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"repeating-linear-gradient(0deg,transparent,transparent 24px,rgba(255,255,255,.02) 24px,rgba(255,255,255,.02) 25px),repeating-linear-gradient(90deg,transparent,transparent 24px,rgba(255,255,255,.02) 24px,rgba(255,255,255,.02) 25px)",pointerEvents:"none"}}/>
        <div style={{maxWidth:920, margin:"0 auto", padding:"34px 24px 26px", display:"flex", alignItems:"flex-end", gap:20, position:"relative"}}>
          <div style={{width:66,height:66,border:`3px solid ${P.k}`,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bebas Neue',sans-serif",fontSize:21,color:P.k,flexShrink:0,letterSpacing:2,boxShadow:`0 0 0 7px rgba(194,178,128,.09)`}}>
            ΚΨΜ
          </div>
          <div>
            <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(38px,7.5vw,66px)",letterSpacing:4,lineHeight:1,color:P.kl}}>
              ΜΕΝΟΥ <span style={{color:P.k}}>ΚΨΜ</span>
            </h1>
            <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,letterSpacing:3,textTransform:"uppercase",color:P.ol,marginTop:5}}>
              Κυλικείο Ψυχαγωγίας Μονάδας &nbsp;·&nbsp; {settings.unitName}
            </p>
          </div>
        </div>
        <div style={{height:4,background:P.r}}/>
      </header>

      {/* NAV TABS */}
      <nav style={{background:P.o,position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 14px rgba(0,0,0,.28)"}}>
        <div style={{maxWidth:920,margin:"0 auto",display:"flex",overflowX:"auto",scrollbarWidth:"none"}}>
          {visCats.map(c => (
            <button key={c.id} className="nav-btn" onClick={() => setActive(c.id)}
              style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:16,letterSpacing:2,color:active===c.id?P.k:P.kl,background:"transparent",border:"none",padding:"13px 22px",cursor:"pointer",borderBottom:active===c.id?`3px solid ${P.k}`:"3px solid transparent",opacity:active===c.id?1:.68,whiteSpace:"nowrap",transition:"all .2s"}}>
              {c.label}
            </button>
          ))}
        </div>
      </nav>

      {/* CONTENT */}
      <main style={{maxWidth:920,margin:"0 auto",padding:"28px 20px 60px"}}>
        {/* Hours notice */}
        <div style={{background:P.od,color:P.kl,fontFamily:"'IBM Plex Mono',monospace",fontSize:12,letterSpacing:1,padding:"13px 20px",marginBottom:26,borderLeft:`4px solid ${P.k}`,display:"flex",gap:12,alignItems:"center"}}>
          <span style={{width:8,height:8,background:P.k,borderRadius:"50%",flexShrink:0,animation:"pulse 2s infinite",display:"inline-block"}}/>
          <span>Ώρες λειτουργίας: {settings.hours}</span>
        </div>

        {/* Cards */}
        <div key={active} className="fade-in" style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(245px,1fr))",gap:14}}>
          {catItems.map(item => (
            <div key={item.id} className="menu-card"
              style={{background:"#fff",border:"1px solid #ddd8cc",borderLeft:`4px solid ${P.o}`,padding:"18px 18px 14px",position:"relative",cursor:"default"}}>
              {item.badge==="popular" && <span style={{position:"absolute",top:11,right:11,background:P.o,color:P.kl,fontFamily:"'IBM Plex Mono',monospace",fontSize:9,letterSpacing:1,textTransform:"uppercase",padding:"2px 7px",borderRadius:2}}>Popular</span>}
              {item.badge==="new"     && <span style={{position:"absolute",top:11,right:11,background:P.r,color:"#fff",fontFamily:"'IBM Plex Mono',monospace",fontSize:9,letterSpacing:1,textTransform:"uppercase",padding:"2px 7px",borderRadius:2}}>New</span>}
              <div style={{fontWeight:600,fontSize:15,color:P.od,marginBottom:5,paddingRight:item.badge?62:0}}>{item.name}</div>
              <div style={{fontSize:12.5,color:"#888",lineHeight:1.5,marginBottom:12}}>{item.desc}</div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,letterSpacing:1,color:P.r}}>
                {item.price} <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:12,color:"#bbb",letterSpacing:0}}>€</span>
              </div>
            </div>
          ))}
        </div>

        {catItems.length===0 && (
          <div style={{textAlign:"center",padding:"60px 0",color:"#bbb",fontFamily:"'IBM Plex Mono',monospace",fontSize:13,letterSpacing:1}}>
            Δεν υπάρχουν διαθέσιμα προϊόντα.
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer style={{background:P.od,color:P.ol,textAlign:"center",fontFamily:"'IBM Plex Mono',monospace",fontSize:10,letterSpacing:2,textTransform:"uppercase",padding:"16px 20px",display:"flex",alignItems:"center",justifyContent:"center",gap:24}}>
        <span>ΚΨΜ · {settings.unitName} · Καλή Υπηρεσία</span>
        <span onClick={onAdmin} className="foot-admin" style={{color:"#3a3f34",cursor:"pointer",fontSize:9,letterSpacing:1,transition:"color .2s"}}>[Admin]</span>
      </footer>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ADMIN LOGIN
// ══════════════════════════════════════════════════════════════════════════════
function AdminLogin({ data, onSuccess, onBack }) {
  const [pw,  setPw]  = useState("");
  const [err, setErr] = useState(false);

  function attempt() {
    if (pw === data.settings.password) { onSuccess(); }
    else { setErr(true); setPw(""); }
  }

  return (
    <div style={{minHeight:"100vh",background:P.ab,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'IBM Plex Sans',sans-serif"}}>
      <div style={{width:"100%",maxWidth:380,padding:24}} className="fade-in">
        <div style={{textAlign:"center",marginBottom:32}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:56,letterSpacing:5,color:P.k,lineHeight:1}}>ΚΨΜ</div>
          <div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,letterSpacing:3,color:P.ol,textTransform:"uppercase",marginTop:6}}>Admin Panel</div>
        </div>
        <div style={{background:P.ap2,border:`1px solid ${P.bd}`,padding:28}}>
          <label style={{display:"block",fontSize:11,color:P.ol,letterSpacing:2,fontFamily:"'IBM Plex Mono',monospace",textTransform:"uppercase",marginBottom:8}}>Κωδικός Πρόσβασης</label>
          <input type="password" value={pw} onChange={e=>{setPw(e.target.value);setErr(false);}} onKeyDown={e=>e.key==="Enter"&&attempt()} placeholder="••••••••"
            style={{width:"100%",padding:"12px 14px",background:P.ab,border:`1px solid ${err?"#8b2020":P.bd}`,color:P.kl,fontSize:15,marginBottom:err?6:16}}/>
          {err && <div style={{fontSize:11,color:"#c05050",marginBottom:14,fontFamily:"'IBM Plex Mono',monospace",letterSpacing:1}}>Λάθος κωδικός. Δοκιμάστε ξανά.</div>}
          <button className="btn-pri" onClick={attempt}
            style={{width:"100%",background:P.o,color:P.kl,border:"none",padding:"13px",fontFamily:"'Bebas Neue',sans-serif",fontSize:18,letterSpacing:3,cursor:"pointer",marginBottom:10}}>
            ΕΙΣΟΔΟΣ
          </button>
          <button className="btn-sec" onClick={onBack}
            style={{width:"100%",background:"transparent",color:P.ol,border:`1px solid ${P.bd}`,padding:"11px",fontFamily:"'IBM Plex Mono',monospace",fontSize:11,letterSpacing:2,cursor:"pointer",transition:"all .15s"}}>
            ← Επιστροφή στο μενού
          </button>
        </div>
        <div style={{textAlign:"center",marginTop:14,fontFamily:"'IBM Plex Mono',monospace",fontSize:10,color:"#2a2f24",letterSpacing:1}}>
          Προεπιλογή: κψμ2024
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ADMIN PANEL
// ══════════════════════════════════════════════════════════════════════════════
function AdminPanel({ data, onSave, onBack }) {
  const [tab,        setTab]      = useState("items");
  const [editItem,   setEditItem] = useState(null);
  const [editCat,    setEditCat]  = useState(null);
  const [filterCat,  setFilter]   = useState("all");
  const [toast,      setToast]    = useState(null);

  function showToast(msg) { setToast(msg); setTimeout(()=>setToast(null), 2600); }

  // ── Items CRUD ────────────────────────────────────────────────────────────
  function saveItem(item) {
    const items = item.id
      ? data.items.map(i => i.id===item.id ? item : i)
      : [...data.items, { ...item, id:uid() }];
    onSave({ ...data, items });
    setEditItem(null);
    showToast(item.id ? "✓  Το προϊόν ενημερώθηκε." : "✓  Νέο προϊόν προστέθηκε.");
  }

  function deleteItem(id) {
    if (!window.confirm("Διαγραφή προϊόντος;")) return;
    onSave({ ...data, items: data.items.filter(i=>i.id!==id) });
    showToast("Το προϊόν διαγράφηκε.");
  }

  function toggleVis(id) {
    onSave({ ...data, items: data.items.map(i=>i.id===id?{...i,vis:!i.vis}:i) });
  }

  // ── Categories CRUD ───────────────────────────────────────────────────────
  function saveCat(cat) {
    const isNew = !data.categories.find(c=>c.id===cat.id);
    const newId = cat.id || uid();
    const categories = isNew
      ? [...data.categories, { ...cat, id:newId }]
      : data.categories.map(c=>c.id===cat.id?cat:c);
    onSave({ ...data, categories });
    setEditCat(null);
    showToast("✓  Η κατηγορία αποθηκεύτηκε.");
  }

  function deleteCat(id) {
    if (!window.confirm("Διαγραφή κατηγορίας;")) return;
    onSave({ ...data, categories: data.categories.filter(c=>c.id!==id) });
    showToast("Η κατηγορία διαγράφηκε.");
  }

  // ── Settings ──────────────────────────────────────────────────────────────
  function saveSettings(s) {
    onSave({ ...data, settings:s });
    showToast("✓  Οι ρυθμίσεις αποθηκεύτηκαν.");
  }

  const filtered = filterCat==="all" ? data.items : data.items.filter(i=>i.cat===filterCat);

  // Tab click → clear forms
  function gotoTab(t) { setTab(t); setEditItem(null); setEditCat(null); }

  const TABS = [["items","📦  Προϊόντα"],["categories","🗂  Κατηγορίες"],["settings","⚙️  Ρυθμίσεις"]];

  return (
    <div style={{minHeight:"100vh",background:P.ab,fontFamily:"'IBM Plex Sans',sans-serif",display:"flex",flexDirection:"column"}}>

      {/* TOP BAR */}
      <div style={{background:P.ap2,borderBottom:`1px solid ${P.bd}`,padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",height:54,flexShrink:0,position:"sticky",top:0,zIndex:200}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,letterSpacing:3,color:P.k}}>ΚΨΜ</span>
          <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,color:"#3a3f34",letterSpacing:2,textTransform:"uppercase"}}>Admin Panel</span>
        </div>
        <button className="btn-sec" onClick={onBack}
          style={{background:"transparent",border:`1px solid ${P.bd}`,color:P.ol,padding:"7px 16px",fontFamily:"'IBM Plex Mono',monospace",fontSize:11,letterSpacing:1,cursor:"pointer",transition:"all .15s"}}>
          ← Μενού
        </button>
      </div>

      <div style={{display:"flex",flex:1,overflow:"hidden",minHeight:0}}>

        {/* SIDEBAR */}
        <aside style={{width:200,background:P.ap,borderRight:`1px solid #1a1f18`,padding:"20px 0",flexShrink:0,display:"flex",flexDirection:"column"}}>
          {TABS.map(([t,label]) => (
            <button key={t} className="adm-tab" onClick={()=>gotoTab(t)}
              style={{display:"block",width:"100%",textAlign:"left",padding:"12px 20px",background:tab===t?P.ab3:"transparent",color:tab===t?P.k:P.ol,border:"none",cursor:"pointer",fontFamily:"'IBM Plex Mono',monospace",fontSize:12,letterSpacing:1,borderLeft:tab===t?`3px solid ${P.k}`:"3px solid transparent",transition:"all .15s"}}>
              {label}
            </button>
          ))}
          <div style={{flex:1}}/>
          <div style={{padding:"16px 20px",borderTop:`1px solid #1a1f18`}}>
            <div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,color:"#383d33",letterSpacing:1,textTransform:"uppercase",marginBottom:4}}>{data.items.length} προϊόντα</div>
            <div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,color:"#383d33",letterSpacing:1,textTransform:"uppercase"}}>{data.categories.length} κατηγορίες</div>
          </div>
        </aside>

        {/* MAIN */}
        <div style={{flex:1,overflow:"auto",padding:24}}>

          {/* ── ITEMS TAB ─────────────────────────────────────────────────── */}
          {tab==="items" && (
            <div className="fade-in">
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20,gap:12,flexWrap:"wrap"}}>
                <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,letterSpacing:3,color:P.k}}>Προϊόντα</h2>
                <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
                  <select value={filterCat} onChange={e=>setFilter(e.target.value)}
                    style={{padding:"8px 12px",background:P.ab,border:`1px solid ${P.bd}`,color:P.kl,fontSize:12,cursor:"pointer"}}>
                    <option value="all">Όλες οι κατηγορίες</option>
                    {data.categories.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                  <button className="btn-pri" onClick={()=>setEditItem({cat:data.categories[0]?.id||"",name:"",desc:"",price:"",badge:"",vis:true})}
                    style={{background:P.o,color:P.kl,border:"none",padding:"9px 18px",fontFamily:"'IBM Plex Mono',monospace",fontSize:11,letterSpacing:1,cursor:"pointer",whiteSpace:"nowrap"}}>
                    + Νέο Προϊόν
                  </button>
                </div>
              </div>

              {editItem && (
                <ItemForm key={editItem.id||"new"} item={editItem} categories={data.categories}
                  onSave={saveItem} onCancel={()=>setEditItem(null)} />
              )}

              {/* Table */}
              <div style={{border:`1px solid #1a1f18`,overflow:"auto"}}>
                <div style={{minWidth:560}}>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 80px 90px 72px 80px",background:P.ap,padding:"10px 14px",fontFamily:"'IBM Plex Mono',monospace",fontSize:10,letterSpacing:1,color:"#4a5240",textTransform:"uppercase"}}>
                    <span>Προϊόν / Κατηγορία</span>
                    <span style={{textAlign:"right"}}>Τιμή</span>
                    <span style={{textAlign:"center"}}>Badge</span>
                    <span style={{textAlign:"center"}}>Ορατό</span>
                    <span style={{textAlign:"right"}}>Ενέργειες</span>
                  </div>
                  {filtered.map(item => {
                    const catLabel = data.categories.find(c=>c.id===item.cat)?.label || item.cat;
                    return (
                      <div key={item.id} className="adm-row"
                        style={{display:"grid",gridTemplateColumns:"1fr 80px 90px 72px 80px",padding:"11px 14px",borderTop:`1px solid #1a1f18`,background:P.ab,alignItems:"center",transition:"background .1s"}}>
                        <div>
                          <div style={{fontSize:13,color:item.vis?P.kl:"#4a5240",fontWeight:600}}>{item.name}</div>
                          <div style={{fontSize:10,color:"#4a5240",marginTop:2,fontFamily:"'IBM Plex Mono',monospace"}}>{catLabel}</div>
                        </div>
                        <div style={{textAlign:"right",fontFamily:"'Bebas Neue',sans-serif",fontSize:18,color:P.r,letterSpacing:1}}>{item.price}€</div>
                        <div style={{textAlign:"center"}}>
                          {item.badge ? (
                            <span style={{fontSize:9,letterSpacing:1,fontFamily:"'IBM Plex Mono',monospace",padding:"2px 6px",borderRadius:2,textTransform:"uppercase",background:item.badge==="popular"?P.o:P.r,color:item.badge==="popular"?P.kl:"#fff"}}>
                              {item.badge}
                            </span>
                          ) : <span style={{fontSize:11,color:"#2a2f24"}}>—</span>}
                        </div>
                        <div style={{textAlign:"center"}}>
                          <button onClick={()=>toggleVis(item.id)}
                            style={{background:"none",border:"none",cursor:"pointer",fontSize:15,opacity:.9,padding:4}}>
                            {item.vis ? "👁" : "🙈"}
                          </button>
                        </div>
                        <div style={{display:"flex",gap:5,justifyContent:"flex-end"}}>
                          <button className="icon-btn" onClick={()=>setEditItem({...item})}
                            style={{background:"transparent",border:`1px solid ${P.bd}`,color:P.k,padding:"5px 9px",cursor:"pointer",fontSize:12,borderRadius:2,transition:"border-color .15s"}}>✎</button>
                          <button className="del-btn" onClick={()=>deleteItem(item.id)}
                            style={{background:"transparent",border:`1px solid ${P.bd}`,color:"#c05050",padding:"5px 9px",cursor:"pointer",fontSize:12,borderRadius:2,transition:"all .15s"}}>✕</button>
                        </div>
                      </div>
                    );
                  })}
                  {filtered.length===0 && (
                    <div style={{padding:"44px",textAlign:"center",color:"#333",fontFamily:"'IBM Plex Mono',monospace",fontSize:12,letterSpacing:1}}>
                      Δεν βρέθηκαν προϊόντα.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ── CATEGORIES TAB ────────────────────────────────────────────── */}
          {tab==="categories" && (
            <div className="fade-in">
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
                <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,letterSpacing:3,color:P.k}}>Κατηγορίες</h2>
                <button className="btn-pri" onClick={()=>setEditCat({id:"",label:""})}
                  style={{background:P.o,color:P.kl,border:"none",padding:"9px 18px",fontFamily:"'IBM Plex Mono',monospace",fontSize:11,letterSpacing:1,cursor:"pointer"}}>
                  + Νέα Κατηγορία
                </button>
              </div>

              {editCat && (
                <CatForm key={editCat.id||"new"} cat={editCat} onSave={saveCat} onCancel={()=>setEditCat(null)} />
              )}

              <div style={{border:`1px solid #1a1f18`}}>
                <div style={{display:"grid",gridTemplateColumns:"1fr 80px 100px",background:P.ap,padding:"10px 14px",fontFamily:"'IBM Plex Mono',monospace",fontSize:10,letterSpacing:1,color:"#4a5240",textTransform:"uppercase"}}>
                  <span>Κατηγορία</span>
                  <span style={{textAlign:"center"}}>Προϊόντα</span>
                  <span style={{textAlign:"right"}}>Ενέργειες</span>
                </div>
                {data.categories.map(cat => {
                  const count = data.items.filter(i=>i.cat===cat.id).length;
                  const visCount = data.items.filter(i=>i.cat===cat.id&&i.vis).length;
                  return (
                    <div key={cat.id} className="adm-row"
                      style={{display:"grid",gridTemplateColumns:"1fr 80px 100px",padding:"14px",borderTop:`1px solid #1a1f18`,background:P.ab,alignItems:"center",transition:"background .1s"}}>
                      <div>
                        <div style={{fontSize:14,color:P.kl,fontWeight:600}}>{cat.label}</div>
                        <div style={{fontSize:10,color:"#4a5240",fontFamily:"'IBM Plex Mono',monospace",marginTop:2}}>id: {cat.id}</div>
                      </div>
                      <div style={{textAlign:"center"}}>
                        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,color:P.k,letterSpacing:1}}>{count}</div>
                        <div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:9,color:"#4a5240",letterSpacing:1}}>{visCount} ορατά</div>
                      </div>
                      <div style={{display:"flex",gap:5,justifyContent:"flex-end"}}>
                        <button className="icon-btn" onClick={()=>setEditCat({...cat})}
                          style={{background:"transparent",border:`1px solid ${P.bd}`,color:P.k,padding:"5px 9px",cursor:"pointer",fontSize:12,borderRadius:2,transition:"border-color .15s"}}>✎</button>
                        <button className="del-btn" onClick={()=>deleteCat(cat.id)}
                          style={{background:"transparent",border:`1px solid ${P.bd}`,color:"#c05050",padding:"5px 9px",cursor:"pointer",fontSize:12,borderRadius:2,transition:"all .15s"}}>✕</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── SETTINGS TAB ──────────────────────────────────────────────── */}
          {tab==="settings" && (
            <SettingsForm settings={data.settings} onSave={saveSettings} />
          )}

        </div>
      </div>

      {/* TOAST */}
      {toast && (
        <div className="toast" style={{position:"fixed",bottom:24,right:24,background:P.o,color:P.kl,padding:"12px 22px",fontFamily:"'IBM Plex Mono',monospace",fontSize:12,letterSpacing:1,boxShadow:"0 6px 24px rgba(0,0,0,.5)",zIndex:999,borderLeft:`4px solid ${P.k}`}}>
          {toast}
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ITEM FORM
// ══════════════════════════════════════════════════════════════════════════════
function ItemForm({ item, categories, onSave, onCancel }) {
  const [f, setF] = useState({ ...item });
  const [err, setErr] = useState("");
  const set = (k,v) => setF(p=>({...p,[k]:v}));

  function submit() {
    if (!f.name.trim()) { setErr("Το όνομα είναι υποχρεωτικό."); return; }
    if (!f.price || isNaN(parseFloat(f.price))) { setErr("Εισάγετε έγκυρη τιμή."); return; }
    onSave({ ...f, price: parseFloat(f.price).toFixed(2) });
  }

  const inp  = { width:"100%", padding:"10px 12px", background:"#0c1009", border:`1px solid ${P.bd}`, color:P.kl, fontSize:13 };
  const lbl  = { display:"block", fontSize:10, color:P.ol, letterSpacing:2, fontFamily:"'IBM Plex Mono',monospace", textTransform:"uppercase", marginBottom:6 };

  return (
    <div className="slide-in" style={{background:P.ap2,border:`1px solid ${P.bd}`,borderLeft:`4px solid ${P.k}`,padding:22,marginBottom:18}}>
      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,letterSpacing:3,color:P.k,marginBottom:18}}>
        {f.id ? "ΕΠΕΞΕΡΓΑΣΙΑ ΠΡΟΪΟΝΤΟΣ" : "ΝΕΟ ΠΡΟΪΟΝ"}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
        <div>
          <label style={lbl}>Όνομα *</label>
          <input style={inp} value={f.name} onChange={e=>set("name",e.target.value)} placeholder="π.χ. Ελληνικός Καφές" />
        </div>
        <div>
          <label style={lbl}>Τιμή (€) *</label>
          <input style={inp} type="number" step="0.10" min="0" value={f.price} onChange={e=>set("price",e.target.value)} placeholder="1.50" />
        </div>
      </div>
      <div style={{marginBottom:14}}>
        <label style={lbl}>Περιγραφή</label>
        <input style={inp} value={f.desc} onChange={e=>set("desc",e.target.value)} placeholder="π.χ. Σκέτος, μέτριος ή γλυκός" />
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14,marginBottom:20}}>
        <div>
          <label style={lbl}>Κατηγορία</label>
          <select style={{...inp,cursor:"pointer"}} value={f.cat} onChange={e=>set("cat",e.target.value)}>
            {categories.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </div>
        <div>
          <label style={lbl}>Badge</label>
          <select style={{...inp,cursor:"pointer"}} value={f.badge} onChange={e=>set("badge",e.target.value)}>
            <option value="">Κανένα</option>
            <option value="popular">Popular</option>
            <option value="new">New</option>
          </select>
        </div>
        <div>
          <label style={lbl}>Εμφάνιση</label>
          <select style={{...inp,cursor:"pointer"}} value={f.vis?"yes":"no"} onChange={e=>set("vis",e.target.value==="yes")}>
            <option value="yes">Ορατό</option>
            <option value="no">Κρυφό</option>
          </select>
        </div>
      </div>
      {err && <div style={{fontSize:11,color:"#c05050",marginBottom:14,fontFamily:"'IBM Plex Mono',monospace",letterSpacing:1}}>{err}</div>}
      <div style={{display:"flex",gap:10}}>
        <button className="btn-pri" onClick={submit}
          style={{background:P.o,color:P.kl,border:"none",padding:"11px 24px",fontFamily:"'Bebas Neue',sans-serif",fontSize:17,letterSpacing:2,cursor:"pointer"}}>
          ΑΠΟΘΗΚΕΥΣΗ
        </button>
        <button className="btn-sec" onClick={onCancel}
          style={{background:"transparent",color:P.ol,border:`1px solid ${P.bd}`,padding:"11px 16px",fontFamily:"'IBM Plex Mono',monospace",fontSize:11,letterSpacing:1,cursor:"pointer",transition:"all .15s"}}>
          Ακύρωση
        </button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// CATEGORY FORM
// ══════════════════════════════════════════════════════════════════════════════
function CatForm({ cat, onSave, onCancel }) {
  const [f, setF] = useState({ ...cat });
  const [err, setErr] = useState("");

  function submit() {
    if (!f.label.trim()) { setErr("Το όνομα είναι υποχρεωτικό."); return; }
    if (!f.id && !cat.id) { setErr("Το ID είναι υποχρεωτικό."); return; }
    onSave(f);
  }

  const inp = { width:"100%", padding:"10px 12px", background:"#0c1009", border:`1px solid ${P.bd}`, color:P.kl, fontSize:13 };
  const lbl = { display:"block", fontSize:10, color:P.ol, letterSpacing:2, fontFamily:"'IBM Plex Mono',monospace", textTransform:"uppercase", marginBottom:6 };

  return (
    <div className="slide-in" style={{background:P.ap2,border:`1px solid ${P.bd}`,borderLeft:`4px solid ${P.k}`,padding:22,marginBottom:18}}>
      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,letterSpacing:3,color:P.k,marginBottom:18}}>
        {cat.id ? "ΕΠΕΞΕΡΓΑΣΙΑ ΚΑΤΗΓΟΡΙΑΣ" : "ΝΕΑ ΚΑΤΗΓΟΡΙΑ"}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:20}}>
        <div>
          <label style={lbl}>Όνομα *</label>
          <input style={inp} value={f.label} onChange={e=>setF(p=>({...p,label:e.target.value}))} placeholder="π.χ. Ροφήματα" />
        </div>
        {!cat.id && (
          <div>
            <label style={lbl}>ID (λατινικά, χωρίς κενά) *</label>
            <input style={inp} value={f.id} onChange={e=>setF(p=>({...p,id:e.target.value.toLowerCase().replace(/[^a-z0-9_]/g,"")}))} placeholder="π.χ. rofimata" />
          </div>
        )}
      </div>
      {err && <div style={{fontSize:11,color:"#c05050",marginBottom:14,fontFamily:"'IBM Plex Mono',monospace",letterSpacing:1}}>{err}</div>}
      <div style={{display:"flex",gap:10}}>
        <button className="btn-pri" onClick={submit}
          style={{background:P.o,color:P.kl,border:"none",padding:"11px 24px",fontFamily:"'Bebas Neue',sans-serif",fontSize:17,letterSpacing:2,cursor:"pointer"}}>
          ΑΠΟΘΗΚΕΥΣΗ
        </button>
        <button className="btn-sec" onClick={onCancel}
          style={{background:"transparent",color:P.ol,border:`1px solid ${P.bd}`,padding:"11px 16px",fontFamily:"'IBM Plex Mono',monospace",fontSize:11,letterSpacing:1,cursor:"pointer",transition:"all .15s"}}>
          Ακύρωση
        </button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// SETTINGS FORM
// ══════════════════════════════════════════════════════════════════════════════
function SettingsForm({ settings, onSave }) {
  const [f,       setF]      = useState({ ...settings });
  const [pwMode,  setPwMode] = useState(false);
  const [newPw,   setNewPw]  = useState("");
  const [confPw,  setConfPw] = useState("");
  const [pwErr,   setPwErr]  = useState("");

  const set = (k,v) => setF(p=>({...p,[k]:v}));

  function changePw() {
    if (newPw.length < 4) { setPwErr("Τουλάχιστον 4 χαρακτήρες."); return; }
    if (newPw !== confPw) { setPwErr("Οι κωδικοί δεν ταιριάζουν."); return; }
    const updated = { ...f, password:newPw };
    setF(updated);
    onSave(updated);
    setNewPw(""); setConfPw(""); setPwErr(""); setPwMode(false);
  }

  const inp  = { width:"100%", padding:"10px 12px", background:"#0c1009", border:`1px solid ${P.bd}`, color:P.kl, fontSize:13 };
  const lbl  = { display:"block", fontSize:10, color:P.ol, letterSpacing:2, fontFamily:"'IBM Plex Mono',monospace", textTransform:"uppercase", marginBottom:6 };
  const card = { background:P.ap2, border:`1px solid #1a1f18`, padding:24, marginBottom:16 };

  return (
    <div className="fade-in" style={{maxWidth:540}}>
      <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,letterSpacing:3,color:P.k,marginBottom:20}}>Ρυθμίσεις</h2>

      {/* General */}
      <div style={card}>
        <div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,letterSpacing:2,color:"#4a5240",textTransform:"uppercase",marginBottom:18,borderBottom:`1px solid #1a1f18`,paddingBottom:10}}>
          Γενικά
        </div>
        <div style={{marginBottom:16}}>
          <label style={lbl}>Όνομα Μονάδας</label>
          <input style={inp} value={f.unitName} onChange={e=>set("unitName",e.target.value)} />
        </div>
        <div style={{marginBottom:22}}>
          <label style={lbl}>Ώρες Λειτουργίας</label>
          <input style={inp} value={f.hours} onChange={e=>set("hours",e.target.value)} />
          <div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,color:"#3a3f34",marginTop:6,letterSpacing:1}}>
            π.χ. Καθημερινά 07:00–22:00 · Σ/Κ 08:00–20:00
          </div>
        </div>
        <button className="btn-pri" onClick={()=>onSave(f)}
          style={{background:P.o,color:P.kl,border:"none",padding:"11px 24px",fontFamily:"'Bebas Neue',sans-serif",fontSize:17,letterSpacing:2,cursor:"pointer"}}>
          ΑΠΟΘΗΚΕΥΣΗ
        </button>
      </div>

      {/* Password */}
      <div style={card}>
        <div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:10,letterSpacing:2,color:"#4a5240",textTransform:"uppercase",marginBottom:18,borderBottom:`1px solid #1a1f18`,paddingBottom:10}}>
          Ασφάλεια
        </div>
        {!pwMode ? (
          <button className="btn-sec" onClick={()=>setPwMode(true)}
            style={{background:P.ab3,color:P.ol,border:`1px solid ${P.bd}`,padding:"10px 18px",fontFamily:"'IBM Plex Mono',monospace",fontSize:11,letterSpacing:1,cursor:"pointer",transition:"all .15s"}}>
            🔑  Αλλαγή κωδικού πρόσβασης
          </button>
        ) : (
          <div className="slide-in">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
              <div>
                <label style={lbl}>Νέος Κωδικός</label>
                <input type="password" style={inp} value={newPw} onChange={e=>{setNewPw(e.target.value);setPwErr("");}} />
              </div>
              <div>
                <label style={lbl}>Επιβεβαίωση</label>
                <input type="password" style={inp} value={confPw} onChange={e=>{setConfPw(e.target.value);setPwErr("");}} />
              </div>
            </div>
            {pwErr && <div style={{fontSize:11,color:"#c05050",marginBottom:12,fontFamily:"'IBM Plex Mono',monospace",letterSpacing:1}}>{pwErr}</div>}
            <div style={{display:"flex",gap:10}}>
              <button className="btn-pri" onClick={changePw}
                style={{background:P.o,color:P.kl,border:"none",padding:"11px 22px",fontFamily:"'Bebas Neue',sans-serif",fontSize:16,letterSpacing:2,cursor:"pointer"}}>
                ΑΠΟΘΗΚΕΥΣΗ
              </button>
              <button className="btn-sec" onClick={()=>{setPwMode(false);setNewPw("");setConfPw("");setPwErr("");}}
                style={{background:"transparent",color:P.ol,border:`1px solid ${P.bd}`,padding:"11px 14px",fontFamily:"'IBM Plex Mono',monospace",fontSize:11,letterSpacing:1,cursor:"pointer",transition:"all .15s"}}>
                Ακύρωση
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
