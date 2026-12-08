const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Lanyard-BQCmbhKc.js","assets/index-CEugBBcR.js","assets/index-Bqokuhyw.css","assets/three.module-C_-gMPXo.js","assets/Lanyard-BdRMAztH.css"])))=>i.map(i=>d[i]);
import{r as N,j as B,_ as Ft}from"./index-CEugBBcR.js";import{u as Dt}from"./useNearView-BF-0IZLU.js";import{l as Ct}from"./loadFont-Bn_cCT61.js";import{s as ht}from"./Stage.module-DAXUzqGV.js";const S={blue:"#0F42BA",blueDeep:"#0A2C82",red:"#0F42BA",barber:"#E0262C",paper:"#FFFDF7",ink:"#0B0E1A"},ue="Anybody",fe="Barlow Condensed";async function Ge(){await Ct("Anybody:wdth,wght@50..150,700..900&family=Barlow+Condensed:wght@700"),document.fonts&&await Promise.all([document.fonts.load(`900 40px "${ue}"`),document.fonts.load(`700 40px "${fe}"`)]).catch(()=>{})}function He(o,f){const s=document.createElement("canvas");return s.width=o,s.height=f,[s,s.getContext("2d")]}function be(o,f,s,p,v,i){o.beginPath(),o.roundRect(f,s,p,v,i)}function Nt(o,f,s,p,v,i=28){o.save(),o.beginPath(),o.rect(f,s,p,v),o.clip();const d=[S.barber,S.paper,S.blueDeep,S.paper];for(let h=-v*2,E=0;h<p+v;h+=i,E++)o.fillStyle=d[E%4],o.beginPath(),o.moveTo(f+h,s+v),o.lineTo(f+h+i,s+v),o.lineTo(f+h+i+v,s),o.lineTo(f+h+v,s),o.fill();o.restore()}function Xe(o,f){o.font=`expanded 900 ${f}px "${ue}"`}function yt(o,f,s,p){let v=p;for(Xe(o,v);o.measureText(f).width>s&&v>10;)Xe(o,v-=2);return v}function ze(o){return new Promise(f=>{if(!o)return f(null);const s=new Image;s.crossOrigin="anonymous",s.onload=()=>f(s),s.onerror=()=>f(null),s.src=o})}async function kt(){await Ge();const o=520,[f,s]=He(o,o),p=o/2-14;s.fillStyle=S.paper,s.beginPath(),s.arc(o/2,o/2,p,0,Math.PI*2),s.fill(),s.lineWidth=12,s.strokeStyle=S.ink,s.stroke(),s.lineWidth=4,s.beginPath(),s.arc(o/2,o/2,p-70,0,Math.PI*2),s.stroke();const v="★ CORTES E BARBAS ★ JARDIM MONTE KEMEL ";s.fillStyle=S.ink,s.font=`700 38px "${ue}"`,s.textAlign="center",s.textBaseline="middle";const i=Math.PI*2/v.length;return[...v].forEach((d,h)=>{s.save(),s.translate(o/2,o/2),s.rotate(h*i-Math.PI/2),s.translate(0,-210),s.fillText(d,0,0),s.restore()}),s.font=`700 34px "${ue}"`,s.letterSpacing="10px",s.fillText("DESDE",o/2+5,o/2-62),s.letterSpacing="0px",s.fillStyle=S.red,s.font=`900 132px "${ue}"`,s.fillText("2018",o/2,o/2+28),f.toDataURL("image/png")}async function Bt({name:o,role:f="Barbeiro",seat:s="01",photo:p,crop:v}){await Ge();const i=await ze("/sites/demos/vitrola/logo.webp"),d=p?await ze(p):null,h=640,E=900,[U,u]=He(h,E);if(u.fillStyle="#141414",u.fillRect(0,0,h,E),d){const $={x:0,y:0,w:1,h:1,...v},Re=$.x*d.width,Me=$.y*d.height,he=$.w*d.width,de=$.h*d.height,Z=Math.min(h-112,Math.round(376*he/de)),ie=(h-Z)/2,Q=160;u.save(),be(u,ie,Q,Z,376,22),u.clip(),u.drawImage(d,Re,Me,he,de,ie,Q,Z,376),u.restore(),u.lineWidth=8,u.strokeStyle=S.paper,be(u,ie,Q,Z,376,22),u.stroke()}else i&&(u.save(),u.beginPath(),u.arc(h/2,290,118,0,Math.PI*2),u.fillStyle=S.ink,u.fill(),u.clip(),u.drawImage(i,h/2-112,178,224,224),u.restore());u.textAlign="center",u.fillStyle=S.paper,u.font=`700 30px "${fe}"`,u.letterSpacing="8px";const Y=d?566:476;u.fillText(f.toUpperCase(),h/2+4,Y),u.letterSpacing="0px";const J=o.toUpperCase(),j=yt(u,J,h-80,d?92:128);return u.fillText(J,h/2,Y+(d?22:30)+j*.86),u.fillStyle=S.blue,u.fillRect(0,E-200,h,200),u.fillStyle=S.ink,u.fillRect(0,E-208,h,8),u.textAlign="left",u.fillStyle=S.paper,u.font=`700 26px "${fe}"`,u.letterSpacing="5px",u.fillText("VITROLA CORTES",48,E-136),u.fillText("DESDE 2018",48,E-98),u.letterSpacing="0px",u.textAlign="right",u.font=`700 22px "${fe}"`,u.fillText("CADEIRA",h-48,E-140),Xe(u,74),u.fillText(s,h-44,E-66),U.toDataURL("image/png")}async function Xt({cta:o=""}={}){await Ge();const f=await ze("/sites/demos/vitrola/logo.webp"),s=640,p=900,[v,i]=He(s,p);Nt(i,0,0,s,p,60),i.fillStyle=S.ink,i.beginPath(),i.arc(s/2,214,128,0,Math.PI*2),i.fill(),f&&(i.save(),i.beginPath(),i.arc(s/2,214,116,0,Math.PI*2),i.clip(),i.drawImage(f,s/2-116,98,232,232),i.restore());const d=48,h=380,E=544,U=156;i.fillStyle=S.ink,be(i,d+12,h+12,E-12,U,U/2),i.fill(),i.fillStyle=S.barber,be(i,d,h,E-12,U,U/2),i.fill(),i.lineWidth=9,i.strokeStyle=S.ink,i.stroke();const u=d+(E-12)/2;i.textAlign="center",i.fillStyle=S.paper,i.font=`700 30px "${fe}"`,i.letterSpacing="8px",i.fillText("AGENDAR COM",u+4,h+52),i.letterSpacing="0px";const Y=o.toUpperCase(),J=yt(i,Y,E-150,62);i.fillText(Y,u-22,h+58+J*.95),i.lineWidth=9,i.lineCap="round",i.lineJoin="round",i.strokeStyle=S.paper;const j=d+E-70,$=h+U/2+6;return i.beginPath(),i.moveTo(j-14,$-20),i.lineTo(j+6,$),i.lineTo(j-14,$+20),i.stroke(),v.toDataURL("image/png")}const D=96,ke=.18,zt=1024,dt=96,we=260,Gt={gloss:0,matte:1,holo:2};let mt=1;const Ht=`#version 300 es
in vec2 aGrid;
uniform vec2 uCanvas;
uniform vec2 uMesh;
uniform vec2 uCenter;
uniform vec2 uDir;
uniform float uFold;
uniform float uRadius;
uniform float uAngle;
uniform float uScale;
uniform float uLift;
uniform int uPass;
uniform vec2 uShadowOffset;
uniform vec2 uShadowSlope;
out vec2 vUv;
out float vFold;
out vec3 vNormal;
out vec3 vPos;
out float vHeight;
out float vCurl;
const float PI = 3.14159265;

void main() {
  vec2 local = (aGrid - 0.5) * uMesh;
  float s = dot(local, uDir);
  float d = uFold - s;
  vec3 normal = vec3(0.0, 0.0, 1.0);
  float z = 0.0;
  vec2 p = local;
  if (d > 0.0) {
    float theta = d / uRadius;
    float along = uFold + d - PI * uRadius;
    z = 2.0 * uRadius;
    normal = vec3(0.0, 0.0, -1.0);
    if (theta < PI) {
      along = uFold - uRadius * sin(theta);
      z = uRadius * (1.0 - cos(theta));
      normal = vec3(uDir * sin(theta), cos(theta));
    }
    p += (along - s) * uDir;
  }
  float c = cos(uAngle);
  float sn = sin(uAngle);
  vec2 turned = vec2(c * p.x - sn * p.y, sn * p.x + c * p.y) * uScale;
  vNormal = vec3(c * normal.x - sn * normal.y, sn * normal.x + c * normal.y, normal.z);
  vUv = aGrid;
  vFold = d;
  vCurl = z * uScale;
  float height = z * uScale + uLift;
  vec2 screen = uCenter + turned;
  float depth = 0.0;
  if (uPass == 0 || uPass == 2) {
    vHeight = uPass == 0 ? height : z * uScale;
    screen += uShadowOffset + uShadowSlope * vHeight;
  } else {
    vHeight = height;
    depth = clamp(-height / 1000.0, -1.0, 1.0);
  }
  vPos = vec3(uCenter + turned, height);
  gl_Position = vec4(screen.x / uCanvas.x * 2.0 - 1.0, 1.0 - screen.y / uCanvas.y * 2.0, depth, 1.0);
}`,Vt=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uImage;
uniform int uPass;
uniform int uFinish;
uniform vec3 uBack;
uniform vec3 uLight;
uniform float uShine;
uniform float uShadow;
uniform float uTexel;
uniform float uLod;
uniform float uRadius;
uniform vec2 uGlint;
in vec2 vUv;
in float vFold;
in vec3 vNormal;
in vec3 vPos;
in float vHeight;
in float vCurl;
out vec4 outColor;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec3 spectrum(float t) {
  t = fract(t) * 6.0;
  vec3 a = vec3(1.0, 0.478, 0.46);
  vec3 b = vec3(1.0, 0.928, 0.38);
  vec3 c = vec3(0.659, 1.0, 0.38);
  vec3 d = vec3(0.52, 1.0, 0.968);
  vec3 e = vec3(0.48, 0.584, 1.0);
  vec3 f = vec3(0.68, 0.52, 1.0);
  if (t < 1.0) return mix(a, b, t);
  if (t < 2.0) return mix(b, c, t - 1.0);
  if (t < 3.0) return mix(c, d, t - 2.0);
  if (t < 4.0) return mix(d, e, t - 3.0);
  if (t < 5.0) return mix(e, f, t - 4.0);
  return mix(f, a, t - 5.0);
}

