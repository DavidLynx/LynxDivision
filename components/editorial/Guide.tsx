"use client";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/data/locales";
import { serviceCategories } from "@/data/services";

export function Guide({locale}:{locale:Locale}) {
  const es = locale==="es";
  const [choice,pick] = useState(0);
  const options = es ? ["Conseguir clientes","Vender en línea","Organizar mi equipo","Crear una app","Lanzar un producto","Diseñar un juego"] : ["Find customers","Sell online","Organise my team","Build an app","Launch a product","Design a game"];
  const service = serviceCategories[choice];
  return <div className="guide">
    <div className="signal" aria-hidden="true">
      <svg key={choice} viewBox="0 0 230 175" fill="currentColor">
        <path d="M16 8 67 37 100 23 91 37 154 30 207 3 199 65 216 88 203 88 212 132 173 126 124 166 49 136 8 143 24 102 9 87 30 80Z"/>
        <path fill="#111210" d="M31 30 69 53 162 44 193 22 184 70 200 109 155 112 121 150 54 121 29 125 41 86Z"/>
        <g stroke="currentColor" strokeWidth="9" fill="none">
          <path d={["M58 73l35 12-33 13","M60 92q17-36 34 0","M63 74l28 22m-26 2 24-26"][choice%3]}/>
          <path d={choice%2?"M136 87q16-35 34-4":"M137 87l31-19m-28 2 24 25"}/>
          <path d="M94 110q21 26 43-5"/>
        </g>
      </svg><strong>{es ? "¡Ey!" : "Hey!"}</strong>
    </div>
    <div><h2>{es?"¿Cómo te puedo ayudar?":"How can I help?"}</h2>
    <div className="guide-picks">{options.map((o,i)=><button type="button" key={o} aria-pressed={choice===i} onClick={()=>pick(i)}>{o}</button>)}</div>
    <p aria-live="polite">{service.problemSolved[locale]}</p>
    <Link className="edition-link" href={(es?"/es/precios":"/en/pricing")+"?plan="+service.slug+"#pricing"}>{es?"Ver alcance y precio":"See scope and pricing"} ↗</Link></div>
  </div>;
}
