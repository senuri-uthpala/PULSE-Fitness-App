import React, { useState } from 'react';
import {
  Activity, BarChart3, Bell, CalendarDays, Check, ChevronRight, CircleHelp,
  Dumbbell, Flame, Footprints, Heart, Home, LogOut, Menu, Moon, MoreHorizontal,
  Play, Plus, Search, Settings, ShieldCheck, Sparkles, Target, Trophy, UserRound,
  Utensils, X, Zap
} from 'lucide-react';

const nav = [
  ['Overview', Home], ['Workouts', Dumbbell], ['Nutrition', Utensils],
  ['Progress', BarChart3], ['Community', Heart], ['Settings', Settings]
];
const workouts = [
  { name: 'Full Body Strength', meta: '30 min · Beginner', tag: 'STRENGTH', image: 'photo-1581009146145-b5ef050c2e1e' },
  { name: 'HIIT Cardio Blast', meta: '25 min · Intermediate', tag: 'CARDIO', image: 'photo-1534438327276-14e5300c3a48' },
  { name: 'Core & Abs Crusher', meta: '15 min · Beginner', tag: 'CORE', image: 'photo-1566241142559-40e1ningar' }
];
const meals = [
  { name: 'Berry overnight oats', type: 'Breakfast · 320 kcal', emoji: '🥣' },
  { name: 'Grilled chicken bowl', type: 'Lunch · 480 kcal', emoji: '🥗' },
  { name: 'Salmon & greens', type: 'Dinner · 410 kcal', emoji: '🍣' }
];