float bars(float t) {
  t = fract(t) * 12.0;
  if (t < 3.8) return mix(0.08, 0.6, t / 3.8);
  if (t < 4.5) return mix(0.6, 0.72, (t - 3.8) / 0.7);
  if (t < 5.2) return mix(0.72, 0.6, (t - 4.5) / 0.7);
  if (t < 10.0) return mix(0.6, 0.08, (t - 5.2) / 4.8);
  return 0.08;
}

void main() {
  if (uPass == 0) {
    float alpha;
    if (vFold > 0.0) {
      alpha = textureLod(uImage, vUv, log2(max(1.5 * uTexel, 1.0))).a * (1.0 - smoothstep(0.0, uRadius, vCurl));
    } else {
      alpha = textureLod(uImage, vUv, log2(max((1.2 + vHeight * 0.55) * uTexel, 1.0))).a;
    }
    outColor = vec4(0.0, 0.0, 0.0, alpha * uShadow / (1.0 + vHeight * 0.03));
    return;
  }
  if (uPass == 2) {
    if (vFold <= 0.0) discard;
    float alpha = textureLod(uImage, vUv, log2(max(uTexel, 1.0))).a * smoothstep(0.0, uRadius, vCurl);
    outColor = vec4(alpha);
    return;
  }
  if (uPass == 1 && vFold > 0.0) discard;
  if (uPass == 3 && vFold <= 0.0) discard;
  vec4 art = textureLod(uImage, vUv, uLod);
  if (art.a < 0.004) discard;
  bool front = vNormal.z >= 0.0;
  vec3 n = normalize(front ? vNormal : -vNormal);
  vec3 toLight = normalize(uLight - vPos);
  vec3 halfway = normalize(toLight + vec3(0.0, 0.0, 1.0));
  float diffuse = max(dot(n, toLight), 0.0);
  float nh = max(dot(n, halfway), 0.0);
  vec3 key = normalize(vec3(-0.45, -0.6, 0.66));
  float shade = clamp(0.5 + 0.25 * dot(n, key) / key.z + 0.25 * n.z, 0.5, front ? 1.0 : 1.08);
  if (uPass == 1) shade = 1.0;
  vec3 color;
  if (!front) {
    float grain = hash(floor(vUv * 700.0)) * 0.06 - 0.03;
    color = uBack * (0.7 + 0.3 * diffuse + grain) * art.a + vec3(pow(nh, 24.0) * 0.2 * uShine) * art.a;
  } else if (uFinish == 1) {
    color = art.rgb * (0.8 + 0.22 * diffuse) + vec3(pow(nh, 8.0) * 0.08 * uShine) * art.a;
  } else if (uFinish == 2) {
    vec3 albedo = art.rgb / art.a;
    float lum = dot(albedo, vec3(0.299, 0.587, 0.114));
    float foil = smoothstep(0.5, 0.92, lum);
    vec2 q = vUv - uGlint;
    float near = exp(-dot(q, q) * 3.0);
    float tilt = dot(n.xy, vec2(0.6, 0.8)) * 1.6;
    vec3 rainbow = spectrum((vUv.x + vUv.y) * 0.85 - (uGlint.x + uGlint.y) * 1.2 + tilt);
    float streak = bars((vUv.x - vUv.y) * 2.6 + uGlint.x * 1.8 - uGlint.y * 0.6 + tilt * 0.5);
    float band = smoothstep(0.32, 0.7, streak);
    vec3 silver = vec3(0.8, 0.82, 0.86) * (0.88 + 0.16 * diffuse);
    vec3 film = mix(silver, rainbow * 1.08, clamp(band * (0.55 + 0.45 * near) + 0.18 * near, 0.0, 1.0));
    vec3 ink = albedo * (0.86 + 0.14 * diffuse) + rainbow * band * 0.22 * (0.4 + 0.6 * near);
    vec3 base = mix(albedo * (0.86 + 0.14 * diffuse), mix(ink, film, foil), uShine * 0.6 + 0.4);
    vec2 cell = floor(vUv * 180.0);
    vec2 jitter = vec2(hash(cell), hash(cell + 7.3)) * 0.6 + 0.2;
    float dist = length(fract(vUv * 180.0) - jitter);
    vec3 facet = normalize(vec3(vec2(hash(cell + 2.1), hash(cell + 5.7)) * 2.0 - 1.0, 1.6));
    float glint = pow(max(dot(facet, halfway), 0.0), 60.0) * smoothstep(0.32, 0.05, dist) * step(0.55, hash(cell + 3.1)) * (0.15 + 0.85 * foil);
    color = (base + spectrum(hash(cell) + uGlint.x) * glint * 1.6 * uShine + vec3(pow(nh, 140.0) * 0.4 * uShine)) * art.a;
  } else {
    color = art.rgb * (0.86 + 0.16 * diffuse) + vec3(pow(nh, 220.0) * 0.4 + pow(nh, 24.0) * 0.03) * uShine * art.a;
  }
  float bend = uPass == 3 ? smoothstep(0.0, uRadius * 0.6, vCurl) : 0.0;
  float glare = pow(max(dot(n, normalize(key + vec3(0.0, 0.0, 1.0))), 0.0), 28.0) * bend * (0.18 + 0.3 * uShine);
  outColor = vec4(min(color * shade + vec3(glare) * art.a, vec3(art.a)), art.a);
}`,Ot=`#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,$t=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uStep;
uniform float uSigma;
uniform float uStrength;
uniform int uMode;
in vec2 vUv;
out vec4 outColor;

