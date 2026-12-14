(()=>{var D=`
attribute vec2 aPos;
varying vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }
`,B=`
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
  vec3 haze = vec3(0.64,0.60,0.58);   // part 9 (F-C-10): was (0.58,0.63,0.73), a cool blue that turned mauve where it met the coral; now warmer and less saturated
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
  // part 9 (F-C-10): the calm zones sit behind the text columns; inside them the flutes are drawn at half contrast
  float calm = 0.0;
  for (int i = 0; i < 6; i++) { vec4 r = uCalm[i]; if (r.z > 0.0) { float e = length((vUv - r.xy) / r.zw); calm = max(calm, 1.0 - smoothstep(0.2, 1.0, e)); } }
  float fk = 1.0 - 0.5 * calm;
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
    col = mix(lightField(vUv), acc/5.0, fk);
    float edge = smoothstep(0.0, 0.12, f) * smoothstep(1.0, 0.84, f);
    col *= mix(1.0, mix(0.74, 1.0, edge), fk);
    col += vec3(0.95,0.96,1.0) * 0.085 * fk * smoothstep(0.60, 0.78, f) * smoothstep(0.94, 0.78, f);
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
`,C={home:{d:{haze:[1,.5],haze2:[.05,0],hk:.34,coral:[.88,.22],ck:.25,calm:[[.26,.68,.42,.4],[.4,.34,.6,.24],[.84,.78,.3,.34]]},m:{haze:[.85,.9],haze2:[.1,.1],hk:.38,coral:[.9,.2],ck:.24,calm:[[.45,.6,.8,.5]]}},cv:{d:{haze:[.86,1],haze2:[.04,.2],hk:.36,coral:[.97,.5],ck:.4,calm:[[.1,.6,.2,.5]]},m:{haze:[.7,.95],haze2:[.1,.1],hk:.5,coral:[.9,.4],ck:.3,calm:[[.4,.8,.8,.3]]}},default:{d:{haze:[.72,.78],haze2:[.12,.2],hk:.62,coral:[.78,.48],ck:.55,calm:[[.2,.55,.32,.5]]},m:{haze:[.6,.86],haze2:[.2,.25],hk:.55,coral:[.8,.6],ck:.45,calm:[[.4,.6,.7,.4]]}},investing:{d:{haze:[.56,.78],haze2:[.95,.9],hk:.27,coral:[.62,.56],ck:.18,calm:[[.15,.62,.2,.42],[.15,.1,.22,.2]]},m:{haze:[.4,.9],haze2:[.9,.1],hk:.38,coral:[.65,.45],ck:.24,calm:[[.4,.76,.8,.22]]}},writing:{d:{haze:[.7,.82],haze2:[.1,.15],hk:.64,coral:[.48,.42],ck:.45,calm:[[.15,.6,.22,.45]]},m:{haze:[.6,.92],haze2:[.2,.2],hk:.55,coral:[.6,.45],ck:.4,calm:[[.4,.76,.8,.22]]}},tools:{d:{haze:[.72,.8],haze2:[.1,.12],hk:.27,coral:[.9,.5],ck:.2,calm:[[.15,.6,.22,.45]]},m:{haze:[.6,.92],haze2:[.2,.2],hk:.38,coral:[.8,.4],ck:.24,calm:[[.4,.76,.8,.22]]}},about:{d:{haze:[.3,.92],haze2:[.95,.75],hk:.62,coral:[.86,.2],ck:.42,calm:[[.3,.3,.42,.34],[.8,.28,.24,.34]]},m:{haze:[.5,.95],haze2:[.9,.6],hk:.55,coral:[.85,.2],ck:.35,calm:[[.5,.45,.8,.45]]}},contact:{d:{haze:[.74,.8],haze2:[.08,.15],hk:.62,coral:[.76,.45],ck:.45,calm:[[.2,.55,.28,.5]]},m:{haze:[.6,.92],haze2:[.2,.2],hk:.55,coral:[.8,.3],ck:.35,calm:[[.4,.7,.8,.3]]}},index:{d:{haze:[.86,.9],haze2:[.1,.08],hk:.66,coral:[.86,.32],ck:.5,calm:[[.36,.5,.42,.45]]},m:{haze:[.8,.95],haze2:[.1,.1],hk:.55,coral:[.85,.2],ck:.4,calm:[[.45,.55,.8,.45]]}},read:{d:{haze:[.85,.85],haze2:[.08,.95],hk:.44,coral:[.9,.25],ck:.3,calm:[[.12,.55,.16,.5]]},m:{haze:[.5,1],haze2:[.1,.2],hk:.5,coral:[.9,.2],ck:.3,calm:[]}}};var ne=`let gl, prog, U, P;
const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
function draw(d) {
  const c = gl.canvas; c.width = d.W; c.height = d.H; gl.viewport(0, 0, d.W, d.H);
  gl.uniform2f(U('uRes'), d.W, d.H); gl.uniform1f(U('uFlute'), d.phone ? 9 : 12);
  gl.uniform2f(U('uHaze'), ...d.P.haze); gl.uniform2f(U('uHaze2'), ...d.P.haze2); gl.uniform1f(U('uHazeK'), d.P.hk);
  gl.uniform2f(U('uCoralPos'), ...d.P.coral); gl.uniform1f(U('uCoral'), d.P.ck); gl.uniform1f(U('uTime'), 0);
  gl.uniform4fv(U('uCalm'), new Float32Array(d.calm)); gl.drawArrays(gl.TRIANGLES, 0, 3); }
onmessage = e => { const d = e.data;
  if (d.canvas) {
    gl = d.canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'low-power' });
    if (!gl) { postMessage('fail'); return; }
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, d.vert)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, d.frag)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { postMessage('fail'); return; }
    gl.useProgram(prog); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const l = gl.getAttribLocation(prog, 'aPos'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    U = n => gl.getUniformLocation(prog, n); }
  draw(d); postMessage('drawn'); };`;function Y(e){let o=innerWidth,a=innerHeight,i=o<760,t=i?e.m:e.d,r=i?[[.22,.97,.32,.05]]:[[.5,.965,.2,.06],[.07,.965,.09,.05]],c=(t.calm||[]).slice(0,6-r.length).concat(r).concat([[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]).slice(0,6);return{W:o,H:a,phone:i,P:t,calm:c.flat()}}function re(e,o){let a,i;try{if(!("transferControlToOffscreen"in e)||typeof Worker>"u"||!("OffscreenCanvas"in window))return!1;i=URL.createObjectURL(new Blob([ne],{type:"text/javascript"})),a=new Worker(i);let m=e.transferControlToOffscreen();a.onmessage=n=>{n.data==="drawn"&&!e.isConnected?(document.body.prepend(e),requestAnimationFrame(()=>e.classList.add("on"))):n.data==="fail"&&(a.terminate(),e.remove())},a.onerror=()=>{a.terminate(),e.remove()},a.postMessage({canvas:m,vert:D,frag:B,...Y(o)},[m])}catch{return a&&a.terminate(),!1}finally{i&&setTimeout(()=>URL.revokeObjectURL(i),5e3)}let t=0,r=innerWidth,c=innerHeight;return addEventListener("resize",()=>{clearTimeout(t),t=setTimeout(()=>{(innerWidth!==r||Math.abs(innerHeight-c)>120)&&(r=innerWidth,c=innerHeight,a.postMessage(Y(o)))},160)}),!0}function J(e={}){let o=matchMedia("(prefers-reduced-transparency: reduce)").matches,a=document.createElement("canvas");if(a.id="light",a.setAttribute("aria-hidden","true"),o)return null;let i=C[e.preset]||C[document.body.dataset.light]||C.default;if(re(a,i))return a;let t=a.getContext("webgl",{antialias:!1,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!t||o)return null;let r=(u,s)=>{let h=t.createShader(u);return t.shaderSource(h,s),t.compileShader(h),h},c=t.createProgram();t.attachShader(c,r(t.VERTEX_SHADER,D)),t.attachShader(c,r(t.FRAGMENT_SHADER,B)),t.linkProgram(c);let m=t.getExtension("KHR_parallel_shader_compile");return new Promise(u=>{let s=()=>!m||t.getProgramParameter(c,m.COMPLETION_STATUS_KHR)?setTimeout(u,0):setTimeout(s,50);s()}).then(()=>{if(!t.getProgramParameter(c,t.LINK_STATUS)){console.warn(t.getProgramInfoLog(c));return}t.useProgram(c);let u=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,u),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let s=t.getAttribLocation(c,"aPos");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let h=T=>t.getUniformLocation(c,T),p=C[e.preset]||C[document.body.dataset.light]||C.default;function g(){let T=innerWidth,L=innerHeight,E=T<760,x=E?p.m:p.d;a.width=T,a.height=L,t.viewport(0,0,T,L),t.uniform2f(h("uRes"),T,L),t.uniform1f(h("uFlute"),E?9:12),t.uniform2f(h("uHaze"),...x.haze),t.uniform2f(h("uHaze2"),...x.haze2),t.uniform1f(h("uHazeK"),x.hk),t.uniform2f(h("uCoralPos"),...x.coral),t.uniform1f(h("uCoral"),x.ck),t.uniform1f(h("uTime"),0);let w=E?[[.22,.97,.32,.05]]:[[.5,.965,.2,.06],[.07,.965,.09,.05]],l=(x.calm||[]).slice(0,6-w.length).concat(w).concat([[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]).slice(0,6);t.uniform4fv(h("uCalm"),new Float32Array(l.flat())),t.drawArrays(t.TRIANGLES,0,3)}g(),document.body.prepend(a),requestAnimationFrame(()=>a.classList.add("on"));let b=0,S=innerWidth;addEventListener("resize",()=>{clearTimeout(b),b=setTimeout(()=>{(innerWidth!==S||Math.abs(innerHeight-a.height)>120)&&(S=innerWidth,g())},160)})}),a}var A=[["Arise, awake, and stop not till the goal is reached.","Swami Vivekananda"],["All the powers in the universe are already ours. It is we who have put our hands before our eyes and cry that it is dark.","Swami Vivekananda"],["This world is the great gymnasium where we come to make ourselves strong.","Swami Vivekananda"],["Strength is life, weakness is death.","Swami Vivekananda"],['Whenever you say, "I do not know something," you are flexible. Whenever you think, "I know it," you become rigid.',"Sadhguru"],["Why don't you be infinite in your desires?","Sadhguru"],["How deeply you touch another life is how rich your life is.","Sadhguru"],["Learn to sell. Learn to build. If you can do both, you will be unstoppable.","Naval Ravikant"],["Play iterated games. All the returns in life, whether in wealth, relationships, or knowledge, come from compound interest.","Naval Ravikant"],["Escape competition through authenticity.","Naval Ravikant"],["Live in the future, then build what's missing.","Paul Graham"],["Every moment in business happens only once.","Peter Thiel"],["You can't connect the dots looking forward; you can only connect them looking backwards.","Steve Jobs"],["When something is important enough, you do it even if the odds are not in your favor.","Elon Musk"],["The impediment to action advances action. What stands in the way becomes the way.","Marcus Aurelius"]];var j=[{id:"verbatim",name:"Verbatim",order:1,page:"verbatim.html",built:!0,short:"My video library, which I can ask"},{id:"agentos",name:"AgentOS",order:2,page:"agentos.html",built:!0,short:"A remote control for my Mac"},{id:"lifeos",name:"Life-OS",order:3,page:"lifeos.html",built:!0,short:"My notebook and planner"},{id:"hora",name:"Hora",order:4,page:"hora.html",built:!0,short:"My Mac focus timer"}];var X={origin:"https://aviraltripathi.in",email:String.fromCharCode(100,121,108,108,117,100,111,49,122,114,117,110,67,106,112,100,108,111,49,102,114,112).replace(/./g,c=>String.fromCharCode(c.charCodeAt(0)-3)),formEndpoint:"",linkedin:"https://www.linkedin.com/in/avirall/",github:"https://github.com/avi-786"},we=j.slice().sort((e,o)=>e.order-o.order);function se(){document.querySelectorAll(".quote").forEach(e=>{let o=e.querySelector("blockquote p"),a=e.querySelector("figcaption .by"),i=e.querySelector(".q-body"),t=e.querySelector(".another"),r=A.findIndex(([s])=>s===o.textContent.trim());try{let s=localStorage.getItem("quote");s!==null&&(r=(Number(s)+1)%A.length),localStorage.setItem("quote",r)}catch{}let c=()=>{[o.textContent,a.textContent]=A[r]};r>=0?c():r=0;let m=0;t.hidden=!1;let n=()=>{let s=i.cloneNode(!0);s.removeAttribute("aria-live"),s.setAttribute("aria-hidden","true"),s.style.cssText=`position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;width:${i.getBoundingClientRect().width}px;min-height:0`,e.appendChild(s);let h=s.querySelector("blockquote p"),p=s.querySelector("figcaption .by"),g=0;for(let[b,S]of A)h.textContent=b,p.textContent=S,g=Math.max(g,s.getBoundingClientRect().height);s.remove(),i.style.minHeight=Math.ceil(g)+"px"};n();let u=e.getBoundingClientRect().width;new ResizeObserver(()=>{let s=e.getBoundingClientRect().width;Math.abs(s-u)>.5&&(u=s,n())}).observe(e),document.fonts&&document.fonts.ready&&document.fonts.ready.then(n),t.addEventListener("click",()=>{r=(r+1)%A.length;try{localStorage.setItem("quote",r)}catch{}i.classList.add("out"),clearTimeout(m),m=setTimeout(()=>{c(),i.classList.remove("out")},180)})})}var P={ok:"Copied",fail:"Couldn't copy. ",failLink:"Message me on LinkedIn",linkedin:"https://www.linkedin.com/in/avirall/"};function O(e=document){e.querySelectorAll(".copy-email").forEach(o=>{if(o.dataset.bound)return;o.dataset.bound="1";let a=o.dataset.note&&document.getElementById(o.dataset.note)||(o.closest(".em-wrap")||o.parentElement).querySelector(".copy-note"),i=o.closest(".site-foot")&&o.closest(".site-foot").querySelector(".sf-note"),t=0,r=a;o.addEventListener("click",async()=>{let c=X.email,m="mailto:"+c,n=!1;try{await navigator.clipboard.writeText(c),n=!0}catch{let s=document.createElement("textarea");s.value=c,s.setAttribute("readonly",""),s.style.cssText="position:fixed;opacity:0",document.body.appendChild(s),s.select();try{n=document.execCommand("copy")}catch{}s.remove()}if(document.activeElement!==o&&o.focus({preventScroll:!0}),window.__noMailto?window.__mailto=m:location.href=m,!!a){clearTimeout(t);for(let u of[a,i])u&&(u.textContent="",u.classList.remove("on"),u.style.left="");r=i&&matchMedia("(max-width: 759px)").matches?i:a,requestAnimationFrame(()=>{if(n)r.textContent=P.ok,t=setTimeout(()=>{r.classList.remove("on"),t=setTimeout(()=>{r.textContent=""},200)},2600);else{r.append(P.fail);let u=document.createElement("a");u.href=P.linkedin,u.textContent=P.failLink,r.append(u)}if(r.classList.add("on"),r.closest(".em-wrap")){r.style.left="";let u=r.getBoundingClientRect(),s=u.right-(document.documentElement.clientWidth-16);s>0&&(r.style.left=-Math.min(s,u.left-16)+"px")}})}})})}function Q(e){se(),O();let o=()=>J({preset:e});requestAnimationFrame(()=>"requestIdleCallback"in window?requestIdleCallback(o,{timeout:2e3}):setTimeout(o,200));let a=()=>document.documentElement.classList.toggle("scrolled",scrollY>24);addEventListener("scroll",a,{passive:!0}),a()}var le="https://www.linkedin.com/in/avirall/",ce="https://github.com/avi-786",_=matchMedia("(prefers-reduced-motion: reduce)"),M=[15,3,10,5,11,2,9,7,12,8,1,13,4,14,6].map(e=>e-1),de=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function ee(e=Date.now()){let o=new Date(e+198e5),a=o.getUTCFullYear(),i=o.getUTCMonth(),t=o.getUTCDate(),r=Math.floor((Date.UTC(a,i,t)-Date.UTC(2026,0,1))/864e5);if(!Number.isFinite(r))return null;let c=M[(r%M.length+M.length)%M.length],m=A[c];return m?{text:m[0],by:m[1],date:`${t} ${de[i]}`,k:c}:null}typeof window<"u"&&(window.__pill={order:M,today:ee,quotes:A});var $=e=>String(e).replace(/[&<>"]/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[o]),ue='<svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>',Z='<svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5"/></svg>';function me(e,o){let a=(r,c,m,n,u="")=>`<a class="g-row" href="${n}"${u}><span class="k">${r}</span><span class="v">${c}</span>${m?`<span class="d">${m}</span>`:""}</a>`,i=e+"site/",t=ee();return`
  <div class="mscroll">
  <div class="quick-cv">
    <a href="${e}cv.html">CV</a>
    <a href="${e}Aviral_Tripathi_CV.pdf" download="Aviral_Tripathi_CV.pdf">Download PDF</a>
    <span class="em-wrap"><button class="copy-email" type="button">Email</button><span class="copy-note" role="status"></span></span>
  </div>
  <div class="grid">
    <section class="cell inv" aria-labelledby="m-inv">
      <h2 class="aw" id="m-inv"><a href="${i}investing.html">Investing</a></h2>
      <div class="sheets" aria-hidden="true">
        <a class="msheet pub" href="${i}persistent.html" tabindex="-1"><span class="h">Persistent Systems</span><span class="t">Valuation project</span><i></i><i></i></a>
        <a class="msheet pri front" href="${i}memo-rezolv.html" tabindex="-1"><span class="h">Rezolv</span><span class="t">Series A memo</span><i></i><i></i><i></i></a>
      </div>
      <div class="grp" data-g="pri">
        <h3 class="gl">Private markets</h3>
        ${a("Memo","Rezolv","Oct 2026",i+"memo-rezolv.html",' data-s="Rezolv|Series A memo"')}
        ${a("Memo","FamCare","Nov 2026",i+"memo-famcare.html",' data-s="FamCare|Company memo"')}
        ${a("Sector thesis","AI for Indian lenders","Sep 2026",i+"thesis.html",' data-s="AI for Indian lenders|Sector thesis"')}
      </div>
      <div class="grp" data-g="pub">
        <h3 class="gl">Public markets</h3>
        ${a("Valuation","Persistent Systems","Nov 2025",i+"persistent.html",' data-s="Persistent Systems|Valuation project"')}
        ${a("Options study","Nifty 50 and Reliance","Mar 2026",i+"options.html",' data-s="Nifty 50 and Reliance|Options study"')}
      </div>
    </section>
    <section class="cell abo" aria-labelledby="m-abo">
      <div class="abo-h"><img class="mface" src="${e==="/"?"/":e}img/aviral.webp" width="64" height="64" alt="" loading="lazy" decoding="async"><h2 class="aw" id="m-abo"><a href="${o}#top">About me</a></h2></div>
      <p class="abo-l">Final-year undergraduate at IIT Kharagpur.</p>
      ${a("My journey","IIT Kharagpur, Meta-Arth, Axis Mutual Fund, FRM, Nomura","",o+"#journey"," data-j")}
      ${t?`<div class="pill-wrap">
        <button class="g-row pill" type="button" aria-expanded="false" aria-controls="pill-q"><span class="k"><span class="cap" aria-hidden="true"><i></i><i></i></span>Pill for the day</span><span class="v">${$(t.by)}</span><span class="d">${t.date}</span>${ue}</button>
        <div class="pill-body" id="pill-q" role="region" aria-label="Pill for the day"><div><figure class="pill-q"><blockquote><p>${$(t.text)}</p></blockquote><figcaption class="vh">${$(t.by)}</figcaption></figure></div></div>
      </div>`:""}
    </section>
    <section class="cell pro" aria-labelledby="m-pro">
      <h2 class="aw" id="m-pro"><a href="${i}tools.html">Projects</a></h2>
      ${[["Verbatim","Ask my saved videos a question","verbatim"],["AgentOS","A remote control for my Mac","agentos"],["Life-OS","My second brain","lifeos"],["Hora","A timer that blocks distractions","hora"]].map(([r,c,m])=>`<a class="g-row pr" href="${i}${m}.html"><span class="v">${r}</span><span class="x">${c}</span></a>`).join("")}
    </section>
    <section class="cell cvc" aria-labelledby="m-cv">
      <div class="cv-h"><h2 class="aw" id="m-cv"><a href="${e==="/"?"/":e}cv.html">CV</a></h2><a class="cvsheet" href="${e==="/"?"/":e}cv.html" tabindex="-1" aria-hidden="true"><i></i><i></i><i></i><i></i></a></div>
      <div class="g-row multi"><a href="${e==="/"?"/":e}cv.html">View</a><a href="${e==="/"?"/":e}Aviral_Tripathi_CV.pdf" download="Aviral_Tripathi_CV.pdf">Download PDF</a></div>
    </section>
    <section class="cell con" aria-labelledby="m-con">
      <h2 class="aw" id="m-con"><a href="${o}#contact">Contact</a></h2>
      <div class="g-row multi"><span class="em-wrap"><button class="copy-email" type="button" data-note="m-note"><span>Email</span></button></span><a href="${le}">LinkedIn${Z}</a><a href="${ce}">GitHub${Z}</a></div>
      <p class="copy-note m-note" id="m-note" role="status"></p>
    </section>
  </div>
  <div class="mfoot"><span>aviraltripathi.in</span><span class="esc">Esc to close</span></div>
  </div>`}function te(){let e=document.documentElement,o=document.body,a=document.querySelector("header.bar"),i=()=>{let l=scrollY>24;e.classList.toggle("bar-solid",l),e.classList.toggle("scrolled",l),o.classList.toggle("scrolled",l)};addEventListener("scroll",i,{passive:!0}),i();let t=a&&a.querySelector(".menu-btn");if(!t)return null;let r=a.dataset.root??"",m=a.hasAttribute("data-home")?"":r==="/"?"/":r+"index.html",n=document.createElement("div");n.className="menu",n.id="menu",n.hidden=!0,n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Menu"),t.setAttribute("aria-controls","menu");let u=!1,s=null,h=0,p=!1,g=null,b=()=>[...o.children].filter(l=>l!==n&&l!==a&&l.tagName!=="SCRIPT"&&!l.contains(a)),S=()=>[...a.children].filter(l=>!l.contains(t)),T=160;function L(){n.innerHTML=me(r,m),u=!0,O(n);let l={pri:n.querySelector(".msheet.pri"),pub:n.querySelector(".msheet.pub")};n.querySelectorAll(".cell.inv .g-row").forEach(d=>{let v=d.closest(".grp").dataset.g,[y,k]=d.dataset.s.split("|"),G=()=>{let N=l[v];N.querySelector(".h").textContent=y,N.querySelector(".t").textContent=k,N.href=d.href,l.pri.classList.toggle("front",v==="pri"),l.pub.classList.toggle("front",v==="pub")};d.addEventListener("pointerenter",G),d.addEventListener("focus",G)});let f=n.querySelector(".pill");f&&f.addEventListener("click",()=>{let d=f.getAttribute("aria-expanded")!=="true";f.setAttribute("aria-expanded",String(d)),n.classList.toggle("pill-open",d),d&&matchMedia("(max-width: 1023px)").matches&&setTimeout(()=>{let v=n.querySelector(".pill-body"),y=v.getBoundingClientRect(),k=window.visualViewport&&visualViewport.height||innerHeight;y.bottom>k-16&&n.querySelector(".mscroll").scrollBy({top:y.bottom-k+32,behavior:_.matches?"auto":"smooth"})},_.matches?0:300)}),n.addEventListener("click",d=>{let v=d.target.closest("a[href]");if(!v||d.defaultPrevented||d.button!==0||d.metaKey||d.ctrlKey||d.shiftKey||d.altKey||v.hasAttribute("download")||v.target==="_blank")return;let y=new URL(v.href,location.href),k=y.origin===location.origin&&y.pathname===location.pathname;if(!p){k&&y.hash&&w(!1);return}d.preventDefault(),g={href:v.href,same:k,hash:y.hash},history.back(),setTimeout(()=>{g&&E()},400)})}function E(){let l=g;if(g=null,!!l)if(w(!1),l.same&&l.hash){let f=document.getElementById(decodeURIComponent(l.hash.slice(1)));history.replaceState(history.state,"",l.hash);let d=()=>{f?f.scrollIntoView({block:"start",behavior:"instant"}):l.hash==="#top"&&scrollTo({top:0,behavior:"instant"})};if(d(),requestAnimationFrame(()=>requestAnimationFrame(d)),setTimeout(d,140),f){let v=f.matches("a,button,[tabindex]")?f:f.querySelector("a,button");v&&v.focus({preventScroll:!0})}}else location.href=l.href}function x(){u||L(),clearTimeout(h),n.classList.contains("in")||(s=document.activeElement),n.hidden=!1,t.setAttribute("aria-expanded","true"),e.classList.add("menu-open"),b().forEach(d=>{d.inert=!0}),S().forEach(d=>{d.inert=!0});let l=n.querySelector(".pill");l&&(l.setAttribute("aria-expanded","false"),n.classList.remove("pill-open"));let f=n.querySelector(".mscroll");if(f&&(f.scrollTop=0),n.offsetHeight,n.classList.add("in"),!p)try{history.pushState({menu:1},""),p=!0}catch{p=!1}}function w(l=!0){n.hidden||(n.classList.remove("in"),e.classList.remove("menu-open"),t.setAttribute("aria-expanded","false"),b().forEach(f=>{f.inert=!1}),S().forEach(f=>{f.inert=!1}),clearTimeout(h),h=setTimeout(()=>{n.hidden=!0},_.matches?0:T+20),l&&t.focus({preventScroll:!0}),p&&!g&&(p=!1,history.back()))}return addEventListener("popstate",()=>{if(g){p=!1,E();return}n.classList.contains("in")&&(p=!1,w())}),t.addEventListener("click",()=>n.hidden||!n.classList.contains("in")?x():w()),addEventListener("keydown",l=>{if(!(n.hidden||!n.classList.contains("in"))){if(l.key==="Escape"){l.preventDefault(),w();return}if(l.key==="Tab"){let f=[t,...n.querySelectorAll('a[href]:not([tabindex="-1"]),button:not([disabled])')].filter(k=>k===t||k.getClientRects().length),d=f[0],v=f.at(-1),y=document.activeElement;l.shiftKey&&(y===d||!(n.contains(y)||y===t))?(l.preventDefault(),v.focus()):!l.shiftKey&&(y===v||!(n.contains(y)||y===t))&&(l.preventDefault(),d.focus())}}}),addEventListener("pageshow",l=>{l.persisted&&!n.hidden&&(p=!1,w(!1))}),o.appendChild(n),window.__menu={open:x,close:w,el:n},window.__menu}Q("cv");te();var z=[...document.querySelectorAll(".index a")].filter(e=>e.hash.length>1&&document.getElementById(decodeURIComponent(e.hash.slice(1)))),ae=z.map(e=>document.getElementById(decodeURIComponent(e.hash.slice(1)))),F=0,H=-1,V=e=>z.forEach((o,a)=>a===e?o.setAttribute("aria-current","true"):o.removeAttribute("aria-current")),W=()=>{if(F=0,H>=0){V(H);return}let e=0;ae.forEach((o,a)=>{o.getBoundingClientRect().top<innerHeight*.4&&(e=a)}),innerHeight+scrollY>=document.documentElement.scrollHeight-4&&(e=ae.length-1),V(e)};addEventListener("scroll",()=>{F||(F=requestAnimationFrame(W))},{passive:!0});W();z.forEach((e,o)=>e.addEventListener("click",()=>{H=o,V(o)}));var q=()=>{H>=0&&(H=-1,F||(F=requestAnimationFrame(W)))};addEventListener("wheel",q,{passive:!0});addEventListener("touchmove",q,{passive:!0});addEventListener("keydown",e=>{["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(e.key)&&q()});document.addEventListener("click",e=>{let o=e.target.closest&&e.target.closest('a[href^="#"]');o&&!z.includes(o)&&q()});var U=document.querySelector(".sheet");if(U){let e=document.createElement("div");e.className="read-line",e.setAttribute("aria-hidden","true"),document.body.appendChild(e);let o=0,a=()=>{o=0;let i=U.getBoundingClientRect(),t=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar-h"))||84,r=Math.min(1,Math.max(0,(t+innerHeight*.35-i.top)/i.height));e.style.transform=`scaleX(${r.toFixed(4)})`,e.style.opacity=r>0?"1":"0"};addEventListener("scroll",()=>{o||(o=requestAnimationFrame(a))},{passive:!0}),addEventListener("resize",a),a()}var oe=matchMedia("(max-width: 1099px)"),he=matchMedia("(prefers-reduced-motion: reduce)"),I=document.querySelector(".index");if(I&&U){I.id=I.id||"cv-index";let e=document.createElement("a");e.className="cv-now",e.href="#"+I.id,e.innerHTML='<span class="tl">Contents</span><span class="tc"></span>';let o=e.querySelector(".tc");U.prepend(e);let a=z.map(r=>r.textContent.trim()),i=0,t=()=>{i=0;let r=z.findIndex(c=>c.hasAttribute("aria-current"));o.textContent=a[Math.max(0,r)],e.classList.toggle("stuck",oe.matches&&I.getBoundingClientRect().top<(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar-h"))||64))};new MutationObserver(()=>{i||(i=requestAnimationFrame(t))}).observe(I,{attributes:!0,subtree:!0,attributeFilter:["aria-current"]}),addEventListener("scroll",()=>{i||(i=requestAnimationFrame(t))},{passive:!0}),addEventListener("resize",t),t()}var R=0,K=()=>{R&&(cancelAnimationFrame(R),R=0)};addEventListener("wheel",K,{passive:!0});addEventListener("touchstart",K,{passive:!0});document.addEventListener("click",e=>{let o=e.target.closest&&e.target.closest('a[href^="#"]');if(!o||!oe.matches||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;let a=o.hash.length>1&&document.getElementById(decodeURIComponent(o.hash.slice(1)));if(!a)return;e.preventDefault(),K();let i=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0,t=document.documentElement.scrollHeight-innerHeight,r=Math.max(0,Math.min(t,a.getBoundingClientRect().top+scrollY-i)),c=scrollY;history.pushState(null,"",o.hash),e.detail===0&&!a.hasAttribute("tabindex")&&!/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(a.tagName)&&a.setAttribute("tabindex","-1");let m=e.detail===0,n=()=>{R=0,m&&a.focus({preventScroll:!0})};if(he.matches||Math.abs(r-c)<2){scrollTo({top:r,behavior:"instant"}),n();return}let u=performance.now(),s=340,h=g=>1-Math.pow(1-g,3),p=g=>{let b=Math.min(1,(g-u)/s);scrollTo({top:c+(r-c)*h(b),behavior:"instant"}),b<1?R=requestAnimationFrame(p):n()};R=requestAnimationFrame(p)});})();
