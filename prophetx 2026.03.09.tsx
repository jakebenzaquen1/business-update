import { useState } from "react";

function BrandMark({ size = 26 }) {
  const w = size * (169 / 105), h = size;
  const id = "bm" + Math.random().toString(36).substr(2, 6);
  return (
    <svg width={w} height={h} viewBox="0 0 169 105" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={`${id}_0`} x1="132.891" y1="109.971" x2="31.7446" y2="8.8241" gradientUnits="userSpaceOnUse"><stop stopColor="#1DC29A"/><stop offset="0.1032" stopColor="#19BE9D"/><stop offset="0.6255" stopColor="#06ADAA"/><stop offset="1" stopColor="#00A7AF"/></linearGradient>
        <linearGradient id={`${id}_1`} x1="79.5233" y1="52.5572" x2="-65.2089" y2="52.5572" gradientUnits="userSpaceOnUse"><stop stopColor="#1DC29A"/><stop offset="1" stopColor="#00A7AF"/></linearGradient>
        <linearGradient id={`${id}_2`} x1="26.0754" y1="2.10817" x2="98.5236" y2="43.9991" gradientUnits="userSpaceOnUse"><stop stopColor="#1DC29A"/><stop offset="0.3631" stopColor="#18BD9E"/><stop offset="0.802" stopColor="#09AFA8"/><stop offset="1" stopColor="#00A7AF"/></linearGradient>
      </defs>
      <path d="M79.5234 73.6005L100.056 104.656H138.201L104.959 54.5195L79.5234 73.6005Z" fill={`url(#${id}_0)`}/>
      <path d="M119.241 0.464844L123.153 6.2216L92.2171 29.4536L89.5351 31.4011L64.0995 50.4821L61.4004 52.5661L30.4643 75.6615L26.6891 69.9218L0.0234375 104.65H49.6648L45.8725 98.7739L76.8088 75.6615L79.5078 73.5945L104.943 54.5135L107.625 52.549L138.562 29.4536L142.354 35.1933L169.002 0.464844H119.241Z" fill={`url(#${id}_1)`}/>
      <path d="M30.8438 0.464844L64.1031 50.4821L89.5388 31.4011L68.8691 0.464844H30.8438Z" fill={`url(#${id}_2)`}/>
    </svg>
  );
}

function Wordmark({ size = 18, color = "white" }) {
  const id = "wm" + Math.random().toString(36).substr(2, 6);
  return (
    <svg width={size * 8.86} height={size} viewBox="0 0 886 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={`${id}_0`} x1="853.77" y1="100.796" x2="763.522" y2="10.5487" gradientUnits="userSpaceOnUse"><stop stopColor="#1DC29A"/><stop offset="0.1032" stopColor="#19BE9D"/><stop offset="0.6255" stopColor="#06ADAA"/><stop offset="1" stopColor="#00A7AF"/></linearGradient>
        <linearGradient id={`${id}_1`} x1="806.164" y1="49.573" x2="677.027" y2="49.573" gradientUnits="userSpaceOnUse"><stop stopColor="#1DC29A"/><stop offset="1" stopColor="#00A7AF"/></linearGradient>
        <linearGradient id={`${id}_2`} x1="758.472" y1="4.56" x2="823.114" y2="41.9371" gradientUnits="userSpaceOnUse"><stop stopColor="#1DC29A"/><stop offset="0.3631" stopColor="#18BD9E"/><stop offset="0.802" stopColor="#09AFA8"/><stop offset="1" stopColor="#00A7AF"/></linearGradient>
      </defs>
      <path d="M112.758 31.1998C112.758 60.4181 90.8558 76.7877 63.0702 76.7877H36.9611L30.6511 96.038H0L30.3158 3.07881H77.3517C100.153 3.09405 112.758 11.1722 112.758 31.1998ZM81.3297 36.8544C81.3297 31.3217 78.2357 28.5477 70.813 28.5477H52.782L45.1459 51.6694L64.2895 51.5627C74.029 51.5627 81.3297 45.9233 81.3297 36.8544ZM196.664 66.1795L203.523 96.0532H174.091L168.893 72.1542H144.324L136.688 96.0532H106.037L135.91 3.09407H184.379C207.943 3.09407 219.343 12.0562 219.343 30.2091C219.359 46.914 209.513 59.3055 196.664 66.1795ZM151.64 49.688L172.887 49.5813C179.532 49.5813 188.159 45.2679 188.159 36.7477C188.159 30.5444 184.623 28.5629 177.429 28.5629H158.392L151.64 49.688ZM221.249 60.8601C221.249 28.7763 249.461 0 287.093 0C314.314 0 329.922 14.4949 329.922 38.2872C329.922 70.371 301.71 99.1473 264.078 99.1473C236.841 99.1473 221.249 84.6524 221.249 60.8601ZM299.362 43.1493C299.362 31.9771 291.513 26.4444 282.094 26.4444C263.941 26.4444 251.991 42.1586 251.778 55.9828C251.778 67.155 259.627 72.6877 269.047 72.6877C287.2 72.703 299.149 56.9887 299.362 43.1493ZM435.257 31.1998C435.257 60.4181 413.355 76.7877 385.57 76.7877H359.46L353.15 96.038H322.499L352.815 3.07881H399.851C422.637 3.09405 435.257 11.1722 435.257 31.1998ZM403.829 36.8544C403.829 31.3217 400.735 28.5477 393.312 28.5477H375.281L367.645 51.6694L386.789 51.5627C396.528 51.5627 403.829 45.9233 403.829 36.8544ZM554.265 3.09407L524.391 96.0532H493.74L504.257 63.5274H468.622L458.105 96.0532H427.454L457.327 3.09407H487.979L476.684 38.0585H512.32L523.614 3.09407H554.265ZM587.431 27.557L583.559 39.5065H636.677L630.26 59.0921H577.249L573.149 71.5903H626.48L618.509 96.038H534.633L564.629 3.07881H648.84L640.868 27.5418H587.431V27.557ZM746.966 28.6544H714.211L692.187 96.038H661.536L683.56 28.6544H650.028L658.213 3.09407H755.257L746.966 28.6544Z" fill={color}/>
      <path d="M806.152 68.3453L824.473 96.0547H858.508L828.847 51.3203L806.152 68.3453Z" fill={`url(#${id}_0)`}/>
      <path d="M841.602 3.09375L845.093 8.2302L817.49 28.9589L815.097 30.6965L792.402 47.7215L789.994 49.581L762.391 70.1877L759.023 65.0665L735.23 96.0529H779.523L776.139 90.8098L803.742 70.1877L806.15 68.3435L828.845 51.3185L831.238 49.5657L858.841 28.9589L862.224 34.0801L886.001 3.09375H841.602Z" fill={`url(#${id}_1)`}/>
      <path d="M762.727 3.09375L792.402 47.7215L815.097 30.6965L796.655 3.09375H762.727Z" fill={`url(#${id}_2)`}/>
    </svg>
  );
}

const BG = "#09090B";
const TEAL = "#00C896";
const GRID_BG = { backgroundImage:"linear-gradient(rgba(0,200,150,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,200,150,0.025) 1px,transparent 1px)", backgroundSize:"48px 48px" };
const T = 28;

function Shell({ children, style = {} }) {
  return (
    <div style={{ width:"100%", aspectRatio:"16/9", background:BG, position:"relative", overflow:"hidden", display:"flex", flexDirection:"column", fontFamily:"'Inter','Helvetica Neue',sans-serif", ...style }}>
      <div style={{ position:"absolute", inset:0, ...GRID_BG }} />
      {children}
    </div>
  );
}
function Header({ n, total }) {
  return (
    <div style={{ position:"absolute", top:20, left:32, right:32, display:"flex", justifyContent:"space-between", alignItems:"center", zIndex:10 }}>
      <Wordmark size={11} color="white" />
      <span style={{ color:"rgba(255,255,255,0.2)", fontSize:10, letterSpacing:"0.1em", fontFamily:"monospace" }}>{String(n).padStart(2,"0")} / {String(total).padStart(2,"0")}</span>
    </div>
  );
}
function Tag({ label }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
      <div style={{ width:2, height:24, background:"linear-gradient(180deg,#1DC29A,#00A7AF)", borderRadius:2, flexShrink:0 }} />
      <span style={{ fontSize:9, letterSpacing:"0.2em", color:TEAL, textTransform:"uppercase", fontFamily:"monospace" }}>{label}</span>
    </div>
  );
}
function OrgNode({ name, title, accent, small }) {
  return (
    <div style={{ display:"inline-flex", flexDirection:"column", alignItems:"center", padding:small?"5px 8px":"7px 11px", background:accent?"linear-gradient(135deg,rgba(29,194,154,0.18),rgba(0,167,175,0.12))":"rgba(255,255,255,0.04)", border:accent?"1px solid rgba(0,200,150,0.45)":"1px solid rgba(255,255,255,0.08)", borderRadius:4, minWidth:small?76:96, maxWidth:148, textAlign:"center" }}>
      <div style={{ fontSize:small?8.5:9.5, fontWeight:700, color:accent?TEAL:"white", lineHeight:1.3 }}>{name}</div>
      <div style={{ fontSize:small?6.5:7.5, color:"rgba(255,255,255,0.4)", marginTop:2, lineHeight:1.3 }}>{title}</div>
    </div>
  );
}
function VLine({ h=14 }) { return <div style={{ width:1, height:h, background:"rgba(0,200,150,0.35)", margin:"0 auto" }} />; }
function OrgShell({ n, total, tag, title, children }) {
  return (
    <Shell>
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, flexDirection:"column", padding:"52px 28px 16px", overflow:"hidden" }}>
        <Tag label={tag} />
        <h2 style={{ fontSize:18, fontWeight:700, color:"white", margin:"0 0 12px", letterSpacing:"-0.02em" }}>{title}</h2>
        <div style={{ flex:1, display:"flex", alignItems:"flex-start", justifyContent:"center", overflowX:"auto", overflowY:"auto" }}>
          <div style={{ transform:"scale(0.88)", transformOrigin:"top center" }}>{children}</div>
        </div>
      </div>
    </Shell>
  );
}