function Metric({ icon: Icon, label, value, note, tone='purple' }) {
  return <article className="metric card">
    <div className={`metric-icon ${tone}`}><Icon size={18}/></div>
    <span className="muted">{label}</span><strong>{value}</strong><small className="positive">{note}</small>
  </article>;
}
function SectionTitle({ title, action }) {
  return <div className="section-title"><h2>{title}</h2>{action && <button className="text-button" onClick={action}>View all <ChevronRight size={15}/></button>}</div>;
}
function App() {
  const [page, setPage] = useState('Overview');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState([]);
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState('');

  const notify = (msg) => { setToast(msg); window.setTimeout(() => setToast(''), 2200); };
  const go = (name) => { setPage(name); setMobileMenu(false); };
  const toggleDone = (name) => setDone(old => old.includes(name) ? old.filter(x => x !== name) : [...old, name]);

  const sidebar = <aside className={`sidebar ${mobileMenu ? 'open' : ''}`}>
    <div className="brand"><span className="brand-mark"><Activity size={22}/></span><b>PULSE</b><button className="close-menu" onClick={()=>setMobileMenu(false)}><X/></button></div>
    <div className="nav-label">WORKSPACE</div>
    <nav>{nav.map(([label, Icon]) => <button key={label} className={`nav-item ${page===label?'active':''}`} onClick={()=>go(label)}><Icon size={18}/><span>{label}</span></button>)}</nav>
    <div className="sidebar-spacer"/>
    <div className="pro-card"><div className="pro-crown"><Sparkles size={19}/></div><b>Level up your fitness</b><p>Unlock your full potential with PULSE Pro.</p><button onClick={()=>notify('PULSE Pro plans coming soon')}>Explore Pro <ChevronRight size={14}/></button></div>
    <button className="nav-item logout" onClick={()=>notify('You are safely signed out in this demo')}><LogOut size={18}/>Log out</button>
    <div className="side-user"><div className="avatar">SU</div><div><b>Senuri Uthpala</b><small>Free member</small></div><MoreHorizontal size={18}/></div>
  </aside>;

  const overview = <div className="content-grid">
    <section className="welcome-banner">
      <div className="banner-copy"><span className="eyebrow"><Sparkles size={14}/> YOUR DAILY MOTIVATION</span><h2>Stronger<br/><em>every day.</em></h2><p>Small steps today. A stronger you tomorrow.</p><button className="primary-btn" onClick={()=>{go('Workouts');setStarted(true)}}>Start a workout <ChevronRight size={16}/></button></div>
      <div className="banner-visual"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="athlete-silhouette"><Dumbbell size={92}/></div><span className="visual-chip"><Flame size={15}/> Keep pushing</span></div>
    </section>
    <Metric icon={Flame} label="Calories burned" value="420 kcal" note="+12% this week" tone="orange"/>
    <Metric icon={Footprints} label="Steps today" value="8,750" note="87% of daily goal" tone="green"/>
    <Metric icon={Activity} label="Active time" value="45 min" note="+20 min vs yesterday"/>
    <section className="card activity-card">
      <SectionTitle title="Weekly activity" action={()=>go('Progress')}/>
      <div className="chart-legend"><span><i/> Calories burned</span><b>2,840 kcal</b></div>
      <div className="bar-chart">{[42,65,52,82,61,96,72].map((v,i)=><div className="bar-col" key={i}><div className="bar" style={{height:`${v}%`}}/><small>{['M','T','W','T','F','S','S'][i]}</small></div>)}</div>
    </section>
    <section className="card goal-card">
      <SectionTitle title="Your daily goal"/>
      <div className="goal-ring"><div><strong>78%</strong><small>completed</small></div></div>
      <p><Trophy size={15}/> You're doing great!</p>
      <small className="muted">2,340 / 3,000 kcal</small>
    </section>
    <section className="card workout-card">
      <SectionTitle title="Your workout plan" action={()=>go('Workouts')}/>
      {workouts.slice(0,2).map((w,i)=><div className="workout-row" key={w.name}><div className={`workout-thumb thumb-${i}`}><Dumbbell/></div><div className="row-main"><b>{w.name}</b><small>{w.meta}</small></div><button className="round-play" onClick={()=>{setStarted(true);go('Workouts')}}><Play size={14} fill="currentColor"/></button></div>)}
    </section>
    <section className="card meal-card">
      <SectionTitle title="Fuel your body" action={()=>go('Nutrition')}/>
      <div className="meal-highlight"><span>🥑</span><div><b>Eat well. Feel well.</b><small>Build healthy habits, one meal at a time.</small></div></div>
      <button className="outline-btn" onClick={()=>go('Nutrition')}>Explore nutrition <ChevronRight size={15}/></button>
    </section>
  </div>;

  const workoutPage = <div className="page-stack">
    <div className="page-intro"><span className="eyebrow">MOVE WITH PURPOSE</span><h1>Find your <em>strength.</em></h1><p className="muted">Training that fits your goals, your pace, your life.</p></div>
    <div className="filter-row">{['All','Strength','Cardio','Core','Flexibility'].map((f,i)=><button key={f} className={`filter ${i===0?'selected':''}`} onClick={()=>notify(`${f} workouts selected`)}>{f}</button>)}</div>
    {started && <div className="active-session card"><div className="active-icon"><Zap/></div><div><b>Your next session is ready</b><small>Full Body Strength · 30 minutes</small></div><button className="primary-btn" onClick={()=>notify('Workout session started!')}>Continue <Play size={14}/></button></div>}
    <div className="workout-library">{workouts.map((w,i)=><article className="library-card card" key={w.name}><div className={`library-image library-${i}`}><span>{w.tag}</span><button onClick={()=>notify(`${w.name} added to favourites`)}><Heart size={17}/></button></div><div className="library-info"><h3>{w.name}</h3><p>{w.meta}</p><div className="library-bottom"><span><Flame size={14}/> {i===0?'180':i===1?'240':'120'} kcal</span><button className="primary-btn small" onClick={()=>{setStarted(true);notify(`${w.name} is ready`)}}>Start <Play size={13}/></button></div></div></article>)}</div>
  </div>;

  const nutritionPage = <div className="page-stack">
    <div className="page-intro"><span className="eyebrow">SMARTER FUEL</span><h1>Eat well. <em>Live well.</em></h1><p className="muted">A balanced day starts with mindful choices.</p></div>
    <div className="nutrition-summary card"><div><span className="muted">Daily calories</span><h2>1,210 <small>/ 2,000 kcal</small></h2><div className="progress-track"><i style={{width:'60%'}}/></div></div><div className="macro-grid">{[['Protein','82g','65%'],['Carbs','140g','70%'],['Fat','42g','45%']].map(x=><div key={x[0]}><b>{x[1]}</b><small>{x[0]}</small><div className="mini-track"><i style={{width:x[2]}}/></div></div>)}</div></div>
    <SectionTitle title="Today's meal plan"/>
    {meals.map(m=><div className="meal-row card" key={m.name}><div className="meal-emoji">{m.emoji}</div><div className="row-main"><b>{m.name}</b><small>{m.type}</small></div><button className={`check-btn ${done.includes(m.name)?'checked':''}`} onClick={()=>toggleDone(m.name)}>{done.includes(m.name)?<Check/>:<Plus/>}</button></div>)}
    <button className="primary-btn" onClick={()=>notify('Meal entry added')}> <Plus size={16}/> Add a meal</button>
  </div>;

  const progressPage = <div className="page-stack">
    <div className="page-intro"><span className="eyebrow">YOUR JOURNEY</span><h1>Progress, <em>not perfection.</em></h1><p className="muted">Every little win adds up. Keep showing up.</p></div>
    <div className="stats-grid"><Metric icon={Target} label="Current weight" value="62.5 kg" note="−1.2 kg this month"/><Metric icon={Footprints} label="Total steps" value="48,290" note="+8% this week" tone="green"/><Metric icon={Flame} label="Calories" value="2,840" note="This week" tone="orange"/></div>
    <section className="card progress-chart"><SectionTitle title="Your activity trend"/><div className="line-visual"><svg viewBox="0 0 600 190" preserveAspectRatio="none"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#a855f7" stopOpacity=".35"/><stop offset="1" stopColor="#a855f7" stopOpacity="0"/></linearGradient></defs><path d="M0 145 C60 130 70 90 130 112 S210 145 260 85 S340 100 390 60 S470 90 520 35 S570 45 600 18 L600 190 L0 190Z" fill="url(#fill)"/><path d="M0 145 C60 130 70 90 130 112 S210 145 260 85 S340 100 390 60 S470 90 520 35 S570 45 600 18" fill="none" stroke="#b66cff" strokeWidth="4" strokeLinecap="round"/></svg></div><div className="chart-days"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></section>
    <section className="card achievements"><SectionTitle title="Achievements"/><div className="achievement-list"><span>🏆<small>First week</small></span><span>🔥<small>5-day streak</small></span><span>⭐<small>Goal getter</small></span><span>💜<small>Consistency</small></span></div></section>
  </div>;

  const simplePage = (title, sub, Icon) => <div className="page-stack"><div className="page-intro"><span className="eyebrow">PULSE COMMUNITY</span><h1>{title} <em>with PULSE.</em></h1><p className="muted">{sub}</p></div><section className="card placeholder-panel"><div className="placeholder-icon"><Icon size={30}/></div><h2>Coming up next</h2><p className="muted">We're preparing more tools to support your fitness journey.</p><button className="primary-btn" onClick={()=>go('Overview')}>Back to overview</button></section></div>;

  let pageContent = page==='Overview'?overview:page==='Workouts'?workoutPage:page==='Nutrition'?nutritionPage:page==='Progress'?progressPage:page==='Community'?simplePage('Better together','Connect, share wins and stay motivated with your community.',Heart):simplePage('Make it yours','Manage your profile and preferences.',Settings);

  return <div className="app-shell">
    {sidebar}
    {mobileMenu && <button className="scrim" onClick={()=>setMobileMenu(false)} aria-label="Close menu"/>}
    <main className="main-area">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMobileMenu(true)}><Menu/></button><div className="breadcrumb">Workspace <ChevronRight size={14}/> <b>{page}</b></div><div className="top-actions"><label className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search workouts, meals..."/></label><button className="icon-btn" onClick={()=>notify('You are all caught up!')}><Bell size={18}/><i/></button><div className="avatar">SU</div></div></header>
      <div className="page-container"><div className="page-heading"><div><span className="date-label"><CalendarDays size={14}/> YOUR FITNESS SPACE</span><h1>{page==='Overview'?'Good afternoon, Senuri!':page}</h1><p className="muted">{page==='Overview'?"Let's make today count. You're doing amazing.":'Your fitness journey, all in one place.'}</p></div><button className="date-button" onClick={()=>notify('Showing today’s activity')}><CalendarDays size={16}/> Today <ChevronRight size={14}/></button></div>{pageContent}</div>
      <footer>© 2026 PULSE FITNESS <span>TRAIN. TRACK. TRANSFORM.</span></footer>
    </main>
    {toast && <div className="toast"><Check size={16}/>{toast}</div>}
    <nav className="mobile-bottom">{[['Overview',Home],['Workouts',Dumbbell],['Nutrition',Utensils],['Progress',BarChart3],['Settings',UserRound]].map(([n,I])=><button key={n} className={page===n?'current':''} onClick={()=>go(n)}><I size={19}/><small>{n}</small></button>)}</nav>
  </div>;
}
export default App;