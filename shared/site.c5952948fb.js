(()=>{var L=`
attribute vec2 aPos;
varying vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }
`,I=`
precision highp float;
varying vec2 vUv;
uniform vec2 uRes;        // drawing buffer size, px
uniform float uFlute;     // flute width in buffer px (0 = none)
uniform vec2 uHaze;       // main haze centre, uv (0,0 bottom left)
uniform vec2 uHaze2;
uniform float uHazeK;     // haze strength (0..1)
uniform vec2 uCoralPos;
uniform float uCoral;     // coral glow strength
uniform float uTime;
uniform vec4 uCalm[6];    // calm zones: centre uv, radii uv. The light dims softly under text.

float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.03; a*=.5; } return v; }

vec3 lightField(vec2 uv){
  float asp = uRes.x/uRes.y;
  vec2 p = vec2(uv.x*asp, uv.y);
  vec3 deep = vec3(0.030,0.052,0.112);
  vec3 navy = vec3(0.078,0.129,0.239);
  vec3 haze = vec3(0.58,0.63,0.73);
  vec3 col = mix(deep, navy, smoothstep(0.0, 1.0, uv.y*0.85 + 0.08));
  float n = fbm(p*1.5 + vec2(3.1, uTime*0.02));
  vec2 h = vec2(uHaze.x*asp, uHaze.y);
  float d = length((p - h)*vec2(0.75,1.2)) + (n-0.5)*0.38;
  float hz = exp(-d*d*4.2);
  vec2 h2 = vec2(uHaze2.x*asp, uHaze2.y);
  float d2 = length((p - h2)*vec2(1.0,1.5)) + (n-0.5)*0.3;
  hz += 0.5*exp(-d2*d2*7.0);
  col = mix(col, haze, clamp(hz,0.,1.)*uHazeK);
  vec2 c = vec2(uCoralPos.x*asp, uCoralPos.y);
  float dc = length((p - c)*vec2(1.0,0.8)) + (fbm(p*2.2+7.+uTime*0.03)-0.5)*0.22;
  float cg = exp(-dc*dc*9.0) * uCoral;
  col = mix(col, vec3(1.0,0.42,0.36), clamp(cg,0.,1.)*0.70);
  return col;
}

void main(){
  vec2 frag = vUv*uRes;
  vec3 col;
  if (uFlute > 0.5) {
    // fluted glass: each vertical flute is a small cylinder lens. It squeezes and flips the light behind it,
    // smears it vertically (5 taps), darkens the seam and catches a thin lit edge.
    float w = uFlute;
    float id = floor(frag.x / w);
    float f = fract(frag.x / w);
    float centre = (id + 0.5) * w;
    float bend = (f - 0.5) * w * -5.0 + (hash(vec2(id, 1.0))-0.5)*w*0.9;
    vec3 acc = vec3(0.);
    for (int k=-2; k<=2; k++){
      vec2 q = vec2(centre + bend, frag.y + float(k)*uRes.y*0.012) / uRes;
      acc += lightField(q);
    }
    col = acc/5.0;
    float edge = smoothstep(0.0, 0.12, f) * smoothstep(1.0, 0.84, f);
    col *= mix(0.74, 1.0, edge);
    col += vec3(0.95,0.96,1.0) * 0.085 * smoothstep(0.60, 0.78, f) * smoothstep(0.94, 0.78, f);
  } else {
    col = lightField(vUv);
  }
  for (int i = 0; i < 6; i++) {
    vec4 r = uCalm[i];
    if (r.z > 0.0) {
      float e = length((vUv - r.xy) / r.zw);
      float m = 1.0 - smoothstep(0.2, 1.0, e);
      col = mix(col, vec3(0.034,0.058,0.125), m * 0.55);
    }
  }
  col += (hash(frag + 0.37) - 0.5) * 0.03;
  gl_FragColor = vec4(col, 1.0);
}
`,E={default:{d:{haze:[.72,.78],haze2:[.12,.2],hk:.62,coral:[.78,.48],ck:.55,calm:[[.2,.55,.32,.5]]},m:{haze:[.6,.86],haze2:[.2,.25],hk:.55,coral:[.8,.6],ck:.45,calm:[[.4,.6,.7,.4]]}},investing:{d:{haze:[.56,.78],haze2:[.95,.9],hk:.72,coral:[.62,.56],ck:.95,calm:[[.15,.62,.2,.42],[.15,.1,.22,.2]]},m:{haze:[.4,.9],haze2:[.9,.1],hk:.55,coral:[.65,.45],ck:.6,calm:[[.4,.76,.8,.22]]}},writing:{d:{haze:[.7,.82],haze2:[.1,.15],hk:.64,coral:[.48,.42],ck:.45,calm:[[.15,.6,.22,.45]]},m:{haze:[.6,.92],haze2:[.2,.2],hk:.55,coral:[.6,.45],ck:.4,calm:[[.4,.76,.8,.22]]}},tools:{d:{haze:[.72,.8],haze2:[.1,.12],hk:.62,coral:[.9,.5],ck:.5,calm:[[.15,.6,.22,.45]]},m:{haze:[.6,.92],haze2:[.2,.2],hk:.55,coral:[.8,.4],ck:.4,calm:[[.4,.76,.8,.22]]}},about:{d:{haze:[.3,.92],haze2:[.95,.75],hk:.62,coral:[.86,.2],ck:.42,calm:[[.3,.3,.42,.34],[.8,.28,.24,.34]]},m:{haze:[.5,.95],haze2:[.9,.6],hk:.55,coral:[.85,.2],ck:.35,calm:[[.5,.45,.8,.45]]}},contact:{d:{haze:[.74,.8],haze2:[.08,.15],hk:.62,coral:[.76,.45],ck:.45,calm:[[.2,.55,.28,.5]]},m:{haze:[.6,.92],haze2:[.2,.2],hk:.55,coral:[.8,.3],ck:.35,calm:[[.4,.7,.8,.3]]}},index:{d:{haze:[.86,.9],haze2:[.1,.08],hk:.66,coral:[.86,.32],ck:.5,calm:[[.36,.5,.42,.45]]},m:{haze:[.8,.95],haze2:[.1,.1],hk:.55,coral:[.85,.2],ck:.4,calm:[[.45,.55,.8,.45]]}},read:{d:{haze:[.85,.85],haze2:[.08,.95],hk:.68,coral:[.9,.25],ck:.35,calm:[[.12,.55,.16,.5]]},m:{haze:[.5,1],haze2:[.1,.2],hk:.5,coral:[.9,.2],ck:.3,calm:[]}}};function C(e={}){let o=matchMedia("(prefers-reduced-transparency: reduce)").matches,t=document.createElement("canvas");t.id="light",t.setAttribute("aria-hidden","true");let a=t.getContext("webgl",{antialias:!1,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!a||o)return null;let n=(h,v)=>{let f=a.createShader(h);return a.shaderSource(f,v),a.compileShader(f),a.getShaderParameter(f,a.COMPILE_STATUS)||console.warn(a.getShaderInfoLog(f)),f},c=a.createProgram();a.attachShader(c,n(a.VERTEX_SHADER,L)),a.attachShader(c,n(a.FRAGMENT_SHADER,I)),a.linkProgram(c),a.useProgram(c);let l=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,l),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);let r=a.getAttribLocation(c,"aPos");a.enableVertexAttribArray(r),a.vertexAttribPointer(r,2,a.FLOAT,!1,0,0);let u=h=>a.getUniformLocation(c,h),i=E[e.preset]||E[document.body.dataset.light]||E.default;function s(){let h=innerWidth,v=innerHeight,f=h<760,g=f?i.m:i.d;t.width=h,t.height=v,a.viewport(0,0,h,v),a.uniform2f(u("uRes"),h,v),a.uniform1f(u("uFlute"),f?9:12),a.uniform2f(u("uHaze"),...g.haze),a.uniform2f(u("uHaze2"),...g.haze2),a.uniform1f(u("uHazeK"),g.hk),a.uniform2f(u("uCoralPos"),...g.coral),a.uniform1f(u("uCoral"),g.ck),a.uniform1f(u("uTime"),0);let T=f?[[.22,.97,.32,.05]]:[[.5,.965,.2,.06],[.07,.965,.09,.05]],U=(g.calm||[]).slice(0,6-T.length).concat(T).concat([[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]).slice(0,6);a.uniform4fv(u("uCalm"),new Float32Array(U.flat())),a.drawArrays(a.TRIANGLES,0,3)}s(),document.body.prepend(t),requestAnimationFrame(()=>t.classList.add("on"));let d=0,m=innerWidth;return addEventListener("resize",()=>{clearTimeout(d),d=setTimeout(()=>{(innerWidth!==m||Math.abs(innerHeight-t.height)>120)&&(m=innerWidth,s())},160)}),t}var W=new Set,k=0,b=0,y=null;function M(){return!y&&document.body&&(y=document.createElement("div"),y.setAttribute("aria-hidden","true"),y.style.cssText="position:fixed;left:0;top:0;width:1px;height:100vh;height:100svh;visibility:hidden;pointer-events:none;z-index:-1",document.body.appendChild(y)),y?y.offsetHeight:0}function V(){let e=window.visualViewport,o=document.documentElement,t=[e&&e.height*(e.scale||1),innerHeight,o.clientHeight,M()].filter(n=>n>100),a=[o.clientWidth,innerWidth].filter(n=>n>100);return{w:Math.round(Math.min(...a)),h:Math.round(Math.min(...t))}}var x=null;function w(){let e=V(),o=e.w!==k||e.h!==b;k=e.w,b=e.h;let t=document.documentElement;if(t.style.setProperty("--app-h",b+"px"),t.style.setProperty("--app-w",k+"px"),t.classList.toggle("vp-short",b<720),x){let a=window.visualViewport;x.textContent=`vp ${k}x${b} | inner ${innerWidth}x${innerHeight} | vv ${a?Math.round(a.width)+"x"+Math.round(a.height):"-"} | client ${t.clientWidth}x${t.clientHeight} | svh ${M()}`}o&&W.forEach(a=>a(k,b))}var R=0,z=()=>{cancelAnimationFrame(R),R=requestAnimationFrame(w)};w();addEventListener("resize",z);addEventListener("orientationchange",()=>setTimeout(w,120));window.visualViewport&&visualViewport.addEventListener("resize",z);addEventListener("pageshow",w);document.readyState==="loading"&&document.addEventListener("DOMContentLoaded",w);if(/[?&]vp\b/.test(location.search)){let e=()=>{x=document.createElement("div"),x.style.cssText="position:fixed;left:8px;right:8px;top:50%;z-index:99999;font:14px/1.3 system-ui;background:#000c;color:#fff;padding:8px;border-radius:8px;pointer-events:none",document.body.appendChild(x),w()};document.body?e():document.addEventListener("DOMContentLoaded",e)}location.protocol==="file:"&&addEventListener("pageswap",e=>{e.viewTransition&&e.viewTransition.skipTransition()});var $=[{id:"verbatim",name:"Verbatim",order:1,page:"verbatim.html",built:!0,short:"My video library, which I can ask"},{id:"agentos",name:"AgentOS",order:2,page:"agentos.html",built:!0,short:"A remote control for my Mac"},{id:"lifeos",name:"Life-OS",order:3,page:"lifeos.html",built:!0,short:"My notebook and planner"},{id:"hora",name:"Hora",order:4,page:"hora.html",built:!0,short:"My Mac focus timer"}];var p={origin:"https://aviraltripathi.in",email:"aviiral.work@gmail.com",formEndpoint:"",linkedin:"https://www.linkedin.com/in/avirall/",github:"https://github.com/avi-786"},H=$.slice().sort((e,o)=>e.order-o.order);var G=12.5,Y=.65,j=92;function q(e){let o=e.N*e.feeLo,t=e.N*e.feeHi,a=e.stake*Y,c=e.mult*G/(a/100)*j/10,l=c/e.px,r=l>t;return{mLo:o,mHi:t,dil:a,val:c,rev:l,over:r,cmp:t===0?"more than the market I sized, which is now nothing at all":r?"more than the whole market I sized":"which fits inside the market I sized",verdict:r?"That gap, and no filed revenue since March 2025, is why I would track Rezolv and not invest yet.":"So the price alone could work, but with no filed revenue since March 2025 I would still track Rezolv and not invest yet."}}function A(e){return e<10?(+e.toFixed(1)).toLocaleString("en-IN",{maximumFractionDigits:1}):Math.round(e).toLocaleString("en-IN")}var O=()=>document.documentElement.dataset.base||"",B=()=>{let e="home-a";try{e=sessionStorage.getItem("home")||"home-a"}catch{}return(document.documentElement.dataset.root||"../")+e+"/index.html"};function J(){let e=O(),o=(t,a,n,c,l="")=>`<a class="g-row" href="${e}${c}"><span class="k">${t}</span><span class="v">${a}${l}</span><span class="d">${n}</span></a>`;return`
  <div class="menu-bar">
    <a class="brand" href="${e}about.html">Aviral Tripathi</a>
    ${K()}
    <button class="round glass menu-close" type="button" aria-label="Close the menu"><svg viewBox="0 0 16 16" aria-hidden="true"><path class="l1" d="M4 4l8 8"/><path class="l2" d="M12 4l-8 8"/></svg></button>
  </div>
  <div class="grid">
    ${X()}
    <section class="cell inv" aria-labelledby="m-inv">
      <h2 id="m-inv"><a href="${e}investing.html">Investing</a></h2>
      <p class="plain">Memos judge one company; a thesis is his view of one market.</p>
      <div class="sheets">
        <a class="mini-sheet memo" href="${e}memo-rezolv.html"><span class="h">Rezolv: track, not yet</span><span class="t">Investment memo, Oct 2026</span><span class="fig"><b>710</b> lenders could buy</span><i class="l"></i><i class="l s"></i></a>
        <a class="mini-sheet memo fc" href="${e}memo-famcare.html"><span class="h">FamCare: hold for proof</span><span class="t">Investment memo, Nov 2026</span><span class="fig"><b>48.1%</b> paid time to break even</span><i class="l"></i><i class="l s"></i></a>
        <a class="mini-sheet thesis" href="${e}thesis.html"><span class="h">Own the Record, Not the Voice</span><span class="t">Sector thesis, Oct 2026</span><i class="l"></i><i class="l"></i><i class="l s"></i></a>
        <a class="mini-map glass-edge" href="${e}investing.html#map" aria-label="Market map: 39 companies in seven boxes"><span class="t">Market map</span><span class="mm">${[7,6,3,2,11,10,0].map(t=>`<span class="b${t?"":" e"}">${"<i></i>".repeat(t)}</span>`).join("")}</span></a>
      </div>
      <div class="glimpse">
        ${o("Memos","FamCare and Rezolv","Nov, Oct 2026","investing.html#im-h")}
        ${o("Sector thesis","Own the Record, Not the Voice","Oct 2026","thesis.html")}
        ${o("Market map","39 companies in seven boxes","Sep 2026","investing.html#map")}
        ${o("Return check","Would Rezolv pay back three times?","Live","investing.html#check")}
      </div>
    </section>
    <section class="cell wri" aria-labelledby="m-wri">
      <h2 id="m-wri"><a href="${e}writing.html">Writing</a></h2>
      <div class="glimpse">
        ${o("Posts","Nothing published here yet","","writing.html")}
      </div>
    </section>
    <section class="cell too" aria-labelledby="m-too">
      <h2 id="m-too"><a href="${e}tools.html">Tools</a></h2>
      <div class="glimpse tools">
        ${H.map(t=>`<a class="g-row tool" href="${e}${t.built?t.page:"tools.html#"+t.id}"><span class="v">${t.name}</span><span class="k">${t.short}</span></a>`).join("")}
      </div>
    </section>
    <section class="cell abo" aria-labelledby="m-abo">
      <h2 id="m-abo"><a href="${e}about.html">About</a></h2>
      <p class="plain">A finance student and investing analyst who studies companies and markets the way an investor does.</p>
      <div class="glimpse">
        ${o("Writes","Investment memos and sector theses","Oct 2026","about.html")}
        ${o("Builds","Valuation models and software tools","Four tools","about.html")}
      </div>
    </section>
    <section class="cell con" aria-labelledby="m-con">
      <h2 id="m-con"><a href="${e}contact.html">Contact</a></h2>
      <div class="glimpse">
        ${o("Write",["A note",p.linkedin&&"LinkedIn",p.github&&"GitHub"].filter(Boolean).join(", "),"","contact.html")}
        ${p.email?'<button class="g-row copy-email" type="button"><span class="k">Email</span><span class="v"><span class="idle">Copy email</span><span class="ok">Copied</span></span><span class="d" aria-live="polite"></span></button>':""}
      </div>
    </section>
  </div>
  <div class="mfoot"><a class="back" href="${B()}"><svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>Back to the world</a><span class="esc">Esc closes the menu</span></div>`}function X(){if(!document.body.classList.contains("home-roll")&&!document.body.classList.contains("home-stack"))return"";let e=document.querySelector(".hero h1"),o=document.querySelector(".hero p");return e?`<section class="cell intro" aria-label="About this road"><p class="lede">${e.innerHTML}</p>${o?`<p class="sub">${o.innerHTML.replace("Scroll to drive","Swipe up to drive").replace("Scroll to move","Swipe to move")}</p>`:""}</section>`:""}function K(){let e=O(),o=document.body.dataset.section||"";return`<nav class="navpill glass" aria-label="Sections">${[["investing","Investing"],["writing","Writing"],["tools","Tools"],["about","About"],["contact","Contact"]].map(([a,n])=>`<a href="${e}${a}.html"${o===a?' class="on" aria-current="page"':""}>${o===a?'<span class="sel" aria-hidden="true"><i></i></span>':""}${n}</a>`).join("")}</nav>`}var F=new WeakMap;function S(e){let o=p.email,t=e.querySelector(".d")||e.parentElement.querySelector("output"),a=n=>{clearTimeout(F.get(e)),n?(e.classList.add("copied","was"),t&&(t.textContent="Copied")):t&&(t.textContent="Copy did not work in this browser. Use the form instead."),F.set(e,setTimeout(()=>{e.classList.remove("copied"),t&&n&&(t.textContent="")},1600))};if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(o).then(()=>a(!0),()=>a(!1));else{let n=document.createElement("textarea");n.value=o,document.body.appendChild(n),n.select();let c=!1;try{c=document.execCommand("copy")}catch{}n.remove(),a(c)}}function N(){let e=document.body;document.querySelectorAll("[data-world]").forEach(s=>{s.href=B()});let o=document.querySelector(".menu-btn");if(!o)return;let t=document.createElement("div");t.className="menu",t.id="menu",t.hidden=!0,t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","Menu");let a=!1,n=null,c=0,l=()=>[...e.children].filter(s=>s!==t&&s.tagName!=="SCRIPT"),r=()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--t-exit"))||200;function u(){a||(t.innerHTML=J(),a=!0,t.querySelector(".menu-close").addEventListener("click",i)),clearTimeout(c),t.classList.contains("in")||(n=document.activeElement),t.hidden=!1,o.setAttribute("aria-expanded","true"),e.classList.add("menu-open"),l().forEach(s=>{s.inert=!0}),t.offsetHeight,t.classList.add("in"),t.querySelector(".menu-close").focus({preventScroll:!0})}function i(){t.hidden||(t.classList.remove("in"),e.classList.remove("menu-open"),o.setAttribute("aria-expanded","false"),l().forEach(s=>{s.inert=!1}),clearTimeout(c),c=setTimeout(()=>{t.hidden=!0},r()+20),(n&&n.isConnected&&n.focus?n:o).focus({preventScroll:!0}))}o.addEventListener("click",()=>t.hidden?u():i()),t.addEventListener("click",s=>{let d=s.target.closest(".copy-email");d&&S(d)}),addEventListener("keydown",s=>{if(!t.hidden){if(s.key==="Escape"){s.preventDefault(),i();return}if(s.key==="Tab"){let d=[...t.querySelectorAll("a[href],button:not([disabled])")].filter(v=>v.offsetParent!==null||v===document.activeElement);if(!d.length)return;let m=d[0],h=d.at(-1);s.shiftKey&&(document.activeElement===m||!t.contains(document.activeElement))?(s.preventDefault(),h.focus()):!s.shiftKey&&(document.activeElement===h||!t.contains(document.activeElement))&&(s.preventDefault(),m.focus())}}}),document.body.appendChild(t),window.__menu={open:u,close:i,el:t},document.querySelectorAll(".copy-email").forEach(s=>{t.contains(s)||s.addEventListener("click",()=>S(s))})}document.addEventListener("touchstart",()=>{},{passive:!0});function P(){let e=new URLSearchParams(location.search).get("about");if(!e)return;let o=document.querySelector('form.note textarea[name="note"]');if(!o||o.value)return;let t=e.replace(/[^\w .-]/g,"").slice(0,40);t&&(o.value=`About ${t}: please tell me when it opens.
`)}var Z={memo:["Investment memo","a short written case for or against putting money into one company."],thesis:["Sector thesis","a view on where money will be made in one part of a market, and why."],"series-a":["Series A","usually a start-up's first big funding round from venture investors, after its first seed money."],crore:["Crore","10 million rupees. Rs 100 crore is about $11 million at Rs 92 to the dollar."],stake:["Stake","the share of the company an investor owns."],"3x":["3x","getting back three times the money put in."],"return-check":["Return check","a quick sum: what would the company have to be worth, and earn, for this investment to pay back three times?"],nbfc:["NBFC","a non-bank finance company: a lender that is not a bank, such as a consumer-loan firm."],rbi:["RBI","the Reserve Bank of India, the country's central bank and the regulator of lenders."],trai:["TRAI","the Telecom Regulatory Authority of India, which sets the rules for phone calls and messages."],"market-map":["Market map","a chart of the companies in one market, grouped by what they do."],multiple:["Times revenue","company value divided by its yearly sales. 29 times revenue means the price equals 29 years of current sales."],fy:["FY","India's financial year, April to March. FY26 runs from April 2025 to March 2026."],collections:["Collections","getting borrowers to pay loans that are overdue."],valuation:["Valuation model","a spreadsheet that estimates what a company is worth from the profits it is expected to make."],vc:["Venture investor","a fund that buys a stake in young companies, hoping a few of them grow very large."]};function Q(){let e=null,o=null,t=0,a=()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--t-exit"))||200,n=()=>{!e||!o||(e.classList.remove("on"),o.setAttribute("aria-expanded","false"),o=null,clearTimeout(t),t=setTimeout(()=>{o||(e.hidden=!0)},a()+20))};function c(l){let r=Z[l.dataset.t];if(!r)return;if(e||(e=document.createElement("div"),e.className="tip glass",e.id="tip",e.setAttribute("role","tooltip"),e.hidden=!0,document.body.appendChild(e)),o===l){n();return}let u=!!o;o&&o.setAttribute("aria-expanded","false"),clearTimeout(t),e.innerHTML=`<b>${r[0]}:</b> ${r[1]}`;let i=l.getBoundingClientRect(),s=Math.min(320,innerWidth-24),d=Math.max(12,Math.min(i.left+scrollX,scrollX+innerWidth-12-s));e.style.left=d+"px",e.style.top=i.bottom+scrollY+8+"px",e.style.setProperty("--tip-x",Math.max(12,i.left+scrollX+Math.min(i.width/2,40)-d)+"px"),e.hidden=!1,o=l,l.setAttribute("aria-expanded","true"),l.setAttribute("aria-describedby","tip"),u||e.offsetHeight,e.classList.add("on")}document.addEventListener("click",l=>{let r=l.target.closest&&l.target.closest(".term");if(r){l.preventDefault(),l.stopPropagation(),c(r);return}e&&!e.contains(l.target)&&n()}),document.addEventListener("keydown",l=>{if(l.key==="Escape"&&o){let r=o;n(),r.focus()}}),addEventListener("scroll",()=>{o&&Math.abs(o.getBoundingClientRect().top-(parseFloat(e.style.top)-scrollY-8-o.offsetHeight))>40&&n()},{passive:!0})}function ee(){let e=document.getElementById("r-n"),o=document.getElementById("r-s");if(!e||!o)return;let t=r=>document.getElementById(r),a=(r,u)=>{let i=t(r);i&&(i.textContent=u)};function n(){let r=q({N:+e.value,feeLo:.5,feeHi:1.5,stake:+o.value,mult:3,px:1.94});a("o-n",(+e.value).toLocaleString("en-IN")),a("o-s",o.value+"%"),a("o-s-mini",o.value+"%"),a("c-n",(+e.value).toLocaleString("en-IN")),a("c-s",o.value+"%"),a("c-lo",A(r.mLo)),a("c-hi",A(r.mHi)),a("c-val",A(r.val)),a("c-rev",A(r.rev)),a("c-cmp",r.cmp),a("c-verdict",r.verdict);let u=t("c-verdict");u&&u.classList.toggle("flip",!r.over);let i=Math.max(r.rev,r.mHi)*1.08||1,s=t("c-bar"),d=t("c-need");s&&(s.style.transform=`scaleX(${r.mHi/i})`),d&&(d.style.transform=`translateX(${Math.min(100,r.rev/i*100).toFixed(2)}%)`),[e,o,t("r-s-mini")].filter(Boolean).forEach(m=>m.style.setProperty("--p",(m.value-m.min)/(m.max-m.min)*100+"%"))}let c=t("r-s-mini");e.addEventListener("input",n),o.addEventListener("input",()=>{c&&(c.value=o.value),n()}),c&&c.addEventListener("input",()=>{o.value=c.value,n()});let l=t("r-reset");l&&l.addEventListener("click",()=>{e.value=710,o.value=20,n()}),n()}function te(){let e=document.querySelectorAll('.index a[href^="#"]');if(!e.length||!("IntersectionObserver"in window))return;let o={};e.forEach(a=>{o[a.getAttribute("href").slice(1)]=a});let t=new IntersectionObserver(a=>a.forEach(n=>{if(n.isIntersecting){e.forEach(l=>l.removeAttribute("aria-current"));let c=o[n.target.id];c&&c.setAttribute("aria-current","true")}}),{rootMargin:"-20% 0px -70% 0px"});Object.keys(o).forEach(a=>{let n=document.getElementById(a);n&&t.observe(n)})}function ae(){let e=document.querySelector("form.note");if(!e)return;let o=e.querySelector(".status"),t=o&&o.querySelector(".st"),a=e.querySelector("button[type=submit]"),n=[...e.querySelectorAll("[required]")],c=i=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i),l=i=>i.value.trim()?i.type==="email"&&!c(i.value.trim())?"This email looks incomplete":"":`Add ${i.dataset.name}`,r=(i,s)=>{let d=document.getElementById(i.getAttribute("aria-describedby")||"");i.setAttribute("aria-invalid",s?"true":"false"),d&&(d.textContent=s,d.hidden=!s)};n.forEach(i=>i.addEventListener("input",()=>{i.getAttribute("aria-invalid")==="true"&&!l(i)&&r(i,"")}));let u=(i,s)=>{o&&(t.textContent=i,o.hidden=!1,o.offsetHeight,o.classList.add("on"),s&&o.setAttribute("role","status"))};e.addEventListener("submit",async i=>{i.preventDefault();let s=null;if(n.forEach(d=>{let m=l(d);r(d,m),m&&!s&&(s=d)}),s){s.focus();return}if(!p.formEndpoint){if(!p.email){u("Thank you. This form is not connected yet, so nothing was sent; what you wrote is still here.",!0);return}let d=g=>e.querySelector(`[name=${g}]`).value.trim(),m=(new URLSearchParams(location.search).get("about")||"").replace(/[^\w .-]/g,"").slice(0,40),h=m?`Tell me when ${m} opens (note from aviraltripathi site)`:"Note from aviraltripathi site",v=`${d("note")}

${d("name")}
${d("email")}`,f=`mailto:${p.email}?subject=${encodeURIComponent(h)}&body=${encodeURIComponent(v)}`;e.dataset.mailto=f,u("Your email app should open with this note. Send it from there; what you wrote is still here.",!0),window.__noMailto||(location.href=f);return}a.setAttribute("aria-busy","true"),a.disabled=!0,a.firstChild.textContent="Sending ";try{let d=await fetch(p.formEndpoint,{method:"POST",headers:{Accept:"application/json"},body:new FormData(e)});if(!d.ok)throw new Error(d.status);u("Sent. He will reply to the email you gave.",!0),e.reset()}catch{u("It did not send. Check your connection and try again.",!0)}a.removeAttribute("aria-busy"),a.disabled=!1,a.firstChild.textContent="Send note "})}function oe(){document.querySelectorAll("[data-way]").forEach(e=>{let o=p[e.dataset.way];if(!o)return;if(e.dataset.way==="email"){let a=document.createElement("button");a.type="button",a.className="way copy-email",a.innerHTML='<span class="v"><span class="idle">Copy email</span><span class="ok">Copied</span></span><span class="k">Copies his address to your clipboard. The address is not shown on the page.</span><output aria-live="polite"></output>',a.addEventListener("click",()=>S(a)),e.replaceWith(a);return}let t=document.createElement("a");t.className="way",t.href=o,t.rel="me noopener",t.target="_blank",t.innerHTML=e.innerHTML,t.querySelector(".d")&&t.querySelector(".d").remove(),e.replaceWith(t)})}function ne(){try{sessionStorage.setItem("last",/\/site\//.test(location.pathname)?"site":"picker")}catch{}addEventListener("pageswap",e=>{e.viewTransition&&document.querySelectorAll(".page-head h1, .about-head h1").forEach(o=>{o.style.viewTransitionName="none"})}),addEventListener("pageshow",e=>{e.persisted&&document.querySelectorAll(".page-head h1, .about-head h1").forEach(o=>{o.style.viewTransitionName=""})})}function se(){document.addEventListener("click",e=>{let o=e.target.closest&&e.target.closest('a[href^="#"]');if(!o||o.classList.contains("skip"))return;let t=document.getElementById(decodeURIComponent(o.getAttribute("href").slice(1)));if(!t)return;e.preventDefault();let a=matchMedia("(prefers-reduced-motion: reduce)").matches;t.scrollIntoView({behavior:a||e.detail===0?"auto":"smooth",block:"start"}),history.pushState(null,"",o.getAttribute("href")),e.detail===0&&(t.hasAttribute("tabindex")||t.setAttribute("tabindex","-1"),t.focus({preventScroll:!0}))})}function D(){N(),Q(),ee(),te(),P(),ae(),oe(),ne(),se();let e=()=>document.body.classList.toggle("scrolled",scrollY>24);addEventListener("scroll",e,{passive:!0}),e();let o=()=>C();"requestIdleCallback"in window?requestIdleCallback(o,{timeout:400}):setTimeout(o,60)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",D):D();})();
