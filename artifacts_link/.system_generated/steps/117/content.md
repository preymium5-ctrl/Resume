Title: Live Content

Description: Fetched live

Source: https://rikusato.org/assets/ServiceStatus-27bc8374.js

---

import{r,j as t,R as o}from"./index-f30962eb.js";const l=()=>{const[e,n]=r.useState(""),a=()=>{if(e==="operational"||e==="open to work")return"!text-green-500";if(e==="downtime")return"!text-yellow-500";if(e==="degraded")return"!text-red-500"},s=()=>{if(e==="operational"||e==="open to work")return"bg-green-500";if(e==="downtime")return"bg-yellow-500";if(e==="degraded")return"bg-red-500"};return r.useEffect(()=>{n("open to work")},[]),t.jsx(o.Fragment,{children:t.jsxs("div",{className:"status p-4 rounded-xl flex flex-row items-center",children:[t.jsxs("div",{className:"status-icon w-[2rem] h-[2rem] rounded-3xl relative mr-4",children:[t.jsx("div",{className:`status-icon-inner absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 ${s()} rounded-[inherit]`}),t.jsx("div",{className:`status-icon-wave  w-[inherit] h-[inherit] rounded-[inherit] ${s()}   animate-ping `})]}),t.jsxs("p",{className:`status-text ${a()} `,children:["Status: ",e]})]})})};export{l as default};


