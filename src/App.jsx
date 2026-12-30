import React, { useEffect, useState } from "react";
import { supabase } from "./supabase.js";
import VantEducationPage from "./VantEducationPage.jsx";
import { EducationToolHub } from "./EducationToolHub.jsx";
import { StudyAssistantTool, NotesStudyGuideTool, StudyResourceTool } from "./education-tools.jsx";
import {
  Home, BookOpen, Sparkles, ClipboardCheck, CalendarDays, TrendingUp,
  FolderOpen, Settings, Search, Bell, ChevronDown, ChevronLeft, Sun, Moon,
  LogOut, ArrowUpRight, GraduationCap, Layers, FileText, Clock3, Menu, X
} from "lucide-react";

const INTERNAL_QA_BYPASS = false;
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
*{box-sizing:border-box}button,input,textarea,select{font:inherit}button{transition:background .16s ease,border-color .16s ease,transform .16s ease,box-shadow .16s ease}button:focus-visible,input:focus-visible{outline:3px solid #A88AEF;outline-offset:2px}
.ve-scroll::-webkit-scrollbar{width:8px;height:8px}.ve-scroll::-webkit-scrollbar-thumb{background:#D9D1E8;border-radius:20px}
.ve-auth-scene{position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 14% 18%,rgba(184,157,244,.34),transparent 31%),radial-gradient(ellipse at 88% 82%,rgba(120,69,232,.20),transparent 34%),linear-gradient(135deg,#FBFAFE 0%,#F1EBFC 48%,#F8F6FD 100%)}.ve-auth-scene:before{content:"";position:absolute;width:560px;height:560px;border:1px solid rgba(120,69,232,.13);border-radius:50%;top:-300px;right:-140px;z-index:-1;box-shadow:0 0 0 42px rgba(120,69,232,.025),0 0 0 88px rgba(120,69,232,.02)}.ve-auth-scene:after{content:"";position:absolute;width:430px;height:430px;border:1px solid rgba(120,69,232,.12);border-radius:50%;bottom:-270px;left:-120px;z-index:-1;box-shadow:0 0 0 36px rgba(120,69,232,.025),0 0 0 74px rgba(120,69,232,.018)}.ve-auth-orb{position:absolute;border-radius:50%;filter:blur(1px);pointer-events:none;z-index:-1}.ve-auth-orb.one{width:190px;height:190px;right:17%;top:13%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.9),rgba(190,166,240,.25) 58%,rgba(120,69,232,.06))}.ve-auth-orb.two{width:120px;height:120px;left:17%;bottom:13%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.9),rgba(190,166,240,.25) 58%,rgba(120,69,232,.06))}.ve-auth-dots{position:absolute;right:8%;bottom:12%;width:130px;height:130px;opacity:.34;background-image:radial-gradient(#A88AEF 1.2px,transparent 1.2px);background-size:14px 14px;z-index:-1}.ve-nav:hover{background:rgba(120,69,232,.09)!important}.ve-card{transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}.ve-card:hover{transform:translateY(-2px);box-shadow:0 12px 30px rgba(52,32,91,.07)}
@media(max-width:760px){.ve-sidebar{position:fixed!important;z-index:30;inset:0 auto 0 0;box-shadow:20px 0 60px rgba(25,15,45,.2);transform:translateX(-110%)}.ve-sidebar-open{transform:translateX(0)!important}.ve-mobile-menu{display:grid!important;place-items:center}.ve-top-search{display:none!important}.ve-mainpad{padding:20px!important}.ve-grid{grid-template-columns:1fr!important}.ve-feature-grid{grid-template-columns:1fr!important}}
`;
const L = { bg:"#F8F7FC", sidebarBg:"#FFFFFF", surface:"#F5F2FB", surfaceStrong:"#EEE8FA", surfaceCard:"#FFFFFF", border:"#EAE6F1", borderStrong:"#D7C9F1", text:"#252139", textMuted:"#777187", textFaint:"#9B96A8", inputBg:"#FFFFFF", accent:"#7845E8" };
const D = { bg:"#171421", sidebarBg:"#1D1929", surface:"#242033", surfaceStrong:"#302840", surfaceCard:"#211D2E", border:"#393247", borderStrong:"#57466F", text:"#F7F4FF", textMuted:"#B5AEC5", textFaint:"#8C849D", inputBg:"#211D2E", accent:"#A88AEF" };

function Auth({ theme, initialMode="signin" }) {
 const [mode,setMode]=useState(initialMode),[email,E]=useState(""),[password,P]=useState(""),[busy,B]=useState(false),[notice,Q]=useState("");
 async function submit(e){e.preventDefault();B(true);Q("");try{if(mode==="signup"){const{data,error}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin+"/login"}});if(error)throw error;if(!data.session)Q("Check your email to confirm your account, then sign in.");}else{const{error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;}}catch(err){Q(err?.message||"Authentication failed. Please try again.");}finally{B(false);}}
 async function googleSignIn(){B(true);Q("");try{const{error}=await supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:window.location.origin+"/login"}});if(error)throw error;}catch(err){Q(err?.message||"Google sign-in could not start. Please try again.");B(false);}}
 const field={width:"100%",padding:"13px 14px",border:"1px solid "+theme.border,borderRadius:12,background:theme.inputBg,color:theme.text};
 return <main className="ve-auth-scene" style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:"42px 24px",background:theme.bg,color:theme.text,fontFamily:"Inter,sans-serif"}}><div className="ve-auth-orb one"/><div className="ve-auth-orb two"/><div className="ve-auth-dots"/><div style={{position:"absolute",top:"13%",left:"8%",fontSize:11,fontWeight:800,letterSpacing:2,color:"rgba(120,69,232,.36)",transform:"rotate(-12deg)"}}>LEARN · EXPLORE · GROW</div><div style={{position:"absolute",right:"9%",top:"24%",fontSize:28,color:"rgba(120,69,232,.22)"}}>✳</div><div style={{position:"absolute",left:"12%",bottom:"19%",fontSize:22,color:"rgba(120,69,232,.2)"}}>✦</div><section style={{position:"relative",zIndex:1,width:"min(100%,460px)",background:"rgba(255,255,255,.88)",backdropFilter:"blur(18px)",border:"1px solid rgba(255,255,255,.9)",borderRadius:26,padding:34,boxShadow:"0 28px 85px rgba(65,42,110,.13),0 4px 14px rgba(65,42,110,.05)"}}>
 <a href="/" style={{display:"inline-flex",alignItems:"center",gap:9,textDecoration:"none",color:theme.text,marginBottom:22}}><span style={{width:42,height:42,borderRadius:14,display:"grid",placeItems:"center",background:"#7845E8",color:"#fff",fontWeight:800,fontSize:21}}>V</span><strong>VANT <small style={{display:"block",fontSize:9,letterSpacing:1.2}}>EDUCATION</small></strong></a>
 <div style={{fontSize:11,fontWeight:800,letterSpacing:1.6,color:"#7845E8",marginBottom:8}}>YOUR PERSONAL LEARNING SPACE</div><h1 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:30,lineHeight:1.2,letterSpacing:-1.1,margin:"0 0 10px"}}>{mode==="signup"?"Create your VANT account":"Welcome back"}</h1><p style={{fontSize:14,color:theme.textMuted,lineHeight:1.7,margin:"0 0 22px"}}>{mode==="signup"?"Save your study materials, keep learning checkpoints, and make your progress personal.":"Sign in to continue your learning journey."}</p>
 <button type="button" onClick={googleSignIn} disabled={busy} style={{width:"100%",display:"flex",alignItems:"center",justifyContent:"center",gap:10,padding:13,border:"1px solid "+theme.border,borderRadius:12,background:theme.surfaceCard,color:theme.text,fontWeight:700,cursor:"pointer"}}><span style={{fontSize:18,color:"#4285F4",fontWeight:800}}>G</span>{busy?"Connecting…":"Continue with Google"}</button>
 <div style={{display:"flex",alignItems:"center",gap:12,margin:"18px 0",color:theme.textFaint,fontSize:11}}><span style={{height:1,flex:1,background:theme.border}}/><span>OR USE EMAIL</span><span style={{height:1,flex:1,background:theme.border}}/></div>
 <form onSubmit={submit} style={{display:"grid",gap:12}}><input type="email" required value={email} onChange={e=>E(e.target.value)} placeholder="Email address" style={field}/><input type="password" required minLength={6} value={password} onChange={e=>P(e.target.value)} placeholder="Password (at least 6 characters)" style={field}/><button disabled={busy} style={{border:0,borderRadius:12,padding:14,background:"#7845E8",color:"#fff",fontWeight:750,cursor:"pointer"}}>{busy?"Please wait…":mode==="signup"?"Create account":"Sign in"}</button></form>
 {notice&&<p role="status" style={{fontSize:12,color:mode==="signup"?"#27866B":"#C2414B",marginTop:12,lineHeight:1.6}}>{notice}</p>}<p style={{fontSize:12,color:theme.textMuted,lineHeight:1.6,margin:"18px 0 0",textAlign:"center"}}>{mode==="signup"?"Already have an account? ":"New to VANT Education? "}<button onClick={()=>{setMode(mode==="signup"?"signin":"signup");Q("");}} style={{border:0,padding:0,background:"transparent",color:"#7845E8",fontWeight:800,cursor:"pointer"}}>{mode==="signup"?"Sign in":"Create an account"}</button></p><p style={{textAlign:"center",margin:"17px 0 0"}}><a href="/explore" style={{fontSize:12,color:theme.textMuted}}>Continue exploring without an account</a></p>
 </section></main>;
}
function Workspace({theme,isDark,user,selected,seed,setSeed,onBack,onOpen}) {
  if(selected==="study")return <StudyAssistantTool onBack={onBack} theme={theme} isDark={isDark} user={user}/>;
  if(selected==="notes")return <NotesStudyGuideTool onBack={onBack} onCreateFlashcards={(notes,topic)=>{setSeed({notes,topic});onOpen("practice");}} theme={theme} isDark={isDark} user={user}/>;
  return <StudyResourceTool key={selected} mode={selected} initialNotes={selected==="practice"?seed.notes:""} initialTopic={selected==="practice"?seed.topic:""} onBack={onBack} theme={theme} isDark={isDark} user={user}/>;
}
const NAV = [
  {group:"WORKSPACE",items:[["dashboard","Home",Home],["learning","My Learning",BookOpen],["tutor","AI Tutor",Sparkles],["assessments","Assessments",ClipboardCheck],["planner","Study Planner",CalendarDays],["progress","My Progress",TrendingUp]]},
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
  const quick=[["My Learning","Organize subjects and materials",BookOpen,"learning"],["Study Planner","Keep deadlines and sessions in view",CalendarDays,"planner"],["My Progress","Review your learning journey",TrendingUp,"progress"]];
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
        {user.is_anonymous&&<button onClick={()=>window.location.href="/signup"} style={{border:0,borderRadius:10,padding:"9px 13px",background:"#7845E8",color:"#fff",fontWeight:750,fontSize:11.5,cursor:"pointer"}}>Create free account</button>}
        <button aria-label="Notifications" style={{width:36,height:36,border:"1px solid "+theme.border,borderRadius:11,background:theme.surfaceCard,color:theme.textMuted,display:"grid",placeItems:"center"}}><Bell size={16}/></button>
        <div style={{width:32,height:32,borderRadius:99,background:"#EEE7FF",color:"#6840B5",display:"grid",placeItems:"center",fontSize:12,fontWeight:800}}>{(user.email||"S").slice(0,1).toUpperCase()}</div>
      </header>
      <div className="ve-scroll" style={{flex:1,minHeight:0,overflowY:"auto"}}>{content}</div>
    </main>
  </div>;
}

function PublicLanding({onEnter,onExplore}) {
  const features=[
    {icon:Sparkles,title:"Your AI learning companion",desc:"Explore difficult concepts, ask questions, and work through explanations step by step.",tone:"#EEE7FF",color:"#7845E8"},
    {icon:BookOpen,title:"A workspace for learning",desc:"Keep subjects, notes, study materials, and useful resources organized in one place.",tone:"#E7F4EE",color:"#27866B"},
    {icon:ClipboardCheck,title:"Practice with purpose",desc:"Build confidence with study guides, flashcards, and practice activities.",tone:"#FFF0E4",color:"#C47738"},
    {icon:TrendingUp,title:"Make progress visible",desc:"Build consistent study habits and keep your learning goals in view.",tone:"#E8F0FF",color:"#4775C5"}
  ];
  return <div style={{minHeight:"100vh",background:"#FBFAFE",color:"#252139",fontFamily:"Inter,sans-serif"}}>
    <style>{CSS}</style>
    <header style={{height:76,display:"flex",alignItems:"center",justifyContent:"space-between",gap:18,padding:"0 clamp(20px,6vw,88px)",background:"rgba(255,255,255,.9)",borderBottom:"1px solid #EEEAF4",position:"sticky",top:0,zIndex:10,backdropFilter:"blur(14px)"}}>
      <a href="/" aria-label="VANT Education home" style={{display:"flex",alignItems:"center",gap:10,textDecoration:"none",color:"#252139"}}>
        <span style={{width:38,height:38,borderRadius:13,display:"grid",placeItems:"center",background:"#7845E8",color:"#fff",fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:850,fontSize:20}}>V</span>
        <span><strong style={{display:"block",fontSize:14,letterSpacing:.4}}>VANT</strong><small style={{display:"block",fontSize:9,letterSpacing:1.4,fontWeight:800,color:"#786A91"}}>EDUCATION</small></span>
      </a>
      <nav style={{display:"flex",alignItems:"center",gap:26,fontSize:12.5,fontWeight:650}}>
        <a className="ve-top-search" href="#features" style={{color:"#686176",textDecoration:"none"}}>Explore</a>
        <a className="ve-top-search" href="#how-it-works" style={{color:"#686176",textDecoration:"none"}}>How it works</a>
        <button onClick={()=>onEnter("signin")} style={{border:"1px solid #E6DDF4",background:"#fff",color:"#5D3A9B",borderRadius:11,padding:"10px 15px",fontWeight:750,cursor:"pointer"}}>Sign in</button>
        <button onClick={()=>onEnter("signup")} style={{border:0,background:"#7845E8",color:"#fff",borderRadius:11,padding:"11px 16px",fontWeight:750,cursor:"pointer"}}>Get started <ArrowUpRight size={14} style={{verticalAlign:"middle",marginLeft:4}}/></button>
      </nav>
    </header>
    <main>
      <section style={{position:"relative",overflow:"hidden",padding:"clamp(64px,9vw,112px) clamp(22px,8vw,120px) 76px",background:"radial-gradient(ellipse at 82% 18%,rgba(192,169,244,.34),transparent 32%),linear-gradient(135deg,#FBFAFE 0%,#F3EDFF 58%,#F9F7FD 100%)"}}>
        <div style={{maxWidth:1120,margin:"0 auto",display:"grid",gridTemplateColumns:"minmax(0,1.1fr) minmax(280px,.9fr)",gap:54,alignItems:"center"}}>
          <div>
            <div style={{display:"inline-flex",alignItems:"center",gap:8,padding:"7px 11px",border:"1px solid #E4D9F6",borderRadius:99,background:"rgba(255,255,255,.75)",color:"#7047B4",fontSize:10,fontWeight:850,letterSpacing:1.15,marginBottom:22}}><Sparkles size={13}/> A MORE PERSONAL WAY TO LEARN</div>
            <h1 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"clamp(40px,5.7vw,68px)",lineHeight:1.06,letterSpacing:-2.8,margin:"0 0 22px",fontWeight:800}}>Make learning <span style={{color:"#7845E8"}}>make sense.</span></h1>
            <p style={{fontSize:16,lineHeight:1.8,color:"#716B80",maxWidth:560,margin:"0 0 28px"}}>Meet a learning space that brings your AI tutor, study materials, and practice tools together—so you can understand more and move forward with confidence.</p>
            <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"center"}}>
              <button onClick={onExplore} style={{display:"inline-flex",alignItems:"center",gap:9,border:0,borderRadius:12,padding:"14px 19px",background:"#7845E8",color:"#fff",fontWeight:800,fontSize:13,cursor:"pointer",boxShadow:"0 10px 24px rgba(120,69,232,.2)"}}>Open VANT Education <ArrowUpRight size={16}/></button>
              <a href="#features" style={{fontSize:13,fontWeight:750,color:"#65469A",textDecoration:"none",padding:"13px 4px"}}>Discover what you can do ↓</a>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:9,marginTop:28,color:"#8B8498",fontSize:11}}><GraduationCap size={16} color="#8A6AC2"/> Designed with university students in mind</div>
          </div>
          <div style={{position:"relative",minHeight:350,display:"grid",placeItems:"center"}}>
            <div style={{position:"absolute",width:"min(100%,420px)",aspectRatio:"1",borderRadius:"50%",background:"linear-gradient(145deg,#E9DFFF,#F9F6FF)",border:"1px solid #E6DDF4"}}/>
            <div style={{position:"relative",width:"min(100%,390px)",background:"#fff",border:"1px solid #E9E3F2",borderRadius:22,padding:19,boxShadow:"0 28px 70px rgba(62,39,103,.13)",transform:"rotate(1.5deg)"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}><div style={{fontSize:12,fontWeight:850}}>Your learning space</div><div style={{width:27,height:27,borderRadius:9,background:"#EEE7FF",display:"grid",placeItems:"center",color:"#7845E8"}}><Sparkles size={14}/></div></div>
              <div style={{borderRadius:15,padding:17,background:"linear-gradient(120deg,#39205F,#815BC1)",color:"#fff",marginBottom:14}}><div style={{fontSize:9,letterSpacing:1.2,fontWeight:800,opacity:.75,marginBottom:8}}>AI LEARNING COMPANION</div><div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:20,fontWeight:800,lineHeight:1.25,marginBottom:7}}>Curiosity starts here.</div><div style={{fontSize:10.5,lineHeight:1.6,opacity:.82}}>Ask a question. Explore an idea. Understand it step by step.</div></div>
              <div style={{fontSize:11,fontWeight:800,marginBottom:10}}>Your learning toolkit</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
                {[[BookOpen,"Study guides","#EEE7FF","#7845E8"],[Layers,"Flashcards","#E7F4EE","#27866B"],[ClipboardCheck,"Practice","#FFF0E4","#C47738"],[CalendarDays,"Study planner","#E8F0FF","#4775C5"]].map(([Icon,label,bg,color])=><div key={label} style={{display:"flex",alignItems:"center",gap:8,padding:11,borderRadius:12,background:"#FBFAFD",border:"1px solid #F0EDF5"}}><span style={{width:28,height:28,borderRadius:9,background:bg,color,display:"grid",placeItems:"center"}}><Icon size={14}/></span><span style={{fontSize:10.5,fontWeight:750}}>{label}</span></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="features" style={{padding:"82px clamp(22px,8vw,120px)",background:"#fff"}}>
        <div style={{maxWidth:1120,margin:"0 auto"}}>
          <div style={{maxWidth:610,marginBottom:34}}><div style={{fontSize:10,fontWeight:850,letterSpacing:1.5,color:"#7845E8",marginBottom:12}}>ONE SPACE, MANY WAYS TO LEARN</div><h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"clamp(28px,4vw,42px)",letterSpacing:-1.5,lineHeight:1.15,margin:"0 0 13px"}}>Everything you need to keep learning moving.</h2><p style={{color:"#777187",fontSize:14,lineHeight:1.8,margin:0}}>Bring your study routine together with tools designed to support understanding, practice, and progress.</p></div>
          <div className="ve-feature-grid" style={{display:"grid",gridTemplateColumns:"repeat(4,minmax(0,1fr))",gap:14}}>
            {features.map(f=><article key={f.title} className="ve-card" style={{border:"1px solid #ECE8F2",borderRadius:18,padding:19,background:"#fff",minHeight:220}}><div style={{width:44,height:44,borderRadius:14,display:"grid",placeItems:"center",background:f.tone,color:f.color,marginBottom:22}}><f.icon size={21}/></div><h3 style={{fontSize:15,fontWeight:800,letterSpacing:-.3,margin:"0 0 9px"}}>{f.title}</h3><p style={{fontSize:12.5,lineHeight:1.7,color:"#777187",margin:0}}>{f.desc}</p></article>)}
          </div>
        </div>
      </section>
      <section id="how-it-works" style={{padding:"76px clamp(22px,8vw,120px)",background:"#F7F4FC"}}>
        <div style={{maxWidth:1120,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:50,alignItems:"center"}}>
          <div><div style={{fontSize:10,fontWeight:850,letterSpacing:1.5,color:"#7845E8",marginBottom:12}}>BUILT AROUND YOUR LEARNING</div><h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"clamp(28px,4vw,40px)",letterSpacing:-1.4,lineHeight:1.15,margin:"0 0 14px"}}>Understand first. Build confidence as you go.</h2><p style={{fontSize:14,lineHeight:1.8,color:"#777187",margin:0}}>VANT Education brings guidance and practical study tools into one approachable workspace. Use the tools that fit the way you learn, at your own pace.</p></div>
          <div style={{display:"grid",gap:12}}>{[["01","Ask and explore","Get help breaking down a topic or question."],["02","Organize your learning","Keep notes and study resources together."],["03","Practice and reflect","Use study activities to strengthen your understanding."]].map(([n,t,d])=><div key={n} style={{display:"flex",gap:15,alignItems:"flex-start",padding:17,border:"1px solid #EAE4F2",borderRadius:15,background:"#fff"}}><div style={{fontSize:12,fontWeight:850,color:"#7845E8",paddingTop:2}}>{n}</div><div><div style={{fontSize:13,fontWeight:800,marginBottom:4}}>{t}</div><div style={{fontSize:12,color:"#777187",lineHeight:1.6}}>{d}</div></div></div>)}</div>
        </div>
      </section>
      <section style={{padding:"76px 22px",background:"linear-gradient(115deg,#39205F,#7651B8)",color:"#fff",textAlign:"center"}}><div style={{maxWidth:660,margin:"0 auto"}}><div style={{fontSize:10,fontWeight:850,letterSpacing:1.5,opacity:.75,marginBottom:13}}>YOUR NEXT STEP STARTS HERE</div><h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"clamp(29px,4vw,42px)",lineHeight:1.15,letterSpacing:-1.2,margin:"0 0 14px"}}>Make space for better learning.</h2><p style={{fontSize:13.5,lineHeight:1.7,color:"rgba(255,255,255,.8)",margin:"0 0 23px"}}>Explore a more organized, supported way to study with VANT Education.</p><button onClick={()=>onEnter("signup")} style={{border:0,borderRadius:12,padding:"13px 19px",background:"#fff",color:"#4B2C7D",fontWeight:850,fontSize:13,cursor:"pointer"}}>Create your free account <ArrowUpRight size={15} style={{verticalAlign:"middle",marginLeft:5}}/></button></div></section>
    </main>
    <footer style={{padding:"25px clamp(22px,8vw,120px)",display:"flex",justifyContent:"space-between",gap:14,flexWrap:"wrap",background:"#fff",borderTop:"1px solid #EEEAF4",color:"#817A90",fontSize:11}}><span><strong style={{color:"#34234E"}}>VANT EDUCATION</strong> · Learn. Understand. Grow.</span><span>© {new Date().getFullYear()} VANT Technologies</span></footer>
    <style>{`@media(max-width:850px){.ve-feature-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}@media(max-width:680px){.ve-feature-grid{grid-template-columns:1fr!important}header nav{gap:9px!important}header{padding:0 16px!important}}`}</style>
  </div>;
}
export default function App(){
  const[session,setSession]=useState(null),[ready,setReady]=useState(false),[bootError,setBootError]=useState(""),[dark,setDark]=useState(false),theme=dark?D:L;
  useEffect(()=>{let active=true;const boot=async()=>{try{if(INTERNAL_QA_BYPASS){const{data,error}=await supabase.auth.signInAnonymously();if(error)throw error;if(active)setSession(data.session||null);}else{const{data,error}=await supabase.auth.getSession();if(error)throw error;if(active)setSession(data.session||null);}}catch(err){if(active)setBootError(err?.message||"Could not start the application.");}finally{if(active)setReady(true);}};boot();const{data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>{if(active){setSession(s);setReady(true);}});return()=>{active=false;subscription.unsubscribe();};},[]);
  if(!ready)return <div style={{height:"100vh",display:"grid",placeItems:"center",background:theme.bg,color:theme.text,fontFamily:"Inter,sans-serif"}}><style>{CSS}</style>Opening VANT Education…</div>;
  if(bootError)return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,background:theme.bg,color:theme.text}}><section style={{maxWidth:480,padding:28,border:"1px solid "+theme.border,borderRadius:18,background:theme.surfaceCard}}><h2>VANT Education couldn't start</h2><p style={{color:theme.textMuted,fontSize:13,lineHeight:1.6}}>{bootError}</p></section></main>;
  const path=window.location.pathname;const isLoginRoute=path==="/login";const isSignupRoute=path==="/signup";const isExploreRoute=path==="/explore";const enter=(mode="signin")=>{window.location.href=mode==="signup"?"/signup":"/login";};const explore=()=>{window.location.href="/explore";};return <><style>{CSS}</style>{session?.user?<Shell user={{...session.user,id:session.user.id,isGuest:session.user.is_anonymous===true}} dark={dark} setDark={setDark}/>:isLoginRoute||isSignupRoute?<Auth theme={theme} initialMode={isSignupRoute?"signup":"signin"}/>:isExploreRoute?<Shell user={{id:"public-preview",email:"Guest learner",is_anonymous:true}} dark={dark} setDark={setDark}/>:<PublicLanding onEnter={enter} onExplore={explore}/>}</>;
}
