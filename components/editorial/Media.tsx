"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { demo } from "@/data/stories";
import { projectViews } from "@/data/projectViews";
import { projectPath } from "@/lib/routes";
import type { Locale } from "@/data/locales";
import type { ShowcaseItem } from "./Showcase";

export function Clip({item, locale}: {item: Pick<ShowcaseItem,"slug"|"title"|"image">; locale: Locale}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const src = demo(item.slug);
  useEffect(()=>{
    const video=ref.current;
    if(!video) return;
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting) video.pause();
    });
    observer.observe(video);
    return ()=>observer.disconnect();
  },[]);
  if(!src) return null;
  if(failed) return <a className="edition-link" href={src}>{locale==="es"?"Abrir video":"Open video"} ↗</a>;
  return <video ref={ref} muted playsInline controls preload="none" poster={item.image ?? undefined}
    aria-label={(locale==="es"?"Demo sin sonido: ":"Silent demo: ")+item.title}
    src={src} onError={()=>setFailed(true)} />;
}

export function AppCinema({items,locale}:{items:ShowcaseItem[];locale:Locale}) {
  const [index, choose] = useState(0);
  const item=items[index];
  const es=locale==="es";
  return <section className="app-cinema ed-width" aria-label={es?"Demos de aplicaciones":"App demos"}>
    <div className="cinema-frame">
      <div aria-live="polite"><h2>{item.title}</h2><p>{item.description}</p>
        <Link className="edition-link" href={projectPath(locale,item.slug)}>{es?"Explorar el caso":"Explore the case"} ↗</Link>
      </div>
      <Clip key={item.slug} item={item} locale={locale} />
    </div>
    <div className="cinema-controls"><span>{es?"Demos sin sonido":"Silent demos"} · {index+1} / {items.length}</span>
      {[-1,1].map(step=><button type="button" key={step} aria-label={step===1?(es?"Siguiente demo":"Next demo"):(es?"Demo anterior":"Previous demo")} onClick={e=>{
        const next=(index+step+items.length)%items.length;
        choose(next);
        const rail=e.currentTarget.parentElement?.nextElementSibling;
        const target=rail?.children[next];
        if(rail && target) rail.scrollBy({left:target.getBoundingClientRect().left-rail.getBoundingClientRect().left});
      }}>{step===1?"→":"←"}</button>)}
    </div>
    <div className="cinema-list">{items.map((entry,i)=><button type="button" key={entry.slug}
      aria-pressed={index===i} onClick={()=>choose(i)}>
      {entry.image && <Image src={entry.image} alt="" width={185} height={106} unoptimized />}
      {entry.title}
    </button>)}</div>
  </section>;
}

export function MediaViewer({item,locale}:{item:ShowcaseItem;locale:Locale}) {
  const es=locale==="es";
  const views=projectViews(item.slug,locale);
  const video=demo(item.slug);
  const [index,set]=useState(0);
  const [zoom,scale]=useState(false);
  const start=useRef<[number,number]|null>(null);
  const count=views.length+Number(!!video);
  const slide=views[index-Number(!!video)];
  const move=(by:number)=>{scale(false);set(i=>(i+by+count)%count)};
  useEffect(()=>{
    if(count<2) return;
    const key=(e:KeyboardEvent)=>{
      if(e.target instanceof HTMLVideoElement || e.altKey || e.metaKey || e.ctrlKey) return;
      if(e.key==="ArrowRight" || e.key==="ArrowLeft"){
        e.preventDefault();
        scale(false);
        set(i=>(i+(e.key==="ArrowRight"?1:-1)+count)%count);
      }
    };
    document.addEventListener("keydown",key);
    return ()=>document.removeEventListener("keydown",key);
  },[count]);
  const src=slide?.src ?? item.image;
  return <div className="media-viewer">
    <div className="media-stage" onTouchStart={e=>{
      start.current=!zoom && e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null;
    }} onTouchEnd={e=>{
      const origin=start.current;
      start.current=null;
      if(!origin || !count || e.touches.length) return;
      const dx=e.changedTouches[0].clientX-origin[0];
      if(Math.abs(dx)>Math.max(55,Math.abs(e.changedTouches[0].clientY-origin[1])*1.5)) move(dx<0?1:-1);
    }}>
      {video && !index ? <Clip item={item} locale={locale}/> : src &&
        <button type="button" className={zoom?"zoomed":""} aria-pressed={zoom} aria-label={es?"Ampliar imagen":"Zoom image"} onClick={()=>scale(!zoom)}>
          <Image key={src} src={src} width={1600} height={1600} unoptimized alt={slide?.caption ?? item.alt}/>
        </button>}
    </div>
    {count>1 && <div className="media-nav">
      <button type="button" aria-label={es?"Anterior":"Previous"} onClick={()=>move(-1)}>←</button>
      <span role="status">{index+1} / {count} · {slide?.caption ?? (es?"Video sin sonido":"Silent video")}</span>
      <button type="button" aria-label={es?"Siguiente":"Next"} onClick={()=>move(1)}>→</button>
    </div>}
  </div>;
}