void main() {
  if (uMode == 1) {
    outColor = vec4(0.0, 0.0, 0.0, texture(uSource, vUv).a * uStrength);
    return;
  }
  vec4 sum = vec4(0.0);
  float total = 0.0;
  for (int i = -8; i <= 8; i++) {
    float offset = float(i);
    float weight = exp(-0.5 * offset * offset / (uSigma * uSigma));
    sum += texture(uSource, vUv + uStep * offset) * weight;
    total += weight;
  }
  outColor = sum / total;
}`,C=(o,f,s)=>Math.min(s,Math.max(f,o)),vt=o=>Math.atan2(Math.sin(o),Math.cos(o)),pt=o=>o*Math.PI/180,Be=(o,f,s,p,v,i)=>{const d=2*Math.PI*p,h=`${f}V`;o[h]+=(d*d*(s-o[f])-2*v*d*o[h])*i,o[f]+=o[h]*i},gt=(o,f,s)=>{const p=o.createShader(f);return p?(o.shaderSource(p,s),o.compileShader(p),o.getShaderParameter(p,o.COMPILE_STATUS)?p:(o.deleteShader(p),null)):null},xt=(o,f,s)=>{const p=gt(o,o.VERTEX_SHADER,f),v=gt(o,o.FRAGMENT_SHADER,s),i=o.createProgram();if(!p||!v||!i)return null;if(o.attachShader(i,p),o.attachShader(i,v),o.bindAttribLocation(i,0,"aGrid"),o.linkProgram(i),o.deleteShader(p),o.deleteShader(v),!o.getProgramParameter(i,o.LINK_STATUS))return o.deleteProgram(i),null;const d={},h=o.getProgramParameter(i,o.ACTIVE_UNIFORMS);for(let E=0;E<h;E++){const U=o.getActiveUniform(i,E);U&&(d[U.name]=o.getUniformLocation(i,U.name))}return{program:i,uniforms:d}},Wt=o=>{const f=[...o].sort((i,d)=>i[0]-d[0]||i[1]-d[1]);if(f.length<3)return f;const s=(i,d,h)=>(d[0]-i[0])*(h[1]-i[1])-(d[1]-i[1])*(h[0]-i[0]),p=[];f.forEach(i=>{for(;p.length>=2&&s(p[p.length-2],p[p.length-1],i)<=0;)p.pop();p.push(i)});const v=[];for(let i=f.length-1;i>=0;i--){const d=f[i];for(;v.length>=2&&s(v[v.length-2],v[v.length-1],d)<=0;)v.pop();v.push(d)}return p.slice(0,-1).concat(v.slice(0,-1))},qt=({imageSrc:o,width:f=200,rotate:s=0,peelDirection:p=0,peelBackHoverPct:v=25,peelBackActivePct:i=40,curlRadius:d=12,finish:h="gloss",backColor:E="#d4d4d8",lightingIntensity:U=.5,shadowIntensity:u=.6,followPointer:Y=!0,draggable:J=!0,swing:j=1,friction:$=.5,bounce:Re=.35,intro:Me=!0,initialPosition:he="center",onDragStart:de,onDragEnd:Z,dpr:ie,className:Q="",style:Tt,...bt})=>{const Ve=N.useRef(null),Oe=N.useRef(null),$e=N.useRef(null),ae=N.useRef(null),We={imageSrc:o,width:Math.max(16,f),rotate:pt(s),peelDirection:pt(p),hoverPeel:C(v,0,100)/100,activePeel:C(i,0,100)/100,curlRadius:Math.max(2,d),finish:Gt[h]??0,backColor:E,lighting:C(U,0,1),shadow:C(u,0,1),followPointer:Y,draggable:J,swing:C(j,0,3),friction:C($,0,1),bounce:C(Re,0,1),intro:Me,initialPosition:he,onDragStart:de,onDragEnd:Z,dpr:ie},P=N.useRef(We);return P.current=We,N.useEffect(()=>{var ut;const H=Ve.current,X=Oe.current,w=$e.current,W=H==null?void 0:H.parentElement,e=X==null?void 0:X.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!0,stencil:!1});if(!H||!X||!w||!W||!e)return;const ee=xt(e,Ht,Vt),se=xt(e,Ot,$t);if(!ee||!se)return;const T=ee.uniforms,K=se.uniforms,me=[0,1].map(()=>{const r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);const n=e.createFramebuffer();return{texture:r,buffer:n,width:0,height:0}}),Rt=()=>{const r=Math.max(1,Math.round(z.size/2)),n=r;me.forEach(a=>{a.width===r&&a.height===n||(a.width=r,a.height=n,e.bindTexture(e.TEXTURE_2D,a.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,r,n,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindFramebuffer(e.FRAMEBUFFER,a.buffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a.texture,0))}),e.bindFramebuffer(e.FRAMEBUFFER,null)},Se=new Float32Array((D+1)*(D+1)*2);for(let r=0;r<=D;r++)for(let n=0;n<=D;n++){const a=(r*(D+1)+n)*2;Se[a]=n/D,Se[a+1]=r/D}const qe=new Uint16Array(D*D*6);let Ye=0;for(let r=0;r<D;r++)for(let n=0;n<D;n++){const a=r*(D+1)+n,l=a+1,c=a+D+1,m=c+1;qe.set([a,l,m,a,m,c],Ye),Ye+=6}const Ae=e.createVertexArray();e.bindVertexArray(Ae);const je=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,je),e.bufferData(e.ARRAY_BUFFER,Se,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const Ke=e.createBuffer();e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,Ke),e.bufferData(e.ELEMENT_ARRAY_BUFFER,qe,e.STATIC_DRAW);const Pe=e.createTexture(),V=document.createElement("canvas"),te=V.getContext("2d",{willReadFrequently:!0}),ne=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),Je=new Map,Mt=r=>{const n=String(r),a=Je.get(n);if(a)return a;let l=[.83,.83,.85];if(ne){ne.clearRect(0,0,1,1),ne.fillStyle="#d4d4d8",ne.fillStyle=n,ne.fillRect(0,0,1,1);const[c,m,M]=ne.getImageData(0,0,1,1).data;l=[c/255,m/255,M/255]}return Je.set(n,l),l},Ze=((ut=window.matchMedia)==null?void 0:ut.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,g={ready:!1,aspect:1,meshX:1,meshY:1,texel:1,mask:null,maskW:1,maskH:1,hull:[]},z={ratio:1,size:1,density:0},G={width:1,height:1},t={x:0,y:0,vx:0,vy:0,placed:!1,swing:0,swingV:0,peel:0,peelV:0,lift:0,liftV:0,dir:P.current.peelDirection,hover:!1,local:{x:0,y:0},press:null,pivotV:{x:0,y:0},light:{x:0,y:0,z:we},pointer:{x:0,y:0,inside:!1},intro:P.current.intro&&!Ze?0:1};t.intro<1&&(t.lift=1.5,t.peel=.3,t.swing=.1,t.dir+=.6);let le=0,oe=0,ve=!0,_e=null,Qe=!0;const re=()=>P.current.width*g.aspect,St=(r,n)=>{const l=P.current.width,c=re();if(!g.hull.length){const A=(Math.abs(r)*l+Math.abs(n)*c)/2;return[-A,A]}let m=1/0,M=-1/0;return g.hull.forEach(([A,_])=>{const x=A*l*r+_*c*n;x<m&&(m=x),x>M&&(M=x)}),[m,M]},et=r=>{if(_e=r,g.ready=!1,!r)return;const n=new Image;n.crossOrigin="anonymous",n.decoding="async",n.onload=()=>{if(!Qe||_e!==r||!te)return;const a=n.naturalWidth||1,l=n.naturalHeight||1,c=Math.min(1,zt/(Math.max(a,l)*(1+2*ke))),m=Math.max(1,Math.round(a*c)),M=Math.max(1,Math.round(l*c)),A=Math.round(m*ke),_=Math.round(M*ke);V.width=m+A*2,V.height=M+_*2,te.clearRect(0,0,V.width,V.height),te.drawImage(n,A,_,m,M),e.bindTexture(e.TEXTURE_2D,Pe),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,V),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),g.aspect=l/a,g.meshX=V.width/m,g.meshY=V.height/M,g.texel=V.width;const x=Math.max(8,Math.round(dt*Math.min(1,a/l))),R=Math.max(8,Math.round(dt*Math.min(1,l/a)));V.width=x,V.height=R,te.clearRect(0,0,x,R),te.drawImage(n,0,0,x,R);const ce=te.getImageData(0,0,x,R).data,F=new Uint8Array(x*R).fill(255),O=[],I=(y,b)=>{const L=b*x+y;F[L]===0||ce[L*4+3]>100||(F[L]=0,O.push(L))};for(let y=0;y<x;y++)I(y,0),I(y,R-1);for(let y=0;y<R;y++)I(0,y),I(x-1,y);for(;O.length;){const y=O.pop(),b=y%x,L=(y-b)/x;b>0&&I(b-1,L),b<x-1&&I(b+1,L),L>0&&I(b,L-1),L<R-1&&I(b,L+1)}const q=[];for(let y=0;y<R;y++)for(let b=0;b<x;b++)ce[(y*x+b)*4+3]>127&&q.push([(b+.5)/x-.5,(y+.5)/R-.5]);g.mask=F,g.maskW=x,g.maskH=R,g.hull=Wt(q),g.ready=!0,pe(),k()},n.src=r};let Ie=!1;const At=()=>{const r=P.current;z.ratio=Math.min(r.dpr||window.devicePixelRatio||1,2),G.width=Math.max(1,W.clientWidth),G.height=Math.max(1,W.clientHeight);const n=re(),a=Math.ceil(Math.hypot(r.width,n)*1.16+2*(36+r.curlRadius));if((a!==z.size||z.ratio!==z.density)&&(z.size=a,z.density=z.ratio,H.style.width=`${a}px`,H.style.height=`${a}px`,X.width=Math.round(a*z.ratio),X.height=Math.round(a*z.ratio)),w.style.width=`${r.width}px`,w.style.height=`${n}px`,!t.placed){const l=r.initialPosition,c=l&&typeof l=="object"?l:{x:0,y:0};t.x=G.width/2+(c.x||0),t.y=G.height/2+(c.y||0),t.light={x:t.x-r.width*.45,y:t.y-n*.9,z:we*1.6},t.placed=!0}Le()},pe=()=>{Ie=!0,k()},Pt=()=>{const r=P.current,n=r.rotate+t.swing,a=1+.07*Math.max(0,t.lift),l=r.width/2*a,c=re()/2*a,m=Math.abs(Math.cos(n)),M=Math.abs(Math.sin(n));return{x:l*m+c*M,y:l*M+c*m}},Le=()=>{const r=P.current,n=Pt(),a=Math.min(n.x,G.width/2),l=Math.max(G.width-n.x,G.width/2),c=Math.min(n.y,G.height/2),m=Math.max(G.height-n.y,G.height/2);t.x<a?(t.x=a,t.vx<0&&(t.vx=-t.vx*r.bounce)):t.x>l&&(t.x=l,t.vx>0&&(t.vx=-t.vx*r.bounce)),t.y<c?(t.y=c,t.vy<0&&(t.vy=-t.vy*r.bounce)):t.y>m&&(t.y=m,t.vy>0&&(t.vy=-t.vy*r.bounce))},ge=r=>{const n=W.getBoundingClientRect();return{x:r.clientX-n.left-W.clientLeft,y:r.clientY-n.top-W.clientTop}},Ue=r=>{const a=-(P.current.rotate+t.swing),l=1+.07*Math.max(0,t.lift),c=r.x-t.x,m=r.y-t.y;return{x:(Math.cos(a)*c-Math.sin(a)*m)/l,y:(Math.sin(a)*c+Math.cos(a)*m)/l}},_t=r=>{if(!g.mask)return!1;const n=P.current,a=Math.floor((r.x/n.width+.5)*g.maskW),l=Math.floor((r.y/re()+.5)*g.maskH);return a<0||l<0||a>=g.maskW||l>=g.maskH?!1:g.mask[l*g.maskW+a]>100},It=()=>{const r=P.current,n=z.size;H.style.transform=`translate3d(${t.x-n/2}px, ${t.y-n/2}px, 0)`;const a=r.rotate+t.swing,l=1+.07*Math.max(0,t.lift);if(w.style.transform=`translate(-50%, -50%) rotate(${a}rad) scale(${l})`,e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,X.width,X.height),e.clearColor(0,0,0,0),e.clearDepth(1),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),!g.ready)return;const c=r.width,m=re(),M=-Math.sin(t.dir),A=Math.cos(t.dir),[_,x]=St(M,A),R=C(t.peel,0,1),ce=_+R*(x-_),F=Math.max(0,t.lift),O=n/2,I=D*D*6,q=R>.001;e.useProgram(ee.program),e.bindVertexArray(Ae),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,Pe),e.uniform1i(T.uImage,0),e.uniform2f(T.uCanvas,n,n),e.uniform2f(T.uMesh,c*g.meshX,m*g.meshY),e.uniform2f(T.uCenter,O,O),e.uniform2f(T.uDir,M,A),e.uniform1f(T.uFold,ce),e.uniform1f(T.uRadius,r.curlRadius),e.uniform1f(T.uAngle,a),e.uniform1f(T.uScale,l),e.uniform1f(T.uLift,F*26),e.uniform2f(T.uShadowOffset,1.2,2.4),e.uniform2f(T.uShadowSlope,.28,.55),e.uniform1i(T.uFinish,r.finish),e.uniform3fv(T.uBack,Mt(r.backColor)),e.uniform3f(T.uLight,t.light.x-(t.x-O),t.light.y-(t.y-O),t.light.z),e.uniform1f(T.uShine,r.lighting),e.uniform1f(T.uShadow,r.shadow*.55),e.uniform1f(T.uTexel,g.texel/(c*g.meshX)),e.uniform1f(T.uLod,Math.max(0,Math.log2(g.texel/(c*g.meshX*l*z.ratio))));const y=Ue(t.light);if(e.uniform2f(T.uGlint,y.x/(c*g.meshX)+.5,y.y/(m*g.meshY)+.5),e.disable(e.DEPTH_TEST),q){Rt();const[b,L]=me;e.bindFramebuffer(e.FRAMEBUFFER,b.buffer),e.viewport(0,0,b.width,b.height),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.BLEND),e.uniform1i(T.uPass,2),e.drawElements(e.TRIANGLES,I,e.UNSIGNED_SHORT,0),e.useProgram(se.program),e.uniform1i(K.uSource,1),e.uniform1i(K.uMode,0),e.uniform1f(K.uSigma,Math.min(4,(2.5+r.curlRadius*.15)/2)),e.activeTexture(e.TEXTURE1),e.bindFramebuffer(e.FRAMEBUFFER,L.buffer),e.bindTexture(e.TEXTURE_2D,b.texture),e.uniform2f(K.uStep,1/b.width,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,b.buffer),e.bindTexture(e.TEXTURE_2D,L.texture),e.uniform2f(K.uStep,0,1/b.height),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,X.width,X.height),e.useProgram(ee.program),e.activeTexture(e.TEXTURE0)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.uniform1i(T.uPass,0),e.drawElements(e.TRIANGLES,I,e.UNSIGNED_SHORT,0),e.uniform1i(T.uPass,1),e.drawElements(e.TRIANGLES,I,e.UNSIGNED_SHORT,0),q&&(e.useProgram(se.program),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,me[0].texture),e.uniform1i(K.uMode,1),e.uniform1f(K.uStrength,r.shadow*.6),e.drawArrays(e.TRIANGLES,0,3),e.useProgram(ee.program),e.activeTexture(e.TEXTURE0),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.uniform1i(T.uPass,3),e.drawElements(e.TRIANGLES,I,e.UNSIGNED_SHORT,0),e.disable(e.DEPTH_TEST))},tt=r=>{if(le=0,Ie&&(Ie=!1,At()),!ve||document.hidden)return;const n=P.current,a=oe?C((r-oe)/1e3,.001,1/30):1/60;oe=r,n.imageSrc!==_e&&et(n.imageSrc);const l=re();t.intro<1&&g.ready&&(t.intro=Math.min(1,t.intro+a/1.1));const c=t.press,m=c&&c.moving?c:null;if(m){const F=m.pointer,O=m.pivot,I=1-Math.exp(-a/.045),q=t.pivotV.x+((F.x-O.x)/a-t.pivotV.x)*I,y=t.pivotV.y+((F.y-O.y)/a-t.pivotV.y)*I,b=(q-t.pivotV.x)/a,L=(y-t.pivotV.y)/a;t.pivotV.x=q,t.pivotV.y=y,m.pivot={x:F.x,y:F.y};const Ee=n.rotate+t.swing,De=-(Math.cos(Ee)*m.grab.x-Math.sin(Ee)*m.grab.y),Ce=-(Math.sin(Ee)*m.grab.x+Math.cos(Ee)*m.grab.y),Lt=(n.width*n.width+l*l)/12+De*De+Ce*Ce,Ut=(De*-C(L,-24e3,24e3)-Ce*-C(b,-24e3,24e3))/Lt,Ne=2*Math.PI*1.5;t.swingV+=(Ut*1.1*n.swing-Ne*Ne*t.swing-2*.45*Ne*t.swingV)*a,t.swing=C(t.swing+t.swingV*a,-1.2,1.2);const ye=n.rotate+t.swing,ft=1+.07*Math.max(0,t.lift);t.x=F.x-(Math.cos(ye)*m.grab.x-Math.sin(ye)*m.grab.y)*ft,t.y=F.y-(Math.sin(ye)*m.grab.x+Math.cos(ye)*m.grab.y)*ft,Le()}else{Be(t,"swing",0,1.4,.32,a);const F=Math.exp(-a*(1.5+9*n.friction));t.vx*=F,t.vy*=F,Math.hypot(t.vx,t.vy)<4&&(t.vx=0,t.vy=0),t.x+=t.vx*a,t.y+=t.vy*a,Le()}const M=t.intro<.2,A=M?.3:c?n.activePeel:t.hover?n.hoverPeel:0;Be(t,"peel",A,c||t.hover?3:3.6,c||t.hover?.7:.62,a),Be(t,"lift",m?1:0,3.2,.55,a);let _=n.peelDirection;c&&Math.hypot(c.grab.x,c.grab.y)>Math.min(n.width,l)*.12?_=Math.atan2(c.grab.x,-c.grab.y):n.followPointer&&t.hover&&Math.hypot(t.local.x,t.local.y)>Math.min(n.width,l)*.12&&(_=Math.atan2(t.local.x,-t.local.y)),M||(t.dir+=vt(_-t.dir)*(1-Math.exp(-a/.12)));const x=t.pointer.inside?{x:t.pointer.x,y:t.pointer.y,z:we}:{x:t.x-n.width*.45,y:t.y-l*.9,z:we*1.6},R=1-Math.exp(-a/.08);t.light.x+=(x.x-t.light.x)*R,t.light.y+=(x.y-t.light.y)*R,t.light.z+=(x.z-t.light.z)*R,X.style.opacity=String(C(t.intro/.12,0,1)),It(),t.intro<1&&g.ready||c||Math.abs(t.peel-A)>5e-4||Math.abs(t.peelV)>5e-4||Math.abs(t.lift-(m?1:0))>5e-4||Math.abs(t.liftV)>5e-4||Math.abs(t.swing)>5e-4||Math.abs(t.swingV)>5e-4||t.vx!==0||t.vy!==0||Math.abs(vt(_-t.dir))>.002||Math.hypot(x.x-t.light.x,x.y-t.light.y,x.z-t.light.z)>.5?le=requestAnimationFrame(tt):oe=0};function k(){!le&&ve&&!document.hidden&&(le=requestAnimationFrame(tt))}const Fe=r=>{const n=ge(r);t.local=Ue(n);const a=_t(t.local);a!==t.hover&&(t.hover=a),w.style.cursor=a&&P.current.draggable?t.press?"grabbing":"grab":""},nt=r=>{const n=ge(r);t.pointer.x=n.x,t.pointer.y=n.y,t.pointer.inside=n.x>=0&&n.y>=0&&n.x<=G.width&&n.y<=G.height,k()},ot=r=>{var a,l;const n=t.press;if(!n)Fe(r);else if(n.id===r.pointerId){const c=ge(r);n.pointer=c,!n.moving&&Math.hypot(c.x-n.origin.x,c.y-n.origin.y)>3&&(n.moving=P.current.draggable,n.moving&&((l=(a=P.current).onDragStart)==null||l.call(a))),n.samples.push({x:c.x,y:c.y,t:performance.now()}),n.samples.length>8&&n.samples.shift()}k()},rt=()=>{t.press||(t.hover=!1,w.style.cursor="",k())},it=r=>{var l;const n=P.current;if(r.button!==0||!g.ready||(Fe(r),!t.hover))return;const a=ge(r);t.press={id:r.pointerId,grab:Ue(a),origin:a,pointer:a,pivot:a,moving:!1,samples:[]},t.pivotV={x:0,y:0},t.vx=0,t.vy=0,(l=w.setPointerCapture)==null||l.call(w,r.pointerId),n.draggable&&(w.style.cursor="grabbing",mt+=1,H.style.zIndex=String(mt)),r.preventDefault(),k()},xe=r=>{var c,m,M;const n=t.press;if(!n||n.id!==r.pointerId)return;t.press=null,(c=w.hasPointerCapture)!=null&&c.call(w,r.pointerId)&&w.releasePointerCapture(r.pointerId);const a=performance.now(),l=n.samples.filter(A=>a-A.t<90);if(n.moving&&l.length>1&&!Ze){const A=l[0],_=l[l.length-1],x=Math.max(_.t-A.t,16)/1e3,R=2600;t.vx=C((_.x-A.x)/x,-R,R),t.vy=C((_.y-A.y)/x,-R,R)}Fe(r),r.pointerType!=="mouse"&&(t.hover=!1),n.moving&&((M=(m=P.current).onDragEnd)==null||M.call(m)),k()},at=()=>{t.pointer.inside=!1,k()},st=()=>{oe=0,k()},lt=new ResizeObserver(()=>{pe(),k()});lt.observe(W);const ct=new IntersectionObserver(r=>{ve=r.some(n=>n.isIntersecting),ve&&(oe=0,k())});return ct.observe(W),window.addEventListener("pointermove",nt,{passive:!0}),document.documentElement.addEventListener("pointerleave",at),document.addEventListener("visibilitychange",st),w.addEventListener("pointermove",ot),w.addEventListener("pointerleave",rt),w.addEventListener("pointerdown",it),w.addEventListener("pointerup",xe),w.addEventListener("pointercancel",xe),et(P.current.imageSrc),pe(),ae.current=()=>{pe(),k()},k(),()=>{var r;Qe=!1,cancelAnimationFrame(le),ae.current=null,lt.disconnect(),ct.disconnect(),window.removeEventListener("pointermove",nt),document.documentElement.removeEventListener("pointerleave",at),document.removeEventListener("visibilitychange",st),w.removeEventListener("pointermove",ot),w.removeEventListener("pointerleave",rt),w.removeEventListener("pointerdown",it),w.removeEventListener("pointerup",xe),w.removeEventListener("pointercancel",xe),e.deleteTexture(Pe),me.forEach(n=>{e.deleteTexture(n.texture),e.deleteFramebuffer(n.buffer)}),e.deleteProgram(se.program),e.deleteBuffer(je),e.deleteBuffer(Ke),e.deleteVertexArray(Ae),e.deleteProgram(ee.program),X.isConnected||(r=e.getExtension("WEBGL_lose_context"))==null||r.loseContext()}},[]),N.useEffect(()=>{var H;(H=ae.current)==null||H.call(ae)}),B.jsxs("div",{ref:Ve,className:`sticker-peel${Q?` ${Q}`:""}`,style:Tt,...bt,children:[B.jsx("canvas",{ref:Oe,className:"sticker-peel-canvas","aria-hidden":"true"}),B.jsx("div",{ref:$e,className:"sticker-peel-hit"})]})},Yt="_stage_qh962_1",jt="_stripes_qh962_3",Kt="_badge_qh962_7",Jt="_seal_qh962_8",Te={stage:Yt,stripes:jt,badge:Kt,seal:Jt},Zt=N.lazy(()=>Ft(()=>import("./Lanyard-BQCmbhKc.js"),__vite__mapDeps([0,1,2,3,4])).then(o=>({default:o.default}))),Qt=qt,wt="/sites/",Et={name:"Vitrola",cta:"a Vitrola",role:"Barbearia",seat:"01",photo:`${wt}demos/vitrola/barbeiro-vitrola.webp`,crop:{x:.06,y:0,w:.86,h:.86}};function rn(){const o=N.useRef(null),{near:f}=Dt(o),[s,p]=N.useState(null),[v,i]=N.useState(()=>typeof window<"u"&&window.matchMedia("(max-width: 767px)").matches);return N.useEffect(()=>{if(!f||s)return;let d=!0;return Promise.all([Bt(Et),Xt(Et),kt()]).then(([h,E,U])=>{d&&p({front:h,back:E,seal:U})}),()=>{d=!1}},[f,s]),N.useEffect(()=>{const d=window.matchMedia("(max-width: 767px)"),h=()=>i(d.matches);return h(),d.addEventListener("change",h),()=>d.removeEventListener("change",h)},[]),B.jsxs("div",{ref:o,className:`${ht.stage} ${Te.stage}`,children:[B.jsx("span",{className:ht.live,children:"Ao vivo"}),B.jsx("div",{className:Te.stripes,"aria-hidden":"true"}),s&&B.jsxs(B.Fragment,{children:[B.jsx("div",{className:Te.badge,children:B.jsx(N.Suspense,{fallback:null,children:B.jsx(Zt,{frontImage:s.front,backImage:s.back,strapImage:`${wt}demos/vitrola/suspensorio-fita.webp`,strapColor:"#0A2C82",cardColor:"#141414",finish:"glossy",metal:"silver",size:v?.5:.62,strapLength:.42,breeze:.35})})}),B.jsx("div",{className:Te.seal,children:B.jsx(Qt,{imageSrc:s.seal,width:v?92:132,rotate:12,peelDirection:-30,initialPosition:v?{x:-95,y:-150}:{x:-210,y:-110}})})]})]})}export{rn as VitrolaDemo};
