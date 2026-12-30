import React, { useEffect, useState } from "react";
import { supabase } from "./supabase.js";
import VantEducationPage from "./VantEducationPage.jsx";
import { EducationToolHub } from "./EducationToolHub.jsx";
import { StudyAssistantTool, NotesStudyGuideTool, StudyResourceTool } from "./education-tools.jsx";
import {
  Home, BookOpen, Sparkles, ClipboardCheck, CalendarDays, ChartNoAxesCombined,
  FolderOpen, Settings, Search, Bell, ChevronDown, ChevronLeft, Sun, Moon,
  LogOut, ArrowUpRight, GraduationCap, Layers, FileText, Clock3, Menu, X
} from "lucide-react";

const INTERNAL_QA_BYPASS = false;
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
*{box-sizing:border-box}button,input,textarea,select{font:inherit}button{transition:background .16s ease,border-color .16s ease,transform .16s ease,box-shadow .16s ease}button:focus-visible,input:focus-visible{outline:3px solid #A88AEF;outline-offset:2px}
.ve-scroll::-webkit-scrollbar{width:8px;height:8px}.ve-scroll::-webkit-scrollbar-thumb{background:#D9D1E8;border-radius:20px}
.ve-nav:hover{background:rgba(120,69,232,.09)!important}.ve-card{transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}.ve-card:hover{transform:translateY(-2px);box-shadow:0 12px 30px rgba(52,32,91,.07)}
@media(max-width:760px){.ve-sidebar{position:fixed!important;z-index:30;inset:0 auto 0 0;box-shadow:20px 0 60px rgba(25,15,45,.2);transform:translateX(-110%)}.ve-sidebar-open{transform:translateX(0)!important}.ve-mobile-menu{display:grid!important;place-items:center}.ve-top-search{display:none!important}.ve-mainpad{padding:20px!important}.ve-grid{grid-template-columns:1fr!important}.ve-feature-grid{grid-template-columns:1fr!important}}
`;
const L = { bg:"#F8F7FC", sidebarBg:"#FFFFFF", surface:"#F5F2FB", surfaceStrong:"#EEE8FA", surfaceCard:"#FFFFFF", border:"#EAE6F1", borderStrong:"#D7C9F1", text:"#252139", textMuted:"#777187", textFaint:"#9B96A8", inputBg:"#FFFFFF", accent:"#7845E8" };
const D = { bg:"#171421", sidebarBg:"#1D1929", surface:"#242033", surfaceStrong:"#302840", surfaceCard:"#211D2E", border:"#393247", borderStrong:"#57466F", text:"#F7F4FF", textMuted:"#B5AEC5", textFaint:"#8C849D", inputBg:"#211D2E", accent:"#A88AEF" };

function Auth({ theme }) {
  const [email,E]=useState(""),[password,P]=useState(""),[busy,B]=useState(false),[notice,Q]=useState("");
  async function go(e){e.preventDefault();B(true);Q("");try{const{error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;}catch(err){Q(err?.message||"Authentication failed. Please try again.");}finally{B(false);}}
  async function googleSignIn(){B(true);Q("");try{const{error}=await supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:window.location.origin}});if(error)throw error;}catch(err){Q(err?.message||"Google sign-in could not start. Please try again.");B(false);}}
  const field={width:"100%",padding:"13px 14px",border:"1px solid "+theme.border,borderRadius:12,background:theme.inputBg,color:theme.text};
  return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,background:theme.bg,color:theme.text,fontFamily:"Inter,sans-serif"}}>
    <section style={{width:"min(100%,440px)",background:theme.surfaceCard,border:"1px solid "+theme.border,borderRadius:24,padding:32,boxShadow:"0 24px 70px rgba(44,24,80,.08)"}}>
      <div style={{width:46,height:46,borderRadius:15,display:"grid",placeItems:"center",background:"#7845E8",color:"#fff",fontWeight:800,fontSize:22,marginBottom:22}}>V</div>
      <div style={{fontSize:11,fontWeight:800,letterSpacing:1.6,color:"#7845E8",marginBottom:8}}>YOUR PERSONAL LEARNING SPACE</div>
      <h1 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:32,lineHeight:1.2,letterSpacing:-1.2,margin:"0 0 10px"}}>Welcome to VANT Education</h1>
      <p style={{fontSize:14,color:theme.textMuted,lineHeight:1.7,margin:"0 0 24px"}}>Learn with clarity, build confidence, and make progress at your own pace.</p>
      <button type="button" onClick={googleSignIn} disabled={busy} style={{width:"100%",display:"flex",alignItems:"center",justifyContent:"center",gap:10,padding:13,border:"1px solid "+theme.border,borderRadius:12,background:theme.surfaceCard,color:theme.text,fontWeight:700,cursor:"pointer"}}><span style={{fontSize:18,color:"#4285F4",fontWeight:800}}>G</span>{busy?"Connecting…":"Continue with Google"}</button>
      <div style={{display:"flex",alignItems:"center",gap:12,margin:"18px 0",color:theme.textFaint,fontSize:11}}><span style={{height:1,flex:1,background:theme.border}}/><span>OR SIGN IN WITH EMAIL</span><span style={{height:1,flex:1,background:theme.border}}/></div>
      <form onSubmit={go} style={{display:"grid",gap:12}}><input type="email" required value={email} onChange={e=>E(e.target.value)} placeholder="Email address" style={field}/><input type="password" required minLength={6} value={password} onChange={e=>P(e.target.value)} placeholder="Password" style={field}/><button disabled={busy} style={{border:0,borderRadius:12,padding:14,background:"#7845E8",color:"#fff",fontWeight:750,cursor:"pointer"}}>{busy?"Please wait…":"Sign in"}</button></form>
      {notice&&<p role="status" style={{fontSize:12,color:"#C2414B",marginTop:12}}>{notice}</p>}
      <p style={{fontSize:12,color:theme.textMuted,lineHeight:1.6,margin:"18px 0 0"}}>New students can create an account with Google. Email registration is currently unavailable.</p>
    </section>
  </main>;
}
function Workspace({theme,isDark,user,selected,seed,setSeed,onBack,onOpen}) {
  if(selected==="study")return <StudyAssistantTool onBack={onBack} theme={theme} isDark={isDark} user={user}/>;
  if(selected==="notes")return <NotesStudyGuideTool onBack={onBack} onCreateFlashcards={(notes,topic)=>{setSeed({notes,topic});onOpen("practice");}} theme={theme} isDark={isDark} user={user}/>;
  return <StudyResourceTool key={selected} mode={selected} initialNotes={selected==="practice"?seed.notes:""} initialTopic={selected==="practice"?seed.topic:""} onBack={onBack} theme={theme} isDark={isDark} user={user}/>;
}
const NAV = [
  {group:"WORKSPACE",items:[["dashboard","Home",Home],["learning","My Learning",BookOpen],["tutor","AI Tutor",Sparkles],["assessments","Assessments",ClipboardCheck],["planner","Study Planner",CalendarDays],["progress","My Progress",ChartNoAxesCombined]]},
  {group:"YOUR SPACE",items:[["library","Education Library",FolderOpen],["tools","Learning Tools",Layers]]}
];
function Dashboard({theme,user,onNavigate,onOpenTool}) {
  const first=(user.email||"Student").split("@")[0].split(/[._-]/)[0];
  const name=first?first.charAt(0).toUpperCase()+first.slice(1):"there";
  const features=[
    {title:"AI Tutor",desc:"Explore concepts, ask questions, and learn step by step.",icon:Sparkles,tint:"#EEE7FF",color:"#7845E8",action:()=>onOpenTool("study"),tag:"YOUR LEARNING COMPANION"},
    {title:"Study materials",desc:"Turn your notes into clear summaries and study guides.",icon:BookOpen,tint:"#E7F4EE",color:"#27866B",action:()=>onOpenTool("notes"),tag:"LEARN WITH CLARITY"},
    {title:"Practice & recall",desc:"Strengthen understanding with flashcards and quizzes.",icon:Layers,tint:"#FFF0E4",color:"#C47738",action:()=>onOpenTool("practice"),tag:"BUILD CONFIDENCE"}
  ];
  const quick=[["My Learning","Organize subjects and materials",BookOpen,"learning"],["Study Planner","Keep deadlines and sessions in view",CalendarDays,"planner"],["My Progress","Review your learning journey",ChartNoAxesCombined,"progress"]];
  return <div className="ve-mainpad ve-scroll" style={{padding:"34px clamp(22px,4vw,54px)",maxWidth:1440,margin:"0 auto",color:theme.text}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:20,flexWrap:"wrap",marginBottom:28}}>
      <div><div style={{fontSize:11,fontWeight:800,letterSpacing:1.5,color:"#7845E8",marginBottom:9}}>YOUR LEARNING WORKSPACE</div><h1 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"clamp(27px,3vw,36px)",letterSpacing:-1.3,margin:"0 0 8px",fontWeight:750}}>Good to see you, {name} <span>✦</span></h1><p style={{color:theme.textMuted,fontSize:14,margin:0,lineHeight:1.65}}>What would you like to make progress on today?</p></div>
      <div style={{display:"flex",alignItems:"center",gap:8,padding:"9px 13px",border:"1px solid "+theme.border,borderRadius:12,background:theme.surfaceCard,fontSize:12,color:theme.textMuted}}><GraduationCap size={16} color="#7845E8"/> Your personal learning space</div>
    </div>
    <section style={{position:"relative",overflow:"hidden",borderRadius:24,padding:"clamp(22px,3.5vw,38px)",background:"linear-gradient(115deg,#39205F 0%,#6540A5 55%,#8B68D0 100%)",color:"#fff",marginBottom:26,boxShadow:"0 18px 42px rgba(91,57,150,.17)"}}>
      <div style={{position:"absolute",width:230,height:230,borderRadius:"50%",border:"1px solid rgba(255,255,255,.17)",right:-65,top:-110}}/><div style={{position:"absolute",width:155,height:155,borderRadius:"50%",border:"1px solid rgba(255,255,255,.15)",right:12,top:-70}}/>
      <div style={{position:"relative",maxWidth:620}}><div style={{fontSize:10,fontWeight:800,letterSpacing:1.7,opacity:.78,marginBottom:12}}>A LITTLE HELP GOES A LONG WAY</div><h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"clamp(23px,3vw,30px)",lineHeight:1.2,letterSpacing:-.8,margin:"0 0 10px"}}>Big questions start with one small step.</h2><p style={{fontSize:13.5,lineHeight:1.7,color:"rgba(255,255,255,.82)",margin:"0 0 20px",maxWidth:490}}>Talk through a difficult topic, get help organizing your notes, or create a practice set for your next class.</p><button onClick={()=>onOpenTool("study")} style={{display:"inline-flex",alignItems:"center",gap:9,border:0,borderRadius:11,padding:"12px 16px",background:"#fff",color:"#4B2C7D",fontWeight:750,fontSize:13,cursor:"pointer"}}>Open AI Tutor <ArrowUpRight size={16}/></button></div>
    </section>
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,marginBottom:14}}><div><h2 style={{fontSize:19,letterSpacing:-.4,margin:"0 0 4px"}}>Start learning</h2><p style={{fontSize:12.5,color:theme.textMuted,margin:0}}>Helpful tools for your next study session.</p></div><button onClick={()=>onNavigate("tools")} style={{border:0,background:"transparent",color:"#7845E8",fontSize:12.5,fontWeight:750,cursor:"pointer"}}>Explore all tools →</button></div>
    <div className="ve-feature-grid" style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:14,marginBottom:28}}>
      {features.map(f=><button key={f.title} className="ve-card" onClick={f.action} style={{textAlign:"left",border:"1px solid "+theme.border,borderRadius:18,padding:19,background:theme.surfaceCard,color:theme.text,cursor:"pointer",minHeight:178}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}><div style={{width:43,height:43,borderRadius:14,display:"grid",placeItems:"center",background:f.tint,color:f.color}}><f.icon size={21}/></div><ArrowUpRight size={17} color={theme.textFaint}/></div><div style={{fontSize:9.5,fontWeight:800,letterSpacing:1,color:f.color,marginBottom:6}}>{f.tag}</div><div style={{fontSize:16,fontWeight:750,marginBottom:6}}>{f.title}</div><div style={{fontSize:12.5,color:theme.textMuted,lineHeight:1.6}}>{f.desc}</div></button>)}
    </div>
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:13}}><h2 style={{fontSize:19,letterSpacing:-.4,margin:0}}>Your workspace</h2><span style={{fontSize:11,color:theme.textFaint}}>Pick up where you need</span></div>
    <div className="ve-grid" style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:12}}>
      {quick.map(([title,desc,Icon,id])=><button key={id} onClick={()=>onNavigate(id)} className="ve-card" style={{display:"flex",alignItems:"center",gap:12,textAlign:"left",padding:15,border:"1px solid "+theme.border,borderRadius:15,background:theme.surfaceCard,color:theme.text,cursor:"pointer"}}><div style={{width:39,height:39,flexShrink:0,display:"grid",placeItems:"center",borderRadius:12,background:theme.surface,color:"#7845E8"}}><Icon size={18}/></div><div style={{minWidth:0,flex:1}}><div style={{fontSize:13,fontWeight:750,marginBottom:3}}>{title}</div><div style={{fontSize:11,color:theme.textMuted,lineHeight:1.4}}>{desc}</div></div><ArrowUpRight size={15} color={theme.textFaint}/></button>)}
    </div>
  </div>;
}
function Shell({user,dark,setDark}) {
  const theme=dark?D:L,[page,setPage]=useState("dashboard"),[tool,setTool]=useState("hub"),[seed,setSeed]=useState({notes:"",topic:""}),[collapsed,setCollapsed]=useState(false),[mobileOpen,setMobileOpen]=useState(false);
  const open=id=>{setTool(id);setPage("tool");setMobileOpen(false);},back=()=>setTool("hub");
  const nav=id=>{setPage(id);setTool("hub");setMobileOpen(false);};
  const pageTitle={dashboard:"Home",learning:"My Learning",tutor:"AI Tutor",assessments:"Assessments",planner:"Study Planner",progress:"My Progress",library:"Education Library",tools:"Learning Tools",tool:"Learning Tools"}[page]||"Home";
  const activeNav=page==="tool"?"tools":page;
  const sideWidth=collapsed?76:252;
  const props={theme,isDark:dark,user};
  const content=page==="dashboard"?<Dashboard theme={theme} user={user} onNavigate={nav} onOpenTool={open}/>:page==="learning"||page==="library"?<VantEducationPage {...props} onGoToTools={()=>nav("tools")} onGoToEducation={()=>nav("library")} showEducationWidgets/>:page==="tool"?tool==="hub"?<EducationToolHub theme={theme} onSelect={open}/>:<Workspace {...props} selected={tool} seed={seed} setSeed={setSeed} onBack={back} onOpen={open}/>:page==="tools"?<EducationToolHub theme={theme} onSelect={open}/>:<div className="ve-mainpad" style={{padding:"38px clamp(22px,4vw,54px)",maxWidth:1000,color:theme.text}}><div style={{fontSize:11,fontWeight:800,letterSpacing:1.4,color:"#7845E8",marginBottom:9}}>VANT EDUCATION</div><h1 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:30,letterSpacing:-.8,margin:"0 0 9px"}}>{pageTitle}</h1><p style={{color:theme.textMuted,fontSize:14,lineHeight:1.7,maxWidth:560}}>This part of your learning workspace is ready for the next implementation stage. Your existing study library and learning tools are available now.</p><button onClick={()=>nav("tools")} style={{marginTop:12,border:0,borderRadius:11,padding:"12px 16px",background:"#7845E8",color:"#fff",fontWeight:700,cursor:"pointer"}}>Explore learning tools</button></div>;
  return <div style={{height:"100vh",minHeight:600,display:"flex",background:theme.bg,color:theme.text,fontFamily:"Inter, sans-serif",overflow:"hidden"}}>
    {mobileOpen&&<button aria-label="Close navigation overlay" onClick={()=>setMobileOpen(false)} style={{position:"fixed",inset:0,zIndex:25,border:0,background:"rgba(18,12,30,.35)"}}/>}
    <aside className={mobileOpen?"ve-sidebar ve-sidebar-open":"ve-sidebar"} style={{width:sideWidth,flexShrink:0,background:theme.sidebarBg,borderRight:"1px solid "+theme.border,display:"flex",flexDirection:"column",padding:collapsed?"22px 10px":"22px 14px",gap:20,transition:"width .2s ease", ...(mobileOpen?{transform:"translateX(0)"}:{})}}>
      <div style={{display:"flex",alignItems:"center",gap:10,padding:"1px 7px 17px",borderBottom:"1px solid "+theme.border,minHeight:48}}>
        <div style={{width:36,height:36,flexShrink:0,borderRadius:12,display:"grid",placeItems:"center",background:"#7845E8",color:"#fff",fontWeight:850,fontSize:19}}>V</div>
        {!collapsed&&<div style={{minWidth:0,flex:1}}><div style={{fontSize:14,fontWeight:850,letterSpacing:.5}}>VANT</div><div style={{fontSize:9.5,color:theme.textMuted,fontWeight:750,letterSpacing:1.2}}>EDUCATION</div></div>}
        <button aria-label={collapsed?"Expand sidebar":"Collapse sidebar"} onClick={()=>setCollapsed(v=>!v)} style={{border:0,background:"transparent",color:theme.textFaint,cursor:"pointer",padding:5}}>{collapsed?<ChevronDown size={16}/>:<ChevronLeft size={16}/>}</button>
      </div>
      {!collapsed&&<div style={{display:"flex",alignItems:"center",gap:9,padding:"9px 11px",border:"1px solid "+theme.border,borderRadius:11,background:theme.bg,color:theme.textMuted,fontSize:12}}><Search size={15}/><span style={{flex:1}}>Search workspace</span><span style={{fontSize:10,border:"1px solid "+theme.border,borderRadius:5,padding:"2px 5px"}}>⌘ K</span></div>}
      <nav style={{display:"grid",gap:17,overflowY:"auto"}}>
        {NAV.map(group=><div key={group.group}><div style={{fontSize:9.5,fontWeight:850,letterSpacing:1.3,color:theme.textFaint,padding:collapsed?"0 0 8px":"0 10px 8px",textAlign:collapsed?"center":"left"}}>{collapsed? "···":group.group}</div><div style={{display:"grid",gap:3}}>{group.items.map(([id,label,Icon])=>{const active=activeNav===id||(id==="learning"&&page==="library");return <button key={id} className="ve-nav" title={collapsed?label:undefined} onClick={()=>nav(id)} style={{display:"flex",alignItems:"center",justifyContent:collapsed?"center":"flex-start",gap:12,padding:collapsed?"12px 8px":"11px 12px",border:0,borderRadius:11,background:active?(dark?"rgba(168,138,239,.17)":"#F0EAFE"):"transparent",color:active?(dark?"#D4C2FF":"#6840B5"):theme.textMuted,cursor:"pointer",fontSize:12.5,fontWeight:active?750:550}}><Icon size={17}/>{!collapsed&&label}</button>})}</div></div>)}
      </nav>
      <div style={{marginTop:"auto",display:"grid",gap:8}}>
        <button onClick={()=>setDark(v=>!v)} title="Toggle appearance" style={{display:"flex",alignItems:"center",justifyContent:collapsed?"center":"flex-start",gap:11,padding:"10px 12px",border:"1px solid "+theme.border,borderRadius:11,background:"transparent",color:theme.textMuted,cursor:"pointer"}}>{dark?<Sun size={16}/>:<Moon size={16}/ >}{!collapsed&&<span style={{fontSize:12}}>Appearance</span>}</button>
        <div style={{borderTop:"1px solid "+theme.border,paddingTop:13,display:"flex",alignItems:"center",gap:9,paddingLeft:5,paddingRight:5}}>
          <div style={{width:31,height:31,flexShrink:0,borderRadius:99,background:"#EEE7FF",display:"grid",placeItems:"center",color:"#6840B5",fontWeight:800,fontSize:12}}>{(user.email||"S").slice(0,1).toUpperCase()}</div>
          {!collapsed&&<><span style={{minWidth:0,flex:1,fontSize:11.5,color:theme.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{user.email||"Student"}</span>{!user.is_anonymous&&<button aria-label="Sign out" onClick={()=>supabase.auth.signOut()} style={{border:0,background:"transparent",color:theme.textMuted,cursor:"pointer"}}><LogOut size={15}/></button>}</>}
        </div>
      </div>
    </aside>
    <main style={{minWidth:0,flex:1,height:"100%",display:"flex",flexDirection:"column",overflow:"hidden"}}>
      <header style={{height:66,flexShrink:0,display:"flex",alignItems:"center",gap:14,padding:"0 clamp(16px,3vw,34px)",background:theme.surfaceCard,borderBottom:"1px solid "+theme.border}}>
        <button aria-label="Open navigation" onClick={()=>setMobileOpen(true)} style={{display:"none",border:0,background:"transparent",color:theme.text}} className="ve-mobile-menu"><Menu size={20}/></button>
        <div style={{fontSize:13,fontWeight:750,flex:1}}>{pageTitle}</div>
        <div className="ve-top-search" style={{display:"flex",alignItems:"center",gap:8,padding:"9px 12px",width:230,border:"1px solid "+theme.border,borderRadius:10,color:theme.textFaint,fontSize:11.5}}><Search size={14}/> Search anything...</div>
        <button aria-label="Notifications" style={{width:36,height:36,border:"1px solid "+theme.border,borderRadius:11,background:theme.surfaceCard,color:theme.textMuted,display:"grid",placeItems:"center"}}><Bell size={16}/></button>
        <div style={{width:32,height:32,borderRadius:99,background:"#EEE7FF",color:"#6840B5",display:"grid",placeItems:"center",fontSize:12,fontWeight:800}}>{(user.email||"S").slice(0,1).toUpperCase()}</div>
      </header>
      <div className="ve-scroll" style={{flex:1,minHeight:0,overflowY:"auto"}}>{content}</div>
    </main>
  </div>;
}
export default function App(){
  const[session,setSession]=useState(null),[ready,setReady]=useState(false),[bootError,setBootError]=useState(""),[dark,setDark]=useState(false),theme=dark?D:L;
  useEffect(()=>{let active=true;const boot=async()=>{try{if(INTERNAL_QA_BYPASS){const{data,error}=await supabase.auth.signInAnonymously();if(error)throw error;if(active)setSession(data.session||null);}else{const{data,error}=await supabase.auth.getSession();if(error)throw error;if(active)setSession(data.session||null);}}catch(err){if(active)setBootError(err?.message||"Could not start the application.");}finally{if(active)setReady(true);}};boot();const{data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>{if(active){setSession(s);setReady(true);}});return()=>{active=false;subscription.unsubscribe();};},[]);
  if(!ready)return <div style={{height:"100vh",display:"grid",placeItems:"center",background:theme.bg,color:theme.text,fontFamily:"Inter,sans-serif"}}><style>{CSS}</style>Opening VANT Education…</div>;
  if(bootError)return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,background:theme.bg,color:theme.text}}><section style={{maxWidth:480,padding:28,border:"1px solid "+theme.border,borderRadius:18,background:theme.surfaceCard}}><h2>VANT Education couldn't start</h2><p style={{color:theme.textMuted,fontSize:13,lineHeight:1.6}}>{bootError}</p></section></main>;
  return <><style>{CSS}</style>{session?.user?<Shell user={{...session.user,id:session.user.id,isGuest:session.user.is_anonymous===true}} dark={dark} setDark={setDark}/>:<Auth theme={theme}/>}</>;
}
