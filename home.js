(()=>{var b=`
attribute vec2 aPos;
varying vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }
`,x=`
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
`,f={home:{d:{haze:[1,.5],haze2:[.05,0],hk:.34,coral:[.88,.22],ck:.25,calm:[[.26,.68,.42,.4],[.4,.34,.6,.24],[.84,.78,.3,.34]]},m:{haze:[.85,.9],haze2:[.1,.1],hk:.38,coral:[.9,.2],ck:.24,calm:[[.45,.6,.8,.5]]}},cv:{d:{haze:[.86,1],haze2:[.04,.2],hk:.36,coral:[.97,.5],ck:.4,calm:[[.1,.6,.2,.5]]},m:{haze:[.7,.95],haze2:[.1,.1],hk:.5,coral:[.9,.4],ck:.3,calm:[[.4,.8,.8,.3]]}},default:{d:{haze:[.72,.78],haze2:[.12,.2],hk:.62,coral:[.78,.48],ck:.55,calm:[[.2,.55,.32,.5]]},m:{haze:[.6,.86],haze2:[.2,.25],hk:.55,coral:[.8,.6],ck:.45,calm:[[.4,.6,.7,.4]]}},investing:{d:{haze:[.56,.78],haze2:[.95,.9],hk:.27,coral:[.62,.56],ck:.18,calm:[[.15,.62,.2,.42],[.15,.1,.22,.2]]},m:{haze:[.4,.9],haze2:[.9,.1],hk:.38,coral:[.65,.45],ck:.24,calm:[[.4,.76,.8,.22]]}},writing:{d:{haze:[.7,.82],haze2:[.1,.15],hk:.64,coral:[.48,.42],ck:.45,calm:[[.15,.6,.22,.45]]},m:{haze:[.6,.92],haze2:[.2,.2],hk:.55,coral:[.6,.45],ck:.4,calm:[[.4,.76,.8,.22]]}},tools:{d:{haze:[.72,.8],haze2:[.1,.12],hk:.27,coral:[.9,.5],ck:.2,calm:[[.15,.6,.22,.45]]},m:{haze:[.6,.92],haze2:[.2,.2],hk:.38,coral:[.8,.4],ck:.24,calm:[[.4,.76,.8,.22]]}},about:{d:{haze:[.3,.92],haze2:[.95,.75],hk:.62,coral:[.86,.2],ck:.42,calm:[[.3,.3,.42,.34],[.8,.28,.24,.34]]},m:{haze:[.5,.95],haze2:[.9,.6],hk:.55,coral:[.85,.2],ck:.35,calm:[[.5,.45,.8,.45]]}},contact:{d:{haze:[.74,.8],haze2:[.08,.15],hk:.62,coral:[.76,.45],ck:.45,calm:[[.2,.55,.28,.5]]},m:{haze:[.6,.92],haze2:[.2,.2],hk:.55,coral:[.8,.3],ck:.35,calm:[[.4,.7,.8,.3]]}},index:{d:{haze:[.86,.9],haze2:[.1,.08],hk:.66,coral:[.86,.32],ck:.5,calm:[[.36,.5,.42,.45]]},m:{haze:[.8,.95],haze2:[.1,.1],hk:.55,coral:[.85,.2],ck:.4,calm:[[.45,.55,.8,.45]]}},read:{d:{haze:[.85,.85],haze2:[.08,.95],hk:.44,coral:[.9,.25],ck:.3,calm:[[.12,.55,.16,.5]]},m:{haze:[.5,1],haze2:[.1,.2],hk:.5,coral:[.9,.2],ck:.3,calm:[]}}};function T(t={}){let n=matchMedia("(prefers-reduced-transparency: reduce)").matches,r=document.createElement("canvas");r.id="light",r.setAttribute("aria-hidden","true");let e=r.getContext("webgl",{antialias:!1,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!e||n)return null;let i=(s,h)=>{let l=e.createShader(s);return e.shaderSource(l,h),e.compileShader(l),e.getShaderParameter(l,e.COMPILE_STATUS)||console.warn(e.getShaderInfoLog(l)),l},a=e.createProgram();e.attachShader(a,i(e.VERTEX_SHADER,b)),e.attachShader(a,i(e.FRAGMENT_SHADER,x)),e.linkProgram(a),e.useProgram(a);let c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let d=e.getAttribLocation(a,"aPos");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);let o=s=>e.getUniformLocation(a,s),v=f[t.preset]||f[document.body.dataset.light]||f.default;function g(){let s=innerWidth,h=innerHeight,l=s<760,u=l?v.m:v.d;r.width=s,r.height=h,e.viewport(0,0,s,h),e.uniform2f(o("uRes"),s,h),e.uniform1f(o("uFlute"),l?9:12),e.uniform2f(o("uHaze"),...u.haze),e.uniform2f(o("uHaze2"),...u.haze2),e.uniform1f(o("uHazeK"),u.hk),e.uniform2f(o("uCoralPos"),...u.coral),e.uniform1f(o("uCoral"),u.ck),e.uniform1f(o("uTime"),0);let k=l?[[.22,.97,.32,.05]]:[[.5,.965,.2,.06],[.07,.965,.09,.05]],R=(u.calm||[]).slice(0,6-k.length).concat(k).concat([[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]).slice(0,6);e.uniform4fv(o("uCalm"),new Float32Array(R.flat())),e.drawArrays(e.TRIANGLES,0,3)}g(),document.body.prepend(r),requestAnimationFrame(()=>r.classList.add("on"));let w=0,y=innerWidth;return addEventListener("resize",()=>{clearTimeout(w),w=setTimeout(()=>{(innerWidth!==y||Math.abs(innerHeight-r.height)>120)&&(y=innerWidth,g())},160)}),r}var m=[["Arise, awake, and stop not till the goal is reached.","Swami Vivekananda"],["All the powers in the universe are already ours. It is we who have put our hands before our eyes and cry that it is dark.","Swami Vivekananda"],["This world is the great gymnasium where we come to make ourselves strong.","Swami Vivekananda"],["Strength is life, weakness is death.","Swami Vivekananda"],['Whenever you say, "I do not know something," you are flexible. Whenever you think, "I know it," you become rigid.',"Sadhguru"],["Why don't you be infinite in your desires?","Sadhguru"],["How deeply you touch another life is how rich your life is.","Sadhguru"],["Learn to sell. Learn to build. If you can do both, you will be unstoppable.","Naval Ravikant"],["Play iterated games. All the returns in life, whether in wealth, relationships, or knowledge, come from compound interest.","Naval Ravikant"],["Escape competition through authenticity.","Naval Ravikant"],["Live in the future, then build what's missing.","Paul Graham"],["Every moment in business happens only once.","Peter Thiel"],["You can't connect the dots looking forward; you can only connect them looking backwards.","Steve Jobs"],["When something is important enough, you do it even if the odds are not in your favor.","Elon Musk"],["The impediment to action advances action. What stands in the way becomes the way.","Marcus Aurelius"]];var I=[{id:"verbatim",name:"Verbatim",order:1,page:"verbatim.html",built:!0,short:"My video library, which I can ask"},{id:"agentos",name:"AgentOS",order:2,page:"agentos.html",built:!0,short:"A remote control for my Mac"},{id:"lifeos",name:"Life-OS",order:3,page:"lifeos.html",built:!0,short:"My notebook and planner"},{id:"hora",name:"Hora",order:4,page:"hora.html",built:!0,short:"My Mac focus timer"}];var p={origin:"https://aviraltripathi.in",email:"aviiral.work@gmail.com",formEndpoint:"",linkedin:"https://www.linkedin.com/in/avirall/",github:"https://github.com/avi-786"},B=I.slice().sort((t,n)=>t.order-n.order);function E(){document.querySelectorAll(".quote").forEach(t=>{let n=t.querySelector("blockquote p"),r=t.querySelector("figcaption .by"),e=t.querySelector(".q-body"),i=t.querySelector(".another"),a=m.findIndex(([o])=>o===n.textContent.trim());try{let o=localStorage.getItem("quote");o!==null&&(a=(Number(o)+1)%m.length),localStorage.setItem("quote",a)}catch{}let c=()=>{[n.textContent,r.textContent]=m[a]};a>=0?c():a=0;let d=0;i.hidden=!1,i.addEventListener("click",()=>{a=(a+1)%m.length;try{localStorage.setItem("quote",a)}catch{}e.classList.add("out"),clearTimeout(d),d=setTimeout(()=>{c(),e.classList.remove("out")},180)})})}function M(){document.querySelectorAll(".copy-email").forEach(t=>{let n=t.querySelector("span"),r=n.textContent,e=t.parentElement.querySelector(".copy-status"),i=0;t.addEventListener("click",async()=>{let a=!1;try{await navigator.clipboard.writeText(p.email),a=!0}catch{let o=document.createElement("textarea");o.value=p.email,o.setAttribute("readonly",""),o.style.cssText="position:fixed;opacity:0",document.body.appendChild(o),o.select();try{a=document.execCommand("copy")}catch{}o.remove()}document.activeElement!==t&&t.focus();let c=a?"Email copied":"Couldn't copy. Try again.";n.textContent=c,e&&(e.textContent="",requestAnimationFrame(()=>{e.textContent=c})),clearTimeout(i),i=setTimeout(()=>{n.textContent=r,e&&(e.textContent="")},2600)})})}function z(t){T({preset:t}),E(),M();let n=()=>document.documentElement.classList.toggle("scrolled",scrollY>24);addEventListener("scroll",n,{passive:!0}),n()}z("home");var F=document.querySelector("h1");new IntersectionObserver(([t])=>document.documentElement.classList.toggle("past",!t.isIntersecting&&t.boundingClientRect.top<0),{rootMargin:"-70px 0px 0px 0px"}).observe(F);var L=[...document.querySelectorAll(".film img")],A=[...document.querySelectorAll(".tool")];A.forEach((t,n)=>{let r=()=>{L.forEach((e,i)=>e.classList.toggle("on",i===n)),A.forEach((e,i)=>e.classList.toggle("on",i===n))};t.addEventListener("pointerenter",r),t.addEventListener("focusin",r)});var H=()=>{let t=document.createElement("script");t.src="world.js",t.onerror=()=>document.documentElement.classList.add("no-gl"),document.body.appendChild(t)},S=!1;try{S=!!document.createElement("canvas").getContext("webgl2")}catch{}S?requestAnimationFrame(()=>setTimeout(H,60)):document.documentElement.classList.add("no-gl");})();
