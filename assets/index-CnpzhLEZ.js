(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`
<svg
  class="lucide lucide-arrow-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m5 12 7-7 7 7" />
  <path d="M12 19V5" />
</svg>
`,t=`
<svg
  class="lucide lucide-bell"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.268 21a2 2 0 0 0 3.464 0" />
  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
</svg>
`,n=`
<svg
  class="lucide lucide-book-open"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5v16" />
  <path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />
</svg>
`,r=`
<svg
  class="lucide lucide-briefcase-business"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 12h.01" />
  <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
  <path d="M22 13a18.15 18.15 0 0 1-20 0" />
  <rect width="20" height="14" x="2" y="6" rx="2" />
</svg>
`,i=`
<svg
  class="lucide lucide-calendar-days"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2v3" />
  <path d="M16 2v3" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
  <path d="M3 9h18" />
  <path d="M8 13h.01" />
  <path d="M12 13h.01" />
  <path d="M16 13h.01" />
  <path d="M8 17h.01" />
  <path d="M12 17h.01" />
  <path d="M16 17h.01" />
</svg>
`,a=`
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`,o=`
<svg
  class="lucide lucide-chevron-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 18-6-6 6-6" />
</svg>
`,s=`
<svg
  class="lucide lucide-chevron-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>
`,c=`
<svg
  class="lucide lucide-circle-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="m16 9-5.5 5.5L8 12" />
</svg>
`,l=`
<svg
  class="lucide lucide-folder"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
</svg>
`,u=`
<svg
  class="lucide lucide-graduation-cap"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
  <path d="M22 10v6" />
  <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
</svg>
`,d=`
<svg
  class="lucide lucide-heart"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
</svg>
`,f=`
<svg
  class="lucide lucide-inbox"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
  <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
</svg>
`,p=`
<svg
  class="lucide lucide-list-checks"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13 5h8" />
  <path d="M13 12h8" />
  <path d="M13 19h8" />
  <path d="m3 17 2 2 4-4" />
  <path d="m3 7 2 2 4-4" />
</svg>
`,ee=`
<svg
  class="lucide lucide-lock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
</svg>
`,te=`
<svg
  class="lucide lucide-panel-right-close"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M15 3v18" />
  <path d="m8 9 3 3-3 3" />
</svg>
`,ne=`
<svg
  class="lucide lucide-pencil"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />
</svg>
`,re=`
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,ie=`
<svg
  class="lucide lucide-sliders-horizontal"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 5H3" />
  <path d="M12 19H3" />
  <path d="M14 3v4" />
  <path d="M16 17v4" />
  <path d="M21 12h-9" />
  <path d="M21 19h-5" />
  <path d="M21 5h-7" />
  <path d="M8 10v4" />
  <path d="M8 12H3" />
</svg>
`,ae=`
<svg
  class="lucide lucide-sparkles"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
  <path d="M20 2v4" />
  <path d="M22 4h-4" />
  <circle cx="4" cy="20" r="2" />
</svg>
`,oe=`
<svg
  class="lucide lucide-triangle-exclamation-point"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
  <path d="M12 9v4" />
  <path d="M12 17h.01" />
</svg>
`,se=`
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,ce={1:`Baja`,2:`Normal`,3:`Alta`},m=[{id:`uni`,name:`Universidad`,icon:`graduation-cap`},{id:`work`,name:`Prácticas`,icon:`briefcase-business`},{id:`personal`,name:`Personal`,icon:`heart`}],le=1320,ue={uni:3,work:2,personal:1},h=(e,t=0)=>e*60+t;function de(e){return[e.getFullYear(),e.getMonth()+1,e.getDate()].map(e=>String(e).padStart(2,`0`)).join(`-`)}var g=(e=new Date)=>de(e);function _(e=new Date){return{date:g(e),minute:e.getHours()*60+e.getMinutes()+Number(e.getSeconds()>0||e.getMilliseconds()>0)}}function v(e,t=_()){return e.date<t.date||e.date===t.date&&e.start<t.minute}var y=g(),b=e=>new Date(e+`T12:00:00`);function x(e,t){let n=b(e);return n.setDate(n.getDate()+t),de(n)}var fe=e=>x(e,-((b(e).getDay()+6)%7)),S=e=>String(Math.floor(e/60)).padStart(2,`0`)+`:`+String(e%60).padStart(2,`0`),C=(e,t)=>new Intl.DateTimeFormat(`es-ES`,t).format(b(e));function w(e,t){return e.date===t.date&&e.start<t.end&&t.start<e.end}function T(e,t=ue){return e.priority??t[e.calendar]}function pe(e,t,n=ue){return e.filter(e=>w(e,t)).sort((e,t)=>T(t,n)-T(e,n)||e.start-t.start)}function me(e,t,n=_(),r){let i=t.end-t.start;if(i<=0)return;let a=t.date<n.date?n.date:t.date;for(let o=0;o<7;o++){let s=x(a,o);if(r&&s>r)break;let c=Math.ceil(Math.max(480,s===t.date?t.start:480,s===n.date?n.minute:480)/15)*15;for(let n=c;n+i<=le;n+=15){let r={...t,date:s,start:n,end:n+i};if(!e.some(e=>w(e,r)))return r}}}function he(e){return e.flatMap((t,n)=>e.slice(n+1).filter(e=>w(t,e)).map(e=>[t,e]))}function ge(e,t,n,r){let i=t.end-t.start,a=le-i,o;for(let s=-6;s<=6;s++){let c=x(t.date,s);if(c<n.date||r&&c>r)continue;let l=e.filter(e=>e.date===c&&e.id!==t.id),u=[t.start,480,a,...c===n.date?[n.minute]:[],...l.flatMap(e=>[e.start-i,e.end])];for(let e of u){if(e<480||e>a||v({date:c,start:e},n))continue;let r={...t,date:c,start:e,end:e+i},u=Math.abs(s*1440+e-t.start);(!o||u<o.distance)&&!l.some(e=>w(e,r))&&(o={draft:r,distance:u})}}return o}function _e(e,t,n=ue,r=_(),i={}){let a=t.filter(e=>!e.locked);if(!a.length)return;let o=Math.min(...a.map(e=>T(e,n)));return a.filter(e=>T(e,n)===o).map(t=>ge(e,t,r,t.taskId?i[t.taskId]:void 0)).filter(e=>e!==void 0).sort((e,t)=>e.distance-t.distance)[0]?.draft}var ve=[`domingo`,`lunes`,`martes`,`miercoles`,`jueves`,`viernes`,`sabado`],ye=[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],be=e=>e.normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLowerCase(),xe=`lunes|martes|mi[ée]rcoles|jueves|viernes|s[áa]bado|domingo`,Se=String.raw`\d{1,2}(?:\/\d{1,2}(?:\/\d{4})?|\s+de\s+[a-z]+(?:\s+de\s+\d{4})?)?`,Ce=String.raw`(?:(?:${xe})\s+\d{1,2}|\d{1,2}\s+(?:${xe}))`,we=String.raw`(hoy|mañana|pasado\s+mañana|(?:(?:siguiente|pr[óo]ximo)\s+)?(?:${xe})|${Ce}|${Se})`,Te=new RegExp(String.raw`^(.+?)\s+el\s+(?:día\s+)?${we}$`,`iu`),Ee=new RegExp(String.raw`^(.+?)\s+(?:el|al|para\s+el)\s+(?:día\s+)?${we}$`,`iu`),De=new RegExp(String.raw`^(.+?)\s+del\s+(?:d[ií]a\s+)?${we}$`,`iu`);function Oe(e,t,n){if(n<1||n>31)return;let r=b(e);r.setDate(1);for(let i=0;i<24;i++){let i=new Date(r);i.setDate(n);let a=de(i);if(i.getMonth()===r.getMonth()&&i.getDay()===t&&a>=e)return a;r.setMonth(r.getMonth()+1)}}function ke(e,t){let n=be(e).replace(/\s+/g,` `);if(n===`hoy`)return t;if(n===`manana`)return x(t,1);if(n===`pasado manana`)return x(t,2);let r=/^(?:siguiente|proximo)\s+/.test(n),i=ve.indexOf(n.replace(/^(?:siguiente|proximo)\s+/,``));if(i>=0){let e=(i-b(t).getDay()+7)%7;return x(t,r&&e===0?7:e)}let[a,o]=n.split(/\s+/),s=ve.indexOf(a),c=ve.indexOf(o);if(s>=0&&/^\d{1,2}$/.test(o))return Oe(t,s,Number(o));if(c>=0&&/^\d{1,2}$/.test(a))return Oe(t,c,Number(a));let l=n.match(/^(\d{1,2})\s+de\s+([a-z]+)(?:\s+de\s+(\d{4}))?$/),u=n.match(/^(\d{1,2})(?:\/(\d{1,2})(?:\/(\d{4}))?)?$/);if(!l&&!u)return;let d=Number(l?.[1]??u?.[1]),f=l?ye.indexOf(l[2])+1:Number(u?.[2]??t.slice(5,7)),p=`${l?.[3]??u?.[3]??t.slice(0,4)}-${String(f).padStart(2,`0`)}-${String(d).padStart(2,`0`)}`;if(de(b(p))===p)return p}function Ae(e){let[t,n=0]=e.split(`:`).map(Number);return n<60?h(t,n):NaN}function je(e,t,n=!1){let r=e.trim().match(/^(.+?)\s+(?:(de)(?:\s+las?)?|a\s+las?)\s+(\d{1,2}(?::\d{2})?)(?:\s+a(?:\s+las?)?\s+(\d{1,2}(?::\d{2})?))?\s*(?:en\s+(universidad|pr[áa]cticas|personal))?\s*[.!]?$/iu);if(!r)return;let[,i,a,o,s,c]=r;if(!!a!=!!s)return;let l=i.match(n?Ee:Te)??i.match(/^(.+?)\s+(?:(?:para|a)\s+)?(pasado\s+mañana|mañana|hoy)$/iu),u=l?ke(l[2],t):void 0;if(l&&!u)return;let d=(l?.[1]??i).trim(),f=Ae(o),p=s?Ae(s):void 0;if(f>=480&&f<1320&&(p===void 0||f<p&&p<=1320))return{title:d,date:u,start:f,end:p,name:c}}function Me(e,t,n=g()){let r=je(e,n);if(!r)return;let{date:i=t,start:a,end:o=a+60,name:s}=r,c=r.title.replace(/^tengo\s+(?:(?:un|una)\s+)?/iu,``).trim();if(!c||c.length>80||o>1320)return;let l=s&&m.find(e=>be(e.name)===be(s));return{title:c[0].toUpperCase()+c.slice(1),date:i,start:a,end:o,calendar:l?l.id:`personal`,source:`axel`}}var Ne=/^(?:c[aá]mbia(?:r)?|mu[eé]ve|mover|reprogr[aá]ma(?:r)?|p[aá]sa(?:r)?)(?:me|te|nos|se)?(?:lo|la|los|las)?(?:\s+|$)(.*)$/iu,Pe=new RegExp(String.raw`^(.+?)\s+(?:al|para\s+el)\s+(?:d[ií]a\s+)?${we}\s*[.!]?$`,`iu`);function Fe(e,t){let n=e.trim().match(Pe)??e.trim().match(/^(.+?)\s+(?:a|para)\s+(pasado\s+mañana|mañana|hoy)\s*[.!]?$/iu);if(!n)return;let r=ke(n[2],t);if(r)return{title:n[1].trim(),date:r,start:void 0,end:void 0,name:void 0}}function Ie(e,t,n=g()){let r=e.trim().match(Ne);if(!r)return;let i=je(r[1],n,!0)??Fe(r[1],n);if(!i||i.name)return null;let a=i.title.match(De);if(!a)return{...i,fromDate:void 0};let[,o,s]=a,c=ke(s,ve.includes(be(s))?fe(t):n);return c?{...i,title:o,fromDate:c}:null}function Le(e){return be(e).replace(/[^\p{L}\p{N}]+/gu,` `).trim().replace(/^(?:el|la|los|las|un|una)\s+/,``)}function Re(e,t,n){let r=Le(t);if(!r)return[];let i=n?e.filter(e=>e.date===n):e,a=i.filter(e=>Le(e.title)===r);return a.length?a:i.filter(e=>` ${Le(e.title)} `.includes(` ${r} `))}var ze=[[-2,`Bases de datos`,`uni`,9,10.5],[-2,`Revisión de proyecto`,`work`,12,13.5],[-2,`Gimnasio`,`personal`,17,18.5],[-1,`Física computacional`,`uni`,10,11.5],[-1,`Sprint planning`,`work`,15,16.5],[0,`Laboratorio de redes`,`uni`,9,10.5],[0,`Comida con Ana`,`personal`,13,14.5],[0,`Reunión de prácticas`,`work`,16,17.5],[0,`Entrenamiento`,`personal`,18,19.5],[1,`Ingeniería del software`,`uni`,10,11.5],[1,`Revisión de código`,`work`,14,15.5],[2,`Entrega del sprint`,`work`,9,10.5],[2,`Tutoría de proyectos`,`uni`,12,13.5],[2,`Cena con amigos`,`personal`,18,19.5]].map(([e,t,n,r,i],a)=>({id:`seed-`+a,title:t,calendar:n,date:x(y,e),start:h(r),end:h(i),source:`manual`})),Be=[{id:`practice-rescheduled`,targetId:`seed-7`,sender:`Equipo de prácticas`,time:`10:05`,title:`Cambio de hora de la reunión de prácticas`,text:`La reunión de prácticas del ${C(y,{weekday:`long`,day:`numeric`,month:`long`})} a las 16:00 pasa al ${C(x(y,1),{weekday:`long`,day:`numeric`,month:`long`})}, de 10:00 a 11:30.`,date:x(y,1),start:h(10),end:h(11,30),calendar:`work`},{id:`lab`,sender:`Coordinación académica`,time:`09:24`,title:`Tutoría de laboratorio`,text:`Sesión de repaso el ${C(y,{weekday:`long`,day:`numeric`,month:`long`})} a las 11:30 en el aula B02.`,date:y,start:h(11,30),end:h(12,30),calendar:`uni`},{id:`sync`,sender:`Equipo de prácticas`,time:`08:51`,title:`Seguimiento de prácticas`,text:`Revisión de tareas el ${C(y,{weekday:`long`,day:`numeric`,month:`long`})} a las 16:30.`,date:y,start:h(16,30),end:h(17,30),calendar:`work`},{id:`redes-p5`,sender:`Profesorado de Redes`,time:`11:42`,title:`Informe de la práctica 5`,text:`Recordad que el informe de la práctica 5 se entrega el ${C(x(y,5),{weekday:`long`,day:`numeric`,month:`long`})} por el campus. Calculad unas 3 horas de trabajo.`,suggest:`task`,due:x(y,5),estimate:180,groupId:`task-redes`,date:x(y,4),start:h(10),end:h(13),calendar:`uni`},{id:`bd-sql`,sender:`Profesorado de Bases de datos`,time:`10:30`,title:`Ejercicios de SQL`,text:`Tenéis una hoja de ejercicios de consultas SQL para entregar el ${C(x(y,6),{weekday:`long`,day:`numeric`,month:`long`})}. Es corta, una hora y media como mucho.`,suggest:`task`,due:x(y,6),estimate:90,groupId:`task-bd`,date:x(y,5),start:h(17),end:h(18,30),calendar:`uni`},{id:`plan`,sender:`Ana García`,time:`Ayer`,title:`Café para ponernos al día`,text:`¿Nos vemos el ${C(x(y,1),{weekday:`long`,day:`numeric`,month:`long`})} a las 17:00?`,date:x(y,1),start:h(17),end:h(18),calendar:`personal`}],Ve=(e,t)=>e.filter(e=>e.parentId===t);function E(e,t){return Ve(e,t).flatMap(t=>[t.id,...E(e,t.id)])}function He(e,t){let n=e.find(n=>n.id===e.find(e=>e.id===t)?.parentId);return n?[...He(e,n.id),n]:[]}var Ue=(e,t)=>[...He(e,t),e.find(e=>e.id===t)].filter(Boolean).map(e=>e.title).join(` › `);function We(e,t){let n=new Set([t,...E(e,t)]);return e.filter(t=>n.has(t.id)&&t.kind===`task`&&!E(e,t.id).some(t=>e.some(e=>e.id===t&&e.kind===`task`)))}function Ge(e,t){let n=We(e,t);return{done:n.filter(e=>e.done).length,total:n.length}}function Ke(e){return e.map(t=>{if(t.kind!==`task`)return t;let n=We(e,t.id);return n.some(e=>e.id!==t.id)?{...t,done:n.every(e=>!!e.done)}:t})}function qe(e,t,n){let r=new Set([t,...E(e,t)]);return Ke(e.map(e=>r.has(e.id)&&e.kind===`task`?{...e,done:n}:e))}function Je(e,t){let n=new Set([t,...E(e,t)]);return Ke(e.filter(e=>!n.has(e.id)))}function Ye(e,t,n){let r=new Set([t,...E(e,t)]);return Ke(e.map(e=>e.id===t?{...e,...n}:n.calendar&&r.has(e.id)?{...e,calendar:n.calendar}:e))}function Xe(e,t){let n=new Set(t?[t,...E(e,t)]:[]);return e.filter(e=>!n.has(e.id))}var Ze=(e,t=g())=>Math.round((b(e).getTime()-b(t).getTime())/864e5);function Qe(e,t=g()){let n=Ze(e,t);return n<0?n===-1?`Venció ayer`:`Venció hace ${-n} días`:n===0?`Vence hoy`:n===1?`Vence mañana`:`Vence en ${n} días`}function $e(e,t){return Number(e.kind===`task`)-Number(t.kind===`task`)||Number(!!e.done)-Number(!!t.done)||(e.due??`9999`).localeCompare(t.due??`9999`)||(t.priority??0)-(e.priority??0)||e.title.localeCompare(t.title,`es`)}var et=e=>e.filter(t=>t.kind===`task`&&!t.done&&!He(e,t.id).some(e=>e.kind===`task`)),D=e=>e>=60?`${+(e/60).toFixed(1)} h`.replace(`.`,`,`):`${e} min`,tt=(e,t,n=_())=>e.filter(e=>e.taskId===t&&(e.date>n.date||e.date===n.date&&e.end>n.minute)).sort((e,t)=>e.date.localeCompare(t.date)||e.start-t.start);function nt(e,t){if(t.done)return 0;let n=We(e,t.id);if(n.length&&n.every(e=>e.estimate!==void 0))return n.reduce((e,t)=>e+(t.done?0:t.estimate),0);let r=t.estimate??60,{done:i,total:a}=Ge(e,t.id);return Math.max(0,Math.ceil(r*(a?1-i/a:1)))}function rt(e,t=g()){return e.due&&(e.due<t?t:e.due)}function O(e,t,n,r=_()){let i=nt(e,n),a=rt(n,r.date),o=tt(t,n.id,r).filter(e=>!a||e.date<=a),s=0,c=``,l=0;for(let e of o){e.date!==c&&(c=e.date,l=0);let t=Math.max(e.start,l,e.date===r.date?r.minute:0);s+=Math.max(0,e.end-t),l=Math.max(l,e.end)}return{remaining:i,reserved:s,unreserved:Math.max(0,i-s)}}function it(e,t,n=g(),r=[],i={date:n,minute:0}){if(!t.due)return 0;let a=Ze(t.due,n),o=O(e,r,t,i).unreserved/60/Math.max(a+1,1);return(a<0?100:0)+o*10+(t.priority??2)}var at=540,ot=1260,st=120;function ct(e,t,n,r){for(let i=t.date;i<=n;i=x(i,1)){let n=Math.ceil(Math.max(at,i===t.date?t.minute:at)/15)*15;for(let t=n;t+r<=ot;t+=15){let n=t+r;if(!e.some(e=>e.date===i&&e.start<n&&t<e.end))return{date:i,start:t,end:n}}}}function lt(e,t,n=_(),r=3){let i=[...t],a=[],o=et(e).filter(r=>r.due&&O(e,t,r,n).unreserved>0).sort((r,i)=>it(e,i,n.date,t,n)-it(e,r,n.date,t,n));for(let s of o){if(a.length>=r)break;let{remaining:o,unreserved:c}=O(e,t,s,n),l=Math.min(c,st),u=rt(s,n.date),d=ct(i,n,u,l);for(let e=Math.floor((l-1)/15)*15;!d&&e>=15;e-=15)d=ct(i,n,u,e);if(!d)continue;i.push(d);let f=`${Qe(s.due,n.date)}. Quedan ${D(o)} de trabajo, ${D(c)} sin reservar.`;a.push({task:s,...d,remaining:o,reason:f})}return a}var ut=[[`bd`,`Bases de datos`,`group`,`uni`],[`bd-p3`,`Práctica 3: normalización`,`task`,`uni`,`bd`,{due:x(y,2),estimate:240,priority:3,collapsed:!0}],[`bd-p3-1`,`Leer el enunciado`,`task`,`uni`,`bd-p3`,{done:!0}],[`bd-p3-2`,`Diseñar el esquema E/R`,`task`,`uni`,`bd-p3`],[`bd-p3-3`,`Normalizar hasta 3FN`,`task`,`uni`,`bd-p3`],[`bd-p3-4`,`Subir la entrega al campus`,`task`,`uni`,`bd-p3`],[`redes`,`Redes`,`group`,`uni`],[`redes-lab`,`Informe del laboratorio 4`,`task`,`uni`,`redes`,{due:x(y,5),estimate:120,collapsed:!0}],[`redes-lab-1`,`Ordenar las capturas de Wireshark`,`task`,`uni`,`redes-lab`],[`redes-lab-2`,`Redactar conclusiones`,`task`,`uni`,`redes-lab`],[`redes-exam`,`Repasar el tema 5 para el parcial`,`task`,`uni`,`redes`,{due:x(y,8),estimate:180}],[`is`,`Ingeniería del software`,`group`,`uni`],[`is-axis`,`Proyecto Axis`,`group`,`uni`,`is`],[`is-axis-demo`,`Preparar la demo del sprint 3`,`task`,`uni`,`is-axis`,{due:x(y,1),estimate:90,priority:3}],[`is-axis-retro`,`Rellenar la retrospectiva`,`task`,`uni`,`is-axis`,{due:x(y,3),estimate:30,done:!0}],[`work-api`,`Documentar la API de pagos`,`task`,`work`,void 0,{due:x(y,3),estimate:150,priority:2,collapsed:!0}],[`work-api-1`,`Endpoints de cobro`,`task`,`work`,`work-api`,{done:!0}],[`work-api-2`,`Ejemplos de errores`,`task`,`work`,`work-api`],[`work-hours`,`Enviar el parte de horas`,`task`,`work`,void 0,{due:x(y,-1),estimate:15}],[`personal-pass`,`Renovar el abono de transporte`,`task`,`personal`,void 0,{due:x(y,6),estimate:20}],[`personal-gift`,`Comprar el regalo de Ana`,`task`,`personal`,void 0,{due:x(y,9),estimate:60}]].map(([e,t,n,r,i,a])=>({id:`task-`+e,title:t,kind:n,calendar:r,parentId:i&&`task-`+i,...a})),dt={high:0,medium:1,info:2};function ft(e,t,n,r=_()){let i=r.date,a=[];for(let n of et(e)){if(!n.due)continue;let o=Ze(n.due,i),{unreserved:s}=O(e,t,n,r);o<0?a.push({id:`late:${n.id}:${n.due}`,level:`high`,text:`«${n.title}» ${Qe(n.due,i).toLowerCase()}.`,action:`Ver tarea`,target:{page:`tasks`,taskId:n.id}}):o<=2&&s>0&&a.push({id:`unplanned:${n.id}:${n.due}:${o}:${s}`,level:o<=1?`high`:`medium`,text:`«${n.title}» ${Qe(n.due,i).toLowerCase()} y te quedan ${D(s)} sin reservar.`,action:`Ver recomendación`,target:{page:`tasks`,taskId:n.id}})}for(let e of n.filter(e=>e.change))a.push({id:`mail:${e.id}`,level:`high`,text:`${e.sender}: ${e.title.toLowerCase()}.`,action:`Revisar`,target:{page:`inbox`}});let o=n.filter(e=>!e.change);o.length&&a.push({id:`mails:${o.map(e=>e.id).sort().join(`,`)}`,level:`info`,text:o.length===1?`Tienes un correo con una propuesta por revisar: «${o[0].title}».`:`Tienes ${o.length} correos con propuestas por revisar.`,action:`Ir al correo`,target:{page:`inbox`}});let s=t.filter(e=>(e.date>i||e.date===i&&e.end>r.minute)&&e.date<=x(i,6));for(let[e,t]of he(s))a.push({id:`overlap:${e.id}:${t.id}:${e.date}:${e.start}:${t.start}`,level:`medium`,text:`«${e.title}» y «${t.title}» se solapan el ${C(e.date,{weekday:`long`,day:`numeric`})}.`,action:`Resolver`,target:{page:`agenda`,date:e.date,eventId:e.id}});return a.sort((e,t)=>dt[e.level]-dt[t.level])}function pt(){return{events:ze.map(e=>({...e})),priorities:{...ue},resolvedChanges:[],tasks:Ke(ut.map(e=>({...e}))),dismissedAlerts:[]}}var k=document.querySelector(`#app`),A=document.querySelector(`#dialog`),mt=document.querySelector(`#toast`),{events:j,priorities:M,resolvedChanges:ht,tasks:N,dismissedAlerts:gt}=pt(),P=g(),F=`week`,I=`agenda`,_t=!1,L=!1,R=!matchMedia(`(max-width: 900px)`).matches,z,B,V=[],H=new Set(m.map(e=>e.id)),vt,U=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),yt={"arrow-up":e,bell:t,"book-open":n,"briefcase-business":r,"calendar-days":i,check:a,"chevron-left":o,"chevron-right":s,"circle-check":c,folder:l,"graduation-cap":u,heart:d,inbox:f,"list-checks":p,lock:ee,"panel-right-close":te,pencil:ne,plus:re,"sliders-horizontal":ie,sparkles:ae,"triangle-alert":oe,x:se},W=(e,t=18)=>`<span class="icon" style="--icon-size:${t}px" aria-hidden="true">${yt[e]}</span>`,bt=(e=``)=>`<span class="robot ${e}" aria-hidden="true"><i></i><b></b><em></em></span>`,xt=e=>e[0].toUpperCase()+e.slice(1),St=e=>`${S(e.start)} – ${S(e.end)}`,G=e=>`${xt(C(e.date,{weekday:`long`,day:`numeric`,month:`short`}))} · ${St(e)}`,Ct=e=>e.targetId?ht.includes(e.id):j.some(t=>t.mailId===e.id)||N.some(t=>t.mailId===e.id),K=e=>!Ct(e)&&(!e.targetId||j.some(t=>t.id===e.targetId)),wt=e=>m.find(t=>t.id===e),Tt=(e,t,n)=>`<button class="icon-btn" type="button" data-action="${e}" title="${t}" aria-label="${t}">${W(n)}</button>`,Et=(e,t,n)=>`${e} ${e===1?t:n}`,Dt=[`¿Qué hago ahora?`,`Tutoría el siguiente jueves a las 17:00`,`Reunión el miércoles a las 16:30`,`Estudiar mates el 3 de diciembre de 9 a 11`,`Mueve la reunión de prácticas al viernes a las 12:30`],Ot=Array.from({length:(le-480)/60},(e,t)=>480+t*60);function q(e){mt.textContent=e,mt.classList.add(`show`),window.clearTimeout(vt),vt=window.setTimeout(()=>mt.classList.remove(`show`),3600)}function kt(){let e=[...m].sort((e,t)=>M[t.id]-M[e.id]);return`<aside class="sidebar">
    <nav class="main-nav" aria-label="Aplicación">
      <button data-action="agenda" class="${I===`agenda`?`active`:``}" ${I===`agenda`?`aria-current="page"`:``}>${W(`calendar-days`)} Agenda</button>
      <button data-action="inbox" class="${I===`inbox`?`active`:``}" ${I===`inbox`?`aria-current="page"`:``}>${W(`inbox`)} Correo <span class="nav-count">${Be.filter(K).length}</span></button>
      <button data-action="tasks" class="${I===`tasks`?`active`:``}" ${I===`tasks`?`aria-current="page"`:``}>${W(`list-checks`)} Tareas <span class="nav-count">${Ft().length}</span></button>
    </nav>
    <div class="side-rule"></div>
    <div class="side-caption"><h2>Mis calendarios</h2>${Tt(`priorities`,`Editar prioridades`,`sliders-horizontal`)}</div>
    <div class="calendars">${e.map(e=>`<label class="calendar-filter ${e.id}">
      <input type="checkbox" data-calendar="${e.id}" ${H.has(e.id)?`checked`:``}>
      <span class="cal-dot">${W(`check`,12)}</span><span>${e.name}</span>
    </label>`).join(``)}</div>
    <div class="sidebar-bottom"><div class="avatar">R</div><div><strong>Rafa</strong><small>Espacio de demostración</small></div></div>
  </aside>`}function At(){if(F===`day`)return xt(C(P,{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`}));let e=fe(P),t=x(e,6),n={day:`numeric`,month:`long`};return`${e.slice(0,7)===t.slice(0,7)?Number(e.slice(-2)):C(e,n)} – ${C(t,{...n,year:`numeric`})}`}function jt(e,t){let n=t.filter(t=>t.date===e).sort((e,t)=>e.start-t.start||T(t,M)-T(e,M)||t.end-e.end),r=[],i=[],a=[];function o(){a.push(...i.map(e=>({...e,count:r.length}))),r.length=0,i=[]}for(let e of n){r.every(t=>t.end<=e.start)&&o();let t=r.findIndex(t=>t.end<=e.start);t===-1&&(t=r.length),r[t]=e,i.push({event:e,lane:t})}return o(),a.map(({event:e,lane:t,count:n})=>{let r=(e.start-480)/60,i=(e.end-e.start)/60,a=j.some(t=>t.id!==e.id&&w(t,e));return`<button class="event ${e.calendar}${a?` has-conflict`:``}${i<1?` short`:``}" data-event="${e.id}"
      style="--top:${r};--length:${i};--lane:${t};--lanes:${n}" title="${U(e.title)} · ${St(e)}"
      aria-label="${U(e.title)} · ${St(e)}${e.locked?` · Horario bloqueado`:``}${a?` · Con conflicto`:``}">
      <span class="event-time">${S(e.start)}<span class="event-symbols">${e.locked?W(`lock`,12):``}${a?W(`triangle-alert`,12):``}</span></span><strong>${U(e.title)}</strong>
    </button>`}).join(``)}function Mt(){let e=F===`day`?[P]:Array.from({length:7},(e,t)=>x(fe(P),t)),t=j.filter(t=>e.includes(t.date)),n=t.filter(e=>t.some(t=>t.id!==e.id&&w(t,e))),r=t.filter(e=>H.has(e.calendar)),i=C(P,{hour:`numeric`,timeZoneName:`short`}).split(` `).at(-1);return`<main class="main">
    <div class="section-head"><div><h1>Mi agenda</h1><p>Universidad, prácticas y vida personal en un solo lugar.</p></div>
      <button class="primary new-event" data-action="new">${W(`plus`,18)} Nuevo evento</button></div>
    <section class="schedule ${F===`day`?`single-day`:``}" aria-label="Calendario">
      <div class="schedule-toolbar">
        <div class="date-navigation"><button data-action="today" class="outline" title="Ir a la fecha actual">Hoy</button>
          <div class="arrow-group">${Tt(`previous`,`Periodo anterior`,`chevron-left`)}${Tt(`next`,`Periodo siguiente`,`chevron-right`)}</div>
          <h2>${At()}</h2></div>
        <div class="switch" aria-label="Vista de calendario"><button data-action="week" aria-pressed="${F===`week`}">Semana</button><button data-action="day" aria-pressed="${F===`day`}">Día</button></div>
      </div>
      <div class="schedule-scroll" tabindex="0" aria-label="Cuadrícula de horarios">
        <div class="schedule-inner" style="--days:${e.length}">
          <div class="day-heads"><div class="timezone" title="Hora local">${i}</div>
            ${e.map(e=>`<button class="day-head ${e===P?`selected`:``}" data-date="${e}" aria-pressed="${e===P}"><span>${C(e,{weekday:`short`}).replace(`.`,``)}</span><strong>${Number(e.slice(-2))}</strong></button>`).join(``)}
          </div>
          <div class="grid-body">
            <div class="hour-axis">${Ot.map(e=>`<div>${S(e)}</div>`).join(``)}</div>
            ${e.map(e=>`<div class="day-column ${e===P?`selected`:``} ${[0,6].includes(new Date(e+`T12:00:00`).getDay())?`weekend`:``}">
              ${Ot.map(t=>`<button tabindex="-1" class="hour-slot" data-slot="${e},${t}" aria-label="Nuevo evento a las ${S(t)}"></button>`).join(``)}
              ${jt(e,r)}
            </div>`).join(``)}
          </div>
        </div>
      </div>
      <div class="schedule-footer"><span>${Et(r.length,`evento visible`,`eventos visibles`)}</span><span class="conflict-status ${n.length?`warning`:``}">${W(n.length?`triangle-alert`:`circle-check`,16)} ${n.length?Et(n.length,`evento con conflicto`,`eventos con conflicto`):`Sin conflictos en la agenda`}</span>${n.length?`<button class="outline" data-action="resolve-overlap">Resolver solape</button>`:``}</div>
    </section>
  </main>`}function Nt(e){let t=Ct(e),n=!!e.targetId,r=K(e),i=N.some(t=>t.mailId===e.id),a=n?`Cambio aplicado`:i?`En tareas`:`En agenda`,o=e.suggest===`task`,s=o&&e.due?`Entrega ${C(e.due,{weekday:`long`,day:`numeric`,month:`short`})}${e.estimate?` · unas ${D(e.estimate)}`:``}`:G({...e,source:`mail`}),c=n?`<button class="primary" data-mail="${e.id}">Revisar cambio</button>`:`<button class="${o?`outline`:`primary`}" data-mail="${e.id}">${W(`calendar-days`,15)} Crear evento</button>
       <button class="${o?`primary`:`outline`}" data-mail-task="${e.id}">${W(`list-checks`,15)} Crear tarea</button>`;return`<article class="mail-card${n&&r?` mail-change`:``}">
    <div class="mail-icon ${e.calendar}">${W(wt(e.calendar).icon,21)}</div>
    <div class="mail-content"><div class="mail-meta"><strong>${e.sender}</strong><span>${e.time}</span></div>
      <h3>${e.title}</h3><p>${e.text}</p>
      <div class="mail-actions">
        <span class="mail-date">${W(t?`circle-check`:`calendar-days`,16)}
          ${t?a:r?s:`Evento original no disponible`}
        </span>
        ${r?`<span class="mail-buttons">${c}</span>`:``}
      </div>
    </div>
  </article>`}function Pt(){let e=[...Be].sort((e,t)=>Number(!!t.targetId)-Number(!!e.targetId)||M[t.calendar]-M[e.calendar]),t=e.filter(K),n=e.filter(e=>!K(e));return`<main class="main inbox"><div class="section-head"><div><h1>Correo</h1><p>Convierte tus correos en eventos o tareas. Axel propone y tú decides.</p></div></div>
    <section class="inbox-section" aria-labelledby="mail-action-heading">
      <h2 id="mail-action-heading">Requieren acción <span class="nav-count">${t.length}</span></h2>
      <div class="mail-list">${t.map(Nt).join(``)||`<p class="mail-empty">Estás al día.</p>`}</div>
    </section>
    ${n.length?`<section class="inbox-section" aria-labelledby="mail-other-heading">
      <h2 id="mail-other-heading">Otros correos</h2><div class="mail-list">${n.map(Nt).join(``)}</div>
    </section>`:``}
  </main>`}var Ft=()=>et(N),It=()=>Object.fromEntries(N.filter(e=>e.due).map(e=>[e.id,rt(e)])),Lt=(e,t)=>{let n=N.find(n=>n.id===(e.taskId??t?.taskId));return n?rt(n):void 0},Rt=e=>`${xt(C(e.date,{weekday:`long`,day:`numeric`,month:`short`}))} · ${S(e.start)} – ${S(e.end)}`,J=()=>ft(N,j,Be.filter(K).map(e=>({id:e.id,sender:e.sender,title:e.title,change:!!e.targetId}))).filter(e=>!gt.includes(e.id));function zt(){let e=J();return`<div class="alerts-panel" role="region" aria-label="Avisos">
    <div class="alerts-head"><strong>Avisos</strong>${e.length?`<button class="text-btn" data-action="dismiss-alerts">Descartar todos</button>`:``}</div>
    ${e.map(e=>`<div class="alert-item ${e.level}"><span class="alert-dot" aria-hidden="true"></span>
      <p>${U(e.text)}</p>
      <div class="alert-actions"><button class="outline" data-alert-go="${U(e.id)}">${e.action}</button>
        <button class="icon-btn" data-alert-dismiss="${U(e.id)}" title="Descartar" aria-label="Descartar aviso">${W(`x`,14)}</button></div>
    </div>`).join(``)||`<p class="alerts-empty">No tienes avisos. Todo en orden.</p>`}
  </div>`}function Bt(){let e=J().filter(e=>e.level!==`info`).length;return`<div class="alerts-wrap"><button class="outline bell" data-action="alerts" aria-expanded="${L}" aria-label="Avisos${e?`, ${e} importantes`:``}">${W(`bell`,17)}${e?`<span class="bell-count">${e}</span>`:``}</button>
    ${L?zt():``}</div>`}function Vt(e){let t=lt(N,j,_(),e?1/0:1),n=e?t.find(t=>t.task.id===e):t[0];z=void 0,n?(V.push({type:`assistant`,text:`Te propongo trabajar en «${n.task.title}» el ${Rt(n).toLowerCase()}. ${n.reason}`}),Z({title:n.task.title,calendar:n.task.calendar,date:n.date,start:n.start,end:n.end,source:`axel`,taskId:n.task.id})):Q(e?`No queda tiempo por reservar para esta tarea o no encuentro un hueco disponible.`:`No encuentro sesiones disponibles para tareas con trabajo sin reservar. Revisa las fechas límite y los huecos de tu agenda.`)}function Ht(){let e=lt(N,j);return e.length?`<section class="recommendations" aria-labelledby="rec-heading">
    <h2 id="rec-heading">${W(`sparkles`,17)} Axel te recomienda</h2>
    <div class="rec-list">${e.map(e=>`<article class="rec-card ${e.task.calendar}">
      <div class="rec-text"><strong>${U(e.task.title)}</strong>
        <span class="rec-slot">${W(`calendar-days`,14)} ${Rt(e)}</span>
        <p>${U(e.reason)}</p></div>
      <button class="outline" data-recommend="${e.task.id}">Reservar</button>
    </article>`).join(``)}</div>
  </section>`:``}function Ut(e){let t=[],{done:n,total:r}=Ge(N,e.id);if(Ve(N,e.id).length>0&&r&&t.push(`<span class="task-progress" title="${n} de ${r} completadas">${n}/${r}</span>`),e.kind===`task`&&e.due&&!e.done){let n=Ze(e.due);t.push(`<span class="task-due ${n<0?`late`:n<=2?`soon`:``}">${Qe(e.due)}</span>`)}if(e.kind===`task`&&!e.done&&(e.priority===3&&t.push(`<span class="task-priority">Alta</span>`),e.priority===1&&t.push(`<span>Baja</span>`),!He(N,e.id).some(e=>e.kind===`task`))){let n=O(N,j,e);t.push(`<span class="task-planning" title="Trabajo pendiente · tiempo reservado hasta la entrega · tiempo sin reservar">${D(n.remaining)} pendientes · ${D(n.reserved)} reservadas · ${D(n.unreserved)} sin reservar</span>`)}return t.join(``)}function Wt(e,t){let n=Ve(N,e).filter(e=>e.calendar===t&&(_t||!e.done)).sort($e);return n.length?`<ul class="task-tree">${n.map(e=>{let n=Ve(N,e.id).filter(e=>_t||!e.done),r=!e.collapsed,i=U(e.title);return`<li class="task-node ${e.kind}${e.done?` done`:``}">
      <div class="task-row">
        ${n.length?`<button class="task-toggle${r?` open`:``}" data-task-toggle="${e.id}" aria-label="${r?`Contraer`:`Desplegar`} ${i}" aria-expanded="${r}">${W(`chevron-right`,15)}</button>`:`<span class="task-toggle-spacer"></span>`}
        ${e.kind===`task`?`<label class="task-check"><input type="checkbox" data-task-done="${e.id}" ${e.done?`checked`:``} ${Ge(N,e.id).done>0&&!e.done?`data-partial="true"`:``}><span class="sr-only">Completar ${i}</span><span class="task-box">${W(`check`,12)}</span></label>`:`<span class="task-folder">${W(`folder`,16)}</span>`}
        ${n.length?`<button class="task-title task-title-toggle" data-task-toggle="${e.id}" aria-expanded="${r}">${i}</button>`:`<span class="task-title">${i}</span>`}
        <span class="task-meta">${Ut(e)}</span>
        <span class="task-actions">
          <button class="icon-btn" data-task-add="${e.id}" title="Añadir dentro" aria-label="Añadir dentro de ${i}">${W(`plus`,15)}</button>
          <button class="icon-btn" data-task-edit="${e.id}" title="Editar" aria-label="Editar ${i}">${W(`pencil`,15)}</button>
        </span>
      </div>
      ${r?Wt(e.id,t):``}
    </li>`}).join(``)}</ul>`:``}function Gt(){let e=m.filter(e=>H.has(e.id));return`<main class="main tasks"><div class="section-head"><div><h1>Tareas</h1><p>Organiza entregas y pendientes por asignatura, con subtareas dentro de cada una.</p></div>
      <button class="primary new-event" data-action="new-task">${W(`plus`,18)} Nuevo</button></div>
    ${Ht()}
    <label class="hide-done"><input type="checkbox" name="show-done" ${_t?`checked`:``}> Mostrar completadas</label>
    ${e.map(e=>{let t=Wt(void 0,e.id),n=Ft().filter(t=>t.calendar===e.id).length;return`<section class="task-section ${e.id}" aria-labelledby="tasks-${e.id}">
        <h2 id="tasks-${e.id}"><span class="dot"></span>${e.name}<span class="nav-count">${Et(n,`pendiente`,`pendientes`)}</span></h2>
        ${t||`<p class="mail-empty">No hay nada aquí todavía.</p>`}
      </section>`}).join(``)||`<p class="mail-empty">Activa algún calendario en la barra lateral para ver sus tareas.</p>`}
  </main>`}function Kt(e,t=``){let n=!!e.id,r=Xe(N,e.id).sort((e,t)=>e.calendar.localeCompare(t.calendar)||Ue(N,e.id).localeCompare(Ue(N,t.id),`es`)),i=e.calendar??`uni`,a=E(N,e.id??``).length,o=e.kind===`group`?`grupo`:`tarea`,s=!n&&!e.mailId,c=!n||e.kind===`task`;A.innerHTML=`${$(n?`Editar ${o}`:e.mailId?`Nueva tarea desde un correo`:e.parentId?`Añadir dentro`:`Nuevo`)}
    ${t?`<p class="task-note">${W(`sparkles`,15)} ${U(t)}</p>`:``}
    <form id="task-form" ${n?`data-id="${e.id}"`:``}>
      ${s?`<div class="kind-switch" role="radiogroup" aria-label="Tipo">
        <label><input type="radio" name="kind" value="task" ${e.kind===`task`?`checked`:``}>${W(`list-checks`,16)} Tarea</label>
        <label><input type="radio" name="kind" value="group" ${e.kind===`group`?`checked`:``}>${W(`folder`,16)} Grupo</label>
      </div>
      <p class="group-only kind-hint">Un grupo es una asignatura, un tema o un proyecto. Puede contener tareas y otros grupos, y se pliega como un toggle.</p>`:`<input type="hidden" name="kind" value="${e.kind}">`}
      ${e.mailId&&!n?`<input type="hidden" name="mail-id" value="${e.mailId}">`:``}
      <label>Título<input name="title" required maxlength="80" value="${U(e.title??``)}" placeholder="${s?`Ej.: Práctica 3 o Bases de datos`:e.kind===`group`?`Bases de datos`:`Entregar la práctica 3`}"></label>
      ${c?`<label class="task-only">Fecha límite<input type="date" name="due" value="${e.due??``}"></label>`:``}
      <label>Dentro de<select name="task-parent"><option value="">Nada (nivel superior)</option>
        ${r.map(t=>`<option value="${t.id}" ${t.id===e.parentId?`selected`:``}>${wt(t.calendar).name} › ${U(Ue(N,t.id))}</option>`).join(``)}
      </select></label>
      <details class="event-options"><summary>Más opciones</summary><div>
        <label>Calendario<select name="calendar" ${e.parentId?`disabled`:``}>${m.map(e=>`<option value="${e.id}" ${e.id===i?`selected`:``}>${e.name}</option>`).join(``)}</select></label>
        ${c?`<div class="form-row task-only"><label>Tiempo estimado (h)<input type="number" name="estimate" min="0.25" max="40" step="any" value="${e.estimate?e.estimate/60:``}" placeholder="2"></label>
        <label>Prioridad<select name="priority"><option value="">Normal</option>
          ${[3,1].map(t=>`<option value="${t}" ${e.priority===t?`selected`:``}>${ce[t]}</option>`).join(``)}</select></label></div>`:``}
      </div></details>
      <p class="form-error" role="alert"></p>
      <div class="dialog-actions">
        ${n?`<button class="danger outline" type="button" data-action="delete-task" data-id="${e.id}">Eliminar${a?` (y ${Et(a,`elemento`,`elementos`)} dentro)`:``}</button>`:`<button class="outline" type="button" data-action="close-dialog">Cancelar</button>`}
        <button class="primary">${n?`Guardar`:`Crear`}</button>
      </div>
    </form>`,A.showModal(),A.querySelector(`input[name="title"]`)?.focus()}function qt(){if(!z)return``;let e=j.find(e=>e.id===z?.targetId),t=j.filter(e=>e.id!==z?.targetId),n=t.find(e=>e.id===z?.overlapWith),r=!!e?.locked,i=!(!z.overlapWith||e&&n&&w(e,n)),a=pe(t,z,M),o=v(z),s=Lt(z,e),c=!!(s&&z.date>s),l=(a.length||o)&&!z.overlapWith&&!r?me(t,z,_(),s):void 0,u=!!z.targetId,d=u&&z.source===`mail`,f=u&&!e,p=u?`Confirmar cambio`:`Confirmar`,ee=z.source===`manual`?`Guardar en este hueco`:`Usar hueco`,te=a.length||o?`${l?`<button class="primary" data-action="alternative">${ee}</button>`:``}
       ${d&&!o&&!c?`<button class="outline" data-action="accept-overlap">Aceptar con solape</button>`:``}`:`<button class="primary" data-action="confirm">${p}</button>`,ne=f||r||i||o||c||a.length>0,re=f?`Evento original no disponible`:r?`Horario bloqueado`:i?`El solape ya no está disponible`:o?`Ese horario ya ha pasado`:c?`El horario supera la fecha límite`:a.length?`Hay un conflicto`:n?`Propuesta para resolver el solape`:`Horario disponible`;return`<section class="proposal" aria-label="${u?`Propuesta de cambio de horario`:`Propuesta de evento`}">
    <div class="proposal-title ${ne?`warning`:``}">${W(ne?`triangle-alert`:`circle-check`,17)}
      <strong>${re}</strong></div>
    <strong class="proposal-event">${U(z.title)}</strong>
    ${r&&e?`<p>Desbloquea el horario en el detalle del evento para moverlo.</p><div>${G(e)}</div>`:e?`<dl class="change-times">
      <div><dt>Antes</dt><dd>${G(e)}</dd></div>
      <div><dt>Después</dt><dd>${G(z)}</dd></div>
    </dl>`:`<div>${G(z)}</div>`}
    <div class="${z.calendar} proposal-calendar"><span class="dot"></span>${wt(z.calendar).name}</div>
    ${n&&!i&&!r?`<p class="slot-explanation">Se mantiene «${U(n.title)}» en su horario.</p>`:``}
    ${(a.length||o)&&!f&&!r&&!i?`<ul>${a.map(e=>`<li><strong>${U(e.title)}</strong> · ${St(e)}</li>`).join(``)}</ul>
      <div class="slot-explanation">${l?`Siguiente hueco <strong>${G(l)}</strong>`:z.overlapWith?`Vuelve a resolver el solape para revisar otro horario.`:`No hay un hueco libre en los próximos 7 días.`}</div>`:``}
    <div class="proposal-actions"><button class="outline" data-action="dismiss">${d?`Volver al correo`:`Descartar`}</button>${f||r||i||c?``:te}</div>
  </section>`}function Jt(){return B?`<section class="proposal move-choices" aria-label="Eventos para mover">
    ${B.events.map(e=>`<button class="outline" data-move-event="${e.id}">
      <strong>${U(e.title)}</strong><span>${G(e)}</span>
    </button>`).join(``)}
    <button class="outline" data-action="dismiss">Descartar</button>
  </section>`:``}function Yt(){return`<aside class="axel" aria-label="Axel, asistente">
    <div class="axel-header">${bt(`tiny`)}<div><h2>Axel</h2><p>Tu asistente de agenda</p></div>${Tt(`toggle-axel`,`Cerrar Axel`,`panel-right-close`)}</div>
    <div class="conversation">
      <div class="assistant-welcome">${bt()}<div class="welcome-sparkle">${W(`sparkles`,19)}</div></div>
      <div class="bubble assistant greeting"><strong>¡Hola, Rafa!</strong><p>Dime qué quieres agendar, qué día y a qué hora.</p></div>
      <div class="quick-prompts"><span>Prueba con</span>${Dt.map((e,t)=>`<button data-example="${t}">${W(t===0?`list-checks`:t===2||t===4?`briefcase-business`:`book-open`,15)} ${e}</button>`).join(``)}</div>
      ${V.map(e=>`<div class="bubble ${e.type}">${U(e.text)}</div>`).join(``)}
      ${Jt()}
      ${qt()}
    </div>
    <div class="axel-input"><form id="axel-form"><label class="sr-only" for="axel-message">Mensaje para Axel</label><input id="axel-message" name="message" placeholder="Escribe a Axel…" maxlength="140" required><button class="primary" aria-label="Enviar mensaje">${W(`arrow-up`,18)}</button></form><small>${W(`sparkles`,13)} Axel está en modo demo</small></div>
  </aside>`}function Y(){let e=k.querySelector(`.schedule-scroll`),t=k.querySelector(`.conversation`);k.innerHTML=`<header class="topbar"><button class="brand" data-action="agenda" aria-label="Axis, ir a agenda"><img src="./axis-logo.png" alt="Axis"></button>
    <div class="top-actions"><span class="today-label">${W(`calendar-days`,16)} ${xt(C(g(),{weekday:`long`,day:`numeric`,month:`long`}))}</span>${Bt()}<button class="outline axel-toggle" data-action="toggle-axel" aria-pressed="${R}">${W(`sparkles`,16)} Axel</button></div>
    </header><div class="workspace ${R?``:`without-axel`}">${kt()}${I===`agenda`?Mt():I===`inbox`?Pt():Gt()}${R?Yt():``}</div>`,k.querySelectorAll(`input[data-partial]`).forEach(e=>{e.indeterminate=!0});let n=k.querySelector(`.schedule-scroll`);n&&e&&(n.scrollLeft=e.scrollLeft,n.scrollTop=e.scrollTop);let r=k.querySelector(`.conversation`);r&&t&&(r.scrollTop=t.scrollTop)}function X(){requestAnimationFrame(()=>{let e=k.querySelector(`.conversation`);e&&(e.scrollTop=e.scrollHeight)})}function Z(e){B=void 0,z=e,R=!0,Y(),X()}function Q(e){V.push({type:`assistant`,text:e}),Y(),X()}function Xt(e,t){if(e.locked){Q(`«${e.title}» tiene el horario bloqueado. Puedes desbloquearlo desde su detalle.`);return}let{date:n=e.date,start:r=e.start,end:i=r+e.end-e.start}=t;i>1320?Q(`El evento terminaría después de las 22:00. Prueba con una hora anterior o indica la hora de fin.`):Z({targetId:e.id,source:`axel`,title:e.title,calendar:e.calendar,date:n,start:r,end:i,taskId:e.taskId})}function Zt(e){if(!e.trim())return;if(V.push({type:`user`,text:e.trim()}),B=void 0,/^[¿\s]*(?:qu[eé]\s+(?:hago|deber[ií]a\s+hacer|tengo\s+que\s+hacer)|recomi[eé]ndame|organ[ií]zame)/iu.test(e)){Vt();return}let t=Ie(e,P);if(t!==void 0){if(z=void 0,!t){Q(`Prueba con «Mueve la reunión de prácticas al viernes a las 12:00», «Mueve la reunión de prácticas del jueves a las 16:00» o «Cámbiame la reunión de prácticas al viernes» (mantiene la hora).`);return}let e=Re(j,t.title,t.fromDate);if(e.length)e.length===1?Xt(e[0],t):(B={request:t,events:e},Q(`Hay varios eventos que coinciden. Elige cuál quieres mover.`));else{let e=t.fromDate?` para el ${C(t.fromDate,{weekday:`long`,day:`numeric`,month:`long`})}`:``;Q(`No encuentro «${t.title}»${e} en tu agenda. Revisa el título y el día del evento.`)}return}let n=Me(e,P);n?Z(n):(z?.source===`axel`&&(z=void 0),V.push({type:`assistant`,text:`Prueba con «Tengo una tutoría el jueves a las 17:00». También puedes decir «el siguiente jueves», «el jueves 3» o «el 27/11». Las fechas explícitas y relativas se interpretan desde hoy; también puedes decir «hoy», «mañana» o «pasado mañana». Si omites el día, uso el seleccionado. Para indicar la duración, di «Estudiar mates el 3 de diciembre de 9 a 11». Si solo das la hora de inicio, reservo 1 hora. El horario va de 08:00 a 22:00.`}),Y(),X())}function Qt(e=!1){if(!z)return;let{targetId:t,overlapWith:n,...r}=z,i=j.find(e=>e.id===t);if(r.mailId&&(ht.includes(r.mailId)||j.some(e=>e.mailId===r.mailId)||N.some(e=>e.mailId===r.mailId))){z=void 0,Y();return}let a=Lt(r,i);if(v(r)||a&&r.date>a)Y(),X();else{if(r.taskId&&!i){let e=N.find(e=>e.id===r.taskId);if(!e||e.done||O(N,j,e).unreserved<r.end-r.start){z=void 0,Q(`La planificación de esta tarea ha cambiado. Pide una nueva recomendación.`);return}}if(t&&(!i||i.locked))Y();else{if(n){let e=j.find(e=>e.id===n);if(!i||!e||!w(i,e)){Y();return}let a=_e(j,[i,e],M,_(),It());if(!a||a.id!==t||a.date!==r.date||a.start!==r.start||a.end!==r.end){z=void 0,Q(`La agenda cambió. Pulsa «Resolver solape» para revisar una propuesta nueva.`);return}}!(i&&e&&r.source===`mail`)&&pe(j.filter(e=>e.id!==t),r,M).length?(Y(),X()):(z=void 0,matchMedia(`(max-width: 900px)`).matches&&(R=!1),$t(r,i,e))}}}function $t(e,t,n=!1){if(t){let{date:r,start:i,end:a}=e;j=j.map(e=>e.id===t.id?{...e,date:r,start:i,end:a}:e),e.mailId&&(ht=[...ht,e.mailId]),V.push({type:`assistant`,text:`«${t.title}» se ha actualizado al ${G(e)}.`}),n&&V.push({type:`assistant`,text:`Desde la agenda, pulsa «Resolver solape» para que busque un hueco.`})}else j=[...j,{...e,id:crypto.randomUUID()}];H.add(e.calendar),P=e.date,I=`agenda`,e.source===`axel`&&!t&&V.push({type:`assistant`,text:`«${e.title}» está en tu agenda el ${C(e.date,{weekday:`long`,day:`numeric`,month:`long`})} de ${S(e.start)} a ${S(e.end)}.`}),Y(),X(),q(t?`Horario actualizado en la agenda`:`Evento añadido a la agenda`)}var en=e=>`<label>Prioridad<select name="priority">
  <option value="">Heredar del calendario${e?` (${ce[M[e.calendar]]})`:``}</option>
  ${[3,2,1].map(t=>`<option value="${t}" ${e?.priority===t?`selected`:``}>${ce[t]}</option>`).join(``)}
  </select></label>
  <label class="event-lock"><input type="checkbox" name="locked" ${e?.locked?`checked`:``}> Horario bloqueado</label>`;function tn(e){let t=Number(e.get(`priority`));return{priority:t===1||t===2||t===3?t:void 0,locked:e.has(`locked`)}}var $=e=>`<div class="dialog-head"><h2>${e}</h2>${Tt(`close-dialog`,`Cerrar`,`x`)}</div>`;function nn(e=P,t=600){A.innerHTML=`${$(`Nuevo evento`)}<form id="event-form">
    <label>Título<input name="title" required maxlength="80" placeholder="Nombre del evento"></label>
    <label>Calendario<select name="calendar">${m.map(e=>`<option value="${e.id}">${e.name}</option>`).join(``)}</select></label>
    <label>Fecha<input type="date" name="date" required value="${e}"></label>
    <div class="form-row"><label>Empieza<input type="time" name="start" required value="${S(t)}"></label><label>Termina<input type="time" name="end" required value="${S(Math.min(t+60,le))}"></label></div>
    <details class="event-options"><summary>Más opciones</summary><div>${en()}</div></details>
    <p class="form-error" role="alert"></p><div class="dialog-actions"><button class="outline" type="button" data-action="close-dialog">Cancelar</button><button class="primary">Guardar evento</button></div></form>`,A.showModal()}function rn(){A.innerHTML=`${$(`Prioridad de calendarios`)}<p>Los eventos pueden heredar esta prioridad. Axel la usa para decidir qué evento flexible mover.</p>
    <form id="priority-form">${m.map(e=>`<label class="priority-row ${e.id}"><span class="dot"></span><span>${e.name}</span><select name="${e.id}">
    ${[3,2,1].map(t=>`<option value="${t}" ${M[e.id]===t?`selected`:``}>${ce[t]}</option>`).join(``)}</select></label>`).join(``)}
    <div class="dialog-actions"><button class="primary">Guardar prioridades</button></div></form>`,A.showModal()}function an(e){let t=j.find(t=>t.id===e);if(!t)return;let n=pe(j.filter(t=>t.id!==e),t,M);A.innerHTML=`${$(U(t.title))}
    <p class="${t.calendar} proposal-calendar"><span class="dot"></span>${wt(t.calendar).name}</p>
    <p>${G(t)}</p>
    ${n.length?`<p class="warning">Coincide con ${n.map(e=>U(e.title)).join(`, `)}.</p>`:``}
    <form id="event-settings" data-id="${t.id}">
      ${en(t)}
      <div class="dialog-actions">
        <button class="danger outline" type="button" data-action="delete" data-id="${t.id}">Eliminar evento</button>
        ${n.length?`<button class="outline" type="button" data-action="resolve-overlap" data-id="${t.id}">Resolver solape</button>`:``}
        <button class="primary">Guardar</button>
      </div>
    </form>`,A.open||A.showModal()}function on(e){let t=F===`day`?P:fe(P),n=F===`day`?P:x(t,6),r=he(j.filter(e=>e.date>=t&&e.date<=n)).filter(t=>!e||t.some(t=>t.id===e));A.innerHTML=`${$(`Resolver solape`)}
    <div class="overlap-list">${r.map(([e,t])=>{let n=e.locked&&t.locked;return`<section class="overlap-pair">
        ${[e,t].map(e=>`<div class="overlap-event"><strong>${U(e.title)}</strong>
          <span>${G(e)}</span>
          <span>${ce[T(e,M)]}${e.locked?` · Horario bloqueado`:``}</span>
          ${n?`<button class="outline" data-event="${e.id}">Editar «${U(e.title)}»</button>`:``}
        </div>`).join(``)}
        ${n?`<p class="warning">Ambos horarios están bloqueados. Elige qué evento desbloquear.</p>`:`<button class="primary" data-resolve-pair="${e.id},${t.id}">Ver propuesta de Axel</button>`}
      </section>`}).join(``)||`<p>Ya no hay solapes en esta vista.</p>`}</div>`,A.open||A.showModal(),A.querySelector(`[data-resolve-pair], [data-event], [data-action="close-dialog"]`)?.focus()}function sn(e,t){let n=j.find(t=>t.id===e),r=j.find(e=>e.id===t);if(!n||!r||!w(n,r)||n.locked&&r.locked){on();return}let i=_e(j,[n,r],M,_(),It());if(A.close(),!i){z=void 0,B=void 0,R=!0,Q(`No encuentro un hueco libre para el evento de menor prioridad entre los seis días anteriores y posteriores al solape, sin usar fechas pasadas ni superar la entrega.`);return}let a=i.id===n.id?r:n,{id:o,title:s,calendar:c,date:l,start:u,end:d}=i;Z({title:s,calendar:c,date:l,start:u,end:d,targetId:o,source:`axel`,overlapWith:a.id}),k.querySelector(`.proposal [data-action="confirm"]`)?.focus({preventScroll:!0})}function cn(e,t){let n=t.matches(`:focus-visible`);switch(e){case`agenda`:case`inbox`:case`tasks`:I=e;break;case`new-task`:Kt({kind:`task`});return;case`alerts`:L=!L;break;case`dismiss-alerts`:gt=[...new Set([...gt,...J().map(e=>e.id)])];break;case`delete-task`:{let e=N.find(e=>e.id===t.dataset.id);if(!e)break;let n=new Set([e.id,...E(N,e.id)]),r=j.filter(e=>e.taskId&&n.has(e.taskId)&&!v(e));if(!window.confirm(`¿Eliminar «${e.title}» y sus elementos internos?${r.length?` También se eliminarán ${r.length} sesiones futuras asociadas.`:``}`))return;N=Je(N,e.id);let i=new Set(r.map(e=>e.id));j=j.filter(e=>!i.has(e.id)).map(e=>e.taskId&&n.has(e.taskId)?{...e,taskId:void 0}:e),A.close(),q(e?.kind===`group`?`Grupo eliminado`:`Tarea eliminada`);break}case`previous`:case`next`:P=x(P,(e===`next`?1:-1)*(F===`week`?7:1));break;case`today`:P=g();break;case`week`:case`day`:F=e;break;case`toggle-axel`:R=!R;break;case`new`:nn();return;case`resolve-overlap`:on(t.dataset.id);return;case`priorities`:rn();return;case`close-dialog`:A.close();return;case`dismiss`:B=void 0,z?.targetId&&z.source===`mail`&&(I=`inbox`,matchMedia(`(max-width: 900px)`).matches&&(R=!1)),z=void 0;break;case`confirm`:Qt();return;case`accept-overlap`:Qt(!0);return;case`alternative`:if(z&&!z.overlapWith&&!j.some(e=>e.id===z?.targetId&&e.locked)){let e=me(j.filter(e=>e.id!==z?.targetId),z,_(),Lt(z,j.find(e=>e.id===z?.targetId)));if(e&&(z={...z,...e},z.source===`manual`)){Qt();return}}Y(),X();return;case`delete`:j=j.filter(e=>e.id!==t.dataset.id),A.close(),q(`Evento eliminado`);break;default:return}Y();let r=k.querySelector(`[data-action="${e}"]`);r&&n&&r.focus()}document.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(L&&!e.target.closest(`.alerts-wrap`)&&(L=!1,Y()),!t)return;let n=t.dataset;if(n.action)cn(n.action,t);else if(n.date)P=n.date,I===`agenda`&&Y();else if(n.resolvePair){let[e,t]=n.resolvePair.split(`,`);sn(e,t)}else if(n.taskToggle)N=N.map(e=>e.id===n.taskToggle?{...e,collapsed:!e.collapsed}:e),Y(),k.querySelector(`[data-task-toggle="${n.taskToggle}"]`)?.focus();else if(n.alertGo){let e=J().find(e=>e.id===n.alertGo);if(L=!1,!e){Y();return}if(I=e.target.page,e.target.date&&(P=e.target.date),Y(),e.target.eventId&&on(e.target.eventId),e.target.taskId){let t=N.find(t=>t.id===e.target.taskId);if(t){H.add(t.calendar);let e=new Set(He(N,t.id).map(e=>e.id));N=N.map(t=>e.has(t.id)?{...t,collapsed:!1}:t),Y(),k.querySelector(`[data-task-edit="${t.id}"]`)?.focus()}e.action===`Ver recomendación`&&Vt(e.target.taskId)}}else if(n.alertDismiss)gt=[...gt,n.alertDismiss],Y(),k.querySelector(`[data-alert-go], [data-action="alerts"]`)?.focus();else if(n.recommend)Vt(n.recommend);else if(n.mailTask){let e=Be.find(e=>e.id===n.mailTask);if(!e||!K(e)||e.targetId)return;let t=N.find(t=>t.id===e.groupId);Kt({kind:`task`,title:e.title,calendar:t?.calendar??e.calendar,parentId:t?.id,due:e.due??e.date,estimate:e.estimate??e.end-e.start,mailId:e.id},`Axel ha preparado esta tarea a partir del correo de ${e.sender}. Revísala antes de guardarla.`)}else if(n.taskAdd){let e=N.find(e=>e.id===n.taskAdd);Kt({kind:`task`,parentId:n.taskAdd,calendar:e?.calendar})}else if(n.taskEdit){let e=N.find(e=>e.id===n.taskEdit);e&&Kt(e)}else if(n.event)an(n.event);else if(n.example!==void 0)Zt(Dt[Number(n.example)]);else if(n.slot){let[e,t]=n.slot.split(`,`);nn(e,Number(t))}else if(n.moveEvent&&B){let e=j.find(e=>e.id===n.moveEvent),t=B.request;B=void 0,e?Xt(e,t):Q(`Ese evento ya no está en tu agenda.`)}else if(n.mail){let e=Be.find(e=>e.id===n.mail);if(!e||!K(e))return;let t=j.find(t=>t.id===e.targetId);Z({title:t?.title??e.title,calendar:t?.calendar??e.calendar,date:e.date,start:e.start,end:e.end,source:`mail`,mailId:e.id,targetId:e.targetId}),k.querySelector(`.proposal button`)?.focus({preventScroll:!0})}}),document.addEventListener(`change`,e=>{let t=e.target;if(t.dataset.taskDone){let e=t.dataset.taskDone,n=new Set(N.filter(e=>e.done).map(e=>e.id));N=qe(N,e,t.checked);let r=N.filter(e=>e.done&&!n.has(e.id)).flatMap(e=>tt(j,e.id)).filter(e=>!v(e));if(r.length&&window.confirm(`¿Liberar ${r.length} sesiones futuras de las tareas que acabas de completar?`)){let e=new Set(r.map(e=>e.id));j=j.filter(t=>!e.has(t.id))}Y(),k.querySelector(`[data-task-done="${e}"]`)?.focus();return}if(t.name===`show-done`){_t=t.checked,Y(),k.querySelector(`input[name="show-done"]`)?.focus();return}if(t.name===`task-parent`){let e=N.find(e=>e.id===t.value),n=t.form?.elements.namedItem(`calendar`);n&&(e&&(n.value=e.calendar),n.disabled=!!e);return}let n=t.dataset.calendar;if(!n)return;t.checked?H.add(n):H.delete(n);let r=t===document.activeElement;Y(),r&&k.querySelector(`[data-calendar="${n}"]`)?.focus()}),document.addEventListener(`submit`,e=>{let t=e.target,n=new FormData(t);if(e.preventDefault(),t.id===`axel-form`)Zt(String(n.get(`message`))),k.querySelector(`#axel-message`)?.focus({preventScroll:!0});else if(t.id===`priority-form`){for(let{id:e}of m){let t=Number(n.get(e));(t===1||t===2||t===3)&&(M[e]=t)}A.close(),Y(),q(`Prioridades guardadas`)}else if(t.id===`task-form`){let e=String(n.get(`title`)).trim();if(!e){t.querySelector(`.form-error`).textContent=`Escribe un título.`;return}let r=String(n.get(`task-parent`)||``)||void 0,i=N.find(e=>e.id===r),a=n.get(`kind`)===`group`?`group`:`task`,o=String(n.get(`estimate`)||``),s=Number(n.get(`priority`)),c={title:e,kind:a,parentId:r,calendar:i?.calendar??n.get(`calendar`),due:a===`task`&&String(n.get(`due`)||``)||void 0,estimate:a===`task`&&o&&Math.round(Number(o)*60)||void 0,priority:a===`task`&&(s===1||s===2||s===3)?s:void 0},l=String(n.get(`mail-id`)||``)||void 0,u=t.dataset.id;u?N=Ye(N,u,c):(N=Ke([...N,{...c,mailId:l,id:crypto.randomUUID()}]),i?.collapsed&&(N=Ye(N,i.id,{collapsed:!1}))),A.close(),I=`tasks`,H.add(c.calendar),Y(),q(u?`Cambios guardados`:a===`group`?`Grupo creado`:`Tarea creada`)}else if(t.id===`event-settings`)j=j.map(e=>e.id===t.dataset.id?{...e,...tn(n)}:e),A.close(),Y(),q(`Ajustes del evento guardados`);else if(t.id===`event-form`){let e=e=>{let[t,r]=String(n.get(e)).split(`:`).map(Number);return t*60+r},r=e(`start`),i=e(`end`),a=String(n.get(`title`)).trim();if(!a||!Number.isFinite(r+i)||r<480||i>1320||i<=r){t.querySelector(`.form-error`).textContent=`Introduce un título y un intervalo válido entre las 08:00 y las 22:00.`;return}let o={title:a,date:String(n.get(`date`)),start:r,end:i,calendar:n.get(`calendar`),source:`manual`,...tn(n)};A.close(),pe(j,o,M).length?(Z(o),k.querySelector(`.proposal .outline`)?.focus({preventScroll:!0})):$t(o)}}),Y();var ln=g();window.setInterval(()=>{let e=g();A.open||k.querySelector(`#axel-message:focus`)||e!==ln&&(P===ln&&(P=e),ln=e,Y())},3e4),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&L&&(L=!1,Y(),k.querySelector(`[data-action="alerts"]`)?.focus())});var un=J().filter(e=>e.level===`high`);un.length&&q(`${Et(un.length,`aviso importante`,`avisos importantes`)}. ${un[0].text}`);