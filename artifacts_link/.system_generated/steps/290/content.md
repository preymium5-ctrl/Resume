Title: Live Content

Description: Fetched live

Source: https://rikusato.org/assets/Family-71667170.js

---

import{a as b,u as j,g as k,r as N,h as w,i as o,j as e,m as y,D as l,E as $}from"./index-f30962eb.js";const P=()=>{const{ref:m}=b("Family",.15),{language:t}=j(),{theme:x}=k(),i=N.useRef(null),{scrollYProgress:n}=w({target:i,offset:["0 1","1.05 1"]}),d=o(n,[0,1],[.96,1]),g=o(n,[0,1],[.75,1]),s=x==="dark",h=s?"bg-[--darkblue]":"bg-[--white]",f=s?"bg-[--blackblue]/85":"bg-[--icewhite]",c=s?"text-[--white]":"text-[--darkblue]",u=s?"text-[--icewhite]/90":"text-[--grey]",p="border-[--lightblue]";return e.jsx("section",{ref:m,id:"family",className:`relative z-10 ${h} py-24 px-8 max-lg:py-16 max-lg:px-4`,children:e.jsxs("div",{className:"max-w-[120rem] mx-auto flex flex-col gap-14",children:[e.jsxs(y.div,{ref:i,style:{scale:d,opacity:g},className:"max-w-[85rem]",children:[e.jsxs("p",{className:`font-black mb-4 ${c}`,children:[e.jsx("span",{className:"text-[--orange]",children:"<"}),t==="JP"?l.heading.jp:l.heading.en,e.jsx("span",{className:"text-[--orange]",children:"/>"})]}),e.jsx("h2",{className:`${c} mb-4`,children:t==="JP"?l.kicker.jp:l.kicker.en})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-10 xl:gap-12",children:$.map(a=>{const r=t==="JP"?"jp":"en";return e.jsxs("article",{className:`${f} rounded-2xl border-[0.35rem] ${p} overflow-hidden shadow-xl shadow-black/10 flex flex-col`,children:[e.jsx("div",{className:`w-full shrink-0 flex items-center justify-center ${s?"bg-black/20":"bg-[--grey]/15"}`,children:e.jsx("img",{src:a.image,alt:a.title[r],loading:"lazy",decoding:"async",className:"block w-full h-auto max-w-full object-contain align-middle"})}),e.jsxs("div",{className:"p-8 flex flex-col gap-4 flex-1",children:[e.jsx("h3",{className:`${c} text-[2.4rem]`,children:a.title[r]}),e.jsx("p",{className:`${u} text-[1.55rem] leading-relaxed flex-1`,children:a.story[r]})]})]},a.id)})})]})})};export{P as default};


