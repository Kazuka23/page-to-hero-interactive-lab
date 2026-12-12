import { Component, useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { modules, units, unitPath } from '../content/curriculum';
import { Curriculum, Dashboard, ModuleOverview, NotFound } from '../features/learning/Pages';
import { LessonPage } from '../features/learning/LessonPage';
import { PortfolioPage, PortfolioProvider } from '../features/portfolio/Portfolio';
import { ResourcesPage } from '../features/learning/Resources';
class ErrorBoundary extends Component<PropsWithChildren,{failed:boolean}> {
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){return this.state.failed?<main><h1>Halaman gagal dimuat</h1><p>Silakan muat ulang aplikasi.</p><a href="/">Kembali ke beranda</a></main>:this.props.children;}
}
export function App(){return <ErrorBoundary><PortfolioProvider><Shell/></PortfolioProvider></ErrorBoundary>;}
function Shell(){
 const [open,setOpen]=useState(()=>window.matchMedia?.('(min-width: 900px)').matches ?? true);
 const location=useLocation(); const main=useRef<HTMLElement>(null); const first=useRef(true);
 useEffect(()=>{document.title=(main.current?.querySelector('h1')?.textContent ?? 'Page to Hero')+' | Page to Hero'; if(first.current){first.current=false;return;} main.current?.focus(); if(window.matchMedia?.('(max-width: 899px)').matches) setOpen(false);},[location.pathname]);
 return <><a className="skip-link" href="#main">Lewati ke konten</a><header><Link className="brand" to="/">Page to Hero<span>MSI Course / Dengklek Tech</span></Link><nav aria-label="Navigasi utama"><NavLink to="/" end>Beranda</NavLink><NavLink to="/curriculum">Kurikulum</NavLink><NavLink to="/portfolio">Portfolio</NavLink><NavLink to="/resources">Referensi</NavLink></nav></header><div className={'shell '+(open?'expanded':'')}><div className="sidebar-region"><button className="toggle" aria-expanded={open} aria-controls="curriculum-nav" onClick={()=>setOpen(!open)}>{open?'Sembunyikan':'Tampilkan'} kurikulum</button><aside id="curriculum-nav" hidden={!open}><nav aria-label="Modul dan unit">{modules.map(m=><div className="nav-module" key={m.id}><NavLink to={'/modules/'+m.id}>{m.id} · {m.title}</NavLink><ul>{units.filter(u=>u.moduleId===m.id).map(u=><li key={u.id}><NavLink to={unitPath(u)}>{({isActive})=><>{u.id} · {u.title}{isActive&&<span className="current">Sedang dibuka</span>}</>}</NavLink></li>)}</ul></div>)}</nav></aside></div><main id="main" ref={main} tabIndex={-1}><Routes><Route path="/" element={<Dashboard/>}/><Route path="/curriculum" element={<Curriculum/>}/><Route path="/modules/:moduleId" element={<ModuleOverview/>}/><Route path="/learn/:moduleId/:unitId" element={<LessonPage/>}/><Route path="/portfolio" element={<PortfolioPage/>}/><Route path="/resources" element={<ResourcesPage/>}/><Route path="*" element={<NotFound/>}/></Routes><footer>Interactive Lab · Belajar dan verifikasi bersama tutor.</footer></main></div></>;
}