// ── S00 Cover ─────────────────────────────────────────────────────
function S00() {
  return (
    <Shell>
      <div style={{ position:"absolute", bottom:-120, right:-80, width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,200,150,0.12) 0%,transparent 70%)" }} />
      <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", padding:48 }}>
        <div style={{ marginBottom:24 }}><Wordmark size={28} color="white" /></div>
        <div style={{ width:40, height:1, background:"linear-gradient(90deg,#1DC29A,#00A7AF)", marginBottom:24 }} />
        <div style={{ fontSize:12, letterSpacing:"0.22em", color:"rgba(255,255,255,0.4)", textTransform:"uppercase", marginBottom:44, fontFamily:"monospace" }}>Company Update — 2026</div>
        <h1 style={{ fontSize:42, fontWeight:700, color:"white", margin:0, lineHeight:1.15, letterSpacing:"-0.02em", textAlign:"center" }}>A Strategic Reset.</h1>
        <p style={{ fontSize:14, color:"rgba(255,255,255,0.4)", marginTop:14, textAlign:"center", maxWidth:460, lineHeight:1.7 }}>Where we are. Where we're going. What we expect of ourselves.</p>
      </div>
      <div style={{ position:"absolute", bottom:24, left:32, right:32, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <span style={{ fontSize:9, letterSpacing:"0.14em", color:"rgba(255,255,255,0.15)", textTransform:"uppercase", fontFamily:"monospace" }}>Confidential — Internal Use Only</span>
        <BrandMark size={16} />
      </div>
    </Shell>
  );
}

// ── S01 We've Scaled ──────────────────────────────────────────────
function S01({ n, total }) {
  const hires = [["Jesse Wachtel","CFO"],["Nathan Busscher","CPO"],["Bruce Fekrat","CLO"],["Gabe Wong","Chief Risk & Compliance"],["Damon Mercadante","VP of Marketing"],["Daniel Zurakov","VP of Markets"],["Kevin Nelson","Dir. of Regulatory Ops"],["Naoko Akesson","Dir. of Product"],["Rachel Barton","Head of People Ops"],["Isaac Gibbs","Frontend Engineering Manager"],["Ryan Hannigan","Backend Engineering Manager"],["Justin Cokeroft","QA Lead"]];
  return (
    <Shell>
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, padding:"52px 32px 24px", gap:28 }}>
        <div style={{ width:"38%", display:"flex", flexDirection:"column", justifyContent:"center" }}>
          <Tag label="01 — Scale" />
          <h2 style={{ fontSize:24, fontWeight:700, color:"white", margin:"0 0 18px", lineHeight:1.2, letterSpacing:"-0.02em" }}>We've Scaled.<br/>A Lot.</h2>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            <div style={{ borderLeft:"2px solid rgba(0,200,150,0.3)", paddingLeft:12 }}>
              <div style={{ display:"flex", alignItems:"baseline", gap:8 }}><div style={{ fontSize:32, fontWeight:800, color:TEAL, letterSpacing:"-0.03em", lineHeight:1 }}>5×</div><div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", fontFamily:"monospace" }}>15 → 75</div></div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.45)", marginTop:3 }}>Team growth in 18 months</div>
            </div>
            <div style={{ borderLeft:"2px solid rgba(0,200,150,0.3)", paddingLeft:12 }}>
              <div style={{ display:"flex", alignItems:"baseline", gap:8 }}><div style={{ fontSize:32, fontWeight:800, color:TEAL, letterSpacing:"-0.03em", lineHeight:1 }}>3×</div><div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", fontFamily:"monospace" }}>6 → 18</div></div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.45)", marginTop:3 }}>US Engineering in 8 months</div>
            </div>
            <div style={{ borderLeft:"2px solid rgba(0,200,150,0.3)", paddingLeft:12 }}>
              <div style={{ fontSize:13, fontWeight:700, color:TEAL }}>Fortified Leadership Team</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.45)", marginTop:3 }}>CFO, CPO, CLO, Risk, Markets, Marketing & more</div>
            </div>
          </div>
          <div style={{ marginTop:18, padding:"14px 16px", background:"linear-gradient(135deg,rgba(29,194,154,0.12),rgba(0,167,175,0.08))", border:"1px solid rgba(0,200,150,0.35)", borderRadius:6, position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:0, left:0, width:3, height:"100%", background:"linear-gradient(180deg,#1DC29A,#00A7AF)" }} />
            <div style={{ fontSize:8, letterSpacing:"0.18em", color:TEAL, textTransform:"uppercase", fontFamily:"monospace", marginBottom:7 }}>Signal</div>
            <div style={{ fontSize:13, fontWeight:700, color:"white", lineHeight:1.45 }}>We are no longer a scrappy experiment.</div>
            <div style={{ fontSize:13, fontWeight:700, color:TEAL, lineHeight:1.45 }}>We are a serious contender.</div>
          </div>
        </div>
        <div style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"center" }}>
          <div style={{ fontSize:9, letterSpacing:"0.14em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:4 }}>Key Leadership Hires</div>
          <div style={{ fontSize:11, fontWeight:700, color:TEAL, letterSpacing:"0.04em", marginBottom:10 }}>Since June 2025 Offsite</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:7 }}>
            {hires.map(([name, role]) => (
              <div key={name} style={{ display:"flex", alignItems:"center", gap:9, padding:"8px 11px", background:"rgba(255,255,255,0.03)", borderRadius:3, border:"1px solid rgba(255,255,255,0.05)" }}>
                <div style={{ width:26, height:26, borderRadius:"50%", background:"linear-gradient(135deg,rgba(29,194,154,0.2),rgba(0,167,175,0.2))", border:"1px solid rgba(0,200,150,0.25)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:700, color:TEAL, flexShrink:0 }}>
                  {name.split(" ").map(w=>w[0]).join("")}
                </div>
                <div>
                  <div style={{ fontSize:10, color:"white", fontWeight:600, lineHeight:1.3 }}>{name}</div>
                  <div style={{ fontSize:8, color:"rgba(255,255,255,0.35)", marginTop:1 }}>{role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}

// ── S02 Team Overview ─────────────────────────────────────────────
function S02({ n, total }) {
  const teams = [
    { name:"Engineering", count:33, lead:"Zhifeng Shi — CTO", color:TEAL },
    { name:"Product & Design", count:7, lead:"Nathan Busscher — CPO", color:"#06ADAA" },
    { name:"Marketing", count:8, lead:"Damon Mercadante — VP", color:"#1DC29A" },
    { name:"Markets", count:3, lead:"Daniel Zurakov & Anthony Fradella", color:"#19BE9D" },
    { name:"Operations", count:14, lead:"Michael Halperin — COO", color:"#00A7AF" },
    { name:"Leadership & Other", count:10, lead:"Dean Sisun & Jake Benzaquen", color:"#09AFA8" },
  ];
  return (
    <Shell>
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, padding:"52px 32px 24px", gap:24 }}>
        <div style={{ width:"30%", display:"flex", flexDirection:"column", justifyContent:"center" }}>
          <Tag label="02 — Structure" />
          <h2 style={{ fontSize:24, fontWeight:700, color:"white", margin:"0 0 14px", lineHeight:1.2, letterSpacing:"-0.02em" }}>Team Structure.</h2>
          <p style={{ fontSize:11, color:"rgba(255,255,255,0.45)", lineHeight:1.7, margin:0 }}>Six functional units. Clear ownership. Defined leadership at every layer.</p>
          <div style={{ marginTop:18, padding:"12px 14px", background:"linear-gradient(135deg,rgba(29,194,154,0.1),rgba(0,167,175,0.06))", border:"1px solid rgba(0,200,150,0.25)", borderRadius:4 }}>
            <div style={{ fontSize:9, letterSpacing:"0.12em", color:"rgba(255,255,255,0.3)", textTransform:"uppercase", fontFamily:"monospace" }}>Total Headcount</div>
            <div style={{ fontSize:32, fontWeight:800, color:TEAL, letterSpacing:"-0.03em", lineHeight:1, marginTop:4 }}>75</div>
            <div style={{ fontSize:9, color:"rgba(255,255,255,0.35)", marginTop:2 }}>across 6 functions</div>
          </div>
        </div>
        <div style={{ flex:1, display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, alignContent:"center" }}>
          {teams.map(({ name, count, lead, color }) => (
            <div key={name} style={{ padding:"14px 16px", background:"rgba(255,255,255,0.03)", border:"1px solid "+color+"44", borderRadius:4, borderTop:"2px solid "+color }}>
              <div style={{ fontSize:22, fontWeight:800, color, fontFamily:"monospace", letterSpacing:"-0.02em" }}>{count}</div>
              <div style={{ fontSize:12, fontWeight:600, color:"white", marginTop:2 }}>{name}</div>
              <div style={{ fontSize:8, color:"rgba(255,255,255,0.35)", marginTop:6, borderTop:"1px solid rgba(255,255,255,0.06)", paddingTop:6, lineHeight:1.4 }}>{lead}</div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

// ── Engineering ───────────────────────────────────────────────────
function S02B({ n, total }) {
  const mgr = (name, title) => (
    <div style={{ display:"inline-flex", flexDirection:"column", alignItems:"center", padding:"6px 10px", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(6,173,170,0.4)", borderRadius:4, minWidth:96, textAlign:"center" }}>
      <div style={{ fontSize:8.5, fontWeight:700, color:"#06ADAA", lineHeight:1.3 }}>{name}</div>
      <div style={{ fontSize:6.5, color:"rgba(255,255,255,0.4)", marginTop:2 }}>{title}</div>
    </div>
  );
  const vcol = (header, reports) => (
    <div style={{ display:"flex", flexDirection:"column", gap:3, alignItems:"center" }}>
      {header}<VLine h={10} />
      <div style={{ display:"flex", flexDirection:"column", gap:3 }}>
        {reports.map(([nm,r]) => <OrgNode key={nm} name={nm} title={r} small />)}
      </div>
    </div>
  );
  return (
    <OrgShell n={n} total={total} tag="Engineering" title="Engineering Team">
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
        <OrgNode name="Zhifeng Shi" title="CTO" accent /><VLine h={12} />
        <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
          {vcol(mgr("Isaac Gibbs","FE Manager"), [["Sebastian Misiewicz","Staff FE Eng."],["Edgar Lee","Sr. FE Eng."],["JoJo Cash","Sr. FE Eng."],["Sanford Leach","Sr. Staff FE Eng."],["Viet Mai","Sr. Web/Mobile"],["Son Nguy","Sr. Web/Mobile"],["An Cao","Sr. Web/Mobile"]])}
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
            {mgr("Ryan Hannigan","BE Manager")}<VLine h={10} />
            <div style={{ display:"flex", gap:8, alignItems:"flex-start" }}>
              <div style={{ display:"flex", flexDirection:"column", gap:3 }}>
                {[["Nathan Smith","Sr. BE Eng."],["Nasser Issa","Sr. BE Eng."],["Isa Jali","Sr. BE Eng."],["Olivier Chen","Sr. BE Eng."],["Thomas Liu","Sr. BE Eng."],["Travis Bubb","Sr. BE Eng."],["Minh Tong","Sr. PHP Eng."],["Cuong Huynh","Sr. PHP Eng."]].map(([nm,r])=><OrgNode key={nm} name={nm} title={r} small />)}
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:3 }}>
                {[["Kanstantsin Rafaliuk","Staff Eng."],["Josh Devan","Staff Eng."],["Alec Hnat","Integration Eng."]].map(([nm,r])=><OrgNode key={nm} name={nm} title={r} small />)}
              </div>
            </div>
          </div>
          {vcol(mgr("Justin Cokeroft","QA Lead"), [["Tam Nguyen","QA Eng. Manager"],["Lam Tran","Sr. QA Eng."],["Long Dinh","Sr. QA Eng."]])}
          <div style={{ display:"flex", flexDirection:"column", gap:3, alignItems:"center" }}>
            <OrgNode name="Xianfeng Yuan" title="Sr. DevOps Eng." small /><VLine h={10} />
            {[["Phuc Nguyen","Senior DevOps"],["Hai Dam","Senior DevOps"]].map(([nm,r])=><OrgNode key={nm} name={nm} title={r} small />)}
          </div>
          {vcol(mgr("Di Le","Golang Eng. Manager"), [["Tuan Phan","Sr. Golang Eng."],["Quan Nguyen","Sr. Golang Eng."],["Danh Nguyen","Sr. Golang Eng."],["Vu Dang","Sr. Golang Eng."]])}
        </div>
      </div>
    </OrgShell>
  );
}

// ── Product & Design ──────────────────────────────────────────────
function S02D({ n, total }) {
  const nd = (name, title, accent, size=11) => (
    <div style={{ display:"inline-flex", flexDirection:"column", alignItems:"center", padding:"9px 14px", background:accent?"linear-gradient(135deg,rgba(29,194,154,0.18),rgba(0,167,175,0.12))":"rgba(255,255,255,0.04)", border:accent?"1px solid rgba(0,200,150,0.45)":"1px solid rgba(255,255,255,0.08)", borderRadius:5, minWidth:120, textAlign:"center" }}>
      <div style={{ fontSize:size, fontWeight:700, color:accent?TEAL:"white", lineHeight:1.3 }}>{name}</div>
      <div style={{ fontSize:9, color:"rgba(255,255,255,0.4)", marginTop:3 }}>{title}</div>
    </div>
  );
  return (
    <OrgShell n={n} total={total} tag="Product & Design" title="Product & Design Team">
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:0 }}>
        {nd("Nathan Busscher","CPO",true,13)}<VLine h={20} />
        <div style={{ display:"flex", gap:24 }}>{nd("Alex Nickel","VP of Product",true,12)}{nd("Naoko Akesson","Director of Product",true,12)}</div>
        <VLine h={20} />
        <div style={{ display:"flex", gap:20, alignItems:"flex-start" }}>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:10 }}>{nd("Matt Minaev","Sr. Product Designer",true,11)}<VLine h={14} />{nd("Anton Divnich","Product Designer",false,10)}</div>
          {nd("Anastasia Sadovnikova","Product Manager",false,11)}
          {nd("Luke Schisler","Sr. Product Manager",false,11)}
        </div>
      </div>
    </OrgShell>
  );
}

// ── Marketing ─────────────────────────────────────────────────────
function S02E({ n, total }) {
  const nd = (name, title, accent, size=11) => (
    <div style={{ display:"inline-flex", flexDirection:"column", alignItems:"center", padding:"9px 14px", background:accent?"linear-gradient(135deg,rgba(29,194,154,0.18),rgba(0,167,175,0.12))":"rgba(255,255,255,0.04)", border:accent?"1px solid rgba(0,200,150,0.45)":"1px solid rgba(255,255,255,0.08)", borderRadius:5, minWidth:120, textAlign:"center" }}>
      <div style={{ fontSize:size, fontWeight:700, color:accent?TEAL:"white", lineHeight:1.3 }}>{name}</div>
      <div style={{ fontSize:9, color:"rgba(255,255,255,0.4)", marginTop:3 }}>{title}</div>
    </div>
  );
  return (
    <OrgShell n={n} total={total} tag="Marketing" title="Marketing Team">
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
        {nd("Damon Mercadante","VP of Marketing",true,13)}<VLine h={20} />
        <div style={{ display:"flex", gap:20, alignItems:"flex-start" }}>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>{nd("Mike Digangi","VIP Manager",false)}<VLine h={14} />{nd("Sam Rogers","VIP Associate",false,10)}</div>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>{nd("John Abbey","Influencer Manager",false)}<VLine h={14} />{nd("Connor Bultman","Sr. Marketing Assoc.",false,10)}</div>
          {nd("Jordan Grzeczka","Head of Partnerships",false)}
          {nd("Jeff Gibbs","Creative Partnerships Mgr",false)}
          {nd("Jeff Donaldson","Performance Mktg Mgr",false)}
        </div>
      </div>
    </OrgShell>
  );
}

// ── Operations ────────────────────────────────────────────────────
function S02F({ n, total }) {
  const nd = (name, title, accent, size=10) => (
    <div style={{ display:"inline-flex", flexDirection:"column", alignItems:"center", padding:"7px 12px", background:accent?"linear-gradient(135deg,rgba(29,194,154,0.18),rgba(0,167,175,0.12))":"rgba(255,255,255,0.04)", border:accent?"1px solid rgba(0,200,150,0.45)":"1px solid rgba(255,255,255,0.08)", borderRadius:4, minWidth:100, textAlign:"center" }}>
      <div style={{ fontSize:size, fontWeight:700, color:accent?TEAL:"white", lineHeight:1.3 }}>{name}</div>
      <div style={{ fontSize:7.5, color:"rgba(255,255,255,0.4)", marginTop:2 }}>{title}</div>
    </div>
  );
  const vcol = (nodes) => <div style={{ display:"flex", flexDirection:"column", gap:4 }}>{nodes.map(([nm,r,ac]) => nd(nm,r,ac||false))}</div>;
  return (
    <OrgShell n={n} total={total} tag="Operations" title="Operations Team">
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
        {nd("Michael Halperin","COO",true,12)}<VLine h={18} />
        <div style={{ display:"flex", gap:20, alignItems:"flex-start" }}>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
            {nd("Doug Myers","Operations Manager",true,10)}<VLine h={12} />
            <div style={{ display:"flex", gap:8, alignItems:"flex-start" }}>
              {vcol([["Elias Winters","Ops Associate"],["Luke Slavens","Ops Associate"],["Sam Schwartz","Ops Associate"],["Andrew Oliphant","Ops Associate"]])}
              {vcol([["Ben O'Donnell","CSM"],["Darren Chen","Customer Exp. Assoc."]])}
            </div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
            {nd("Meagen Senn","Director of Risk & Fraud",true,10)}<VLine h={12} />
            {vcol([["Greg Shelton","Risk & Fraud Assoc."],["Liz Perry","Risk & Fraud Assoc."],["Meredith Brown","Risk & Fraud Assoc."]])}
          </div>
          {nd("Kevin Nelson","Director of Operations",true,10)}
          {nd("JP Zachaira","Sr. Operations Associate",false,10)}
        </div>
      </div>
    </OrgShell>
  );
}

// ── Leadership ────────────────────────────────────────────────────
function S02G({ n, total }) {
  const founder = (name, title) => (
    <div style={{ display:"inline-flex", flexDirection:"column", alignItems:"center", padding:"9px 16px", borderRadius:4, textAlign:"center", minWidth:120, background:"linear-gradient(135deg,rgba(29,194,154,0.18),rgba(0,167,175,0.12))", border:"1px solid rgba(0,200,150,0.45)" }}>
      <div style={{ fontSize:11, fontWeight:700, color:TEAL }}>{name}</div>
      <div style={{ fontSize:8, color:"rgba(255,255,255,0.45)", marginTop:2 }}>{title}</div>
    </div>
  );
  return (
    <OrgShell n={n} total={total} tag="Leadership" title="Executive Leadership">
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
        <div style={{ display:"flex", gap:28 }}>{founder("Dean Sisun","CEO & Co-Founder")}{founder("Jake Benzaquen","CCO & Co-Founder")}</div>
        <div style={{ display:"flex", width:"100%", justifyContent:"center", position:"relative", height:28 }}>
          <div style={{ position:"absolute", left:"calc(50% - 96px)", top:0, width:1, height:28, background:"rgba(0,200,150,0.35)" }} />
          <div style={{ position:"absolute", left:"calc(50% + 96px)", top:0, width:1, height:28, background:"rgba(0,200,150,0.35)" }} />
        </div>
        <div style={{ display:"flex", gap:28, alignItems:"flex-start" }}>
          <div style={{ display:"flex", flexDirection:"column", gap:6, alignItems:"center" }}>
            <div style={{ fontSize:8, letterSpacing:"0.12em", color:"rgba(0,200,150,0.45)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:2 }}>Reports to Dean</div>
            {[["Bruce Fekrat","CLO"],["Zhifeng Shi","CTO"],["Jesse Wachtel","CFO"],["Charlie MacVicar","Chief of Staff"],["Gabe Wong","Chief Risk & Compliance"],["Danny Zurakov","VP of Markets"]].map(([nm,r])=><OrgNode key={nm} name={nm} title={r} small />)}
          </div>
          <div style={{ width:1, background:"rgba(255,255,255,0.07)", alignSelf:"stretch" }} />
          <div style={{ display:"flex", flexDirection:"column", gap:6, alignItems:"center" }}>
            <div style={{ fontSize:8, letterSpacing:"0.12em", color:"rgba(0,200,150,0.45)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:2 }}>Reports to Jake</div>
            {[["Nathan Busscher","CPO"],["Adam Mestel","Director of Analytics"],["Rachel Barton","Head of People Ops"],["Damon Mercadante","VP of Marketing"],["Mike Halperin","COO"]].map(([nm,r])=><OrgNode key={nm} name={nm} title={r} small />)}
          </div>
        </div>
      </div>
    </OrgShell>
  );
}

// ── Brand F1 ──────────────────────────────────────────────────────
function S03A({ n, total }) {
  const pillars = [["01","Engineered Precision","Every element — data, UI, language — built with engineering-grade care. No noise. Only signal."],["02","Earned Access","The platform rewards the analytical and disciplined. You don't just sign up — you show up ready."],["03","Performance Culture","The same obsession with marginal gains that drives F1 engineering drives our product philosophy."],["04","Controlled Intensity","Real stakes. Calm experience. Excitement without noise. The opposite of every gambling ad."]];
  return (
    <Shell>
      <div style={{ position:"absolute", top:-80, right:-80, width:420, height:420, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,200,150,0.07) 0%,transparent 65%)" }} />
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, padding:"52px 32px 24px", gap:28 }}>
        <div style={{ width:"38%", display:"flex", flexDirection:"column", justifyContent:"center" }}>
          <Tag label="Brand Direction" />
          <h2 style={{ fontSize:28, fontWeight:800, color:"white", margin:"0 0 8px", lineHeight:1.1, letterSpacing:"-0.03em" }}>The F1 of<br/>Sports Markets.</h2>
          <div style={{ width:36, height:2, background:"linear-gradient(90deg,#1DC29A,#00A7AF)", margin:"14px 0" }} />
          <div style={{ padding:"12px 16px", background:"linear-gradient(135deg,rgba(29,194,154,0.08),rgba(0,167,175,0.05))", border:"1px solid rgba(0,200,150,0.22)", borderLeft:"3px solid #00C896", borderRadius:4, marginBottom:18 }}>
            <p style={{ fontSize:10.5, color:"rgba(255,255,255,0.65)", lineHeight:1.75, margin:0, fontStyle:"italic" }}>"A sports prediction market built for people who treat sports knowledge as an edge — not a hobby."</p>
          </div>
          <div style={{ fontSize:9, letterSpacing:"0.14em", color:TEAL, textTransform:"uppercase", fontFamily:"monospace", marginBottom:8 }}>Brand Proximity</div>
          {[["Bloomberg Terminal","Dense data, earned authority"],["Formula 1","Performance culture"],["Porsche","Engineered elegance"],["Rolex","Precision as identity"]].map(([name,desc])=>(
            <div key={name} style={{ display:"flex", gap:8, alignItems:"center", marginBottom:4 }}>
              <div style={{ width:4, height:4, borderRadius:"50%", background:TEAL, flexShrink:0 }} />
              <span style={{ fontSize:10, color:"white", fontWeight:600 }}>{name}</span>
              <span style={{ fontSize:9, color:"rgba(255,255,255,0.35)" }}>— {desc}</span>
            </div>
          ))}
        </div>
        <div style={{ flex:1, display:"flex", flexDirection:"column", gap:10 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            {pillars.map(([num,title,body])=>(
              <div key={num} style={{ padding:"14px 16px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderTop:"2px solid rgba(0,200,150,0.5)", borderRadius:4 }}>
                <div style={{ fontSize:8, fontFamily:"monospace", color:"rgba(0,200,150,0.5)", letterSpacing:"0.1em", marginBottom:6 }}>PILLAR {num}</div>
                <div style={{ fontSize:11, fontWeight:700, color:"white", marginBottom:6, lineHeight:1.3 }}>{title}</div>
                <div style={{ fontSize:9.5, color:"rgba(255,255,255,0.45)", lineHeight:1.65 }}>{body}</div>
              </div>
            ))}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <div style={{ padding:"10px 14px", background:"rgba(0,200,150,0.05)", border:"1px solid rgba(0,200,150,0.2)", borderRadius:4 }}>
              <div style={{ fontSize:8, letterSpacing:"0.14em", color:TEAL, textTransform:"uppercase", fontFamily:"monospace", marginBottom:7 }}>We Are</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>{["Sports prediction market","Data-first","Exchange model","Peer-to-peer","Skill-rewarding"].map(s=><span key={s} style={{ fontSize:8, color:TEAL, background:"rgba(0,200,150,0.08)", border:"1px solid rgba(0,200,150,0.2)", borderRadius:2, padding:"2px 7px" }}>{s}</span>)}</div>
            </div>
            <div style={{ padding:"10px 14px", background:"rgba(242,88,107,0.04)", border:"1px solid rgba(242,88,107,0.12)", borderRadius:4 }}>
              <div style={{ fontSize:8, letterSpacing:"0.14em", color:"rgba(242,88,107,0.7)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:7 }}>We Are Not</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>{["A sportsbook","DraftKings","FanDuel","Casino-adjacent","Mass-market"].map(s=><span key={s} style={{ fontSize:8, color:"rgba(242,88,107,0.6)", background:"rgba(242,88,107,0.06)", border:"1px solid rgba(242,88,107,0.15)", borderRadius:2, padding:"2px 7px" }}>{s}</span>)}</div>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

// ── Brand Voice ───────────────────────────────────────────────────
function S03B({ n, total }) {
  return (
    <Shell>
      <div style={{ position:"absolute", bottom:-80, left:-60, width:380, height:380, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,167,175,0.07) 0%,transparent 65%)" }} />
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, padding:"52px 32px 24px", gap:18 }}>
        <div style={{ flex:1, display:"flex", flexDirection:"column" }}>
          <Tag label="Brand Voice & Type" />
          <h2 style={{ fontSize:18, fontWeight:700, color:"white", margin:"0 0 12px", letterSpacing:"-0.02em" }}>Confident.<br/>Not Loud.</h2>
          <div style={{ display:"flex", flexDirection:"column", gap:5, marginBottom:12 }}>
            {[["Economical","Every word load-bearing. Cut the rest."],["Confident","Speak from complete information."],["Elevated","Invite you to rise to it. Not gatekeep."],["Time-Aware","Present tense. Markets don't wait."]].map(([p,d])=>(
              <div key={p} style={{ display:"flex", gap:9, padding:"6px 9px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)", borderLeft:"2px solid rgba(0,200,150,0.4)", borderRadius:3 }}>
                <div style={{ fontSize:8.5, fontWeight:700, color:TEAL, minWidth:66 }}>{p}</div>
                <div style={{ fontSize:8.5, color:"rgba(255,255,255,0.4)", lineHeight:1.5 }}>{d}</div>
              </div>
            ))}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            <div>
              <div style={{ fontSize:8, letterSpacing:"0.12em", color:TEAL, textTransform:"uppercase", fontFamily:"monospace", marginBottom:5 }}>We Say</div>
              {["Trade what you know.","Position taken.","Someone knows something.","The window doesn't reopen."].map(s=><div key={s} style={{ fontSize:8.5, color:"rgba(255,255,255,0.6)", padding:"4px 7px", background:"rgba(0,200,150,0.05)", border:"1px solid rgba(0,200,150,0.12)", borderRadius:2, marginBottom:4 }}>{s}</div>)}
            </div>
            <div>
              <div style={{ fontSize:8, letterSpacing:"0.12em", color:"rgba(242,88,107,0.6)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:5 }}>Never Say</div>
              {["Bet now and WIN BIG!","Sign up FREE today!","Don't miss this hot pick!","Join millions of fans!"].map(s=><div key={s} style={{ fontSize:8.5, color:"rgba(255,255,255,0.22)", padding:"4px 7px", background:"rgba(242,88,107,0.04)", border:"1px solid rgba(242,88,107,0.1)", borderRadius:2, marginBottom:4, textDecoration:"line-through" }}>{s}</div>)}
            </div>
          </div>
        </div>
        <div style={{ width:1, background:"rgba(255,255,255,0.06)", alignSelf:"stretch" }} />
        <div style={{ flex:1, display:"flex", flexDirection:"column", gap:9 }}>
          <div style={{ fontSize:9, letterSpacing:"0.14em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:2 }}>Typography System</div>
          <div style={{ padding:"6px 10px", background:"rgba(155,111,212,0.08)", border:"1px solid rgba(155,111,212,0.3)", borderLeft:"3px solid #9B6FD4", borderRadius:3, marginBottom:4 }}>
            <div style={{ fontSize:8, fontWeight:700, color:"#9B6FD4", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"monospace", marginBottom:2 }}>⚙ Work in Progress</div>
            <div style={{ fontSize:8, color:"rgba(255,255,255,0.45)", lineHeight:1.5 }}>Typography and Color System are actively being developed for CFTC compliance requirements.</div>
          </div>
          {[{role:"Display & Brand",font:"Space Grotesk",sample:"ProphetX",weight:700,size:26,note:"Commands. Owns the headline."},{role:"Interface & Body",font:"Inter",sample:"The market has moved. Have you?",weight:400,size:12,note:"Clarity at speed."},{role:"Data & Numerics",font:"Fira Code",sample:"1.87 · 2.10 · +18.4%",weight:700,size:15,note:"Monospaced. Values don't drift.",color:TEAL}].map(({ role,font,sample,weight,size,note,color })=>(
            <div key={role} style={{ padding:"10px 13px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:4 }}>
              <div style={{ fontSize:7.5, letterSpacing:"0.12em", color:"rgba(0,200,150,0.55)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:5 }}>{role}</div>
              <div style={{ fontSize:size, fontWeight:weight, fontFamily:font==="Fira Code"?"monospace":font==="Space Grotesk"?"'Space Grotesk',sans-serif":"sans-serif", color:color||"white", marginBottom:5, lineHeight:1.2 }}>{sample}</div>
              <div style={{ fontSize:7.5, color:"rgba(255,255,255,0.28)" }}>{font} — {note}</div>
            </div>
          ))}
          <div>
            <div style={{ fontSize:9, letterSpacing:"0.14em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:7 }}>Color System</div>
            <div style={{ display:"flex", gap:5 }}>
              {[["#09090B","Obsidian"],["#16161A","Graphite"],["#52CEA6","Brand Green"],["#9B6FD4","Royal Purple"],["#44ADDE","Data Blue"],["#F2586B","Signal Red"]].map(([hex,name])=>(
                <div key={hex} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                  <div style={{ width:"100%", height:20, borderRadius:3, background:hex, border:"1px solid rgba(255,255,255,0.08)" }} />
                  <div style={{ fontSize:6.5, color:"rgba(255,255,255,0.3)", fontFamily:"monospace", textAlign:"center" }}>{name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ width:1, background:"rgba(255,255,255,0.06)", alignSelf:"stretch" }} />
        <div style={{ flex:1, display:"flex", flexDirection:"column", gap:9 }}>
          <div style={{ fontSize:9, letterSpacing:"0.14em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:2 }}>Slogan Hierarchy</div>
          <div style={{ padding:"14px 15px", background:"linear-gradient(135deg,rgba(29,194,154,0.1),rgba(0,167,175,0.06))", border:"1px solid rgba(0,200,150,0.3)", borderRadius:4 }}>
            <div style={{ fontSize:8, letterSpacing:"0.14em", color:TEAL, textTransform:"uppercase", fontFamily:"monospace", marginBottom:7 }}>★ Signature Tagline</div>
            <div style={{ fontSize:15, fontWeight:700, color:TEAL, letterSpacing:"-0.01em", lineHeight:1.35, marginBottom:6 }}>"Go Against The Crowd."</div>
            <div style={{ fontSize:8.5, color:"rgba(255,255,255,0.4)", lineHeight:1.5 }}>Homepage hero, onboarding, campaigns, investor decks, OOH.</div>
          </div>
          <div style={{ padding:"10px 13px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:4 }}>
            <div style={{ fontSize:7.5, letterSpacing:"0.12em", color:"rgba(0,173,222,0.6)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:5 }}>Campaign Tier</div>
            <div style={{ fontSize:11.5, fontWeight:600, color:"white", marginBottom:4, lineHeight:1.35 }}>"The market knows.<br/>Do you?"</div>
            <div style={{ fontSize:8.5, color:"rgba(255,255,255,0.35)" }}>Onboarding, tier unlock moments.</div>
          </div>
          <div style={{ padding:"10px 13px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:4 }}>
            <div style={{ fontSize:7.5, letterSpacing:"0.12em", color:"rgba(0,173,222,0.6)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:5 }}>Community & Access</div>
            <div style={{ fontSize:11.5, fontWeight:600, color:"white", marginBottom:4, lineHeight:1.35 }}>"Welcome to<br/>the inner circle."</div>
            <div style={{ fontSize:8.5, color:"rgba(255,255,255,0.35)" }}>Referral moments, exclusive tier unlocks.</div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

// ── Brand Positioning Map ─────────────────────────────────────────
function S03C({ n, total }) {
  const brands = [{name:"DraftKings",x:18,y:22,color:"rgba(255,255,255,0.25)"},{name:"FanDuel",x:26,y:18,color:"rgba(255,255,255,0.25)"},{name:"Kalshi",x:55,y:48,color:"rgba(255,255,255,0.35)"},{name:"Polymarket",x:61,y:44,color:"rgba(255,255,255,0.35)"},{name:"Bloomberg",x:82,y:80,color:"rgba(255,255,255,0.4)"},{name:"F1",x:80,y:86,color:"rgba(255,255,255,0.4)"},{name:"Porsche",x:76,y:91,color:"rgba(255,255,255,0.4)"},{name:"ProphetX",x:78,y:72,color:TEAL,bold:true}];
  return (
    <Shell>
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, padding:"52px 32px 24px", gap:24 }}>
        <div style={{ width:"34%", display:"flex", flexDirection:"column", justifyContent:"center" }}>
          <Tag label="Brand Positioning" />
          <h2 style={{ fontSize:24, fontWeight:700, color:"white", margin:"0 0 18px", lineHeight:1.2, letterSpacing:"-0.02em" }}>We Are Choosing<br/>Who We Are.</h2>
          <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
            <div>
              <div style={{ fontSize:8.5, letterSpacing:"0.14em", color:TEAL, textTransform:"uppercase", fontFamily:"monospace", marginBottom:5 }}>ProphetX is</div>
              {["The F1 of Sports Markets","Peer-to-peer prediction","Built for sports specialists","Elevated product experience"].map(s=><div key={s} style={{ fontSize:10, color:"rgba(255,255,255,0.65)", display:"flex", gap:6, alignItems:"flex-start", marginBottom:3 }}><span style={{ color:TEAL }}>→</span>{s}</div>)}
            </div>
            <div style={{ borderTop:"1px solid rgba(255,255,255,0.07)", paddingTop:9 }}>
              <div style={{ fontSize:8.5, letterSpacing:"0.14em", color:"rgba(242,88,107,0.6)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:5 }}>ProphetX is not</div>
              {["A sportsbook","DraftKings / FanDuel","Casual bonus-driven betting"].map(s=><div key={s} style={{ fontSize:10, color:"rgba(255,255,255,0.35)", display:"flex", gap:6, alignItems:"flex-start", marginBottom:3 }}><span style={{ color:"rgba(242,88,107,0.5)" }}>✕</span>{s}</div>)}
            </div>
          </div>
        </div>
        <div style={{ flex:1, display:"flex", flexDirection:"column" }}>
          <div style={{ fontSize:9, letterSpacing:"0.14em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:8 }}>Brand Proximity Map</div>
          <div style={{ flex:1, position:"relative", border:"1px solid rgba(255,255,255,0.07)", borderRadius:4 }}>
            <div style={{ position:"absolute", top:"50%", left:0, right:0, height:1, background:"rgba(255,255,255,0.08)" }} />
            <div style={{ position:"absolute", left:"50%", top:0, bottom:0, width:1, background:"rgba(255,255,255,0.08)" }} />
            <div style={{ position:"absolute", bottom:6, left:"50%", transform:"translateX(-50%)", fontSize:8, color:"rgba(255,255,255,0.2)", fontFamily:"monospace" }}>CASUAL → SPECIALIST</div>
            <div style={{ position:"absolute", left:4, top:"50%", transform:"translateY(-50%) rotate(-90deg)", fontSize:8, color:"rgba(255,255,255,0.2)", fontFamily:"monospace" }}>MASS → ELEVATED</div>
            <div style={{ position:"absolute", right:10, top:8, fontSize:8, color:"rgba(0,200,150,0.35)", fontFamily:"monospace" }}>SPECIALIST + ELEVATED</div>
            <div style={{ position:"absolute", right:0, bottom:0, width:"50%", height:"50%", background:"radial-gradient(ellipse at 80% 80%,rgba(0,200,150,0.06),transparent 70%)", borderRadius:4 }} />
            {brands.map(({ name,x,y,color,bold })=>(
              <div key={name} style={{ position:"absolute", left:x+"%", bottom:y+"%", transform:"translate(-50%,50%)", display:"flex", flexDirection:"column", alignItems:"center" }}>
                <div style={{ width:bold?10:7, height:bold?10:7, borderRadius:"50%", background:color, boxShadow:bold?"0 0 12px "+color:"none" }} />
                <div style={{ fontSize:bold?9:8, color, fontWeight:bold?700:400, marginTop:3, whiteSpace:"nowrap", fontFamily:"monospace" }}>{name}</div>
              </div>
            ))}
          </div>
          <div style={{ display:"flex", gap:8, marginTop:10 }}>
            <div style={{ flex:1, padding:"8px 10px", background:"rgba(255,255,255,0.03)", borderRadius:3, border:"1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ fontSize:8, color:"rgba(255,255,255,0.3)", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"monospace" }}>Sportsbook language</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.35)", marginTop:4, fontStyle:"italic" }}>"Bet now. +200 odds. Claim bonus."</div>
            </div>
            <div style={{ flex:1, padding:"8px 10px", background:"rgba(0,200,150,0.05)", borderRadius:3, border:"1px solid rgba(0,200,150,0.2)" }}>
              <div style={{ fontSize:8, color:TEAL, letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"monospace" }}>ProphetX language</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.65)", marginTop:4 }}>"Take a position. Your edge, your market."</div>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

// ── The Opportunity ───────────────────────────────────────────────
function S04A({ n, total }) {
  return (
    <Shell>
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:600, height:600, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,200,150,0.07) 0%,transparent 65%)" }} />
      <Header n={n} total={total} />
      <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", padding:"60px 80px", textAlign:"center" }}>
        <div style={{ fontSize:9, letterSpacing:"0.22em", color:TEAL, textTransform:"uppercase", fontFamily:"monospace", marginBottom:24 }}>The Opportunity</div>
        <h2 style={{ fontSize:38, fontWeight:800, color:"white", margin:"0 0 16px", lineHeight:1.1, letterSpacing:"-0.03em", maxWidth:640 }}>ProphetX has an extremely viable path to be a <span style={{ color:TEAL }}>multi-billion dollar company.</span></h2>
        <div style={{ width:48, height:2, background:"linear-gradient(90deg,#1DC29A,#00A7AF)", margin:"24px auto" }} />
        <p style={{ fontSize:16, color:"rgba(255,255,255,0.55)", lineHeight:1.8, maxWidth:520, margin:"0 0 40px" }}>The category is real. The timing is right. The regulatory window is open. The team is in place.</p>
        <div style={{ padding:"20px 36px", background:"linear-gradient(135deg,rgba(29,194,154,0.12),rgba(0,167,175,0.08))", border:"1px solid rgba(0,200,150,0.4)", borderLeft:"4px solid #00C896", borderRadius:6, maxWidth:560 }}>
          <div style={{ fontSize:18, fontWeight:700, color:"white", lineHeight:1.5 }}>The only way we get there <span style={{ color:TEAL }}>is with you.</span></div>
        </div>
      </div>
    </Shell>
  );
}

// ── Opportunity Competitive ───────────────────────────────────────
function S04Bx({ n, total }) {
  return (
    <Shell>
      <div style={{ position:"absolute", bottom:-80, left:-60, width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,168,175,0.08) 0%,transparent 70%)" }} />
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, padding:"52px 32px 24px", gap:28 }}>
        <div style={{ width:"38%", display:"flex", flexDirection:"column", justifyContent:"center" }}>
          <Tag label="Opportunity — Competitive" />
          <h2 style={{ fontSize:26, fontWeight:700, color:"white", margin:"0 0 18px", lineHeight:1.2, letterSpacing:"-0.02em" }}>We Don't Outspend.<br/>We Out-Think and<br/>Out-Execute.</h2>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.45)", lineHeight:1.75 }}>Predictions are the fastest-growing category outside of AI. We are competing with well-capitalized players like Kalshi and Polymarket — with a tighter team, a sports-specialist focus, and a 90-day window to establish position.</div>
          <div style={{ marginTop:18, padding:"10px 14px", background:"rgba(0,200,150,0.06)", border:"1px solid rgba(0,200,150,0.2)", borderRadius:4 }}>
            <div style={{ fontSize:11, color:TEAL, fontWeight:600 }}>Regulatory + tech positioning aligns now.</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:4, lineHeight:1.5 }}>The market window is open. The question is execution speed.</div>
          </div>
        </div>
        <div style={{ flex:1, display:"flex", flexDirection:"column", gap:14 }}>
          <div style={{ fontSize:9, letterSpacing:"0.14em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace" }}>Capital Comparison</div>
          {[{ label:"Kalshi", val:85, cap:"$1.5B+", color:"rgba(255,255,255,0.2)" },{ label:"Polymarket", val:70, cap:"$1B+", color:"rgba(255,255,255,0.2)" },{ label:"ProphetX", val:8, cap:"Early Stage", color:TEAL }].map(({ label,val,cap,color })=>(
            <div key={label}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                <span style={{ fontSize:10, color:label==="ProphetX"?TEAL:"rgba(255,255,255,0.5)", fontWeight:label==="ProphetX"?700:400 }}>{label}</span>
                <span style={{ fontSize:10, color:label==="ProphetX"?TEAL:"rgba(255,255,255,0.35)", fontFamily:"monospace" }}>{cap}</span>
              </div>
              <div style={{ height:8, background:"rgba(255,255,255,0.05)", borderRadius:2, overflow:"hidden" }}>
                <div style={{ height:"100%", width:val+"%", background:label==="ProphetX"?"linear-gradient(90deg,#1DC29A,#00A7AF)":color, borderRadius:2 }} />
              </div>
            </div>
          ))}
          <div style={{ borderTop:"1px solid rgba(255,255,255,0.07)", paddingTop:14, marginTop:4 }}>
            <div style={{ fontSize:9, letterSpacing:"0.14em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:10 }}>Headcount Comparison</div>
            {[{ label:"Kalshi", val:100, cap:"~150 employees", color:"rgba(255,255,255,0.2)" },{ label:"Polymarket", val:100, cap:"~150 employees", color:"rgba(255,255,255,0.2)" },{ label:"ProphetX", val:50, cap:"75 employees", color:TEAL }].map(({ label,val,cap,color })=>(
              <div key={label} style={{ marginBottom:10 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                  <span style={{ fontSize:10, color:label==="ProphetX"?TEAL:"rgba(255,255,255,0.5)", fontWeight:label==="ProphetX"?700:400 }}>{label}</span>
                  <span style={{ fontSize:10, color:label==="ProphetX"?TEAL:"rgba(255,255,255,0.35)", fontFamily:"monospace" }}>{cap}</span>
                </div>
                <div style={{ height:8, background:"rgba(255,255,255,0.05)", borderRadius:2, overflow:"hidden" }}>
                  <div style={{ height:"100%", width:val+"%", background:label==="ProphetX"?"linear-gradient(90deg,#1DC29A,#00A7AF)":color, borderRadius:2 }} />
                </div>
              </div>
            ))}
            <div style={{ padding:"8px 12px", background:"linear-gradient(135deg,rgba(29,194,154,0.08),rgba(0,167,175,0.05))", border:"1px solid rgba(0,200,150,0.2)", borderLeft:"3px solid #00C896", borderRadius:3 }}>
              <div style={{ fontSize:10, color:"white", fontWeight:600 }}>75 people. Same playing field.</div>
              <div style={{ fontSize:9, color:"rgba(255,255,255,0.45)", marginTop:3, lineHeight:1.5 }}>We are not outgunned. We are leaner, more focused, and purpose-built for sports.</div>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

// ── Competitive Landscape ─────────────────────────────────────────
function TD4({ n, total }) {
  const layers = [
    { code:"DCM", name:"Exchange", desc:"Lists contracts for consumers to trade", note:"Uncommon to hold DCM alone — growing route in sports era", color:"#44ADDE", examples:[{name:"Novig",tag:"pending"},{name:"Matchbook",tag:"pending"}] },
    { code:"DCO", name:"Clearinghouse", desc:"Every trade on an exchange settles through a DCO", note:"Holding both DCM + DCO is the most powerful structural position", color:TEAL, dual:true, examples:[{name:"ProphetX"},{name:"Kalshi"},{name:"Polymarket"},{name:"Crypto.com"},{name:"CME Group"},{name:"ICE"},{name:"Bitnomial"},{name:"Sporttrade",tag:"pending"}] },
    { code:"FCM", name:"Intermediary", desc:"Holds customer funds and performs full KYC", note:null, color:"#9B6FD4", split:true, splitA:{label:"Own Interface",items:["Robinhood","Webull","Tradestation"]}, splitB:{label:"No Interface (think Stripe / AWS for brokerages)",items:["Apex","DriveWealth","Alpaca","PrizePicks"]} },
    { code:"IB", name:"Broker", desc:"Does not hold customer funds or perform full KYC", note:"Many sports betting companies are pursuing IB licenses to work with ProphetX", color:"#F2A93B", examples:[{name:"Sports betting cos. seeking IB licenses",italic:true},{name:"Chalkboard"}] },
    { code:"ISV", name:"Independent Software Vendor", desc:"Provides technology to others in the space", note:null, color:"#52CEA6", splitISV:true, splitA:{label:"White Label",items:["VSiN","Caliente"]}, splitB:{label:"Non-White Label",items:["Underdog","Rithmm","Juice Reel"]} },
  ];
  return (
    <Shell>
      <div style={{ position:"absolute", top:-60, left:-60, width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,200,150,0.06) 0%,transparent 65%)" }} />
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, flexDirection:"column", padding:"50px 28px 10px", gap:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:8 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:2, height:20, background:"linear-gradient(180deg,#1DC29A,#00A7AF)", borderRadius:2 }} />
            <span style={{ fontSize:8, letterSpacing:"0.2em", color:TEAL, textTransform:"uppercase", fontFamily:"monospace" }}>Competitive Landscape</span>
          </div>
          <div style={{ width:1, height:14, background:"rgba(255,255,255,0.1)" }} />
          <span style={{ fontSize:14, fontWeight:800, color:"white", letterSpacing:"-0.02em" }}>Market Structure.</span>
          <span style={{ fontSize:9, color:"rgba(255,255,255,0.3)", fontStyle:"italic" }}>The regulatory architecture that defines how sports prediction markets operate.</span>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:4, flex:1 }}>
          {layers.map((layer,li)=>(
            <div key={layer.code} style={{ display:"flex", alignItems:"stretch", gap:0, minHeight:72 }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", width:22, flexShrink:0 }}>
                {li>0 && <div style={{ width:1, flex:1, background:"rgba(255,255,255,0.08)" }} />}
                <div style={{ width:7, height:7, borderRadius:"50%", background:layer.color, flexShrink:0, boxShadow:"0 0 6px "+layer.color+"88" }} />
                {li<layers.length-1 && <div style={{ width:1, flex:1, background:"rgba(255,255,255,0.08)" }} />}
              </div>
              <div style={{ flex:1, display:"flex", gap:10, padding:"6px 10px", background:"rgba(255,255,255,0.03)", border:"1px solid "+layer.color+"33", borderLeft:"3px solid "+layer.color, borderRadius:4, alignItems:"center" }}>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:1, flexShrink:0, width:38 }}>
                  <div style={{ fontSize:8, fontWeight:800, color:layer.color, fontFamily:"monospace", background:layer.color+"18", border:"1px solid "+layer.color+"44", borderRadius:3, padding:"1px 4px", textAlign:"center", whiteSpace:"nowrap" }}>{layer.code}</div>
                  {layer.dual && <div style={{ fontSize:5.5, fontWeight:700, color:layer.color, fontFamily:"monospace", textAlign:"center", lineHeight:1.3, marginTop:1 }}>DCM+DCO</div>}
                </div>
                <div style={{ width:148, flexShrink:0 }}>
                  <div style={{ fontSize:10, fontWeight:700, color:"white", lineHeight:1.2 }}>{layer.name}</div>
                  <div style={{ fontSize:7.5, color:"rgba(255,255,255,0.4)", lineHeight:1.35, marginTop:1 }}>{layer.desc}</div>
                  {layer.code==="ISV"
                    ? <div style={{ fontSize:7, lineHeight:1.35, marginTop:2 }}><strong style={{ color:"#52CEA6" }}>ProphetX is largely pioneering this category</strong><span style={{ color:"#52CEA699" }}> in sports prediction markets</span></div>
                    : layer.note && <div style={{ fontSize:7, color:layer.color+"99", lineHeight:1.35, marginTop:2 }}>{layer.note}</div>
                  }
                </div>
                <div style={{ width:1, alignSelf:"stretch", background:"rgba(255,255,255,0.06)", flexShrink:0 }} />
                <div style={{ flex:1, display:"flex", gap:5, alignItems:"center", flexWrap:"wrap", paddingLeft:6 }}>
                  {layer.splitISV && (
                    <div style={{ display:"flex", gap:6, flex:1 }}>
                      {[layer.splitA,layer.splitB].map(grp=>(
                        <div key={grp.label} style={{ flex:1, padding:"4px 7px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(82,206,166,0.2)", borderRadius:3 }}>
                          <div style={{ fontSize:6.5, letterSpacing:"0.08em", color:"rgba(82,206,166,0.7)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:3 }}>{grp.label}</div>
                          <div style={{ display:"flex", flexWrap:"wrap", gap:3 }}>
                            {grp.items.map(item=><span key={item} style={{ fontSize:7.5, color:"rgba(255,255,255,0.6)", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:2, padding:"1px 5px" }}>{item}</span>)}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {layer.split && (
                    <div style={{ display:"flex", gap:6, flex:1 }}>
                      {[layer.splitA,layer.splitB].map(grp=>(
                        <div key={grp.label} style={{ flex:1, padding:"4px 7px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:3 }}>
                          <div style={{ fontSize:6.5, letterSpacing:"0.08em", color:"rgba(155,111,212,0.7)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:3 }}>{grp.label}</div>
                          <div style={{ display:"flex", flexWrap:"wrap", gap:3 }}>
                            {grp.items.map(item=><span key={item} style={{ fontSize:7.5, color:"rgba(255,255,255,0.6)", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:2, padding:"1px 5px" }}>{item}</span>)}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {!layer.split && !layer.splitISV && layer.examples && layer.examples.map(ex=>(
                    <div key={ex.name} style={{ display:"flex", alignItems:"center", gap:3, padding:"2px 6px", background:layer.color+"0f", border:"1px solid "+layer.color+"33", borderRadius:3 }}>
                      <span style={{ fontSize:8, color:ex.italic?"rgba(255,255,255,0.4)":"rgba(255,255,255,0.75)", fontStyle:ex.italic?"italic":"normal" }}>{ex.name}</span>
                      {ex.tag && <span style={{ fontSize:6, color:layer.color, fontFamily:"monospace", background:layer.color+"22", borderRadius:2, padding:"0 3px" }}>{ex.tag}</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

// ── B2B Distribution ──────────────────────────────────────────────
function S03D({ n, total }) {
  return (
    <Shell>
      <div style={{ position:"absolute", top:-60, left:-60, width:340, height:340, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,200,150,0.07) 0%,transparent 65%)" }} />
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, flexDirection:"column", padding:"50px 36px 18px", gap:12 }}>
        <div>
          <Tag label="B2B Strategy" />
          <h2 style={{ fontSize:22, fontWeight:800, color:"white", margin:"0 0 4px", letterSpacing:"-0.02em", lineHeight:1.1 }}>We Are No Longer <span style={{ color:TEAL }}>Just</span> a B2C Business.</h2>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)" }}>CFTC regulations give us immense distribution layers and opportunities.</div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1.15fr 1fr 1fr", gap:14, flex:1 }}>
          {[
            { key:"ISV", header:"ISVs", hero:true, avail:"Available immediately post-licensure", req:"No license required by partner", partners:["Underdog","Crypto.com (DCM & DCO)"] },
            { key:"IB", header:"IB (Introducing Broker)", hero:false, avail:"Available immediately post-licensure", req:"Requires NFA licensing by partner", partners:["Fanatics","Crypto.com (DCM & DCO)"] },
            { key:"FCM", header:"FCM", hero:false, avail:"Anticipated August — pending CFTC approval", req:"Partners must hold an FCM license", partners:["Robinhood","Kalshi (DCM & DCO)"], note:"Major financial institutions & broker-dealers already hold this license." },
          ].map(({ key, header, hero, avail, req, partners, note }) => (
            <div key={key} style={{ display:"flex", flexDirection:"column", padding:"18px 18px 16px", background:hero?"linear-gradient(160deg,rgba(29,194,154,0.13),rgba(0,167,175,0.07))":"rgba(255,255,255,0.03)", border:hero?"1px solid rgba(0,200,150,0.4)":"1px solid rgba(255,255,255,0.08)", borderTop:hero?"3px solid "+TEAL:"3px solid rgba(255,255,255,0.1)", borderRadius:5, position:"relative" }}>
              {hero && <div style={{ position:"absolute", top:10, right:10, fontSize:7, fontWeight:700, letterSpacing:"0.14em", textTransform:"uppercase", color:TEAL, background:"rgba(0,200,150,0.1)", border:"1px solid rgba(0,200,150,0.3)", borderRadius:3, padding:"2px 7px", fontFamily:"monospace" }}>PRIMARY CHANNEL</div>}
              <div style={{ fontSize:hero?19:15, fontWeight:800, color:hero?TEAL:"white", letterSpacing:"-0.01em", marginBottom:14 }}>{header}</div>
              <div style={{ marginBottom:12 }}>
                <div style={{ fontSize:7.5, letterSpacing:"0.12em", color:hero?"rgba(0,200,150,0.6)":"rgba(255,255,255,0.3)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:4 }}>Availability</div>
                <div style={{ fontSize:10.5, color:hero?"rgba(255,255,255,0.85)":"rgba(255,255,255,0.55)", lineHeight:1.5 }}>{avail}</div>
              </div>
              <div style={{ marginBottom:12 }}>
                <div style={{ fontSize:7.5, letterSpacing:"0.12em", color:hero?"rgba(0,200,150,0.6)":"rgba(255,255,255,0.3)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:4 }}>Partner Requirements</div>
                <div style={{ fontSize:10.5, color:hero?"rgba(255,255,255,0.85)":"rgba(255,255,255,0.55)", lineHeight:1.5 }}>{req}</div>
              </div>
              <div style={{ marginBottom:note?12:0 }}>
                <div style={{ fontSize:7.5, letterSpacing:"0.12em", color:hero?"rgba(0,200,150,0.6)":"rgba(255,255,255,0.3)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:6 }}>Example Partners</div>
                {partners.map(p => (
                  <div key={p} style={{ display:"flex", gap:7, alignItems:"center", marginBottom:4 }}>
                    <div style={{ width:5, height:5, borderRadius:"50%", background:hero?TEAL:"rgba(255,255,255,0.25)", flexShrink:0 }} />
                    <span style={{ fontSize:10.5, color:hero?"white":"rgba(255,255,255,0.6)", fontWeight:hero?600:400 }}>{p}</span>
                  </div>
                ))}
              </div>
              {note && <div style={{ marginTop:"auto", padding:"7px 9px", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:3, fontSize:9, color:"rgba(255,255,255,0.4)", lineHeight:1.55 }}>{note}</div>}
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", paddingBottom:2 }}>
          <div style={{ fontSize:15, fontWeight:800, color:TEAL, letterSpacing:"0.05em", textTransform:"uppercase" }}>We Are Pioneering The ISV Model.</div>
        </div>
      </div>
    </Shell>
  );
}

// ── B2B Pipeline ──────────────────────────────────────────────────
function S04B({ n, total }) {
  const cols = [
    { label:"Committed", color:TEAL, bg:"rgba(0,200,150,0.06)", border:"rgba(0,200,150,0.35)", dot:TEAL, partners:["Winible","Chalkboard","Rithmm","EPICK Fantasy","Juice Reel","Optimal Bet","VSiN","Caliente"] },
    { label:"Actively Engaged", color:"#44ADDE", bg:"rgba(68,173,222,0.06)", border:"rgba(68,173,222,0.3)", dot:"#44ADDE", partners:["GDC","Whop","Props.Cash","Gambly","Players Lounge","Outlier","Pikkit","PrizePicks","Apex Clearing","Playstar Casino","Webull"] },
    { label:"Future Opportunities", color:"rgba(255,255,255,0.4)", bg:"rgba(255,255,255,0.02)", border:"rgba(255,255,255,0.1)", dot:"rgba(255,255,255,0.3)", partners:["Robinhood","Alpaca","VGW","eToro","BitMEX","Betsson","Anyone w/ existing Kalshi / FCM integration"], italic:true },
  ];
  return (
    <Shell>
      <div style={{ position:"absolute", top:-60, right:-60, width:320, height:320, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,200,150,0.06) 0%,transparent 65%)" }} />
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, flexDirection:"column", padding:"50px 36px 18px", gap:14 }}>
        <div>
          <Tag label="B2B Pipeline" />
          <h2 style={{ fontSize:22, fontWeight:800, color:"white", margin:"0 0 3px", letterSpacing:"-0.02em", lineHeight:1.1 }}>Partner Pipeline.</h2>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)" }}>Where every partner stands — right now.</div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14, flex:1 }}>
          {cols.map(({ label, color, bg, border, dot, partners, italic }) => (
            <div key={label} style={{ display:"flex", flexDirection:"column", background:bg, border:"1px solid "+border, borderTop:"3px solid "+color, borderRadius:5, overflow:"hidden" }}>
              <div style={{ padding:"12px 16px", borderBottom:"1px solid "+border, display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ width:8, height:8, borderRadius:"50%", background:color, boxShadow:"0 0 8px "+color, flexShrink:0 }} />
                <div style={{ fontSize:11, fontWeight:700, color, letterSpacing:"0.04em", textTransform:"uppercase", fontFamily:"monospace" }}>{label}</div>
                <div style={{ marginLeft:"auto", fontSize:9, fontWeight:700, color, background:color+"22", border:"1px solid "+color+"44", borderRadius:10, padding:"1px 8px", fontFamily:"monospace" }}>{partners.length}</div>
              </div>
              <div style={{ padding:"10px 12px", display:"flex", flexDirection:"column", gap:6, overflowY:"auto" }}>
                {partners.map(p => (
                  <div key={p} style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 10px", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:4 }}>
                    <div style={{ width:5, height:5, borderRadius:"50%", background:dot, flexShrink:0 }} />
                    <span style={{ fontSize:10.5, color:italic?"rgba(255,255,255,0.55)":"white", fontWeight:italic?400:500, lineHeight:1.3 }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

// ── YoY Chart ─────────────────────────────────────────────────────
function YoYChart() {
  const months = ["Sep","Oct","Nov","Dec","Jan","Feb"];
  const y1 = [14.66, 25.32, 66.07, 82.56, 113.28, 86.02];
  const y2 = [88.17, 154.19, 214.94, 172.94, 189.96, 153.72];
  const max = 214.94;
  const W = 820, H = 130, padL = 52, padR = 10, padT = 18, padB = 28;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const groupW = chartW / months.length;
  const barW = groupW * 0.3;
  const gap = groupW * 0.04;
  const yTicks = [0, 50, 100, 150, 200];
  const bh = (v) => (v / max) * chartH;
  const x1 = (i) => padL + i * groupW + groupW * 0.1;
  const x2 = (i) => x1(i) + barW + gap;
  const yp = (v) => padT + chartH - bh(v);
  const fmt = (v) => v < 1 ? "$"+(v*1000).toFixed(2)+"k" : "$"+v.toFixed(2)+"M";
  return (
    <svg viewBox={"0 0 "+W+" "+H} style={{ width:"100%", flex:1 }} preserveAspectRatio="xMidYMid meet">
      {yTicks.map(t => (
        <g key={t}>
          <line x1={padL} x2={W-padR} y1={padT+chartH-(t/max)*chartH} y2={padT+chartH-(t/max)*chartH} stroke="rgba(255,255,255,0.07)" strokeWidth={0.5} />
          <text x={padL-4} y={padT+chartH-(t/max)*chartH+3} textAnchor="end" fontSize={6} fill="rgba(255,255,255,0.25)" fontFamily="monospace">{"$"+t+"M"}</text>
        </g>
      ))}
      {months.map((m, i) => (
        <g key={m}>
          <rect x={x1(i)} y={yp(y1[i])} width={barW} height={bh(y1[i])} fill="#00C896" opacity={0.9} rx={1} />
          <text x={x1(i)+barW/2} y={yp(y1[i])-2} textAnchor="middle" fontSize={5} fill="rgba(0,200,150,0.85)" fontFamily="monospace">{fmt(y1[i])}</text>
          <rect x={x2(i)} y={yp(y2[i])} width={barW} height={bh(y2[i])} fill="rgba(200,200,200,0.55)" rx={1} />
          <text x={x2(i)+barW/2} y={yp(y2[i])-2} textAnchor="middle" fontSize={5} fill="rgba(200,200,200,0.8)" fontFamily="monospace">{fmt(y2[i])}</text>
          <text x={padL+i*groupW+groupW/2} y={H-6} textAnchor="middle" fontSize={6.5} fill="rgba(255,255,255,0.35)" fontFamily="monospace">{m}</text>
        </g>
      ))}
      <line x1={padL} x2={W-padR} y1={padT+chartH} y2={padT+chartH} stroke="rgba(255,255,255,0.15)" strokeWidth={0.5} />
    </svg>
  );
}

// ── Where We Are Now ──────────────────────────────────────────────
function TD1({ n, total }) {
  const stats = [
    { value:"$13M", label:"Total Revenue" },
    { value:"$2B", label:"Total Volume" },
    { value:"125K", label:"Registered Customers" },
    { value:"40K", label:"Total Players" },
    { value:"$160M", label:"Total Purchases" },
  ];
  return (
    <Shell>
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, flexDirection:"column", padding:"52px 36px 16px", gap:12 }}>
        <div>
          <Tag label="Where We Are Now" />
          <h2 style={{ fontSize:22, fontWeight:800, color:"white", margin:"0 0 8px", letterSpacing:"-0.02em" }}>Where We Are Now.</h2>
          <div style={{ padding:"10px 16px", background:"linear-gradient(135deg,rgba(29,194,154,0.08),rgba(0,167,175,0.05))", border:"1px solid rgba(0,200,150,0.25)", borderLeft:"4px solid #00C896", borderRadius:4 }}>
            <div style={{ fontSize:8, letterSpacing:"0.14em", color:TEAL, textTransform:"uppercase", fontFamily:"monospace", marginBottom:4 }}>Executive Summary</div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.8)", lineHeight:1.6 }}>
              We are a <span style={{ color:"white", fontWeight:700 }}>direct-to-consumer sports prediction market</span> who has seen{" "}
              <span style={{ color:TEAL, fontWeight:700 }}>meaningful traction</span> with severe jurisdictional and product limitations.
            </div>
          </div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:10 }}>
          {stats.map(({ value, label }) => (
            <div key={label} style={{ padding:"16px 14px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(0,200,150,0.2)", borderTop:"2px solid "+TEAL, borderRadius:5, display:"flex", flexDirection:"column", gap:5 }}>
              <div style={{ fontSize:26, fontWeight:800, color:TEAL, fontFamily:"monospace", letterSpacing:"-0.03em", lineHeight:1 }}>{value}</div>
              <div style={{ fontSize:8, fontWeight:600, color:"rgba(255,255,255,0.4)", textTransform:"uppercase", letterSpacing:"0.1em", fontFamily:"monospace", lineHeight:1.4 }}>{label}</div>
            </div>
          ))}
        </div>
        <div style={{ flex:1, display:"flex", flexDirection:"column", gap:5, minHeight:0 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ fontSize:8, letterSpacing:"0.14em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace" }}>Year-over-Year Volume Comparison (Overlapping Months)</div>
            <div style={{ display:"flex", gap:12, alignItems:"center" }}>
              {[["#00C896","Year 1 (Sep 24 – Feb 25)"],["rgba(200,200,200,0.6)","Year 2 (Sep 25 – Feb 26)"]].map(([c,l])=>(
                <div key={l} style={{ display:"flex", alignItems:"center", gap:5 }}>
                  <div style={{ width:10, height:10, borderRadius:2, background:c }} />
                  <span style={{ fontSize:7.5, color:"rgba(255,255,255,0.4)", fontFamily:"monospace" }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <YoYChart />
        </div>
      </div>
    </Shell>
  );
}

// ── Where We Are Now (Rev) ────────────────────────────────────────
function TD1B({ n, total }) {
  const data = [
    { month:"Jul 2024", commission:0.161,    mm:82 },
    { month:"Aug 2024", commission:0,         mm:4946 },
    { month:"Sep 2024", commission:75.940,    mm:61204 },
    { month:"Oct 2024", commission:161.947,   mm:187 },
    { month:"Nov 2024", commission:467.456,   mm:22256 },
    { month:"Dec 2024", commission:640.058,   mm:4275 },
    { month:"Jan 2025", commission:983.156,   mm:22238 },
    { month:"Feb 2025", commission:783.715,   mm:59356 },
    { month:"Mar 2025", commission:1022.024,  mm:420114 },
    { month:"Apr 2025", commission:893.341,   mm:119334 },
    { month:"May 2025", commission:754.085,   mm:133747 },
    { month:"Jun 2025", commission:687.614,   mm:164708 },
    { month:"Jul 2025", commission:604.730,   mm:208705 },
    { month:"Aug 2025", commission:542.374,   mm:186635 },
    { month:"Sep 2025", commission:585.437,   mm:298418 },
    { month:"Oct 2025", commission:308.991,   mm:269740 },
    { month:"Nov 2025", commission:245.532,   mm:570885 },
    { month:"Dec 2025", commission:225.372,   mm:391151 },
    { month:"Jan 2026", commission:393.103,   mm:103949 },
    { month:"Feb 2026", commission:356.469,   mm:109934 },
  ];
  const W = 820, H = 230, padL = 64, padR = 12, padT = 22, padB = 36;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const groupW = chartW / data.length;
  const barW = groupW * 0.55;
  const maxVal = 1500;
  const yTicks = [0, 250, 500, 750, 1000, 1250, 1500];
  const bh = (v) => (v / maxVal) * chartH;
  const xc = (i) => padL + i * groupW + (groupW - barW) / 2;
  const yp = (v) => padT + chartH - bh(v);
  const fmt = (v) => v >= 1000 ? "$"+(v/1000).toFixed(2)+"M" : "$"+Math.round(v)+"k";

  return (
    <Shell>
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, flexDirection:"column", padding:"50px 36px 14px", gap:6 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <Tag label="Where We Are Now — Revenue Since Inception" />
          <div style={{ display:"flex", gap:12, alignItems:"center" }}>
            {[["#00C896","Commission Revenue"],["rgba(155,111,212,0.75)","MM Rev Share"]].map(([c,l])=>(
              <div key={l} style={{ display:"flex", alignItems:"center", gap:5 }}>
                <div style={{ width:10, height:10, borderRadius:2, background:c }} />
                <span style={{ fontSize:7.5, color:"rgba(255,255,255,0.4)", fontFamily:"monospace" }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ fontSize:9.5, color:"rgba(255,255,255,0.6)", lineHeight:1.5 }}>
          We <span style={{ color:"white", fontWeight:700 }}>prioritized growth over revenue</span> over the last several months, and now we are putting our focus back on <span style={{ color:TEAL, fontWeight:700 }}>monetization</span> as we gear up for a <span style={{ color:"white", fontWeight:700 }}>nationwide launch.</span>
        </div>
        <div style={{ flex:1, minHeight:0 }}>
          <svg viewBox={"0 0 "+W+" "+H} style={{ width:"100%", height:"100%", display:"block" }} preserveAspectRatio="xMidYMid meet">
            <defs>
              <marker id="arrowUp" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,6 L6,3 L0,0" fill="none" stroke="#00C896" strokeWidth="1.2"/>
              </marker>
              <marker id="arrowDown" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,6 L6,3 L0,0" fill="none" stroke="rgba(242,163,59,0.9)" strokeWidth="1.2"/>
              </marker>
            </defs>
            {yTicks.map(t => (
              <g key={t}>
                <line x1={padL} x2={W-padR} y1={padT+chartH-(t/maxVal)*chartH} y2={padT+chartH-(t/maxVal)*chartH} stroke="rgba(255,255,255,0.07)" strokeWidth={0.5}/>
                <text x={padL-4} y={padT+chartH-(t/maxVal)*chartH+3} textAnchor="end" fontSize={7} fill="rgba(255,255,255,0.25)" fontFamily="monospace">{"$"+(t*1000).toLocaleString()}</text>
              </g>
            ))}
            {(()=>{ const x1a=xc(0)+barW/2, y1a=yp(0.161+82/1000)-22; const x2a=xc(8)+barW/2, y2a=yp(1022.024+420114/1000)-26; return <path d={"M"+x1a+","+y1a+" Q"+((x1a+x2a)/2)+","+(Math.min(y1a,y2a)-20)+" "+x2a+","+y2a} fill="none" stroke="#00C896" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowUp)" opacity="0.8"/>; })()}
            {(()=>{ const x1b=xc(14)+barW/2, y1b=yp(585.437+298418/1000)-26; const x2b=xc(19)+barW/2, y2b=yp(356.469+109934/1000)-22; return <path d={"M"+x1b+","+y1b+" Q"+((x1b+x2b)/2)+","+(Math.min(y1b,y2b)-16)+" "+x2b+","+y2b} fill="none" stroke="rgba(242,163,59,0.9)" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowDown)" opacity="0.8"/>; })()}
            {data.map((d,i)=>(
              <g key={d.month}>
                <rect x={xc(i)} y={yp(d.commission)} width={barW} height={bh(d.commission)} fill="#00C896" opacity={0.85} rx={1}/>
                <rect x={xc(i)} y={yp(d.commission+d.mm/1000)} width={barW} height={bh(d.mm/1000)} fill="rgba(155,111,212,0.75)" rx={1}/>
                {(()=>{ const tot=d.commission+d.mm/1000; return <text x={xc(i)+barW/2} y={yp(tot)-3} textAnchor="middle" fontSize={5.5} fill="rgba(255,255,255,0.6)" fontFamily="monospace">{fmt(tot)}</text>; })()}
                <text x={xc(i)+barW/2} y={H-8} textAnchor="middle" fontSize={6.5} fill="rgba(255,255,255,0.3)" fontFamily="monospace" transform={"rotate(-40,"+(xc(i)+barW/2)+","+(H-8)+")"}>{d.month.replace(" 20","'")}</text>
              </g>
            ))}
            <line x1={padL} x2={W-padR} y1={padT+chartH} y2={padT+chartH} stroke="rgba(255,255,255,0.15)" strokeWidth={0.5}/>
          </svg>
        </div>
        <div style={{ borderTop:"1px solid rgba(255,255,255,0.07)", paddingTop:6 }}>
          <span style={{ fontSize:7.5, letterSpacing:"0.1em", color:"rgba(255,255,255,0.3)", textTransform:"uppercase", fontFamily:"monospace", marginRight:8 }}>Potential New Rev Streams</span>
          {["Parlay Commission","Commission by Market","Commission by Customer","Market Data Feeds","API Charges / Minimums","MM Commission","SaaS"].map(s=>(
            <span key={s} style={{ display:"inline-block", fontSize:7.5, color:TEAL, background:"rgba(0,200,150,0.07)", border:"1px solid rgba(0,200,150,0.25)", borderRadius:3, padding:"2px 7px", fontFamily:"monospace", marginRight:4, marginTop:2 }}>{s}</span>
          ))}
        </div>
      </div>
    </Shell>
  );
}

// ── Company Goals ─────────────────────────────────────────────────
function S07({ n, total }) {
  const goals = [{value:"100,000",label:"MAUs",sub:"Monthly Active Users"},{value:"10+",label:"ISV Partners",sub:"Independent Software Vendors"},{value:"5+",label:"FCM Partners",sub:"Futures Commission Merchants"}];
  return (
    <Shell>
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,200,150,0.06) 0%,transparent 65%)" }} />
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, flexDirection:"column", justifyContent:"center", padding:"52px 48px 36px", gap:24 }}>
        <div><Tag label="Company Goals" /><h2 style={{ fontSize:30, fontWeight:800, color:"white", margin:0, letterSpacing:"-0.03em", lineHeight:1.1 }}>Company Goals<br/>Moving Forward.</h2></div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:16 }}>
          {goals.map(({ value,label,sub,placeholder })=>(
            <div key={label} style={{ padding:"28px 24px", background:placeholder?"rgba(255,255,255,0.02)":"rgba(255,255,255,0.03)", border:placeholder?"1px dashed rgba(255,255,255,0.12)":"1px solid rgba(0,200,150,0.2)", borderTop:placeholder?"2px dashed rgba(255,255,255,0.12)":"2px solid "+TEAL, borderRadius:5, display:"flex", flexDirection:"column", gap:8 }}>
              <div style={{ fontSize:40, fontWeight:800, color:placeholder?"rgba(255,255,255,0.2)":TEAL, fontFamily:"monospace", letterSpacing:"-0.03em", lineHeight:1 }}>{value}</div>
              <div style={{ fontSize:14, fontWeight:700, color:placeholder?"rgba(255,255,255,0.3)":"white" }}>{label}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.3)", lineHeight:1.5 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

// ── AI Table Stakes ───────────────────────────────────────────────
function S06({ n, total }) {
  const wf = [["Engineering","Manual sprint cycles","AI-assisted code generation","~40%"],["Design → Product","Sequential handoffs","Parallel AI iteration","~35%"],["Marketing Creative","Agency dependency","In-house AI pipeline","~60%"],["Presentations","Days of prep","Hours with Claude","~70%"],["Workflow Automation","Manual task routing","AI-orchestrated ops","~45%"]];
  return (
    <Shell>
      <div style={{ position:"absolute", top:-60, right:-60, width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,200,150,0.07) 0%,transparent 70%)" }} />
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, padding:"52px 32px 24px", gap:28 }}>
        <div style={{ width:"34%", display:"flex", flexDirection:"column", justifyContent:"center" }}>
          <Tag label="AI" />
          <h2 style={{ fontSize:26, fontWeight:700, color:"white", margin:"0 0 14px", lineHeight:1.2, letterSpacing:"-0.02em" }}>AI is Now<br/>Table Stakes.</h2>
          <p style={{ fontSize:11, color:"rgba(255,255,255,0.45)", lineHeight:1.75, margin:0 }}>Claude Enterprise changed the operating model. Human + AI is not a future strategy — it is the current one.</p>
          <div style={{ marginTop:18, padding:"12px 14px", background:"rgba(0,200,150,0.05)", border:"1px solid rgba(0,200,150,0.2)", borderRadius:4 }}>
            <div style={{ fontSize:9, letterSpacing:"0.12em", color:TEAL, textTransform:"uppercase", fontFamily:"monospace" }}>Operating System</div>
            <div style={{ fontSize:20, fontWeight:700, color:"white", marginTop:6 }}>Human + AI</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:4 }}>Not a supplement. The default.</div>
          </div>
        </div>
        <div style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"center" }}>
          <div style={{ fontSize:9, letterSpacing:"0.14em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:10 }}>Before AI vs. After AI</div>
          <div style={{ border:"1px solid rgba(255,255,255,0.07)", borderRadius:4, overflow:"hidden" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1.2fr 1.5fr 1.5fr 0.6fr", background:"rgba(255,255,255,0.04)", borderBottom:"1px solid rgba(255,255,255,0.07)" }}>
              {["Function","Before","After","Saved"].map((h,i)=><div key={h} style={{ padding:"6px 10px", fontSize:8, letterSpacing:"0.1em", color:i===3?TEAL:"rgba(255,255,255,0.3)", textTransform:"uppercase", fontFamily:"monospace" }}>{h}</div>)}
            </div>
            {wf.map(([fn,before,after,save],i)=>(
              <div key={fn} style={{ display:"grid", gridTemplateColumns:"1.2fr 1.5fr 1.5fr 0.6fr", borderBottom:i<wf.length-1?"1px solid rgba(255,255,255,0.05)":"none", alignItems:"center" }}>
                <div style={{ padding:"8px 10px", fontSize:9, color:"rgba(255,255,255,0.55)", fontWeight:600 }}>{fn}</div>
                <div style={{ padding:"8px 10px", fontSize:9, color:"rgba(255,255,255,0.3)" }}>{before}</div>
                <div style={{ padding:"8px 10px", fontSize:9, color:"rgba(255,255,255,0.7)" }}>{after}</div>
                <div style={{ padding:"8px 10px", fontSize:9, color:TEAL, fontFamily:"monospace", fontWeight:700 }}>{save}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}

// ── Referral Program ──────────────────────────────────────────────
function TR1({ n, total }) {
  const tiers = [
    { range:"Up to $7,500", label:"Senior Leadership & Specialized Roles", color:TEAL, glow:true },
    { range:"$3,500", label:"Experienced & Manager-Level Roles", color:"#44ADDE", glow:false },
    { range:"$1,000", label:"Entry-Level Positions", color:"rgba(255,255,255,0.5)", glow:false },
  ];
  const bullets = [
    { text:"Great teams are built through great networks. You know ProphetX best — refer people who belong here." },
    { text:"Know someone who'd be a strong fit? Send their resume or LinkedIn to the hiring team via Slack or email." },
    { text:"If your referral is hired, you may be eligible for a referral bonus." },
  ];
  return (
    <Shell>
      <div style={{ position:"absolute", top:-80, right:-60, width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,200,150,0.08) 0%,transparent 65%)" }} />
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, padding:"52px 40px 24px", gap:32 }}>
        <div style={{ width:"44%", display:"flex", flexDirection:"column", justifyContent:"center", gap:0 }}>
          <Tag label="People Operations — Referral Program" />
          <h2 style={{ fontSize:22, fontWeight:800, color:"white", margin:"0 0 6px", lineHeight:1.15, letterSpacing:"-0.03em" }}>Introducing the<br/><span style={{ color:TEAL }}>Employee Referral Program.</span></h2>
          <div style={{ width:36, height:2, background:"linear-gradient(90deg,#1DC29A,#00A7AF)", margin:"14px 0 18px" }} />
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {bullets.map((b, i) => (
              <div key={i} style={{ display:"flex", gap:10, alignItems:"flex-start", padding:"10px 12px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderLeft:"2px solid rgba(0,200,150,"+(i===0?"0.6":"0.25")+")", borderRadius:4 }}>
                <span style={{ color:TEAL, fontSize:7, marginTop:3, flexShrink:0 }}>◆</span>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.72)", lineHeight:1.65 }}>{b.text}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop:16, padding:"10px 14px", background:"rgba(255,255,255,0.02)", border:"1px dashed rgba(0,200,150,0.2)", borderRadius:4 }}>
            <div style={{ fontSize:9, color:"rgba(255,255,255,0.35)", lineHeight:1.65, fontStyle:"italic" }}>Full policy, eligibility guidelines, and program details will be available in the <span style={{ color:TEAL, fontStyle:"normal", fontWeight:600 }}>ProphetX Playbook</span> following this meeting.</div>
          </div>
        </div>
        <div style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"center", gap:12 }}>
          <div style={{ fontSize:9, letterSpacing:"0.18em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:2 }}>Referral Bonus Tiers</div>
          {tiers.map(({ range, label, color, glow }, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:16, padding:"18px 20px", background:i===0?"linear-gradient(135deg,rgba(29,194,154,0.1),rgba(0,167,175,0.06))":"rgba(255,255,255,0.03)", border:"1px solid "+color+(i===0?"55":"22"), borderLeft:"3px solid "+color, borderRadius:5 }}>
              <div style={{ minWidth:90 }}>
                <div style={{ fontSize:i===0?26:22, fontWeight:800, color, fontFamily:"monospace", letterSpacing:"-0.03em", lineHeight:1, ...(glow?{textShadow:"0 0 20px "+color+"66"}:{}) }}>{range}</div>
              </div>
              <div style={{ width:1, height:32, background:"rgba(255,255,255,0.07)", flexShrink:0 }} />
              <div style={{ fontSize:11, color:i===0?"rgba(255,255,255,0.85)":"rgba(255,255,255,0.5)", fontWeight:i===0?600:400, lineHeight:1.4 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

// ── Travel & Expense ──────────────────────────────────────────────
function TR2({ n, total }) {
  return (
    <Shell>
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, flexDirection:"column", padding:"52px 36px 22px", gap:12 }}>
        <div>
          <Tag label="People Operations — Travel & Expense" />
          <h2 style={{ fontSize:22, fontWeight:800, color:"white", margin:"0 0 4px", letterSpacing:"-0.02em" }}>Travel & Expense Program.</h2>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.35)", fontStyle:"italic" }}>What's covered, how to get approved, and when you get paid back</div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
          {[{label:"Allowed Expenses",color:TEAL},{label:"Approval Process",color:"#44ADDE"},{label:"Reimbursement Timeline",color:"rgba(255,255,255,0.4)"}].map(({ label, color }) => (
            <div key={label} style={{ padding:"14px 16px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", borderTop:"2px solid "+color, borderRadius:4 }}>
              <div style={{ fontSize:9, fontWeight:700, color, letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"monospace", marginBottom:10 }}>{label}</div>
              <div style={{ height:80, border:"1px solid rgba(255,255,255,0.12)", borderRadius:4, display:"flex", alignItems:"center", justifyContent:"center", background:"rgba(255,255,255,0.02)" }}>
                <span style={{ fontSize:9, letterSpacing:"0.12em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace" }}>Insert details</span>
              </div>
            </div>
          ))}
        </div>
        <div>
          <div style={{ fontSize:9, letterSpacing:"0.14em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:8 }}>Reimbursement Flow</div>
          <div style={{ display:"flex", alignItems:"center" }}>
            {["Employee Submits","Manager Approves","Finance Reviews","Reimbursement Issued"].map((step,i,arr) => (
              <div key={step} style={{ display:"flex", alignItems:"center", flex:1 }}>
                <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:5 }}>
                  <div style={{ width:32, height:32, borderRadius:"50%", background:"linear-gradient(135deg,#1DC29A,#00A7AF)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:700, color:"white" }}>{i+1}</div>
                  <div style={{ fontSize:9, color:"rgba(255,255,255,0.5)", textAlign:"center", lineHeight:1.3 }}>{step}</div>
                </div>
                {i<arr.length-1 && <div style={{ width:24, height:1, background:"rgba(0,200,150,0.3)", flexShrink:0 }} />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}

// ── ProphetX Playbook ─────────────────────────────────────────────
function TR3({ n, total }) {
  const bullets = [
    "Our internal guide designed to support employees in their day-to-day work.",
    "A single source of truth for company policies, expectations, and resources.",
    "Will continue to evolve as our team, processes, and communication channels grow.",
    "Explore the guide and use it as a reference — it's built for you.",
    "Suggestions always welcome — reach out to People Operations with feedback.",
  ];
  return (
    <Shell>
      <div style={{ position:"absolute", top:-80, right:-80, width:420, height:420, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,200,150,0.08) 0%,transparent 65%)" }} />
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, padding:"52px 40px 28px", gap:32 }}>
        <div style={{ width:"42%", display:"flex", flexDirection:"column", justifyContent:"center" }}>
          <Tag label="People Operations — Resource Hub" />
          <h2 style={{ fontSize:26, fontWeight:800, color:"white", margin:"0 0 6px", lineHeight:1.15, letterSpacing:"-0.03em" }}>Introducing the<br/><span style={{ color:TEAL }}>ProphetX Playbook.</span></h2>
          <div style={{ width:36, height:2, background:"linear-gradient(90deg,#1DC29A,#00A7AF)", margin:"14px 0 18px" }} />
          <p style={{ fontSize:11, color:"rgba(255,255,255,0.45)", lineHeight:1.75, margin:"0 0 20px" }}>Your go-to internal hub — live now and built to grow with us.</p>
          <div style={{ position:"relative", borderRadius:6, overflow:"hidden", border:"1px solid rgba(0,200,150,0.35)", boxShadow:"0 8px 32px rgba(0,0,0,0.5)" }}>
            <div style={{ background:"#16161A", padding:"6px 10px", display:"flex", alignItems:"center", gap:6, borderBottom:"1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ display:"flex", gap:4 }}>
                {[0,1,2].map(i=><div key={i} style={{ width:7, height:7, borderRadius:"50%", background:"rgba(255,255,255,0.12)" }} />)}
              </div>
              <div style={{ flex:1, background:"rgba(255,255,255,0.05)", borderRadius:3, padding:"2px 8px", fontSize:7, fontFamily:"monospace", color:"rgba(255,255,255,0.25)", textAlign:"center" }}>preview--prophetx-playbook.lovable.app</div>
            </div>
            <div style={{ background:"#0d1f1a", padding:"18px 20px 16px", position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(0,200,150,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,200,150,0.04) 1px,transparent 1px)", backgroundSize:"28px 28px" }} />
              <div style={{ position:"relative", display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14, zIndex:1 }}>
                <div style={{ fontSize:10, fontWeight:800, color:"white", letterSpacing:"0.05em" }}>PROPHET<span style={{ color:TEAL }}>X</span></div>
                <div style={{ display:"flex", gap:12 }}>
                  {["PLAYBOOK","BENEFITS & TIME OFF","ONBOARDING & GROWTH","RESOURCES"].map((item,i)=>(
                    <div key={item} style={{ fontSize:6, fontWeight:600, color:i===0?TEAL:"rgba(255,255,255,0.4)", letterSpacing:"0.08em" }}>{item}</div>
                  ))}
                </div>
              </div>
              <div style={{ position:"relative", textAlign:"center", zIndex:1, padding:"8px 0 12px" }}>
                <div style={{ fontSize:6.5, letterSpacing:"0.2em", color:"rgba(0,200,150,0.6)", marginBottom:6, fontFamily:"monospace" }}>THE PROPHETX PLAYBOOK</div>
                <div style={{ fontSize:18, fontWeight:900, color:"white", lineHeight:1.1, letterSpacing:"-0.02em" }}>HOW WE WORK,<br/>BUILD, <span style={{ color:TEAL }}>AND MOVE<br/>FORWARD</span><br/>TOGETHER.</div>
                <div style={{ fontSize:7, color:"rgba(255,255,255,0.45)", margin:"8px auto 10px", lineHeight:1.6, maxWidth:220 }}>Our shared guide to how we work at ProphetX, bringing together the policies, resources, and team practices that support you.</div>
                <div style={{ display:"inline-block", background:TEAL, color:"#09090B", fontSize:7, fontWeight:800, letterSpacing:"0.12em", padding:"5px 14px", borderRadius:2 }}>EXPLORE THE PLAYBOOK →</div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"center", gap:9 }}>
          <div style={{ fontSize:9, letterSpacing:"0.14em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:2 }}>What's Inside</div>
          {bullets.map((b, i) => (
            <div key={i} style={{ display:"flex", gap:12, alignItems:"flex-start", padding:"11px 14px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderLeft:"2px solid "+(i===0?TEAL:"rgba(0,200,150,0.3)"), borderRadius:4 }}>
              <div style={{ width:18, height:18, borderRadius:3, background:"rgba(0,200,150,0.1)", border:"1px solid rgba(0,200,150,0.25)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:8, fontWeight:700, color:TEAL, flexShrink:0, marginTop:1 }}>{String(i+1).padStart(2,"0")}</div>
              <div style={{ fontSize:10.5, color:"rgba(255,255,255,0.75)", lineHeight:1.6 }}>{b}</div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

// ── Flex Time & PTO ───────────────────────────────────────────────
function TR4({ n, total }) {
  return (
    <Shell>
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, flexDirection:"column", padding:"52px 36px 22px", gap:12 }}>
        <div>
          <Tag label="People Operations — Flex Time & PTO" />
          <h2 style={{ fontSize:22, fontWeight:800, color:"white", margin:"0 0 4px", letterSpacing:"-0.02em" }}>Flex Time & PTO.</h2>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.35)", fontStyle:"italic" }}>Our approach to flexibility — and what we ask in return</div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, flex:1 }}>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            <div style={{ padding:"14px 16px", background:"linear-gradient(135deg,rgba(29,194,154,0.08),rgba(0,167,175,0.05))", border:"1px solid rgba(0,200,150,0.2)", borderLeft:"3px solid #00C896", borderRadius:4 }}>
              <div style={{ height:52, border:"1px solid rgba(255,255,255,0.12)", borderRadius:4, display:"flex", alignItems:"center", justifyContent:"center", background:"rgba(255,255,255,0.02)" }}>
                <span style={{ fontSize:9, color:"rgba(255,255,255,0.25)", fontFamily:"monospace" }}>Insert flexibility philosophy</span>
              </div>
            </div>
            <div style={{ height:44, border:"1px solid rgba(255,255,255,0.12)", borderRadius:4, display:"flex", alignItems:"center", justifyContent:"center", background:"rgba(255,255,255,0.02)" }}>
              <span style={{ fontSize:9, color:"rgba(255,255,255,0.25)", fontFamily:"monospace" }}>Insert PTO policy</span>
            </div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {[["🏖","PTO"],["🕐","Flex Hours"],["🏠","Remote Work"],["🤒","Sick Leave"],["👶","Parental Leave"]].map(([icon,label]) => (
              <div key={label} style={{ display:"flex", gap:10, padding:"9px 12px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:4, alignItems:"center" }}>
                <div style={{ fontSize:14, flexShrink:0 }}>{icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:9, fontWeight:600, color:"white", marginBottom:3 }}>{label}</div>
                  <div style={{ height:14, border:"1px solid rgba(255,255,255,0.1)", borderRadius:3, background:"rgba(255,255,255,0.02)" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}

// ── Onboarding ────────────────────────────────────────────────────
function TR5({ n, total }) {
  const phases = [{label:"Day 1",items:["Systems access","Team introductions","Culture walkthrough"]},{label:"Week 1",items:["Role deep-dive","Tool training","First deliverable"]},{label:"Month 1",items:["Project ownership","Performance baseline","30-day check-in"]},{label:"Month 3",items:["Full ramp achieved","OKR alignment","90-day review"]}];
  return (
    <Shell>
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, flexDirection:"column", padding:"52px 36px 22px", gap:12 }}>
        <div>
          <Tag label="People Operations — Onboarding" />
          <h2 style={{ fontSize:22, fontWeight:800, color:"white", margin:"0 0 4px", letterSpacing:"-0.02em" }}>Onboarding Improvements.</h2>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.35)", fontStyle:"italic" }}>How we're making the first 90 days better for every new hire</div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, flex:1 }}>
          {phases.map(({ label, items }, i) => (
            <div key={label} style={{ display:"flex", flexDirection:"column", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", borderTop:"2px solid "+TEAL, borderRadius:4, overflow:"hidden" }}>
              <div style={{ padding:"10px 12px", borderBottom:"1px solid rgba(255,255,255,0.07)", display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ width:20, height:20, borderRadius:"50%", background:"linear-gradient(135deg,#1DC29A,#00A7AF)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:8, fontWeight:700, color:"white", flexShrink:0 }}>{i+1}</div>
                <div style={{ fontSize:11, fontWeight:700, color:TEAL }}>{label}</div>
              </div>
              <div style={{ padding:"10px 12px", display:"flex", flexDirection:"column", gap:6, flex:1 }}>
                {items.map(item => (
                  <div key={item} style={{ padding:"6px 8px", background:"rgba(255,255,255,0.03)", border:"1px dashed rgba(255,255,255,0.1)", borderRadius:3 }}>
                    <div style={{ fontSize:8, color:"rgba(255,255,255,0.3)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:3 }}>{item}</div>
                    <div style={{ height:14, border:"1px solid rgba(255,255,255,0.08)", borderRadius:3, background:"rgba(255,255,255,0.02)" }} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

function SQ1Review({ n, total }) {
  return (
    <Shell>
      <div style={{ position:"absolute", top:-80, right:-60, width:380, height:380, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,200,150,0.07) 0%,transparent 65%)" }} />
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, padding:"52px 40px 22px", gap:24 }}>
        <div style={{ width:"36%", display:"flex", flexDirection:"column", justifyContent:"center", gap:14 }}>
          <div>
            <Tag label="People Operations — Performance" />
            <h2 style={{ fontSize:22, fontWeight:800, color:"white", margin:"0 0 0px", lineHeight:1.15, letterSpacing:"-0.03em" }}>Q1 Performance<br/><span style={{ color:TEAL }}>Review Cycle.</span></h2>
          </div>
          <div style={{ padding:"14px 16px", background:"linear-gradient(135deg,rgba(29,194,154,0.08),rgba(0,167,175,0.05))", border:"1px solid rgba(0,200,150,0.3)", borderRadius:5 }}>
            <div style={{ fontSize:8, letterSpacing:"0.16em", color:TEAL, textTransform:"uppercase", fontFamily:"monospace", marginBottom:10 }}>Review Window</div>
            <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
              {[["Opens","Friday, March 13"],["Due","Friday, March 27"],["Invite via","Gusto"]].map(([key, val]) => (
                <div key={key} style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontSize:8.5, color:"rgba(255,255,255,0.4)", fontFamily:"monospace", textTransform:"uppercase", letterSpacing:"0.08em" }}>{key}</span>
                  <span style={{ fontSize:10, color:"white", fontWeight:600 }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ padding:"12px 14px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:4 }}>
            <div style={{ fontSize:8, letterSpacing:"0.16em", color:"rgba(255,255,255,0.3)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:8 }}>Support</div>
            {["People Ops will host virtual office hours during the review period.","Employees can schedule 1:1 time for additional support."].map((s,i) => (
              <div key={i} style={{ display:"flex", gap:7, alignItems:"flex-start", marginBottom:i===0?6:0 }}>
                <div style={{ width:5, height:5, borderRadius:"50%", background:"rgba(0,200,150,0.5)", flexShrink:0, marginTop:4 }} />
                <div style={{ fontSize:9.5, color:"rgba(255,255,255,0.55)", lineHeight:1.55 }}>{s}</div>
              </div>
            ))}
          </div>
          <div style={{ padding:"8px 12px", background:"rgba(255,255,255,0.02)", border:"1px dashed rgba(0,200,150,0.2)", borderRadius:4 }}>
            <div style={{ fontSize:8.5, color:"rgba(255,255,255,0.32)", fontStyle:"italic", lineHeight:1.6 }}>Additional details and guidance available in the <span style={{ color:TEAL, fontStyle:"normal", fontWeight:600 }}>ProphetX Playbook.</span></div>
          </div>
        </div>
        <div style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"center", gap:16 }}>
          <div>
            <div style={{ fontSize:8, letterSpacing:"0.16em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:10 }}>What to Expect</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
              {[["01","Self-Evaluation","Your own reflection on goals, output, and growth."],["02","Manager Evaluation","Direct assessment from your reporting manager."],["03","360 Feedback","Input from peers and cross-functional teammates."]].map(([num,title,desc]) => (
                <div key={num} style={{ padding:"14px 16px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", borderTop:"2px solid "+TEAL, borderRadius:4 }}>
                  <div style={{ fontSize:8, color:"rgba(0,200,150,0.45)", fontFamily:"monospace", letterSpacing:"0.1em", marginBottom:8 }}>{num}</div>
                  <div style={{ fontSize:11, fontWeight:700, color:"white", marginBottom:6, lineHeight:1.3 }}>{title}</div>
                  <div style={{ fontSize:9, color:"rgba(255,255,255,0.4)", lineHeight:1.55 }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize:8, letterSpacing:"0.16em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:10 }}>Quarterly Review Schedule</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:10 }}>
              {[["Mar","Q1 Review",true],["Jun","Q2 Review",false],["Sep","Q3 Review",false],["Dec","Q4 + Full Year",false]].map(([month, label, active]) => (
                <div key={month} style={{ padding:"14px 16px", background:active?"linear-gradient(135deg,rgba(29,194,154,0.12),rgba(0,167,175,0.07))":"rgba(255,255,255,0.03)", border:active?"1px solid rgba(0,200,150,0.4)":"1px solid rgba(255,255,255,0.06)", borderRadius:4, textAlign:"center" }}>
                  <div style={{ fontSize:22, fontWeight:800, color:active?TEAL:"rgba(255,255,255,0.2)", fontFamily:"monospace", letterSpacing:"-0.02em", lineHeight:1 }}>{month}</div>
                  <div style={{ fontSize:9, color:active?"rgba(255,255,255,0.8)":"rgba(255,255,255,0.35)", marginTop:6, fontWeight:active?600:400, lineHeight:1.4 }}>{label}</div>
                  {active && <div style={{ width:20, height:2, background:TEAL, borderRadius:1, margin:"8px auto 0" }} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
function S05({ n, total }) {
  const rows = [["Hours","9–5 Mindset","60–80 Hour Week Mindset","—"],["Ownership","Task Completion","Full Accountability","—"],["Scope","My Role Only","Cross-Functional Reach","—"],["Decision-Making","Wait for Direction","Default to Action","—"],["Quality Bar","Adequate","Exceptional","—"]];
  return (
    <Shell>
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, flexDirection:"column", padding:"50px 48px 24px", gap:12 }}>
        <div><Tag label="Expectations" /><h2 style={{ fontSize:26, fontWeight:800, color:"white", margin:0, letterSpacing:"-0.03em" }}>The Bar Has Moved.</h2></div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1.4fr 1.4fr 0.9fr", border:"1px solid rgba(255,255,255,0.07)", borderRadius:"4px 4px 0 0", overflow:"hidden" }}>
          {[{label:"Dimension",color:"rgba(255,255,255,0.25)",bg:"rgba(255,255,255,0.04)"},{label:"Yesterday's Acceptable Standards",color:"rgba(255,255,255,0.35)",bg:"rgba(255,255,255,0.04)"},{label:"Today's Acceptable Standards",color:TEAL,bg:"rgba(0,200,150,0.06)"},{label:"Tomorrow",color:"rgba(255,255,255,0.18)",bg:"rgba(255,255,255,0.02)"}].map(({ label,color,bg })=>(
            <div key={label} style={{ padding:"9px 14px", background:bg, borderRight:"1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ fontSize:8, letterSpacing:"0.12em", color, textTransform:"uppercase", fontFamily:"monospace", lineHeight:1.4 }}>{label}</div>
            </div>
          ))}
        </div>
        <div style={{ border:"1px solid rgba(255,255,255,0.07)", borderTop:"none", borderRadius:"0 0 4px 4px", overflow:"hidden" }}>
          {rows.map(([dim,yesterday,today,tomorrow],i)=>(
            <div key={dim} style={{ display:"grid", gridTemplateColumns:"1fr 1.4fr 1.4fr 0.9fr", borderBottom:i<rows.length-1?"1px solid rgba(255,255,255,0.05)":"none" }}>
              <div style={{ padding:"11px 14px", fontSize:9.5, color:"rgba(255,255,255,0.4)", fontFamily:"monospace", borderRight:"1px solid rgba(255,255,255,0.05)" }}>{dim}</div>
              <div style={{ padding:"11px 14px", fontSize:11, color:"rgba(255,255,255,0.28)", borderRight:"1px solid rgba(255,255,255,0.05)" }}>{yesterday}</div>
              <div style={{ padding:"11px 14px", fontSize:11, color:"rgba(255,255,255,0.9)", fontWeight:600, background:"rgba(0,200,150,0.04)", borderRight:"1px solid rgba(255,255,255,0.05)" }}>{today}</div>
              <div style={{ padding:"11px 14px", fontSize:11, color:"rgba(255,255,255,0.18)", fontStyle:"italic" }}>{tomorrow}</div>
            </div>
          ))}
        </div>
        <div style={{ padding:"14px 20px", background:"linear-gradient(135deg,rgba(29,194,154,0.1),rgba(0,167,175,0.06))", border:"1px solid rgba(0,200,150,0.35)", borderLeft:"4px solid #00C896", borderRadius:4 }}>
          <div style={{ fontSize:12, fontWeight:600, color:"rgba(255,255,255,0.7)", lineHeight:1.7 }}>Yesterday's standards are not today's, nor tomorrow's. <span style={{ color:"white", fontWeight:700 }}>The next 18 months are going to be the hardest we've ever worked</span> — it will be tough, but <span style={{ color:TEAL, fontWeight:700 }}>extremely rewarding.</span></div>
        </div>
      </div>
    </Shell>
  );
}

// ── Equity ────────────────────────────────────────────────────────
function S08({ n, total }) {
  return (
    <Shell>
      <div style={{ position:"absolute", top:0, right:0, width:350, height:350, background:"radial-gradient(circle,rgba(0,200,150,0.07) 0%,transparent 70%)" }} />
      <Header n={n} total={total} />
      <div style={{ display:"flex", flex:1, padding:"52px 48px 32px", gap:40 }}>
        <div style={{ width:"45%", display:"flex", flexDirection:"column", justifyContent:"center" }}>
          <Tag label="Equity" />
          <h2 style={{ fontSize:32, fontWeight:800, color:"white", margin:"0 0 16px", lineHeight:1.1, letterSpacing:"-0.03em" }}>Equity Performance<br/>Program.</h2>
          <div style={{ fontSize:40, fontWeight:800, color:TEAL, fontFamily:"monospace", letterSpacing:"-0.03em", lineHeight:1, margin:"12px 0 6px" }}>100,000 Shares</div>
          <div style={{ fontSize:13, color:"rgba(255,255,255,0.5)", marginBottom:24 }}>up for grabs the next 6 months</div>
          <div style={{ fontSize:14, color:"rgba(255,255,255,0.7)", lineHeight:1.75 }}>Distributed based on <span style={{ color:"white", fontWeight:600 }}>improvement against individual baselines</span> — not seniority, not tenure.</div>
        </div>
        <div style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"center", gap:16 }}>
          <div style={{ padding:"22px 24px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:5 }}>
            <div style={{ fontSize:10, letterSpacing:"0.14em", color:"rgba(255,255,255,0.3)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:10 }}>Eligibility</div>
            <div style={{ fontSize:14, color:"rgba(255,255,255,0.75)", lineHeight:1.75 }}>Open to all team members — unless you have been <span style={{ color:"white", fontWeight:600 }}>spoken to prior explicitly.</span></div>
          </div>
          <div style={{ padding:"22px 24px", background:"linear-gradient(135deg,rgba(29,194,154,0.1),rgba(0,167,175,0.06))", border:"1px solid rgba(0,200,150,0.35)", borderLeft:"4px solid #00C896", borderRadius:5 }}>
            <div style={{ fontSize:16, fontWeight:700, color:"white", lineHeight:1.6 }}>This is not a retention play.</div>
            <div style={{ fontSize:16, fontWeight:700, color:TEAL, lineHeight:1.6 }}>It is a recognition of the people building something worth owning.</div>
          </div>
          <div style={{ padding:"16px 20px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:5 }}>
            <div style={{ fontSize:10, letterSpacing:"0.14em", color:"rgba(255,255,255,0.3)", textTransform:"uppercase", fontFamily:"monospace", marginBottom:12 }}>Judgement Criteria</div>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {["Effort and Execution Blow Us Away.","Exceeding Expectations — Not Just Meeting Them. Consistently.","Making a Real Tangible Impact Inside AND Outside Your Role."].map((s,i)=>(
                <div key={i} style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
                  <div style={{ width:18, height:18, borderRadius:3, background:"rgba(0,200,150,0.12)", border:"1px solid rgba(0,200,150,0.3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:8, fontWeight:700, color:TEAL, flexShrink:0, marginTop:1 }}>{i+1}</div>
                  <div style={{ fontSize:12, color:"rgba(255,255,255,0.75)", lineHeight:1.6, fontWeight:500 }}>{s}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

// ── Closing ───────────────────────────────────────────────────────
function S09({ n, total }) {
  return (
    <Shell>
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:600, height:600, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,200,150,0.07) 0%,transparent 65%)" }} />
      <Header n={n} total={total} />
      <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", padding:"48px 56px", gap:0 }}>
        <BrandMark size={40} />
        <div style={{ width:36, height:1, background:"linear-gradient(90deg,#1DC29A,#00A7AF)", margin:"22px 0" }} />
        <h2 style={{ fontSize:32, fontWeight:800, color:"white", textAlign:"center", margin:"0 0 28px", letterSpacing:"-0.03em", lineHeight:1.15 }}>The Work Begins Now.</h2>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:12, width:"100%", marginBottom:28 }}>
          {["Scaled Team","Clear Brand","Defined Expectations","Real Opportunity"].map(p=>(
            <div key={p} style={{ padding:"18px 16px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(0,200,150,0.2)", borderTop:"2px solid "+TEAL, borderRadius:4, textAlign:"center" }}>
              <div style={{ fontSize:14, fontWeight:700, color:"white", lineHeight:1.3 }}>{p}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center" }}>
          <div style={{ fontSize:26, fontWeight:800, color:TEAL, letterSpacing:"-0.02em", lineHeight:1.2 }}>The Only Variable</div>
          <div style={{ fontSize:26, fontWeight:800, color:"white", letterSpacing:"-0.02em", lineHeight:1.2 }}>is Execution.</div>
        </div>
      </div>
    </Shell>
  );
}

// ── SLIDES ────────────────────────────────────────────────────────
const SLIDES = [
  { label:"Cover",                        el: <S00 /> },
  { label:"We've Scaled",                 el: <S01 n="01" total={T} /> },
  { label:"Team Overview",                el: <S02 n="02" total={T} /> },
  { label:"Engineering Team",             el: <S02B n="03" total={T} /> },
  { label:"Product & Design",             el: <S02D n="04" total={T} /> },
  { label:"Marketing",                    el: <S02E n="05" total={T} /> },
  { label:"Operations",                   el: <S02F n="06" total={T} /> },
  { label:"Leadership",                   el: <S02G n="07" total={T} /> },
  { label:"Brand — F1 of Sports Markets", el: <S03A n="08" total={T} /> },
  { label:"Brand — Voice & Type",         el: <S03B n="09" total={T} /> },
  { label:"Brand Positioning Map",        el: <S03C n="10" total={T} /> },
  { label:"The Opportunity",              el: <S04A n="11" total={T} /> },
  { label:"Opportunity — Competitive",    el: <S04Bx n="12" total={T} /> },
  { label:"Competitive Landscape",        el: <TD4 n="13" total={T} /> },
  { label:"B2B Distribution Strategy",    el: <S03D n="14" total={T} /> },
  { label:"B2B Partner Pipeline",         el: <S04B n="15" total={T} /> },
  { label:"Where We Are Now",             el: <TD1 n="16" total={T} /> },
  { label:"Where We Are Now (Rev)",       el: <TD1B n="17" total={T} /> },
  { label:"Company Goals",                el: <S07 n="18" total={T} /> },
  { label:"AI Table Stakes",              el: <S06 n="19" total={T} /> },
  { label:"ProphetX Playbook",            el: <TR3 n="20" total={T} /> },
  { label:"Referral Program",             el: <TR1 n="21" total={T} /> },
  { label:"Q1 Performance Review",        el: <SQ1Review n="23" total={T} /> },
  { label:"New Expectations",             el: <S05 n="25" total={T} /> },
  { label:"Equity Performance Program",   el: <S08 n="26" total={T} /> },
  { label:"Closing",                      el: <S09 n="27" total={T} /> },
];

export default function App() {
  const [cur, setCur] = useState(0);
  const handleKey = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") setCur(c => Math.min(SLIDES.length-1, c+1));
    if (e.key === "ArrowLeft"  || e.key === "ArrowUp")   setCur(c => Math.max(0, c-1));
  };
  return (
    <div onKeyDown={handleKey} tabIndex={0} style={{ outline:"none", minHeight:"100vh", background:"#060e18", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:24, fontFamily:"'Inter','Helvetica Neue',sans-serif" }}>
      <div style={{ width:"100%", maxWidth:900, boxShadow:"0 32px 80px rgba(0,0,0,0.7)", borderRadius:6, overflow:"hidden" }}>
        {SLIDES[cur].el}
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:18, marginTop:18 }}>
        <button onClick={()=>setCur(c=>Math.max(0,c-1))} disabled={cur===0} style={{ width:34, height:34, borderRadius:"50%", border:"1px solid rgba(0,200,150,0.3)", background:"transparent", color:cur===0?"rgba(255,255,255,0.15)":"#00C896", cursor:cur===0?"default":"pointer", fontSize:16 }}>‹</button>
        <div style={{ display:"flex", gap:4, flexWrap:"wrap", maxWidth:500, justifyContent:"center" }}>
          {SLIDES.map((_,i)=>(
            <button key={i} onClick={()=>setCur(i)} style={{ width:i===cur?22:6, height:6, borderRadius:3, border:"none", background:i===cur?"linear-gradient(90deg,#1DC29A,#00A7AF)":"rgba(255,255,255,0.15)", cursor:"pointer", padding:0, transition:"width 0.2s" }} />
          ))}
        </div>
        <button onClick={()=>setCur(c=>Math.min(SLIDES.length-1,c+1))} disabled={cur===SLIDES.length-1} style={{ width:34, height:34, borderRadius:"50%", border:"1px solid rgba(0,200,150,0.3)", background:"transparent", color:cur===SLIDES.length-1?"rgba(255,255,255,0.15)":"#00C896", cursor:cur===SLIDES.length-1?"default":"pointer", fontSize:16 }}>›</button>
      </div>
      <div style={{ marginTop:8, fontSize:10, letterSpacing:"0.14em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", fontFamily:"monospace" }}>
        {cur+1} / {SLIDES.length} — {SLIDES[cur].label}
      </div>
      <div style={{ display:"flex", gap:5, flexWrap:"wrap", justifyContent:"center", marginTop:12, maxWidth:900 }}>
        {SLIDES.map(({ label },i)=>(
          <button key={i} onClick={()=>setCur(i)} style={{ padding:"3px 9px", fontSize:8.5, letterSpacing:"0.07em", textTransform:"uppercase", fontFamily:"monospace", border:i===cur?"1px solid rgba(0,200,150,0.5)":"1px solid rgba(255,255,255,0.1)", borderRadius:3, background:i===cur?"rgba(0,200,150,0.1)":"transparent", color:i===cur?"#00C896":"rgba(255,255,255,0.3)", cursor:"pointer" }}>{label}</button>
        ))}
      </div>
    </div>
  );
}
