var WeatherFX=(()=>{var Wt=Object.defineProperty;var fn=Object.getOwnPropertyDescriptor;var bn=Object.getOwnPropertyNames;var yn=Object.prototype.hasOwnProperty;var wn=(e,t)=>{for(var o in t)Wt(e,o,{get:t[o],enumerable:!0})},vn=(e,t,o,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of bn(t))!yn.call(e,r)&&r!==o&&Wt(e,r,{get:()=>t[r],enumerable:!(i=fn(t,r))||i.enumerable});return e};var Sn=e=>vn(Wt({},"__esModule",{value:!0}),e);var Ci={};wn(Ci,{computeTimeOfDay:()=>Mi,createScene:()=>Fi,isExtendedWeatherMode:()=>Fo,solarHourToTimeOfDay:()=>Do});var St=[];function z(e){return{current:e}}function Fn(e){return[typeof e=="function"?e():e,function(){}]}function J(e){St.push(e)}function Mn(e){return e}function Cn(e){return e()}function kn(e,t){if(t)for(let o of Object.keys(t)){let i=t[o];o==="children"||o==="key"||(o==="className"?i!=null&&e.setAttribute("class",i):o==="style"&&i&&typeof i=="object"?Object.assign(e.style,i):o==="ref"?typeof i=="function"?i(e):i&&typeof i=="object"&&(i.current=e):o.startsWith("on")&&typeof i=="function"?e.addEventListener(o.slice(2).toLowerCase(),i):i===!0?e.setAttribute(o,""):i!==!1&&i!=null&&e.setAttribute(o,String(i)))}}function Ht(e,t){for(let o of t)o==null||o===!1||o===!0||(Array.isArray(o)?Ht(e,o):typeof o=="string"||typeof o=="number"?e.appendChild(document.createTextNode(String(o))):e.appendChild(o))}function xn(e,t,...o){if(e===xo||e==null){let r=document.createDocumentFragment();return Ht(r,o),r}let i=document.createElement(e);return kn(i,t),Ht(i,o),i}var xo=Symbol.for("react.fragment");function Ft(e,t){St=[];let o=e(t),i=St;St=[];let r=[];for(let d of i){let g=d();typeof g=="function"&&r.push(g)}let f=o instanceof DocumentFragment?Array.from(o.childNodes):[o];return{node:o,nodes:f,destroy(){for(let d of r)try{d()}catch{}for(let d of f)d&&d.querySelectorAll&&d.querySelectorAll("canvas").forEach(g=>{try{let $=g.getContext("webgl")||g.getContext("experimental-webgl");$&&$.getExtension&&$.getExtension("WEBGL_lose_context")?.loseContext()}catch{}}),d&&d.parentNode&&d.parentNode.removeChild(d)}}}var Pn={createElement:xn,Fragment:xo,useRef:z,useState:Fn,useEffect:J,useCallback:Mn,useMemo:Cn},we=Pn;var Ln={day:{zenith:[.16,.215,.305],midSky:[.25,.315,.41],horizon:[.385,.45,.545],cloudLight:[.54,.6,.685],cloudShadow:[.21,.26,.345],cloudDeep:[.095,.128,.19],lightningTint:[.85,.92,1],rainTint:[222,234,250],fallbackGradient:"linear-gradient(180deg, #28364d 0%, #3d4f68 52%, #5f718a 100%)"},dusk:{zenith:[.09,.13,.21],midSky:[.155,.21,.31],horizon:[.265,.31,.415],cloudLight:[.385,.44,.545],cloudShadow:[.135,.175,.255],cloudDeep:[.06,.085,.138],lightningTint:[.8,.9,1],rainTint:[204,222,245],fallbackGradient:"linear-gradient(180deg, #172135 0%, #27354f 52%, #434f6a 100%)"},night:{zenith:[.045,.068,.118],midSky:[.082,.118,.188],horizon:[.145,.195,.28],cloudLight:[.255,.315,.425],cloudShadow:[.082,.115,.178],cloudDeep:[.032,.048,.085],lightningTint:[.78,.9,1],rainTint:[195,216,244],fallbackGradient:"linear-gradient(180deg, #0b111e 0%, #151e30 55%, #243147 100%)"}},zn={light:{id:"light",label:"Light",farDropCount:95,midDropCount:70,nearDropCount:34,baseSpeed:840,windAngleRad:.09,windSpeedMph:11,windGustMph:17,windBearingDeg:215,cloudSpeed:.68,cloudCoverage:.56,rainRateInPerHr:.14,rain24hExpectedIn:.65,minStrikeIntervalSec:6.5,maxStrikeIntervalSec:11.5,boltProbability:.45,pressureInHg:29.82,humidityPct:86,feelsLikeF:61,tempF:62,highF:65,lowF:55,conditionLabel:"Scattered Thunderstorms",summaryText:"Passing rain showers and distant lightning expected through 8 PM. Breezes around 11 mph."},moderate:{id:"moderate",label:"Moderate",farDropCount:165,midDropCount:120,nearDropCount:58,baseSpeed:1080,windAngleRad:.145,windSpeedMph:18,windGustMph:26,windBearingDeg:228,cloudSpeed:1,cloudCoverage:.66,rainRateInPerHr:.42,rain24hExpectedIn:1.6,minStrikeIntervalSec:3.8,maxStrikeIntervalSec:7.5,boltProbability:.68,pressureInHg:29.68,humidityPct:92,feelsLikeF:59,tempF:61,highF:64,lowF:54,conditionLabel:"Thunderstorm",summaryText:"Thunderstorms continuing through 9 PM with occasional cloud-to-ground lightning. Gusts up to 26 mph."},severe:{id:"severe",label:"Severe",farDropCount:245,midDropCount:185,nearDropCount:92,baseSpeed:1360,windAngleRad:.22,windSpeedMph:29,windGustMph:44,windBearingDeg:242,cloudSpeed:1.48,cloudCoverage:.78,rainRateInPerHr:1.15,rain24hExpectedIn:3.1,minStrikeIntervalSec:2,maxStrikeIntervalSec:4.5,boltProbability:.88,pressureInHg:29.46,humidityPct:96,feelsLikeF:55,tempF:58,highF:63,lowF:52,conditionLabel:"Heavy Thunderstorm",summaryText:"Intense downpours and frequent lightning over the next 2 hours. Strong southwest gusts up to 44 mph."}};function Mt(e){return Ln[e]}function Qe(e){return zn[e]}function mt(e,t,o){if(t<=0||e<0||e>=t)return 0;let i=e/t,r=0;i<.05?r=i/.05:r=Math.exp(-(i-.05)*8.5);let f=0;if(o&&i>=.22){let g=i-.22;g<.045?f=g/.045*.86:f=.86*Math.exp(-(g-.045)*6.2)}let d=.14*Math.exp(-i*3.4);return Math.max(0,Math.min(1,Math.max(r,f)+d*(1-i)))}function Po(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function ht(e,t,o,i,r){let f=Po(r),d=[],g=e+(f()-.5)*i,$=t+Math.max(60,o),H=(N,b,h,u,ue,n,a,c,l)=>{if(n===0){let Y=Math.max(0,Math.min(1,(b-t)/Math.max(1,o))),Se=Y<.16?.22+Y/.16*.78:Y>.78?Math.max(.14,1-(Y-.78)/.25):1;d.push({x1:N,y1:b,x2:h,y2:u,width:Math.max(.36,a*(1-Y*.48)),alpha:c*Se,isBranch:l});return}let he=(N+h)*.5+(f()-.5)*ue,y=(b+u)*.5+(f()-.5)*ue*.22;if(H(N,b,he,y,ue*.56,n-1,a,c,l),H(he,y,h,u,ue*.56,n-1,Math.max(.38,a*.9),c*.94,l),!l&&n>=2&&n<=4&&f()<.52){let Y=f()<.5?-1:1,ge=Math.hypot(h-N,u-b)*(.72+f()*.65),Fe=he+Y*ge*(.34+f()*.46),_=y+ge*(.68+f()*.44);H(he,y,Fe,_,ue*.56,3,Math.max(.38,a*.46),c*.64,!0)}else if(l&&n===2&&f()<.36){let Y=f()<.5?-1:1,ge=Math.hypot(h-N,u-b)*(.55+f()*.45),Fe=he+Y*ge*(.42+f()*.4),_=y+ge*(.62+f()*.38);H(he,y,Fe,_,ue*.5,2,Math.max(.32,a*.58),c*.58,!0)}};return H(e,t,g,$,i*.56,5,1.85,1,!1),d}function Lo(e,t,o,i,r,f=1){if(i<=t||r.length===0)return null;for(let d=0;d<r.length;d++){let g=r[d];if(t<=g.top&&i>=g.top){let $=(g.top-t)/(i-t),H=e+(o-e)*$;if(H>=g.left+14&&H<=g.right-14){let N=Po(f+d*97),b=2+Math.floor(N()*3),h=[];for(let u=0;u<b;u++){let ue=-Math.PI*.18-N()*Math.PI*.64,n=38+N()*68,a=.18+N()*.16;h.push({x:H+(N()-.5)*3,y:g.top-.5,vx:Math.cos(ue)*n,vy:Math.sin(ue)*n,radius:.85+N()*.85,life:0,maxLife:a})}return{hitX:H,hitY:g.top,splashes:h}}}}return null}function zo(e,t){return{vx:-Math.sin(t)*e,vy:Math.cos(t)*e}}var Tn=`
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;function Rn(e){return`
precision mediump float;

varying vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform float uCloudCoverage;
uniform vec3 uZenith;
uniform vec3 uMidSky;
uniform vec3 uHorizon;
uniform vec3 uCloudLight;
uniform vec3 uCloudShadow;
uniform vec3 uCloudDeep;
uniform vec3 uLightningTint;
uniform vec4 uBolt1; // xy = screen UV (y=1 top), z = intensity, w = radius
uniform vec4 uBolt2;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// Smooth billowing FBM for volumetric cloud decks
float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < ${e}; i++) {
    value += amp * noise(p);
    p = rot * p * 2.04 + vec2(11.3, 7.7);
    amp *= 0.5;
  }
  return value;
}

// Rounded cumulus puff noise (inverts sharp creases into puffy convex domes)
float billowFbm(vec2 p) {
  float value = 0.0;
  float amp = 0.54;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < ${e}; i++) {
    float n = noise(p);
    float puff = 1.0 - abs(n * 2.0 - 1.0);
    value += amp * puff * puff;
    p = rot * p * 2.08 + vec2(5.2, 13.1);
    amp *= 0.48;
  }
  return value;
}

float boltScatter(vec2 uv, vec4 bolt, float aspect) {
  if (bolt.z <= 0.002) return 0.0;
  vec2 delta = uv - bolt.xy;
  delta.x *= aspect;
  float dist = length(delta);
  // Bright cloud-pocket core + wide atmospheric scatter bloom
  float core = exp(-dist * dist / (bolt.w * bolt.w * 0.16));
  float halo = exp(-dist / (bolt.w * 0.92));
  return bolt.z * (core * 1.35 + halo * 0.62);
}

void main() {
  vec2 uv = vUv; // y = 1 at top, y = 0 at bottom
  float aspect = uResolution.x / max(uResolution.y, 1.0);

  // 1. Authentic iOS Weather vertical storm sky gradient
  float midBlend = smoothstep(0.0, 0.54, uv.y);
  float topBlend = smoothstep(0.38, 1.0, uv.y);
  vec3 sky = mix(uHorizon, uMidSky, midBlend);
  sky = mix(sky, uZenith, topBlend);
  sky += uHorizon * pow(1.0 - uv.y, 2.8) * 0.16;

  // 2. Multi-depth sculpted cumulonimbus storm cloud decks (Apple Weather style)
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);
  float drift = uTime * 0.028;

  // Domain warp for realistic turbulent storm billows
  vec2 warp = vec2(
    fbm(p * vec2(1.45, 2.2) + vec2(drift * 0.6, 0.0)),
    fbm(p * vec2(1.45, 2.2) + vec2(-drift * 0.4, 3.7))
  );

  // Back layer: luminous overcast upper thunderheads & cloud fissures
  vec2 upperCoord = p * vec2(1.7, 2.75) + vec2(drift * 0.55, 0.0) + (warp - 0.5) * 0.55;
  float upperPuff = billowFbm(upperCoord);
  float upperMask = smoothstep(0.28, 0.85, upperPuff) * smoothstep(0.14, 0.72, uv.y);

  // Mid layer: thick sculpted cumulonimbus billows across top 75% of sky
  vec2 midCoord = p * vec2(2.35, 3.65) + vec2(drift * 1.05, 1.4) + (warp - 0.5) * 0.68;
  float midDensity = mix(fbm(midCoord), billowFbm(midCoord * 0.92), 0.58);
  // Directional top-left overcast light derivative for crisp 3D cloud-ridge shading
  float ridgeGrad = fbm(midCoord + vec2(-0.07, 0.13));
  float crestLight = clamp((midDensity - ridgeGrad) * 3.8 + 0.44, 0.0, 1.0);

  // Low foreground storm shelf: dark heavy rain-bearing cloud bellies rolling overhead
  vec2 shelfCoord = p * vec2(2.9, 4.8) + vec2(drift * 1.75, 4.1) + (warp - 0.5) * 0.48;
  float shelfRaw = fbm(shelfCoord);
  float shelfMask = smoothstep(0.56 - uCloudCoverage * 0.24, 0.84, shelfRaw) * smoothstep(0.32, 0.92, uv.y);

  // Combine mid cloud density with vertical canopy shaping
  float canopyEnvelope = smoothstep(0.05, 0.68, uv.y);
  float midMask = smoothstep(0.66 - uCloudCoverage * 0.46, 0.88, midDensity) * canopyEnvelope;

  // Shade upper deck -> mid billowing deck -> dark foreground storm shelf
  vec3 col = mix(sky, mix(uMidSky, uCloudLight, 0.65), upperMask * 0.48);

  vec3 midCloudCol = mix(uCloudShadow, uCloudLight, pow(crestLight, 1.15) * (0.45 + 0.55 * uv.y));
  midCloudCol = mix(midCloudCol, uCloudDeep, smoothstep(0.35, 0.78, midDensity) * (1.0 - crestLight) * 0.62);
  col = mix(col, midCloudCol, clamp(midMask * 0.94, 0.0, 0.96));

  // Heavy dark foreground storm cloud bellies for dramatic Apple Weather depth
  vec3 shelfCol = mix(uCloudDeep, uCloudShadow, crestLight * 0.42);
  col = mix(col, shelfCol, clamp(shelfMask * 0.78, 0.0, 0.82));

  // Soft descending rain-curtain mist near lower third
  float rainMist = smoothstep(0.62, 0.0, uv.y) * (0.14 + 0.18 * upperPuff);
  col = mix(col, mix(uMidSky, uHorizon, 0.62), rainMist * 0.44);

  // 3. Signature iOS Weather Internal Subsurface Sheet Lightning
  // Illuminates cloud fissures & upper billows from WITHIN while keeping dense foreground bellies in dramatic relief!
  float scatter1 = boltScatter(uv, uBolt1, aspect);
  float scatter2 = boltScatter(uv, uBolt2, aspect);
  float totalScatter = clamp(scatter1 + scatter2, 0.0, 1.85);

  if (totalScatter > 0.001) {
    // Thin openings & billowing crests glow brilliantly; dense foreground shelf casts dark backlit silhouette
    float internalGlow = (0.38 + 0.85 * upperPuff + 0.55 * pow(crestLight, 1.5)) * (1.0 - shelfMask * 0.58);
    // Silver-blue backlit rim along the edges of dark foreground clouds
    float shelfRim = smoothstep(0.18, 0.58, shelfMask) * (1.0 - smoothstep(0.58, 0.86, shelfMask)) * 1.1;
    float ambientLift = (uBolt1.z + uBolt2.z) * (0.08 + 0.1 * (1.0 - uv.y));

    col += uLightningTint * (totalScatter * (internalGlow * 0.62 + shelfRim * 0.45) + ambientLift);
  }

  // Subtle atmospheric framing vignette
  vec2 vigUv = uv * (1.0 - uv);
  float vig = pow(clamp(vigUv.x * vigUv.y * 15.0, 0.0, 1.0), 0.15);
  col *= mix(0.85, 1.0, vig);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`}function Dn(e){try{let t=e.getExtension("WEBGL_debug_renderer_info");if(t){let i=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)||"");if(/swiftshader|llvmpipe|software|mesa offscreen|subzero/i.test(i))return!0}let o=String(e.getParameter(e.RENDERER)||"");return/swiftshader|llvmpipe|software/i.test(o)}catch{return!1}}function Je(e,t,o){e[0]+=(t[0]-e[0])*o,e[1]+=(t[1]-e[1])*o,e[2]+=(t[2]-e[2])*o}function To(e,t,o){let i=e.createShader(t);return i?(e.shaderSource(i,o),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(e.deleteShader(i),null)):null}var Ro=["SW","WSW","SSW","W","S","WNW"];function It({timeOfDay:e,intensity:t,uiVisible:o,manualStrikeTrigger:i,onStrike:r,onGpuDetected:f}){let d=z(null),g=z(null),$=z(null),H=z(e),N=z(t),b=z(o),h=z(r),u=z(f);J(()=>{H.current=e},[e]),J(()=>{N.current=t},[t]),J(()=>{b.current=o},[o]),J(()=>{h.current=r},[r]),J(()=>{u.current=f},[f]);let ue=z(!1),n=z(i);J(()=>{i!==n.current&&(n.current=i,ue.current=!0)},[i]),J(()=>{let c=d.current,l=g.current,he=$.current;if(!c||!l||!he)return;let y=l.getContext("2d"),Y=he.getContext("2d");if(!y||!Y)return;let Se=window.matchMedia("(prefers-reduced-motion: reduce)"),ge=Se.matches,Fe=w=>{ge=w.matches};Se.addEventListener("change",Fe);let _=null;try{_=c.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"default",preserveDrawingBuffer:!1})}catch{_=null}let fe=_?Dn(_):!0;u.current?.(!fe);let m=null,P=null,ye={},ce=!1,de=w=>{let V=fe?4:5,Q=To(w,w.VERTEX_SHADER,Tn),X=To(w,w.FRAGMENT_SHADER,Rn(V));if(!Q||!X)return;let U=w.createProgram();if(!U)return;if(w.attachShader(U,Q),w.attachShader(U,X),w.linkProgram(U),!w.getProgramParameter(U,w.LINK_STATUS)){w.deleteProgram(U);return}w.deleteShader(Q),w.deleteShader(X);let se=new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),ke=w.createBuffer();w.bindBuffer(w.ARRAY_BUFFER,ke),w.bufferData(w.ARRAY_BUFFER,se,w.STATIC_DRAW);let Te=w.getAttribLocation(U,"aPosition");w.enableVertexAttribArray(Te),w.vertexAttribPointer(Te,2,w.FLOAT,!1,0,0),m=U,P=ke,ye={uResolution:w.getUniformLocation(U,"uResolution"),uTime:w.getUniformLocation(U,"uTime"),uCloudCoverage:w.getUniformLocation(U,"uCloudCoverage"),uZenith:w.getUniformLocation(U,"uZenith"),uMidSky:w.getUniformLocation(U,"uMidSky"),uHorizon:w.getUniformLocation(U,"uHorizon"),uCloudLight:w.getUniformLocation(U,"uCloudLight"),uCloudShadow:w.getUniformLocation(U,"uCloudShadow"),uCloudDeep:w.getUniformLocation(U,"uCloudDeep"),uLightningTint:w.getUniformLocation(U,"uLightningTint"),uBolt1:w.getUniformLocation(U,"uBolt1"),uBolt2:w.getUniformLocation(U,"uBolt2")}};_&&de(_);let ve=w=>{w.preventDefault(),ce=!0},be=()=>{ce=!1,_&&de(_)};c.addEventListener("webglcontextlost",ve),c.addEventListener("webglcontextrestored",be);let R=window.__WEATHERFX_VIEWPORT__.width,D=window.__WEATHERFX_VIEWPORT__.height,ee=fe?1:Math.min(window.devicePixelRatio||1,2),G=()=>{R=window.__WEATHERFX_VIEWPORT__.width,D=window.__WEATHERFX_VIEWPORT__.height,ee=fe?1:Math.min(window.devicePixelRatio||1,2);let w=fe?.36:Math.min(window.devicePixelRatio||1,1.15)*.72;c.width=Math.max(180,Math.floor(R*w)),c.height=Math.max(120,Math.floor(D*w)),_&&!ce&&_.viewport(0,0,c.width,c.height),l.width=Math.floor(R*ee),l.height=Math.floor(D*ee),y.setTransform(ee,0,0,ee,0,0),he.width=Math.floor(R*ee),he.height=Math.floor(D*ee),Y.setTransform(ee,0,0,ee,0,0)};G();let K=[],ie=()=>{if(!b.current){K=[];return}let w=document.querySelectorAll('[data-rain-collider="true"]'),V=[];w.forEach(Q=>{let X=Q.getBoundingClientRect();X.width>40&&X.bottom>0&&X.top<D&&V.push({left:X.left,top:X.top,right:X.right,bottom:X.bottom})}),K=V},I=!1,v=()=>{I||(I=!0,window.requestAnimationFrame(()=>{I=!1,ie()}))};window.addEventListener("resize",G),window.addEventListener("resize",v),window.addEventListener("scroll",v,{passive:!0});let S=window.setTimeout(ie,120),pe=Mt(H.current),oe={zenith:[...pe.zenith],midSky:[...pe.midSky],horizon:[...pe.horizon],cloudLight:[...pe.cloudLight],cloudShadow:[...pe.cloudShadow],cloudDeep:[...pe.cloudDeep],lightningTint:[...pe.lightningTint]},C=Qe(N.current).cloudCoverage,me=Qe(N.current).windAngleRad,ne=Qe(N.current).baseSpeed,F=Qe("severe"),p=F.farDropCount+F.midDropCount+F.nearDropCount,q=new Array(p),re=(w,V)=>{let Q=0;w>=F.farDropCount+F.midDropCount?Q=2:w>=F.farDropCount&&(Q=1);let X=Q===0?15+Math.random()*11:Q===1?24+Math.random()*16:34+Math.random()*22,U=Q===0?.56+Math.random()*.18:Q===1?.88+Math.random()*.22:1.2+Math.random()*.34,se=Q===0?.08+Math.random()*.08:Q===1?.15+Math.random()*.12:.24+Math.random()*.18,ke=Q===0?.55:Q===1?.8:1.1;return{x:Math.random()*(R+260)-60,y:V?Math.random()*D:-X-Math.random()*80,len:X,speedMult:U,alpha:se,width:ke,layer:Q,canCollide:Q>=1&&Math.random()<.44}};for(let w=0;w<p;w++)q[w]=re(w,!0);let E=[],k=[],L=[],W=1,T=2,B=101,te=(w=!1)=>{let V=Qe(N.current),Q=w?.2+Math.random()*.6:.14+Math.random()*.72,X=w?.09+Math.random()*.14:.08+Math.random()*.2,U=w?!0:Math.random()<V.boltProbability,se=w?!0:Math.random()<.78,ke=.58+Math.random()*.38,Te=.32+Math.random()*.26,We=w?1.12:N.current==="severe"?.94+Math.random()*.28:.68+Math.random()*.36,Be=null;if(U){let Le=Q*R,le=Math.max(4,X*D*.68),Ee=D*(.28+Math.random()*.24),Ae=Math.min(R*.2,220);Be=ht(Le,le,Ee,Ae,B++)}let Re=W++;E.push({id:Re,nx:Q,ny:X,elapsed:0,duration:ke,doubleStrike:se,radius:Te,peakStrength:We,boltSegments:Be}),E.length>2&&E.shift();let $e=Number((1.1+Math.random()*5.8).toFixed(1)),Ne=Ro[Re%Ro.length];h.current?.({id:Re,distanceMiles:$e,bearing:Ne,hasBolt:U})},A=0,s=performance.now(),x=0,M=0,O=!1,Z=0,j=b.current,ae=w=>{if(O)return;let V=Math.min(.05,Math.max(.001,(w-s)/1e3));s=w;let Q=Qe(N.current),X=Mt(H.current),U=ge?.28:1;Z+=V,(b.current!==j||Z>.75)&&(j=b.current,Z=0,ie());let se=1-Math.exp(-3.4*V);Je(oe.zenith,X.zenith,se),Je(oe.midSky,X.midSky,se),Je(oe.horizon,X.horizon,se),Je(oe.cloudLight,X.cloudLight,se),Je(oe.cloudShadow,X.cloudShadow,se),Je(oe.cloudDeep,X.cloudDeep,se),Je(oe.lightningTint,X.lightningTint,se),C+=(Q.cloudCoverage-C)*se,me+=(Q.windAngleRad-me)*se,ne+=(Q.baseSpeed-ne)*se,A+=V*Q.cloudSpeed*U,ue.current?(ue.current=!1,te(!0),T=Q.minStrikeIntervalSec+Math.random()*(Q.maxStrikeIntervalSec-Q.minStrikeIntervalSec)):ge||(T-=V,T<=0&&(te(!1),T=Q.minStrikeIntervalSec+Math.random()*(Q.maxStrikeIntervalSec-Q.minStrikeIntervalSec)));let ke=0,Te=[[.5,.8,0,.3],[.5,.8,0,.3]];for(let De=E.length-1;De>=0;De--){let Ce=E[De];if(Ce.elapsed+=V,Ce.elapsed>=Ce.duration){E.splice(De,1);continue}let xe=mt(Ce.elapsed,Ce.duration,Ce.doubleStrike)*Ce.peakStrength,Pe=ge?xe*.4:xe;ke=Math.min(1.25,ke+Pe),De<2&&(Te[De]=[Ce.nx,1-Ce.ny,Pe,Ce.radius])}_&&m&&P&&!ce&&(_.useProgram(m),_.bindBuffer(_.ARRAY_BUFFER,P),_.uniform2f(ye.uResolution,c.width,c.height),_.uniform1f(ye.uTime,A),_.uniform1f(ye.uCloudCoverage,C),_.uniform3fv(ye.uZenith,oe.zenith),_.uniform3fv(ye.uMidSky,oe.midSky),_.uniform3fv(ye.uHorizon,oe.horizon),_.uniform3fv(ye.uCloudLight,oe.cloudLight),_.uniform3fv(ye.uCloudShadow,oe.cloudShadow),_.uniform3fv(ye.uCloudDeep,oe.cloudDeep),_.uniform3fv(ye.uLightningTint,oe.lightningTint),_.uniform4fv(ye.uBolt1,Te[0]),_.uniform4fv(ye.uBolt2,Te[1]),_.drawArrays(_.TRIANGLES,0,6)),y.clearRect(0,0,R,D);for(let De=0;De<E.length;De++){let Ce=E[De];if(!Ce.boltSegments)continue;let xe=mt(Ce.elapsed,Ce.duration,Ce.doubleStrike);if(xe<.16)continue;let Pe=Math.min(1,xe*1.15)*(ge?.35:.88),je=Ce.nx*R,Bt=Ce.ny*D*.72;y.save(),y.globalCompositeOperation="lighter",y.lineCap="round",y.lineJoin="round",y.save(),y.translate(je,Bt),y.scale(1.65,.62);let wt=Math.min(R,D)*.16,it=y.createRadialGradient(0,0,2,0,0,wt);it.addColorStop(0,`rgba(205, 228, 255, ${(Pe*.22).toFixed(3)})`),it.addColorStop(.45,`rgba(145, 192, 255, ${(Pe*.1).toFixed(3)})`),it.addColorStop(1,"rgba(115, 165, 240, 0)"),y.fillStyle=it,y.beginPath(),y.arc(0,0,wt,0,Math.PI*2),y.fill(),y.restore(),y.beginPath();for(let ze=0;ze<Ce.boltSegments.length;ze++){let Me=Ce.boltSegments[ze];Me.isBranch||(y.moveTo(Me.x1,Me.y1),y.lineTo(Me.x2,Me.y2))}y.strokeStyle=`rgba(130, 186, 255, ${(Pe*.12).toFixed(3)})`,y.lineWidth=16,y.stroke(),y.strokeStyle=`rgba(154, 204, 255, ${(Pe*.24).toFixed(3)})`,y.lineWidth=8.5,y.stroke(),y.strokeStyle=`rgba(204, 232, 255, ${(Pe*.46).toFixed(3)})`,y.lineWidth=3.6,y.stroke(),y.beginPath();for(let ze=0;ze<Ce.boltSegments.length;ze++){let Me=Ce.boltSegments[ze];Me.isBranch&&(y.moveTo(Me.x1,Me.y1),y.lineTo(Me.x2,Me.y2))}y.strokeStyle=`rgba(164, 208, 255, ${(Pe*.18).toFixed(3)})`,y.lineWidth=2.6,y.stroke();for(let ze=0;ze<Ce.boltSegments.length;ze++){let Me=Ce.boltSegments[ze],Oe=Pe*Me.alpha;y.strokeStyle=Me.isBranch?`rgba(208, 230, 255, ${(Oe*.72).toFixed(3)})`:`rgba(248, 252, 255, ${Oe.toFixed(3)})`,y.lineWidth=Me.width,y.beginPath(),y.moveTo(Me.x1,Me.y1),y.lineTo(Me.x2,Me.y2),y.stroke()}y.restore()}let[We,Be,Re]=X.rainTint,$e=Math.sin(me),Ne=Math.cos(me),Le=1+ke*.72,le=Q.farDropCount,Ee=F.farDropCount,Ae=Ee+Q.midDropCount,He=F.farDropCount+F.midDropCount,_e=He+Q.nearDropCount,qe=[[0,le,0],[Ee,Ae,1],[He,_e,2]];y.lineCap="round";for(let De=0;De<qe.length;De++){let[Ce,xe,Pe]=qe[De],je=Pe===0?.065:Pe===1?.12:.2,Bt=Pe===0?.13:Pe===1?.24:.4;for(let ze=Ce;ze<xe;ze++){let Me=q[ze],Oe=zo(ne*Me.speedMult*U,me),vt=Me.x,Co=Me.y,Et=vt+Oe.vx*V,At=Co+Oe.vy*V,ko=!1;if(Me.canCollide&&K.length>0&&k.length<130){let dt=Lo(vt,Co,Et,At,K,B++);if(dt){ko=!0;for(let _t=0;_t<dt.splashes.length;_t++)k.push(dt.splashes[_t]);L.length<48&&L.push({x:dt.hitX,y:dt.hitY,life:0,maxLife:.22+Math.random()*.18,width:2+Math.random()*2.6})}}ko||At-Me.len>D+24||Et<-180?(Me.x=Math.random()*(R+260)-40,Me.y=-Me.len-Math.random()*90):(Me.x=Et,Me.y=At)}let wt=Math.min(.45,je*Le);y.strokeStyle=`rgba(${We}, ${Be}, ${Re}, ${wt.toFixed(3)})`,y.lineWidth=Pe===0?.55:Pe===1?.8:1.05,y.beginPath();for(let ze=Ce;ze<xe;ze++){let Me=q[ze],Oe=Me.x+$e*Me.len,vt=Me.y-Ne*Me.len;y.moveTo(Oe,vt),y.lineTo(Me.x,Me.y)}y.stroke();let it=Math.min(.68,Bt*Le);y.strokeStyle=`rgba(${Math.min(255,We+16)}, ${Math.min(255,Be+14)}, 255, ${it.toFixed(3)})`,y.lineWidth=Pe===0?.65:Pe===1?.95:1.25,y.beginPath();for(let ze=Ce;ze<xe;ze++){let Me=q[ze],Oe=Me.len*.34;y.moveTo(Me.x+$e*Oe,Me.y-Ne*Oe),y.lineTo(Me.x,Me.y)}y.stroke()}let Ie=y.createLinearGradient(0,D-104,0,D),yt=.08+ke*.08;if(Ie.addColorStop(0,`rgba(${We}, ${Be}, ${Re}, 0)`),Ie.addColorStop(1,`rgba(${We}, ${Be}, ${Re}, ${yt.toFixed(3)})`),y.fillStyle=Ie,y.fillRect(0,D-104,R,104),Y.clearRect(0,0,R,D),b.current){if(ke>.06&&K.length>0){let Ce=Math.min(.42,ke*.32);Y.strokeStyle=`rgba(218, 236, 255, ${Ce.toFixed(3)})`,Y.lineWidth=1,Y.beginPath();for(let xe=0;xe<K.length;xe++){let Pe=K[xe];Y.moveTo(Pe.left+18,Pe.top+.5),Y.lineTo(Pe.right-18,Pe.top+.5)}Y.stroke()}for(let Ce=L.length-1;Ce>=0;Ce--){let xe=L[Ce];if(xe.life+=V,xe.life>=xe.maxLife){L.splice(Ce,1);continue}let Pe=xe.life/xe.maxLife,je=Math.sin(Pe*Math.PI)*(.36+ke*.32);Y.fillStyle=`rgba(224, 240, 255, ${je.toFixed(3)})`,Y.beginPath(),Y.ellipse(xe.x,xe.y+.5,xe.width*(.55+Pe*.45),.75,0,0,Math.PI*2),Y.fill()}let De=460;for(let Ce=k.length-1;Ce>=0;Ce--){let xe=k[Ce];if(xe.life+=V,xe.life>=xe.maxLife){k.splice(Ce,1);continue}xe.vy+=De*V,xe.x+=xe.vx*V,xe.y+=xe.vy*V;let Pe=1-xe.life/xe.maxLife,je=Pe*(.55+ke*.32);Y.fillStyle=`rgba(225, 242, 255, ${je.toFixed(3)})`,Y.beginPath(),Y.arc(xe.x,xe.y,xe.radius*(.5+Pe*.4),0,Math.PI*2),Y.fill()}}fe?M=window.setTimeout(()=>{x=window.requestAnimationFrame(ae)},46):x=window.requestAnimationFrame(ae)};return x=window.requestAnimationFrame(ae),()=>{O=!0,window.cancelAnimationFrame(x),window.clearTimeout(M),window.clearTimeout(S),window.removeEventListener("resize",G),window.removeEventListener("resize",v),window.removeEventListener("scroll",v),Se.removeEventListener("change",Fe),c.removeEventListener("webglcontextlost",ve),c.removeEventListener("webglcontextrestored",be),_&&!ce&&(P&&_.deleteBuffer(P),m&&_.deleteProgram(m))}},[]);let a=Mt(e);return we.createElement(we.Fragment,null,we.createElement("div",{className:"fixed inset-0 z-0 pointer-events-none transition-[background] duration-700",style:{background:a.fallbackGradient},"aria-hidden":"true"},we.createElement("canvas",{ref:d,"data-testid":"storm-sky-canvas",className:"w-full h-full block"})),we.createElement("canvas",{ref:g,"data-testid":"storm-rain-canvas",className:"fixed inset-0 z-0 w-full h-full pointer-events-none block","aria-hidden":"true"}),we.createElement("canvas",{ref:$,"data-testid":"storm-splash-canvas",className:"fixed inset-0 z-20 w-full h-full pointer-events-none block","aria-hidden":"true"}))}var Ye=[{hour:0,zenith:[.022,.039,.095],midSky:[.048,.088,.175],horizon:[.105,.165,.285],sunGlowColor:[.75,.85,1],cirrusColor:[.14,.21,.34],sunStrength:0,sunbeamStrength:0,starVisibility:1,moonStrength:.92,cirrusOpacity:.14},{hour:5.25,zenith:[.055,.095,.215],midSky:[.155,.215,.375],horizon:[.46,.37,.45],sunGlowColor:[1,.72,.56],cirrusColor:[.58,.46,.52],sunStrength:.28,sunbeamStrength:.15,starVisibility:.45,moonStrength:.32,cirrusOpacity:.22},{hour:6.5,zenith:[.14,.29,.55],midSky:[.34,.48,.71],horizon:[.88,.63,.49],sunGlowColor:[1,.84,.62],cirrusColor:[.96,.82,.75],sunStrength:.78,sunbeamStrength:.52,starVisibility:.04,moonStrength:0,cirrusOpacity:.28},{hour:9.5,zenith:[.12,.38,.76],midSky:[.23,.53,.86],horizon:[.54,.77,.96],sunGlowColor:[1,.96,.84],cirrusColor:[.88,.94,1],sunStrength:.96,sunbeamStrength:.76,starVisibility:0,moonStrength:0,cirrusOpacity:.24},{hour:13.5,zenith:[.105,.375,.77],midSky:[.21,.515,.865],horizon:[.5,.745,.955],sunGlowColor:[1,.97,.88],cirrusColor:[.9,.95,1],sunStrength:1,sunbeamStrength:.88,starVisibility:0,moonStrength:0,cirrusOpacity:.22},{hour:17.25,zenith:[.135,.365,.71],midSky:[.28,.51,.8],horizon:[.68,.75,.86],sunGlowColor:[1,.91,.74],cirrusColor:[.96,.91,.86],sunStrength:.94,sunbeamStrength:.82,starVisibility:0,moonStrength:0,cirrusOpacity:.24},{hour:19.25,zenith:[.115,.195,.405],midSky:[.32,.325,.52],horizon:[.89,.56,.39],sunGlowColor:[1,.76,.46],cirrusColor:[.98,.74,.58],sunStrength:.88,sunbeamStrength:.64,starVisibility:.2,moonStrength:.08,cirrusOpacity:.32},{hour:20.75,zenith:[.042,.072,.172],midSky:[.105,.155,.305],horizon:[.34,.275,.38],sunGlowColor:[.95,.58,.42],cirrusColor:[.36,.32,.46],sunStrength:.18,sunbeamStrength:.06,starVisibility:.74,moonStrength:.58,cirrusOpacity:.18},{hour:22,zenith:[.022,.039,.095],midSky:[.048,.088,.175],horizon:[.105,.165,.285],sunGlowColor:[.75,.85,1],cirrusColor:[.14,.21,.34],sunStrength:0,sunbeamStrength:0,starVisibility:1,moonStrength:.92,cirrusOpacity:.14},{hour:24,zenith:[.022,.039,.095],midSky:[.048,.088,.175],horizon:[.105,.165,.285],sunGlowColor:[.75,.85,1],cirrusColor:[.14,.21,.34],sunStrength:0,sunbeamStrength:0,starVisibility:1,moonStrength:.92,cirrusOpacity:.14}];function Do(e){let t=(e%24+24)%24;return t>=7.2&&t<17.8?"day":t>=5.2&&t<7.2||t>=17.8&&t<20.6?"dusk":"night"}function Ze(e,t,o){return e+(t-e)*o}function gt(e,t,o){return[Ze(e[0],t[0],o),Ze(e[1],t[1],o),Ze(e[2],t[2],o)]}function Ut(e){let t=i=>Math.max(0,Math.min(255,Math.round(i*255))),o=i=>t(i).toString(16).padStart(2,"0");return`#${o(e[0])}${o(e[1])}${o(e[2])}`}function $t(e){let t=(e%24+24)%24,o=Ye[0],i=Ye[Ye.length-1];for(let l=0;l<Ye.length-1;l++)if(t>=Ye[l].hour&&t<=Ye[l+1].hour){o=Ye[l],i=Ye[l+1];break}let r=Math.max(1e-4,i.hour-o.hour),f=Math.max(0,Math.min(1,(t-o.hour)/r)),d=f*f*(3-2*f),g=gt(o.zenith,i.zenith,d),$=gt(o.midSky,i.midSky,d),H=gt(o.horizon,i.horizon,d),N=gt(o.sunGlowColor,i.sunGlowColor,d),b=gt(o.cirrusColor,i.cirrusColor,d),h=Math.max(0,Math.min(1,(t-6)/13.75)),u=.16+(1-Math.pow(1-h,3.3))*.72,ue=Math.sin(h*Math.PI)*.76+.14,n=t>=18?(t-18)/12:(t+6)/12,a=.78+Math.cos(n*Math.PI)*.08,c=.74+Math.sin(n*Math.PI)*.12;return{zenith:g,midSky:$,horizon:H,sunGlowColor:N,cirrusColor:b,sunPos:[Math.max(.1,Math.min(.91,u)),Math.max(.1,Math.min(.91,ue))],moonPos:[Math.max(.15,Math.min(.88,a)),Math.max(.6,Math.min(.88,c))],sunStrength:Ze(o.sunStrength,i.sunStrength,d),sunbeamStrength:Ze(o.sunbeamStrength,i.sunbeamStrength,d),starVisibility:Ze(o.starVisibility,i.starVisibility,d),moonStrength:Ze(o.moonStrength,i.moonStrength,d),cirrusOpacity:Ze(o.cirrusOpacity,i.cirrusOpacity,d),fallbackGradient:`linear-gradient(180deg, ${Ut(g)} 0%, ${Ut($)} 52%, ${Ut(H)} 100%)`}}function Go(e,t,o,i,r){if(r<=.02||o<=0||i<=0)return[];let f=o*.5,d=i*.5,g=f-e,$=d-t,H=Math.min(o,i);return[{t:.34,rFactor:.048,alpha:.12,kind:"soft-disc",tint:"255, 246, 214"},{t:.62,rFactor:.024,alpha:.16,kind:"hex",tint:"216, 242, 255"},{t:.92,rFactor:.072,alpha:.09,kind:"ring",tint:"255, 240, 210"},{t:1.24,rFactor:.036,alpha:.11,kind:"hex",tint:"255, 224, 186"},{t:1.56,rFactor:.096,alpha:.065,kind:"ring",tint:"198, 232, 255"},{t:1.82,rFactor:.028,alpha:.09,kind:"soft-disc",tint:"255, 245, 220"}].map(b=>({x:e+g*b.t,y:t+$*b.t,radius:Math.max(8,H*b.rFactor),alpha:Math.min(.28,b.alpha*r),kind:b.kind,tint:b.tint}))}function Ct(e,t=2026){let o=t>>>0,i=()=>{o=o+1831565813>>>0;let d=Math.imul(o^o>>>15,1|o);return d=d+Math.imul(d^d>>>7,61|d)^d,((d^d>>>14)>>>0)/4294967296},r=["255, 255, 255","214, 232, 255","255, 244, 224","232, 241, 255"],f=[];for(let d=0;d<e;d++){let g=i(),$=Math.pow(i(),1.28)*.84,H=g>.91;f.push({nx:i(),ny:$,radius:H?1.35+i()*.7:.45+i()*.85,baseAlpha:H?.72+i()*.28:.22+i()*.52,twinkleSpeed:.9+i()*2.4,twinklePhase:i()*Math.PI*2,color:r[Math.floor(i()*r.length)]})}return f}var Gn=`
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;function Bn(e){return`
precision mediump float;

varying vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uZenith;
uniform vec3 uMidSky;
uniform vec3 uHorizon;
uniform vec3 uSunGlowColor;
uniform vec3 uCirrusColor;
uniform vec2 uSunPos;
uniform vec2 uMoonPos;
uniform float uSunStrength;
uniform float uSunbeamStrength;
uniform float uStarVisibility;
uniform float uMoonStrength;
uniform float uCirrusOpacity;
uniform float uFlarePulse;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float val = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < ${e}; i++) {
    val += amp * noise(p);
    p = rot * p * 2.02 + vec2(9.1, 5.7);
    amp *= 0.48;
  }
  return val;
}

void main() {
  vec2 uv = vUv; // y = 1 top, y = 0 bottom
  float aspect = uResolution.x / max(uResolution.y, 1.0);

  // 1. Authentic iOS Weather Rayleigh vertical sky gradient
  float midT = smoothstep(0.0, 0.56, uv.y);
  float topT = smoothstep(0.36, 1.0, uv.y);
  vec3 sky = mix(uHorizon, uMidSky, midT);
  sky = mix(sky, uZenith, topT);

  // Luminous atmospheric scattering haze hugging the lower horizon
  float horizonBand = pow(1.0 - uv.y, 3.2);
  sky += uHorizon * horizonBand * (0.14 + 0.14 * uSunStrength);

  // 2. Solar Mie scattering halo + incandescent sun disc + volumetric diagonal rays
  vec2 sunDelta = uv - uSunPos;
  sunDelta.x *= aspect;
  float sunDist = length(sunDelta);

  if (uSunStrength > 0.004) {
    float pulseBoost = 1.0 + uFlarePulse * 0.38;

    // Silky Apple iOS Weather Rayleigh forward-scattering halo
    float broadScatter = exp(-sunDist * 1.85) * 0.28;
    float innerAureole = exp(-sunDist * 5.8) * 0.56;
    float solarDisc = smoothstep(0.056, 0.014, sunDist) * 0.88;
    float hotCore = smoothstep(0.024, 0.0, sunDist) * 0.6;

    // Gentle, ultra-soft broad crepuscular light shafts (never spiky pinwheel)
    float angle = atan(sunDelta.y, sunDelta.x);
    float ray1 = sin(angle * 3.0 + uTime * 0.045) * 0.5 + 0.5;
    float ray2 = sin(angle * 5.0 - uTime * 0.032 + 1.1) * 0.5 + 0.5;
    float rays = pow(ray1 * 0.6 + ray2 * 0.4, 2.6);
    float rayFalloff = exp(-sunDist * 2.15) * smoothstep(0.02, 0.16, sunDist);
    float volumetricRays = rays * rayFalloff * uSunbeamStrength * (0.14 + uFlarePulse * 0.22);

    // Warm golden horizon wash when sun sits low at dawn/dusk
    float lowSunFactor = smoothstep(0.52, 0.14, uSunPos.y);
    float horizonSunWash = exp(-abs(uv.y - uSunPos.y) * 4.4) * exp(-abs(sunDelta.x) * 0.9) * lowSunFactor * 0.44;

    vec3 warmGold = mix(uSunGlowColor, vec3(1.0, 0.99, 0.95), 0.38);
    sky += uSunGlowColor * (broadScatter + horizonSunWash) * uSunStrength * pulseBoost;
    sky += warmGold * (innerAureole * 0.72 + volumetricRays) * uSunStrength * pulseBoost;
    sky += vec3(1.0, 0.99, 0.95) * (solarDisc * 0.68 + hotCore) * uSunStrength;
  }

  // 3. Feather-light high-altitude sunlit cirrus wisps (keeps clear sky subtly alive)
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);
  float drift = uTime * 0.014;
  vec2 cirrusUv = vec2(p.x * 0.95 + drift, p.y * 3.8 + sin(p.x * 1.4 + drift) * 0.14);
  float cWarp = fbm(cirrusUv * 0.8 + vec2(drift * 0.4, 1.3));
  float cirrusNoise = fbm(cirrusUv + vec2(cWarp * 0.45, -cWarp * 0.2));
  float cirrusMask = smoothstep(0.56, 0.86, cirrusNoise) * smoothstep(0.18, 0.78, uv.y) * smoothstep(1.02, 0.72, uv.y);
  // Subtle forward-scatter glow on cirrus near sun
  float cirrusSunBoost = 1.0 + exp(-sunDist * 2.2) * 0.45 * uSunStrength;
  sky = mix(sky, uCirrusColor * cirrusSunBoost, clamp(cirrusMask * uCirrusOpacity, 0.0, 0.35));

  // 4. Clear Night: subtle diagonal Milky Way airglow + soft lunar atmospheric halo
  if (uStarVisibility > 0.02) {
    float bandAxis = (p.x * 0.58 + (uv.y - 0.52) * 0.82);
    float milkyBand = exp(-bandAxis * bandAxis * 7.5) * smoothstep(0.12, 0.75, uv.y);
    float galacticDust = fbm(vec2(p.x * 2.4 + 2.1, uv.y * 2.8 - 1.2));
    vec3 airglow = vec3(0.16, 0.24, 0.42) * milkyBand * (0.45 + 0.55 * galacticDust) * uStarVisibility * 0.32;
    sky += airglow;
  }

  if (uMoonStrength > 0.01) {
    vec2 moonDelta = uv - uMoonPos;
    moonDelta.x *= aspect;
    float moonDist = length(moonDelta);
    float moonHalo = exp(-moonDist * 4.5) * 0.22 + exp(-moonDist * 14.0) * 0.35;
    sky += vec3(0.76, 0.86, 1.0) * moonHalo * uMoonStrength;
  }

  // Ultra-subtle atmospheric vignette so edge contrast stays refined
  vec2 vigUv = uv * (1.0 - uv);
  float vig = pow(clamp(vigUv.x * vigUv.y * 16.0, 0.0, 1.0), 0.08);
  sky *= mix(0.92, 1.0, vig);

  gl_FragColor = vec4(clamp(sky, 0.0, 1.0), 1.0);
}
`}function En(e){try{let t=e.getExtension("WEBGL_debug_renderer_info");if(t){let i=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)||"");if(/swiftshader|llvmpipe|software|mesa offscreen|subzero/i.test(i))return!0}let o=String(e.getParameter(e.RENDERER)||"");return/swiftshader|llvmpipe|software/i.test(o)}catch{return!1}}function Bo(e,t,o){let i=e.createShader(t);return i?(e.shaderSource(i,o),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(e.deleteShader(i),null)):null}function An(e,t,o,i,r=.25){e.beginPath();for(let f=0;f<6;f++){let d=r+f*Math.PI/3,g=t+Math.cos(d)*i,$=o+Math.sin(d)*i;f===0?e.moveTo(g,$):e.lineTo(g,$)}e.closePath()}function Nt({solarHour:e,manualEffectTrigger:t,onGpuDetected:o}){let i=z(null),r=z(null),f=z(e),d=z(o);J(()=>{f.current=e},[e]),J(()=>{d.current=o},[o]);let g=z(!1),$=z(t);J(()=>{t!==$.current&&($.current=t,g.current=!0)},[t]),J(()=>{let N=i.current,b=r.current;if(!N||!b)return;let h=b.getContext("2d");if(!h)return;let u=window.matchMedia("(prefers-reduced-motion: reduce)"),ue=u.matches,n=F=>{ue=F.matches};u.addEventListener("change",n);let a=null;try{a=N.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"default",preserveDrawingBuffer:!1})}catch{a=null}let c=a?En(a):!0;d.current?.(!c);let l=null,he=null,y={},Y=!1,Se=F=>{let p=c?3:4,q=Bo(F,F.VERTEX_SHADER,Gn),re=Bo(F,F.FRAGMENT_SHADER,Bn(p));if(!q||!re)return;let E=F.createProgram();if(!E)return;if(F.attachShader(E,q),F.attachShader(E,re),F.linkProgram(E),!F.getProgramParameter(E,F.LINK_STATUS)){F.deleteProgram(E);return}F.deleteShader(q),F.deleteShader(re);let k=new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),L=F.createBuffer();F.bindBuffer(F.ARRAY_BUFFER,L),F.bufferData(F.ARRAY_BUFFER,k,F.STATIC_DRAW);let W=F.getAttribLocation(E,"aPosition");F.enableVertexAttribArray(W),F.vertexAttribPointer(W,2,F.FLOAT,!1,0,0),l=E,he=L,y={uResolution:F.getUniformLocation(E,"uResolution"),uTime:F.getUniformLocation(E,"uTime"),uZenith:F.getUniformLocation(E,"uZenith"),uMidSky:F.getUniformLocation(E,"uMidSky"),uHorizon:F.getUniformLocation(E,"uHorizon"),uSunGlowColor:F.getUniformLocation(E,"uSunGlowColor"),uCirrusColor:F.getUniformLocation(E,"uCirrusColor"),uSunPos:F.getUniformLocation(E,"uSunPos"),uMoonPos:F.getUniformLocation(E,"uMoonPos"),uSunStrength:F.getUniformLocation(E,"uSunStrength"),uSunbeamStrength:F.getUniformLocation(E,"uSunbeamStrength"),uStarVisibility:F.getUniformLocation(E,"uStarVisibility"),uMoonStrength:F.getUniformLocation(E,"uMoonStrength"),uCirrusOpacity:F.getUniformLocation(E,"uCirrusOpacity"),uFlarePulse:F.getUniformLocation(E,"uFlarePulse")}};a&&Se(a);let ge=F=>{F.preventDefault(),Y=!0},Fe=()=>{Y=!1,a&&Se(a)};N.addEventListener("webglcontextlost",ge),N.addEventListener("webglcontextrestored",Fe);let _=window.__WEATHERFX_VIEWPORT__.width,fe=window.__WEATHERFX_VIEWPORT__.height,m=c?1:Math.min(window.devicePixelRatio||1,2),P=()=>{_=window.__WEATHERFX_VIEWPORT__.width,fe=window.__WEATHERFX_VIEWPORT__.height,m=c?1:Math.min(window.devicePixelRatio||1,2);let F=c?.36:Math.min(window.devicePixelRatio||1,1.15)*.72;N.width=Math.max(180,Math.floor(_*F)),N.height=Math.max(120,Math.floor(fe*F)),a&&!Y&&a.viewport(0,0,N.width,N.height),b.width=Math.floor(_*m),b.height=Math.floor(fe*m),h.setTransform(m,0,0,m,0,0)};P();let ye=0,ce=0,de=0,ve=0,be=0,R=F=>{_<=0||fe<=0||(ye=(F.clientX/_-.5)*28,ce=(F.clientY/fe-.5)*20)},D=()=>{be=Math.min(80,window.scrollY*.14)};window.addEventListener("resize",P),window.addEventListener("pointermove",R,{passive:!0}),window.addEventListener("scroll",D,{passive:!0});let ee=Ct(c?150:240,2026),G=[],K=4.2,ie=()=>{let F=_*(.18+Math.random()*.65),p=fe*(.06+Math.random()*.28),q=Math.PI*(.68+Math.random()*.14),re=520+Math.random()*280;G.push({x:F,y:p,vx:Math.cos(q)*re,vy:Math.sin(q)*re,length:70+Math.random()*65,life:0,maxLife:.62+Math.random()*.35})},I=f.current,v=0,S=0,pe=performance.now(),oe=0,C=0,me=!1,ne=F=>{if(me)return;let p=Math.min(.05,Math.max(.001,(F-pe)/1e3));pe=F,S+=p*(ue?.25:1);let re=f.current-I;re>12&&(re-=24),re<-12&&(re+=24);let E=1-Math.exp(-3.6*p);I=(I+re*E+24)%24;let k=$t(I);g.current&&(g.current=!1,k.starVisibility>.35?ie():v=1),v>.001&&(v=Math.max(0,v-p*1.15)),k.starVisibility>.55&&!ue&&(K-=p,K<=0&&(ie(),K=5.5+Math.random()*6.5));let L=1-Math.exp(-5*p);if(de+=(ye-de)*L,ve+=(ce-ve)*L,a&&l&&he&&!Y&&(a.useProgram(l),a.bindBuffer(a.ARRAY_BUFFER,he),a.uniform2f(y.uResolution,N.width,N.height),a.uniform1f(y.uTime,S),a.uniform3fv(y.uZenith,k.zenith),a.uniform3fv(y.uMidSky,k.midSky),a.uniform3fv(y.uHorizon,k.horizon),a.uniform3fv(y.uSunGlowColor,k.sunGlowColor),a.uniform3fv(y.uCirrusColor,k.cirrusColor),a.uniform2f(y.uSunPos,k.sunPos[0],k.sunPos[1]),a.uniform2f(y.uMoonPos,k.moonPos[0],k.moonPos[1]),a.uniform1f(y.uSunStrength,k.sunStrength),a.uniform1f(y.uSunbeamStrength,k.sunbeamStrength),a.uniform1f(y.uStarVisibility,k.starVisibility),a.uniform1f(y.uMoonStrength,k.moonStrength),a.uniform1f(y.uCirrusOpacity,k.cirrusOpacity),a.uniform1f(y.uFlarePulse,v),a.drawArrays(a.TRIANGLES,0,6)),h.clearRect(0,0,_,fe),k.sunStrength>.08){let W=k.sunPos[0]*_+de*.4,T=(1-k.sunPos[1])*fe+ve*.4-be*.35,B=.88+.12*Math.sin(S*.85),te=k.sunStrength*B*(1+v*.75),A=Go(W,T,_,fe,te);h.save(),h.globalCompositeOperation="lighter";for(let s=0;s<A.length;s++){let x=A[s],M=x.x-de*(.35+s*.12),O=x.y-ve*(.35+s*.12)+be*(.2+s*.08);if(x.kind==="soft-disc"){let Z=h.createRadialGradient(M,O,0,M,O,x.radius);Z.addColorStop(0,`rgba(${x.tint}, ${(x.alpha*1.15).toFixed(3)})`),Z.addColorStop(.6,`rgba(${x.tint}, ${(x.alpha*.45).toFixed(3)})`),Z.addColorStop(1,`rgba(${x.tint}, 0)`),h.fillStyle=Z,h.beginPath(),h.arc(M,O,x.radius,0,Math.PI*2),h.fill()}else if(x.kind==="ring"){let Z=h.createRadialGradient(M,O,x.radius*.62,M,O,x.radius);Z.addColorStop(0,`rgba(${x.tint}, 0)`),Z.addColorStop(.75,`rgba(${x.tint}, ${(x.alpha*.85).toFixed(3)})`),Z.addColorStop(.92,`rgba(${x.tint}, ${(x.alpha*1.15).toFixed(3)})`),Z.addColorStop(1,`rgba(${x.tint}, 0)`),h.fillStyle=Z,h.beginPath(),h.arc(M,O,x.radius,0,Math.PI*2),h.fill()}else An(h,M,O,x.radius,.25+S*.015),h.fillStyle=`rgba(${x.tint}, ${(x.alpha*.65).toFixed(3)})`,h.fill(),h.strokeStyle=`rgba(${x.tint}, ${(x.alpha*.95).toFixed(3)})`,h.lineWidth=.8,h.stroke()}h.restore()}if(k.starVisibility>.02){let W=k.starVisibility;for(let T=0;T<ee.length;T++){let B=ee[T],te=.5+.5*Math.sin(S*B.twinkleSpeed+B.twinklePhase),A=.58+.42*te,s=B.baseAlpha*A*W;if(s<.03)continue;let x=B.nx*_,M=B.ny*fe,O=B.radius*(.78+.44*te);if(B.radius>1.2&&s>.42){let Z=O*3.1,j=h.createRadialGradient(x,M,0,x,M,Z);j.addColorStop(0,`rgba(${B.color}, ${(s*.48).toFixed(3)})`),j.addColorStop(.5,`rgba(${B.color}, ${(s*.14).toFixed(3)})`),j.addColorStop(1,`rgba(${B.color}, 0)`),h.fillStyle=j,h.beginPath(),h.arc(x,M,Z,0,Math.PI*2),h.fill()}h.fillStyle=`rgba(${B.color}, ${s.toFixed(3)})`,h.beginPath(),h.arc(x,M,O,0,Math.PI*2),h.fill()}}if(k.moonStrength>.05){let W=k.moonPos[0]*_,T=(1-k.moonPos[1])*fe,B=Math.max(20,Math.min(30,Math.min(_,fe)*.03));h.save(),h.globalAlpha=k.moonStrength;let te=h.createRadialGradient(W,T,B*.35,W,T,B*3.6);te.addColorStop(0,"rgba(218, 234, 255, 0.24)"),te.addColorStop(.45,"rgba(155, 192, 240, 0.08)"),te.addColorStop(1,"rgba(120, 165, 225, 0)"),h.fillStyle=te,h.beginPath(),h.arc(W,T,B*3.6,0,Math.PI*2),h.fill(),h.translate(W,T),h.rotate(-.3),h.beginPath(),h.arc(0,0,B,0,Math.PI*2),h.fillStyle="rgba(195, 216, 248, 0.065)",h.fill();let A=()=>{h.beginPath(),h.arc(0,0,B,-Math.PI*.5,Math.PI*.5,!1),h.bezierCurveTo(B*.16,B*.72,B*.16,-B*.72,0,-B),h.closePath()};A();let s=h.createRadialGradient(B*.45,-B*.15,B*.1,B*.35,0,B*1.15);s.addColorStop(0,"#FFFFFF"),s.addColorStop(.6,"#E8EFFB"),s.addColorStop(1,"#C4D2E8"),h.fillStyle=s,h.shadowColor="rgba(220, 236, 255, 0.52)",h.shadowBlur=11,h.fill(),h.shadowBlur=0,h.save(),A(),h.clip();let x=[{x:.62,y:-.34,rx:.21,ry:.15,rot:-.25,alpha:.24},{x:.46,y:-.02,rx:.26,ry:.21,rot:.35,alpha:.2},{x:.72,y:.14,rx:.2,ry:.25,rot:.15,alpha:.22},{x:.38,y:.32,rx:.18,ry:.14,rot:-.4,alpha:.19},{x:.28,y:-.46,rx:.16,ry:.13,rot:.2,alpha:.17},{x:.56,y:.52,rx:.15,ry:.11,rot:-.2,alpha:.15}];for(let Z=0;Z<x.length;Z++){let j=x[Z],ae=j.x*B,w=j.y*B,V=Math.max(j.rx,j.ry)*B;h.save(),h.translate(ae,w),h.rotate(j.rot),h.scale(j.rx/Math.max(j.rx,j.ry),j.ry/Math.max(j.rx,j.ry));let Q=h.createRadialGradient(0,0,V*.12,0,0,V);Q.addColorStop(0,`rgba(104, 122, 152, ${j.alpha.toFixed(3)})`),Q.addColorStop(.65,`rgba(122, 140, 168, ${(j.alpha*.65).toFixed(3)})`),Q.addColorStop(1,"rgba(145, 162, 188, 0)"),h.fillStyle=Q,h.beginPath(),h.arc(0,0,V,0,Math.PI*2),h.fill(),h.restore()}let M=[{x:.42,y:.56,r:.11,depth:.28},{x:.64,y:.36,r:.085,depth:.25},{x:.33,y:.14,r:.095,depth:.24},{x:.54,y:-.58,r:.075,depth:.22},{x:.26,y:-.18,r:.07,depth:.26},{x:.78,y:-.08,r:.06,depth:.2},{x:.48,y:.22,r:.055,depth:.21},{x:.24,y:.44,r:.065,depth:.25},{x:.68,y:-.22,r:.048,depth:.19},{x:.36,y:-.34,r:.052,depth:.22}];for(let Z=0;Z<M.length;Z++){let j=M[Z],ae=j.x*B,w=j.y*B,V=j.r*B,Q=h.createRadialGradient(ae-V*.22,w-V*.1,V*.1,ae,w,V);Q.addColorStop(0,`rgba(98, 116, 146, ${(j.depth*.95).toFixed(3)})`),Q.addColorStop(.72,`rgba(128, 146, 174, ${(j.depth*.52).toFixed(3)})`),Q.addColorStop(1,"rgba(150, 168, 194, 0)"),h.fillStyle=Q,h.beginPath(),h.arc(ae,w,V,0,Math.PI*2),h.fill(),h.strokeStyle=`rgba(255, 255, 255, ${(j.depth*.65).toFixed(3)})`,h.lineWidth=Math.max(.6,V*.18),h.beginPath(),h.arc(ae,w,V*.88,-Math.PI*.35,Math.PI*.45),h.stroke()}let O=h.createLinearGradient(B*.08,0,B*.56,0);O.addColorStop(0,"rgba(42, 60, 96, 0.38)"),O.addColorStop(.45,"rgba(72, 92, 128, 0.12)"),O.addColorStop(1,"rgba(255, 255, 255, 0)"),h.fillStyle=O,h.fillRect(-B,-B,B*2,B*2),h.restore(),h.restore()}for(let W=G.length-1;W>=0;W--){let T=G[W];if(T.life+=p,T.life>=T.maxLife){G.splice(W,1);continue}T.x+=T.vx*p,T.y+=T.vy*p;let B=T.life/T.maxLife,te=Math.sin(B*Math.PI),A=Math.hypot(T.vx,T.vy)||1,s=T.x-T.vx/A*T.length,x=T.y-T.vy/A*T.length,M=h.createLinearGradient(T.x,T.y,s,x);M.addColorStop(0,`rgba(255, 255, 255, ${(te*.95).toFixed(3)})`),M.addColorStop(.3,`rgba(196, 224, 255, ${(te*.55).toFixed(3)})`),M.addColorStop(1,"rgba(180, 212, 255, 0)"),h.strokeStyle=M,h.lineWidth=1.6,h.lineCap="round",h.beginPath(),h.moveTo(T.x,T.y),h.lineTo(s,x),h.stroke(),h.fillStyle=`rgba(255, 255, 255, ${(te*.95).toFixed(3)})`,h.beginPath(),h.arc(T.x,T.y,1.5,0,Math.PI*2),h.fill()}c?C=window.setTimeout(()=>{oe=window.requestAnimationFrame(ne)},46):oe=window.requestAnimationFrame(ne)};return oe=window.requestAnimationFrame(ne),()=>{me=!0,window.cancelAnimationFrame(oe),window.clearTimeout(C),window.removeEventListener("resize",P),window.removeEventListener("pointermove",R),window.removeEventListener("scroll",D),u.removeEventListener("change",n),N.removeEventListener("webglcontextlost",ge),N.removeEventListener("webglcontextrestored",Fe),a&&!Y&&(he&&a.deleteBuffer(he),l&&a.deleteProgram(l))}},[]);let H=$t(e);return we.createElement(we.Fragment,null,we.createElement("div",{className:"fixed inset-0 z-0 pointer-events-none transition-[background] duration-700",style:{background:H.fallbackGradient},"aria-hidden":"true"},we.createElement("canvas",{ref:i,"data-testid":"clear-sky-canvas",className:"w-full h-full block"})),we.createElement("canvas",{ref:r,"data-testid":"clear-overlay-canvas",className:"fixed inset-0 z-0 w-full h-full pointer-events-none block","aria-hidden":"true"}))}function kt(e){switch(e){case"day":return{zenith:[.49,.39,.29],midSky:[.71,.55,.36],horizon:[.85,.69,.49],dustHighlight:[.95,.83,.65],dustShadow:[.45,.33,.22],sunColor:[1,.94,.8],sunPos:[.8,.86],sunStrength:.92,hazeFloor:.82,fallbackGradient:"linear-gradient(180deg, #7D6349 0%, #B58C5C 52%, #D9B07D 100%)"};case"dusk":return{zenith:[.22,.16,.16],midSky:[.54,.31,.22],horizon:[.81,.48,.28],dustHighlight:[.94,.63,.4],dustShadow:[.24,.14,.11],sunColor:[1,.72,.44],sunPos:[.79,.72],sunStrength:.88,hazeFloor:.86,fallbackGradient:"linear-gradient(180deg, #382929 0%, #8A4F38 54%, #CF7A47 100%)"};case"night":return{zenith:[.09,.075,.07],midSky:[.17,.135,.115],horizon:[.3,.23,.18],dustHighlight:[.42,.33,.26],dustShadow:[.08,.06,.05],sunColor:[.93,.88,.78],sunPos:[.78,.82],sunStrength:.34,hazeFloor:.78,fallbackGradient:"linear-gradient(180deg, #171312 0%, #2B221D 55%, #4D3B2E 100%)"}}}function Ot(e){switch(e){case"light":return{intensity:"light",conditionLabel:"Dusty",summaryText:"Suspended dust and breezy desert winds continuing into the evening. Gusts up to 31 mph.",dustOpacity:.52,windSpeedPx:290,gustStrength:1.48,particleCount:150,streakCount:22,wispCount:14,windSpeedMph:21,windGustMph:31,windBearingDeg:242,visibilityMiles:4,visibilityNote:"Light desert haze reducing distant horizon clarity.",aqi:112,aqiLabel:"Unhealthy for Sensitive",pm10UgM3:168,humidityPct:19,dewPointF:43,tempOffsetF:0};case"moderate":return{intensity:"moderate",conditionLabel:"Blowing Dust",summaryText:"Blowing dust advisory in effect until 8 PM. Strong outflow gusts up to 44 mph reducing visibility.",dustOpacity:.74,windSpeedPx:440,gustStrength:1.65,particleCount:260,streakCount:44,wispCount:22,windSpeedMph:31,windGustMph:44,windBearingDeg:248,visibilityMiles:1.2,visibilityNote:"Blowing dust is lowering visibility along open roads.",aqi:168,aqiLabel:"Unhealthy",pm10UgM3:295,humidityPct:14,dewPointF:38,tempOffsetF:2};case"severe":return{intensity:"severe",conditionLabel:"Dust Storm",summaryText:"Dust storm warning active. Dense walls of blowing sand with gusts up to 62 mph and near-zero visibility.",dustOpacity:.94,windSpeedPx:640,gustStrength:1.85,particleCount:380,streakCount:72,wispCount:30,windSpeedMph:46,windGustMph:62,windBearingDeg:254,visibilityMiles:.25,visibilityNote:"Dense wall of blowing sand is severely limiting visibility.",aqi:264,aqiLabel:"Very Unhealthy",pm10UgM3:540,humidityPct:10,dewPointF:32,tempOffsetF:4}}}function Eo(e){if(e<0||e>3.8)return 0;if(e<.42){let r=e/.42;return Math.sin(r*Math.PI*.5)}let t=(e-.42)/3.38,o=Math.pow(Math.max(0,1-t),1.85),i=1+.14*Math.sin(e*4.2);return Math.min(1,Math.max(0,o*i))}function Ao(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function pt(e,t,o,i=7319){let r=Ao(i),f=[];for(let d=0;d<e;d++){let g=.18+Math.pow(r(),1.35)*.82;f.push({x:r()*t,y:r()*o,depth:g,radius:.45+g*1.05+r()*.35,alpha:.14+g*.34+r()*.12,speedMult:.55+g*1.2+r()*.35,flutterPhase:r()*Math.PI*2,flutterFreq:1.1+r()*2.4,flutterAmp:12+g*28,warmth:r()})}return f}function Vt(e,t,o,i=4091){let r=Ao(i),f=[];for(let d=0;d<e;d++){let g=.6+r()*1.1;f.push({x:r()*(t+480)-240,y:o*(.12+r()*.88),rx:(160+r()*260)*g,ry:(26+r()*58)*g,alpha:.045+r()*.085,speedMult:.32+r()*.78,phase:r()*Math.PI*2})}return f}function Xt(e,t,o,i,r,f,d){let g=o*e.speedMult*i,$=Math.sin(r*e.flutterFreq+e.flutterPhase)*e.flutterAmp*(.7+.45*i)-14*e.depth*(i-.85);e.x+=g*t,e.y+=$*t;let H=32;e.x>f+H?(e.x=-H-(e.x-(f+H))%60,e.y=(e.y+d*.37)%d):e.x<-H&&(e.x=f+H),e.y<-H?e.y=d+H:e.y>d+H&&(e.y=-H)}var _n=`
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`,Wn=`
  precision highp float;

  varying vec2 vUv;

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uDustOpacity;
  uniform float uGustBoost;
  uniform float uSunStrength;
  uniform float uHazeFloor;
  uniform vec2 uSunPos;
  uniform vec3 uZenith;
  uniform vec3 uMidSky;
  uniform vec3 uHorizon;
  uniform vec3 uDustHighlight;
  uniform vec3 uDustShadow;
  uniform vec3 uSunColor;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.84, 0.54, -0.54, 0.84);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(13.7, 7.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // 1. Base dusty desert sky gradient with suspended particulate extinction near horizon
    vec3 sky = mix(uHorizon, uMidSky, smoothstep(0.0, 0.54, uv.y));
    sky = mix(sky, uZenith, smoothstep(0.42, 1.0, uv.y));

    // Aspect-corrected vector to veiled sun / moon
    vec2 sunDelta = (uv - uSunPos) * vec2(aspect, 1.0);
    float sunDist = length(sunDelta);

    // 2. Domain-warped wind-sheared volumetric dust plumes (flowing left -> right)
    float flow = uTime * (0.38 + uDustOpacity * 0.42) + uGustBoost * 0.35;
    vec2 pBase = vec2(uv.x * aspect * 0.58, uv.y * 1.65);

    // Layer A: High diffused dust haze sheet (wide horizontal stretch)
    vec2 q1 = vec2(pBase.x * 0.85 - flow * 0.42, pBase.y * 1.15 - flow * 0.05);
    float warp1 = fbm(q1 + vec2(2.4, 1.7));
    float highPlume = fbm(q1 + vec2(warp1 * 0.9, warp1 * 0.45));

    // Layer B: Mid-altitude rolling haboob dust billows (turbulent vertical eddies)
    vec2 q2 = vec2(pBase.x * 1.25 - flow * 0.92, pBase.y * 1.65 + sin(uv.x * 3.8 - flow * 0.7) * 0.14);
    float warp2 = fbm(q2 * 1.1 + vec2(-flow * 0.35, 3.1));
    float midPlume = fbm(q2 + vec2(warp2 * 1.05, warp2 * 0.52));

    // Layer C: Fast low-altitude gust sheets sweeping across foreground
    vec2 q3 = vec2(pBase.x * 1.6 - flow * 1.78, pBase.y * 2.25 - sin(uv.x * 5.2 - flow * 1.3) * 0.12);
    float gustSheet = fbm(q3 + vec2(warp2 * 0.65, 0.25));

    // Sun/moon attenuation as thick dust plumes sweep in front of the disc
    float sunOcclusion = clamp(0.45 + highPlume * 0.42 + midPlume * 0.48 * uDustOpacity, 0.35, 1.0);

    // 3. Broad Mie-scattered veiled solar / lunar aureole (no sharp rays \u2014 pure dusty scatter)
    float wideAureole = exp(-sunDist * 2.45) * 0.36;
    float midHalo = exp(-sunDist * 7.2) * 0.46;
    float veiledDisc = smoothstep(0.068, 0.012, sunDist) * 0.55;
    float celestialScatter = (wideAureole + midHalo + veiledDisc) * uSunStrength * (1.18 - sunOcclusion * 0.52);
    sky += uSunColor * celestialScatter;

    // 4. Shade & composite sculpted horizontal volumetric dust banks (thicker toward middle & lower horizon)
    float lowerWeight = mix(1.0, 0.42, smoothstep(0.06, 0.96, uv.y));
    float midDensity = smoothstep(0.28, 0.78, midPlume) * lowerWeight * uDustOpacity;

    // Forward-scattered sunlight illuminates the upper & sun-facing crests of dust billows
    float crestLight = smoothstep(0.24, 0.82, highPlume) * 0.64 + exp(-sunDist * 1.85) * 0.54 * uSunStrength;
    vec3 midColor = mix(uDustShadow, uDustHighlight, clamp(crestLight, 0.0, 1.0));
    sky = mix(sky, midColor, clamp(midDensity * 0.72, 0.0, 0.78));

    // Rolling horizontal gust striations sweeping rapidly across the frame
    float streakBand = fbm(vec2(uv.x * aspect * 0.75 - flow * 2.1, uv.y * 5.2 + sin(uv.x * 4.5 - flow) * 0.18));
    float gustDensity = smoothstep(0.38, 0.82, gustSheet * 0.62 + streakBand * 0.38) * (0.34 + uDustOpacity * 0.38 + uGustBoost * 0.46);
    gustDensity *= mix(1.0, 0.45, smoothstep(0.12, 0.95, uv.y));
    vec3 gustColor = mix(uHorizon, uDustHighlight, 0.48 + 0.3 * exp(-sunDist * 2.1));
    sky = mix(sky, gustColor, clamp(gustDensity * 0.64, 0.0, 0.72));

    // 5. Dense lower-horizon dust wall / atmospheric extinction veil
    float horizonVeil = pow(1.0 - smoothstep(0.0, 0.58, uv.y), 1.85) * uHazeFloor * (0.45 + 0.55 * uDustOpacity);
    vec3 veilColor = mix(uHorizon, uDustHighlight, 0.25 + 0.2 * uSunStrength);
    sky = mix(sky, veilColor, clamp(horizonVeil * 0.68, 0.0, 0.76));

    // Subtle organic silt texture + micro-dither to prevent banding
    float siltGrain = (hash(gl_FragCoord.xy + fract(uTime * 19.3) * 100.0) - 0.5) * (0.016 + 0.014 * uDustOpacity);
    sky += vec3(siltGrain);

    // Gentle top vignette to keep the hero city & temperature ultra-legible
    float topDepth = smoothstep(0.55, 1.0, uv.y) * 0.09;
    sky *= (1.0 - topDepth);

    gl_FragColor = vec4(clamp(sky, 0.0, 1.0), 1.0);
  }
`;function _o(e,t,o){let i=e.createShader(t);return i?(e.shaderSource(i,o),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(e.deleteShader(i),null)):null}function Hn(e){try{let t=e.getExtension("WEBGL_debug_renderer_info");if(!t)return!1;let o=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)||"").toLowerCase();return o.includes("swiftshader")||o.includes("llvmpipe")||o.includes("software")||o.includes("mesa offscreen")}catch{return!1}}function Ue(e,t,o){return e+(t-e)*o}function rt(e,t,o){return[Ue(e[0],t[0],o),Ue(e[1],t[1],o),Ue(e[2],t[2],o)]}function qt({timeOfDay:e,intensity:t,uiVisible:o,manualGustTrigger:i,onGpuDetected:r}){let f=z(null),d=z(null),g=z(e),$=z(t),H=z(o),N=z(r),b=z(null);J(()=>{g.current=e},[e]),J(()=>{$.current=t},[t]),J(()=>{H.current=o},[o]),J(()=>{N.current=r},[r]),J(()=>{i>0&&b.current?.()},[i]),J(()=>{let u=f.current,ue=d.current;if(!u||!ue)return;let n=ue.getContext("2d");if(!n)return;let a=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=null,l=null,he=!0,y=!1,Y=null,Se=null,ge=null,Fe=null,_=null,fe=null,m=null,P=null,ye=null,ce=null,de=null,ve=null,be=null,R=()=>{if(c=u.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),!c)return;he=Hn(c),N.current?.(!he);let te=_o(c,c.VERTEX_SHADER,_n),A=_o(c,c.FRAGMENT_SHADER,Wn);if(!te||!A||(l=c.createProgram(),!l))return;if(c.attachShader(l,te),c.attachShader(l,A),c.linkProgram(l),!c.getProgramParameter(l,c.LINK_STATUS)){c.deleteProgram(l),l=null;return}c.useProgram(l);let s=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,s),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),c.STATIC_DRAW);let x=c.getAttribLocation(l,"aPosition");c.enableVertexAttribArray(x),c.vertexAttribPointer(x,2,c.FLOAT,!1,0,0),Y=c.getUniformLocation(l,"uResolution"),Se=c.getUniformLocation(l,"uTime"),ge=c.getUniformLocation(l,"uDustOpacity"),Fe=c.getUniformLocation(l,"uGustBoost"),_=c.getUniformLocation(l,"uSunStrength"),fe=c.getUniformLocation(l,"uHazeFloor"),m=c.getUniformLocation(l,"uSunPos"),P=c.getUniformLocation(l,"uZenith"),ye=c.getUniformLocation(l,"uMidSky"),ce=c.getUniformLocation(l,"uHorizon"),de=c.getUniformLocation(l,"uDustHighlight"),ve=c.getUniformLocation(l,"uDustShadow"),be=c.getUniformLocation(l,"uSunColor"),y=!0};R();let D=te=>{te.preventDefault(),y=!1},ee=()=>{R(),me()};u.addEventListener("webglcontextlost",D),u.addEventListener("webglcontextrestored",ee);let G=window.__WEATHERFX_VIEWPORT__.width,K=window.__WEATHERFX_VIEWPORT__.height,ie=Math.min(window.devicePixelRatio||1,he?1:2),I=pt(400,G,K,7319),v=pt(80,G,K,9127),S=Vt(32,G,K,4091),pe=[],oe=0,C=()=>{if(!H.current){pe=[];return}let te=document.querySelectorAll('[data-dust-collider="true"]'),A=[];te.forEach(s=>{let x=s.getBoundingClientRect();x.width>40&&x.top>10&&x.top<K-10&&A.push({left:x.left+14,right:x.right-14,top:x.top})}),pe=A},me=()=>{G=window.__WEATHERFX_VIEWPORT__.width,K=window.__WEATHERFX_VIEWPORT__.height,ie=Math.min(window.devicePixelRatio||1,he?1:2);let te=he?.36:.72;u.width=Math.max(1,Math.floor(G*te)),u.height=Math.max(1,Math.floor(K*te)),c&&y&&c.viewport(0,0,u.width,u.height),ue.width=Math.max(1,Math.floor(G*ie)),ue.height=Math.max(1,Math.floor(K*ie)),n.setTransform(ie,0,0,ie,0,0),I=pt(400,G,K,7319),v=pt(80,G,K,9127),S=Vt(32,G,K,4091),C()};me(),window.addEventListener("resize",me),window.addEventListener("scroll",C,{passive:!0});let ne=kt(g.current),F=Ot($.current),p={zenith:[...ne.zenith],midSky:[...ne.midSky],horizon:[...ne.horizon],dustHighlight:[...ne.dustHighlight],dustShadow:[...ne.dustShadow],sunColor:[...ne.sunColor],sunPos:[...ne.sunPos],sunStrength:ne.sunStrength,hazeFloor:ne.hazeFloor,fallbackGradient:ne.fallbackGradient,dustOpacity:F.dustOpacity},q=6.2,re=performance.now(),E=10,k=5.5,L=0,W=null,T=!1;b.current=()=>{E=0,k=7+Math.random()*5};let B=te=>{if(T)return;let A=Math.min(.06,Math.max(.008,(te-re)/1e3));re=te,q+=a?0:A,te-oe>850&&(oe=te,C());let x=g.current,M=Ot($.current),O=kt(x),Z=Math.min(1,A*3.8);p.zenith=rt(p.zenith,O.zenith,Z),p.midSky=rt(p.midSky,O.midSky,Z),p.horizon=rt(p.horizon,O.horizon,Z),p.dustHighlight=rt(p.dustHighlight,O.dustHighlight,Z),p.dustShadow=rt(p.dustShadow,O.dustShadow,Z),p.sunColor=rt(p.sunColor,O.sunColor,Z),p.sunPos=[Ue(p.sunPos[0],O.sunPos[0],Z),Ue(p.sunPos[1],O.sunPos[1],Z)],p.sunStrength=Ue(p.sunStrength,O.sunStrength,Z),p.hazeFloor=Ue(p.hazeFloor,O.hazeFloor,Z),p.dustOpacity=Ue(p.dustOpacity,M.dustOpacity,Z),a||(E+=A,k-=A,k<=0&&E>4.2&&(E=0,k=6.5+Math.random()*6));let j=.12*(.5+.5*Math.sin(q*.55)),ae=Eo(E),w=Math.min(1.15,j+ae*.95),V=1+w*(M.gustStrength-1);c&&y&&l&&(c.useProgram(l),c.uniform2f(Y,u.width,u.height),c.uniform1f(Se,q),c.uniform1f(ge,p.dustOpacity),c.uniform1f(Fe,w),c.uniform1f(_,p.sunStrength),c.uniform1f(fe,p.hazeFloor),c.uniform2f(m,p.sunPos[0],p.sunPos[1]),c.uniform3f(P,p.zenith[0],p.zenith[1],p.zenith[2]),c.uniform3f(ye,p.midSky[0],p.midSky[1],p.midSky[2]),c.uniform3f(ce,p.horizon[0],p.horizon[1],p.horizon[2]),c.uniform3f(de,p.dustHighlight[0],p.dustHighlight[1],p.dustHighlight[2]),c.uniform3f(ve,p.dustShadow[0],p.dustShadow[1],p.dustShadow[2]),c.uniform3f(be,p.sunColor[0],p.sunColor[1],p.sunColor[2]),c.drawArrays(c.TRIANGLES,0,6)),n.clearRect(0,0,G,K);let Q=Math.round(p.dustHighlight[0]*255),X=Math.round(p.dustHighlight[1]*255),U=Math.round(p.dustHighlight[2]*255),se=Math.round(p.horizon[0]*255),ke=Math.round(p.horizon[1]*255),Te=Math.round(p.horizon[2]*255),We=p.sunPos[0]*G,Be=(1-p.sunPos[1])*K,Re=Math.min(S.length,M.wispCount);for(let Le=0;Le<Re;Le++){let le=S[Le];a||(le.x+=M.windSpeedPx*.42*le.speedMult*V*A,le.y+=Math.sin(q*.75+le.phase)*14*A,le.x-le.rx>G+80&&(le.x=-le.rx-40));let Ee=le.alpha*(.72+p.dustOpacity*.48+w*.45);n.save(),n.translate(le.x,le.y),n.rotate(-.045),n.scale(1,le.ry/le.rx);let Ae=n.createRadialGradient(0,0,le.rx*.08,0,0,le.rx);Ae.addColorStop(0,`rgba(${Q}, ${X}, ${U}, ${Ee.toFixed(3)})`),Ae.addColorStop(.52,`rgba(${se}, ${ke}, ${Te}, ${(Ee*.55).toFixed(3)})`),Ae.addColorStop(1,`rgba(${se}, ${ke}, ${Te}, 0)`),n.fillStyle=Ae,n.beginPath(),n.arc(0,0,le.rx,0,Math.PI*2),n.fill(),n.restore()}let $e=Math.min(I.length,he?Math.floor(M.particleCount*.72):M.particleCount);for(let Le=0;Le<$e;Le++){let le=I[Le];a||Xt(le,A,M.windSpeedPx,V,q,G,K);let Ee=le.x-We,Ae=le.y-Be,He=Ee*Ee+Ae*Ae,_e=Math.exp(-He/(G*G*.14))*p.sunStrength,qe=Math.min(255,Math.round(Ue(se,Q,le.warmth)+_e*34)),Ie=Math.min(255,Math.round(Ue(ke,X,le.warmth)+_e*28)),yt=Math.min(255,Math.round(Ue(Te,U,le.warmth)+_e*18)),De=Math.min(.62,le.alpha*(.62+.34*p.dustOpacity+_e*.28));if(le.depth>.45){let Ce=le.radius*(3.2+le.depth*3.8+w*5.2);n.strokeStyle=`rgba(${qe}, ${Ie}, ${yt}, ${(De*.72).toFixed(3)})`,n.lineWidth=Math.max(.65,le.radius*.68),n.lineCap="round",n.beginPath(),n.moveTo(le.x-Ce,le.y+Ce*.06),n.lineTo(le.x,le.y),n.stroke()}else n.fillStyle=`rgba(${qe}, ${Ie}, ${yt}, ${De.toFixed(3)})`,n.beginPath(),n.arc(le.x,le.y,le.radius,0,Math.PI*2),n.fill()}let Ne=Math.min(v.length,he?Math.floor(M.streakCount*.75):M.streakCount);n.lineCap="round";for(let Le=0;Le<Ne;Le++){let le=v[Le];a||Xt(le,A,M.windSpeedPx*1.95,V*1.12,q+1.4,G,K);let Ee=(18+le.depth*34)*(.78+w*.95),Ae=Ee*(.06+Math.sin(q*1.7+le.flutterPhase)*.045),He=Math.min(.42,(.12+le.depth*.18)*(.7+w*.75)),_e=n.createLinearGradient(le.x-Ee,le.y+Ae,le.x,le.y);_e.addColorStop(0,`rgba(${Q}, ${X}, ${U}, 0)`),_e.addColorStop(.7,`rgba(${Q}, ${X}, ${U}, ${He.toFixed(3)})`),_e.addColorStop(1,`rgba(255, 246, 232, ${(He*.85).toFixed(3)})`),n.strokeStyle=_e,n.lineWidth=.7+le.depth*.85,n.beginPath(),n.moveTo(le.x-Ee,le.y+Ae),n.lineTo(le.x,le.y),n.stroke()}if(H.current&&pe.length>0)for(let Le=0;Le<pe.length;Le++){let le=pe[Le],Ee=le.right-le.left,Ae=(q*(.55+w*.55)+Le*.37)%1,He=le.left+Ae*Ee,_e=Math.min(180,Ee*.38),qe=(.08+w*.16)*Math.sin(Ae*Math.PI);if(qe>.015){let Ie=n.createLinearGradient(He-_e*.5,le.top,He+_e*.5,le.top);Ie.addColorStop(0,`rgba(${Q}, ${X}, ${U}, 0)`),Ie.addColorStop(.5,`rgba(255, 242, 220, ${qe.toFixed(3)})`),Ie.addColorStop(1,`rgba(${Q}, ${X}, ${U}, 0)`),n.strokeStyle=Ie,n.lineWidth=1.6,n.beginPath(),n.moveTo(Math.max(le.left,He-_e*.5),le.top-.5),n.lineTo(Math.min(le.right,He+_e*.5),le.top-.5),n.stroke()}}a||(he?W=window.setTimeout(()=>{T||(L=window.requestAnimationFrame(B))},46):L=window.requestAnimationFrame(B))};return L=window.requestAnimationFrame(B),()=>{T=!0,window.cancelAnimationFrame(L),W!==null&&window.clearTimeout(W),window.removeEventListener("resize",me),window.removeEventListener("scroll",C),u.removeEventListener("webglcontextlost",D),u.removeEventListener("webglcontextrestored",ee)}},[]);let h=kt(e).fallbackGradient;return we.createElement("div",{className:"fixed inset-0 z-0 overflow-hidden pointer-events-none select-none",style:{background:h},"aria-hidden":"true","data-testid":"blowing-dust-stage"},we.createElement("canvas",{ref:f,className:"absolute inset-0 w-full h-full block","data-testid":"dust-webgl-canvas"}),we.createElement("canvas",{ref:d,className:"absolute inset-0 w-full h-full block","data-testid":"dust-overlay-canvas"}))}function xt(e){switch(e){case"day":return{zenith:[.32,.45,.62],midSky:[.48,.59,.72],horizon:[.66,.73,.81],cloudLight:[.96,.97,.99],cloudMid:[.76,.81,.87],cloudShadow:[.43,.5,.59],celestialColor:[1,.98,.93],celestialPos:[.79,.87],celestialStrength:.78,rayStrength:.52,fallbackGradient:"linear-gradient(180deg, #52739E 0%, #7B96B8 52%, #A8BACF 100%)"};case"dusk":return{zenith:[.16,.21,.35],midSky:[.35,.34,.47],horizon:[.64,.46,.48],cloudLight:[.96,.7,.55],cloudMid:[.47,.44,.55],cloudShadow:[.22,.23,.33],celestialColor:[1,.75,.54],celestialPos:[.78,.72],celestialStrength:.86,rayStrength:.65,fallbackGradient:"linear-gradient(180deg, #293659 0%, #595778 52%, #A3757A 100%)"};case"night":return{zenith:[.055,.088,.16],midSky:[.095,.145,.235],horizon:[.15,.215,.32],cloudLight:[.54,.64,.77],cloudMid:[.19,.25,.35],cloudShadow:[.085,.12,.185],celestialColor:[.84,.91,1],celestialPos:[.78,.84],celestialStrength:.58,rayStrength:.28,fallbackGradient:"linear-gradient(180deg, #0E1629 0%, #18253C 54%, #263752 100%)"}}}function Yt(e){switch(e){case"light":return{intensity:"light",coverageLabel:"Partly",conditionLabel:"Partly Cloudy",summaryText:"Scattered coastal clouds with bright intervals of filtered light through late afternoon.",cloudCover:.45,cloudDepth:.52,driftSpeed:.85,wispCount:10,coverPct:45,layerName:"Scattered Cumulus",ceilingFt:4200,windSpeedMph:10,windGustMph:15,windBearingDeg:282,visibilityMiles:10,visibilityNote:"Clear coastal sightlines beneath scattered cloud decks.",humidityPct:68,dewPointF:53,feelsLikeOffsetF:0};case"moderate":return{intensity:"moderate",coverageLabel:"Mostly",conditionLabel:"Mostly Cloudy",summaryText:"Mostly cloudy conditions continuing for the rest of the day. Gentle onshore breezes up to 19 mph.",cloudCover:.72,cloudDepth:.74,driftSpeed:1.05,wispCount:16,coverPct:72,layerName:"Stratocumulus Deck",ceilingFt:2600,windSpeedMph:13,windGustMph:19,windBearingDeg:288,visibilityMiles:9,visibilityNote:"Good visibility with a light marine mist near the coast.",humidityPct:76,dewPointF:56,feelsLikeOffsetF:-1};case"severe":return{intensity:"severe",coverageLabel:"Overcast",conditionLabel:"Overcast",summaryText:"Thick marine stratus overcast holding steady through tonight with cool, damp coastal air.",cloudCover:.94,cloudDepth:.92,driftSpeed:1.25,wispCount:22,coverPct:96,layerName:"Dense Marine Stratus",ceilingFt:1400,windSpeedMph:16,windGustMph:24,windBearingDeg:294,visibilityMiles:6,visibilityNote:"Low cloud ceiling softens distant hills along the bay.",humidityPct:84,dewPointF:58,feelsLikeOffsetF:-3}}}function Wo(e){if(e<0||e>5.4)return 0;if(e<1){let i=e/1;return i*i*(3-2*i)}if(e<2.2)return 1;let t=(e-2.2)/3.2,o=1-t*t*(3-2*t);return Math.max(0,Math.min(1,o))}function In(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function Zt(e,t,o,i=5821){let r=In(i),f=[];for(let d=0;d<e;d++){let g=.75+r()*1.15;f.push({x:r()*(t+640)-320,y:o*(.04+r()*.72),rx:(200+r()*320)*g,ry:(68+r()*115)*g,alpha:.04+r()*.075,speedPx:14+r()*26,phase:r()*Math.PI*2})}return f}function Ho(e,t,o,i,r){e.x+=e.speedPx*o*t,e.y+=Math.sin(i*.25+e.phase)*3.5*t,e.x-e.rx>r+80&&(e.x=-e.rx-60)}var Un=`
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`,$n=`
  precision highp float;

  varying vec2 vUv;

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uCloudCover;
  uniform float uCloudDepth;
  uniform float uCloudBreak;
  uniform float uCelestialStrength;
  uniform float uRayStrength;
  uniform vec2 uCelestialPos;
  uniform vec3 uZenith;
  uniform vec3 uMidSky;
  uniform vec3 uHorizon;
  uniform vec3 uCloudLight;
  uniform vec3 uCloudMid;
  uniform vec3 uCloudShadow;
  uniform vec3 uCelestialColor;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(11.3, 6.7);
      a *= 0.5;
    }
    return v;
  }

  float fbmFast(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p = rot * p * 2.05 + vec2(9.1, 4.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // 1. Base atmospheric sky gradient behind cloud breaks
    vec3 sky = mix(uHorizon, uMidSky, smoothstep(0.0, 0.52, uv.y));
    sky = mix(sky, uZenith, smoothstep(0.42, 1.0, uv.y));

    // Aspect-corrected vector from celestial body (sun in day/dusk, moon at night)
    vec2 celDelta = (uv - uCelestialPos) * vec2(aspect, 1.0);
    float celDist = length(celDelta);
    vec2 lightDir = normalize(uCelestialPos - uv + vec2(0.0001));

    // Organic parting window around the celestial position during "Cloud Break"
    float breakCone = exp(-celDist * 2.35) * uCloudBreak;
    float effectiveCover = clamp(uCloudCover - breakCone * 0.42, 0.22, 0.98);

    // Subtle soft celestial glow in open sky gaps
    float skyHalo = exp(-celDist * 2.8) * 0.34 + exp(-celDist * 8.5) * 0.38;
    sky += uCelestialColor * skyHalo * uCelestialStrength * (1.12 - effectiveCover * 0.52 + uCloudBreak * 0.48);

    // 2. Perspective-curved sky coordinate plane (clouds appear denser/wider near horizon, loftier overhead)
    float persp = 1.0 / (0.36 + uv.y * 0.85);
    vec2 pSky = vec2((uv.x - 0.5) * aspect * persp * 1.15, persp * 1.05);

    // 3. Layer A: High silky altostratus canopy drifting gently
    vec2 pHigh = pSky * vec2(0.72, 0.95) + vec2(uTime * 0.032, uTime * 0.006);
    float highField = fbmFast(pHigh + vec2(2.3, 1.1));
    float highMask = smoothstep(0.56 - effectiveCover * 0.32, 0.88 - effectiveCover * 0.16, highField);
    vec3 highColor = mix(uCloudMid, uCloudLight, 0.55 + 0.35 * exp(-celDist * 2.0));
    sky = mix(sky, highColor, highMask * (0.34 + effectiveCover * 0.26));

    // 4. Layer B: Main 3D sculpted stratocumulus / cumulus billows with directional self-shadowing
    vec2 pMid = vec2(uv.x * aspect * 1.42 - uTime * 0.055, uv.y * 2.15 + uTime * 0.008);
    float warp = fbmFast(pMid * 0.85 + vec2(4.1, -uTime * 0.015));
    vec2 pMidWarped = pMid + vec2(warp * 0.42, warp * 0.24);
    float rawMid = fbm(pMidWarped);

    // Threshold tuned so Partly (0.45) reveals generous sky patches, Mostly (0.72) fills richly, Overcast (0.94) blankets sky
    float covThresh = mix(0.60, 0.24, effectiveCover);
    float midDensity = smoothstep(covThresh, covThresh + 0.36, rawMid);

    // Directional light sample stepped toward sun/moon for genuine volumetric self-shadowing & bright crests
    vec2 shadowStep = vec2(lightDir.x * 0.11, lightDir.y * 0.11 + 0.045);
    float lightSample = fbm(pMidWarped + shadowStep);
    float sunLit = clamp((rawMid - lightSample) * 2.85 + 0.54, 0.0, 1.0);

    // Henyey-Greenstein-inspired forward scattering silver lining along thin cloud edges near sun/moon
    float edgeTranslucency = smoothstep(0.05, 0.55, midDensity) * (1.0 - smoothstep(0.55, 0.95, midDensity));
    float silverLining = edgeTranslucency * exp(-celDist * 2.65) * uCelestialStrength * (1.05 + uCloudBreak * 0.65);

    // Volumetric 3-stop shading: deep slate belly -> pearl body -> sunlit silver/rose crest
    vec3 midCloudCol = mix(uCloudShadow, uCloudMid, smoothstep(0.15, 0.72, sunLit));
    midCloudCol = mix(midCloudCol, uCloudLight, smoothstep(0.52, 0.96, sunLit) * (0.85 - uCloudDepth * 0.25));
    // Add warm/silver forward-scattered rim around the veiled celestial light
    midCloudCol += uCelestialColor * (silverLining * 0.68 + exp(-celDist * 3.8) * (1.0 - midDensity * 0.45) * 0.24 * uCelestialStrength);

    // Composite mid deck cleanly (slightly loftier in upper 85%, softening gently into horizon mist)
    float midVertical = smoothstep(0.0, 0.22, uv.y);
    sky = mix(sky, midCloudCol, clamp(midDensity * (0.68 + 0.28 * uCloudDepth) * (0.65 + 0.35 * midVertical), 0.0, 0.95));

    // 5. Layer C: Near soft drifting cumulus billows for layered parallax depth
    vec2 pNear = vec2(uv.x * aspect * 0.92 - uTime * 0.095, uv.y * 1.55 - 0.15);
    float nearRaw = fbmFast(pNear + vec2(warp * 0.28, 7.2));
    float nearThresh = mix(0.66, 0.36, effectiveCover);
    float nearDensity = smoothstep(nearThresh, nearThresh + 0.34, nearRaw);
    float nearLitSample = fbmFast(pNear + vec2(warp * 0.28, 7.2) + shadowStep * 0.85);
    float nearLit = clamp((nearRaw - nearLitSample) * 2.4 + 0.48, 0.0, 1.0);

    vec3 nearCol = mix(uCloudShadow * 0.95, uCloudLight, smoothstep(0.28, 0.9, nearLit) * 0.78);
    nearCol += uCelestialColor * exp(-celDist * 2.9) * (1.0 - nearDensity * 0.5) * 0.16 * uCelestialStrength;
    sky = mix(sky, nearCol, nearDensity * (0.34 + 0.28 * effectiveCover) * smoothstep(0.05, 0.45, uv.y));

    // 6. Soft Crepuscular Sunbeams / Moonbeams streaming gently through parted cloud gaps
    float rayVisible = clamp((1.0 - effectiveCover) * 0.95 + uCloudBreak * 1.15, 0.0, 1.25) * uRayStrength;
    if (rayVisible > 0.02) {
      vec2 toCel = uv - uCelestialPos;
      float angle = atan(toCel.y, toCel.x * aspect);
      float shafts = sin(angle * 11.0 + uTime * 0.12) * 0.5 + 0.5;
      shafts *= sin(angle * 19.0 - uTime * 0.08 + 1.4) * 0.5 + 0.5;
      float downwardMask = smoothstep(0.18, -0.55, toCel.y); // Stream mostly downward from celestial opening
      float radialFade = exp(-celDist * 1.45) * smoothstep(0.02, 0.18, celDist);
      float rayIntensity = shafts * downwardMask * radialFade * rayVisible * 0.24;
      sky += uCelestialColor * rayIntensity;
    }

    // 7. Soft lower-horizon atmospheric blend & subtle top-edge framing for crisp hero contrast
    float horizonMist = pow(1.0 - smoothstep(0.0, 0.36, uv.y), 2.1) * 0.34;
    sky = mix(sky, uHorizon, horizonMist);

    float topDepth = smoothstep(0.62, 1.0, uv.y) * 0.07;
    sky *= (1.0 - topDepth);

    // Anti-banding micro-dither
    sky += (hash(gl_FragCoord.xy + fract(uTime * 11.0) * 50.0) - 0.5) * 0.008;

    gl_FragColor = vec4(clamp(sky, 0.0, 1.0), 1.0);
  }
`;function Io(e,t,o){let i=e.createShader(t);return i?(e.shaderSource(i,o),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(e.deleteShader(i),null)):null}function Nn(e){try{let t=e.getExtension("WEBGL_debug_renderer_info");if(!t)return!1;let o=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)||"").toLowerCase();return o.includes("swiftshader")||o.includes("llvmpipe")||o.includes("software")||o.includes("mesa offscreen")}catch{return!1}}function Ve(e,t,o){return e+(t-e)*o}function et(e,t,o){return[Ve(e[0],t[0],o),Ve(e[1],t[1],o),Ve(e[2],t[2],o)]}function Kt({timeOfDay:e,intensity:t,manualBreakTrigger:o,onGpuDetected:i}){let r=z(null),f=z(null),d=z(e),g=z(t),$=z(i),H=z(null);J(()=>{d.current=e},[e]),J(()=>{g.current=t},[t]),J(()=>{$.current=i},[i]),J(()=>{o>0&&H.current?.()},[o]),J(()=>{let b=r.current,h=f.current;if(!b||!h)return;let u=h.getContext("2d");if(!u)return;let ue=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,n=null,a=null,c=!0,l=!1,he=null,y=null,Y=null,Se=null,ge=null,Fe=null,_=null,fe=null,m=null,P=null,ye=null,ce=null,de=null,ve=null,be=null,R=()=>{if(n=b.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),!n)return;c=Nn(n),$.current?.(!c);let k=Io(n,n.VERTEX_SHADER,Un),L=Io(n,n.FRAGMENT_SHADER,$n);if(!k||!L||(a=n.createProgram(),!a))return;if(n.attachShader(a,k),n.attachShader(a,L),n.linkProgram(a),!n.getProgramParameter(a,n.LINK_STATUS)){n.deleteProgram(a),a=null;return}n.useProgram(a);let W=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,W),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),n.STATIC_DRAW);let T=n.getAttribLocation(a,"aPosition");n.enableVertexAttribArray(T),n.vertexAttribPointer(T,2,n.FLOAT,!1,0,0),he=n.getUniformLocation(a,"uResolution"),y=n.getUniformLocation(a,"uTime"),Y=n.getUniformLocation(a,"uCloudCover"),Se=n.getUniformLocation(a,"uCloudDepth"),ge=n.getUniformLocation(a,"uCloudBreak"),Fe=n.getUniformLocation(a,"uCelestialStrength"),_=n.getUniformLocation(a,"uRayStrength"),fe=n.getUniformLocation(a,"uCelestialPos"),m=n.getUniformLocation(a,"uZenith"),P=n.getUniformLocation(a,"uMidSky"),ye=n.getUniformLocation(a,"uHorizon"),ce=n.getUniformLocation(a,"uCloudLight"),de=n.getUniformLocation(a,"uCloudMid"),ve=n.getUniformLocation(a,"uCloudShadow"),be=n.getUniformLocation(a,"uCelestialColor"),l=!0};R();let D=k=>{k.preventDefault(),l=!1},ee=()=>{R(),S()};b.addEventListener("webglcontextlost",D),b.addEventListener("webglcontextrestored",ee);let G=window.__WEATHERFX_VIEWPORT__.width,K=window.__WEATHERFX_VIEWPORT__.height,ie=Math.min(window.devicePixelRatio||1,c?1:2),I=Ct(58,6103),v=Zt(22,G,K,5821),S=()=>{G=window.__WEATHERFX_VIEWPORT__.width,K=window.__WEATHERFX_VIEWPORT__.height,ie=Math.min(window.devicePixelRatio||1,c?1:2);let k=c?.36:.72;b.width=Math.max(1,Math.floor(G*k)),b.height=Math.max(1,Math.floor(K*k)),n&&l&&n.viewport(0,0,b.width,b.height),h.width=Math.max(1,Math.floor(G*ie)),h.height=Math.max(1,Math.floor(K*ie)),u.setTransform(ie,0,0,ie,0,0),v=Zt(22,G,K,5821)};S(),window.addEventListener("resize",S);let pe=xt(d.current),oe=Yt(g.current),C={zenith:[...pe.zenith],midSky:[...pe.midSky],horizon:[...pe.horizon],cloudLight:[...pe.cloudLight],cloudMid:[...pe.cloudMid],cloudShadow:[...pe.cloudShadow],celestialColor:[...pe.celestialColor],celestialPos:[...pe.celestialPos],celestialStrength:pe.celestialStrength,rayStrength:pe.rayStrength,fallbackGradient:pe.fallbackGradient,cloudCover:oe.cloudCover,cloudDepth:oe.cloudDepth,nightFactor:d.current==="night"?1:0},me=11.4,ne=performance.now(),F=10,p=0,q=null,re=!1;H.current=()=>{F=0};let E=k=>{if(re)return;let L=Math.min(.06,Math.max(.008,(k-ne)/1e3));ne=k;let W=ue?0:L,T=Yt(g.current);me+=W*T.driftSpeed;let B=d.current,te=xt(B),A=Math.min(1,L*3.4);C.zenith=et(C.zenith,te.zenith,A),C.midSky=et(C.midSky,te.midSky,A),C.horizon=et(C.horizon,te.horizon,A),C.cloudLight=et(C.cloudLight,te.cloudLight,A),C.cloudMid=et(C.cloudMid,te.cloudMid,A),C.cloudShadow=et(C.cloudShadow,te.cloudShadow,A),C.celestialColor=et(C.celestialColor,te.celestialColor,A),C.celestialPos=[Ve(C.celestialPos[0],te.celestialPos[0],A),Ve(C.celestialPos[1],te.celestialPos[1],A)],C.celestialStrength=Ve(C.celestialStrength,te.celestialStrength,A),C.rayStrength=Ve(C.rayStrength,te.rayStrength,A),C.cloudCover=Ve(C.cloudCover,T.cloudCover,A),C.cloudDepth=Ve(C.cloudDepth,T.cloudDepth,A),C.nightFactor=Ve(C.nightFactor,B==="night"?1:0,A),ue||(F+=L);let s=Wo(F);n&&l&&a&&(n.useProgram(a),n.uniform2f(he,b.width,b.height),n.uniform1f(y,me),n.uniform1f(Y,C.cloudCover),n.uniform1f(Se,C.cloudDepth),n.uniform1f(ge,s),n.uniform1f(Fe,C.celestialStrength),n.uniform1f(_,C.rayStrength),n.uniform2f(fe,C.celestialPos[0],C.celestialPos[1]),n.uniform3f(m,C.zenith[0],C.zenith[1],C.zenith[2]),n.uniform3f(P,C.midSky[0],C.midSky[1],C.midSky[2]),n.uniform3f(ye,C.horizon[0],C.horizon[1],C.horizon[2]),n.uniform3f(ce,C.cloudLight[0],C.cloudLight[1],C.cloudLight[2]),n.uniform3f(de,C.cloudMid[0],C.cloudMid[1],C.cloudMid[2]),n.uniform3f(ve,C.cloudShadow[0],C.cloudShadow[1],C.cloudShadow[2]),n.uniform3f(be,C.celestialColor[0],C.celestialColor[1],C.celestialColor[2]),n.drawArrays(n.TRIANGLES,0,6)),u.clearRect(0,0,G,K);let x=C.nightFactor*Math.max(0,1-C.cloudCover*1.04+s*.35);if(x>.04)for(let X=0;X<I.length;X++){let U=I[X];if(U.ny>.42)continue;let se=.5+.5*Math.sin(me*U.twinkleSpeed+U.twinklePhase),ke=U.baseAlpha*(.45+.55*se)*x*.65;if(ke<.03)continue;let Te=U.radius*(.78+.35*se);u.fillStyle=`rgba(${U.color}, ${ke.toFixed(3)})`,u.beginPath(),u.arc(U.nx*G,U.ny*K,Te,0,Math.PI*2),u.fill()}let M=C.nightFactor*Math.max(.08,.82-C.cloudCover*.58+s*.45);if(M>.05){let X=C.celestialPos[0]*G,U=(1-C.celestialPos[1])*K,se=Math.max(18,Math.min(26,Math.min(G,K)*.026));u.save(),u.globalAlpha=Math.min(.92,M);let ke=u.createRadialGradient(X,U,se*.4,X,U,se*4.4);ke.addColorStop(0,"rgba(218, 232, 252, 0.32)"),ke.addColorStop(.42,"rgba(154, 184, 224, 0.12)"),ke.addColorStop(1,"rgba(110, 145, 195, 0)"),u.fillStyle=ke,u.beginPath(),u.arc(X,U,se*4.4,0,Math.PI*2),u.fill();let Te=u.createRadialGradient(X-se*.15,U-se*.15,se*.1,X,U,se);Te.addColorStop(0,"rgba(246, 250, 255, 0.94)"),Te.addColorStop(.75,"rgba(214, 226, 244, 0.84)"),Te.addColorStop(1,"rgba(182, 200, 224, 0.55)"),u.fillStyle=Te,u.beginPath(),u.arc(X,U,se,0,Math.PI*2),u.fill(),u.save(),u.beginPath(),u.arc(X,U,se,0,Math.PI*2),u.clip();let We=[{x:-.22,y:-.18,r:.32,a:.16},{x:.25,y:-.1,r:.28,a:.14},{x:.12,y:.28,r:.24,a:.13},{x:-.3,y:.24,r:.2,a:.12}];for(let Be=0;Be<We.length;Be++){let Re=We[Be],$e=X+Re.x*se,Ne=U+Re.y*se,Le=Re.r*se,le=u.createRadialGradient($e,Ne,Le*.1,$e,Ne,Le);le.addColorStop(0,`rgba(116, 134, 162, ${Re.a})`),le.addColorStop(1,"rgba(116, 134, 162, 0)"),u.fillStyle=le,u.beginPath(),u.arc($e,Ne,Le,0,Math.PI*2),u.fill()}u.restore(),u.restore()}let O=Math.min(v.length,T.wispCount),Z=Math.round(C.cloudLight[0]*255),j=Math.round(C.cloudLight[1]*255),ae=Math.round(C.cloudLight[2]*255),w=Math.round(C.cloudMid[0]*255),V=Math.round(C.cloudMid[1]*255),Q=Math.round(C.cloudMid[2]*255);for(let X=0;X<O;X++){let U=v[X];ue||Ho(U,L,T.driftSpeed,me,G);let se=U.x-C.celestialPos[0]*G,ke=U.y-(1-C.celestialPos[1])*K,Te=Math.sqrt(se*se+ke*ke)/Math.max(G,1),We=1-Math.exp(-Te*5)*s*.72,Be=U.alpha*(.65+C.cloudCover*.65)*We;if(Be<.008)continue;u.save(),u.translate(U.x,U.y),u.scale(1,U.ry/U.rx);let Re=u.createRadialGradient(0,-U.rx*.14,U.rx*.08,0,0,U.rx);Re.addColorStop(0,`rgba(${Z}, ${j}, ${ae}, ${Be.toFixed(3)})`),Re.addColorStop(.55,`rgba(${w}, ${V}, ${Q}, ${(Be*.52).toFixed(3)})`),Re.addColorStop(1,`rgba(${w}, ${V}, ${Q}, 0)`),u.fillStyle=Re,u.beginPath(),u.arc(0,0,U.rx,0,Math.PI*2),u.fill(),u.restore()}ue||(c?q=window.setTimeout(()=>{re||(p=window.requestAnimationFrame(E))},46):p=window.requestAnimationFrame(E))};return p=window.requestAnimationFrame(E),()=>{re=!0,window.cancelAnimationFrame(p),q!==null&&window.clearTimeout(q),window.removeEventListener("resize",S),b.removeEventListener("webglcontextlost",D),b.removeEventListener("webglcontextrestored",ee)}},[]);let N=xt(e).fallbackGradient;return we.createElement("div",{className:"fixed inset-0 z-0 overflow-hidden pointer-events-none select-none",style:{background:N},"aria-hidden":"true","data-testid":"cloudy-sky-stage"},we.createElement("canvas",{ref:r,className:"absolute inset-0 w-full h-full block","data-testid":"cloudy-webgl-canvas"}),we.createElement("canvas",{ref:f,className:"absolute inset-0 w-full h-full block","data-testid":"cloudy-overlay-canvas"}))}function Pt(e){switch(e){case"day":return{zenith:[.44,.5,.56],midFog:[.58,.63,.68],groundFog:[.72,.76,.8],mistHighlight:[.87,.9,.93],mistShadow:[.43,.49,.55],bloomColor:[.97,.98,1],bloomPos:[.76,.84],bloomStrength:.62,fallbackGradient:"linear-gradient(180deg, #70808F 0%, #94A1AD 52%, #B8C2CC 100%)"};case"dusk":return{zenith:[.21,.23,.31],midFog:[.39,.36,.43],groundFog:[.59,.48,.49],mistHighlight:[.78,.65,.61],mistShadow:[.24,.24,.32],bloomColor:[.96,.76,.64],bloomPos:[.74,.68],bloomStrength:.58,fallbackGradient:"linear-gradient(180deg, #363B4F 0%, #635C6E 54%, #967A7D 100%)"};case"night":return{zenith:[.075,.1,.14],midFog:[.135,.175,.23],groundFog:[.22,.275,.34],mistHighlight:[.36,.43,.51],mistShadow:[.08,.105,.145],bloomColor:[.76,.85,.94],bloomPos:[.76,.82],bloomStrength:.48,fallbackGradient:"linear-gradient(180deg, #131A24 0%, #222D3B 54%, #384657 100%)"}}}function jt(e){switch(e){case"light":return{intensity:"light",densityLabel:"Mist",conditionLabel:"Mist",summaryText:"Light morning mist lingering along the river and parks. Gradual clearing expected later today.",fogDensity:.48,driftSpeed:.72,bankCount:14,moteCount:60,visibilityMiles:2.5,visibilityBarPct:48,visibilityNote:"Light mist softens distant landmarks across the skyline.",humidityPct:88,dewPointOffsetF:2,windSpeedMph:6,windGustMph:9,windBearingDeg:215,pressureInHg:30.12,feelsLikeOffsetF:-1};case"moderate":return{intensity:"moderate",densityLabel:"Fog",conditionLabel:"Foggy",summaryText:"Widespread fog persisting through the morning with calm winds and reduced road visibility.",fogDensity:.74,driftSpeed:.88,bankCount:20,moteCount:95,visibilityMiles:.5,visibilityBarPct:22,visibilityNote:"Thick low-lying fog is reducing visibility along roads and bridges.",humidityPct:95,dewPointOffsetF:1,windSpeedMph:4,windGustMph:6,windBearingDeg:208,pressureInHg:30.18,feelsLikeOffsetF:-2};case"severe":return{intensity:"severe",densityLabel:"Dense",conditionLabel:"Dense Fog",summaryText:"Dense fog advisory in effect. Near-zero visibility expected in low-lying areas until midday.",fogDensity:.94,driftSpeed:1.05,bankCount:28,moteCount:130,visibilityMiles:.15,visibilityBarPct:8,visibilityNote:"Dense fog bank is sharply limiting visibility to under a quarter mile.",humidityPct:99,dewPointOffsetF:0,windSpeedMph:3,windGustMph:5,windBearingDeg:202,pressureInHg:30.24,feelsLikeOffsetF:-3}}}function Uo(e){if(e<0||e>5.8)return 0;if(e<1.2){let i=e/1.2;return i*i*(3-2*i)}if(e<2.4)return 1;let t=(e-2.4)/3.4,o=1-t*t*(3-2*t);return Math.max(0,Math.min(1,o))}function On(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function ft(e,t,o,i=8429){let r=On(i),f=[];for(let d=0;d<e;d++){let g=d%3!==0,$=.8+r()*1.15;f.push({x:r()*(t+820)-410,y:g?o*(.48+r()*.56):o*(.1+r()*.45),rx:(260+r()*380)*$,ry:(48+r()*88)*$,alpha:(g?.06:.038)+r()*.065,speedPx:10+r()*20,phase:r()*Math.PI*2,layer:g?1:0})}return f}function Qt(e,t,o,i,r){e.x+=e.speedPx*o*t,e.y+=Math.sin(i*.22+e.phase)*2.4*t,e.x-e.rx>r+100&&(e.x=-e.rx-80)}var Vn=`
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`,Xn=`
  precision highp float;

  varying vec2 vUv;

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uFogDensity;
  uniform float uFogRoll;
  uniform float uBloomStrength;
  uniform vec2 uBloomPos;
  uniform vec3 uZenith;
  uniform vec3 uMidFog;
  uniform vec3 uGroundFog;
  uniform vec3 uMistHighlight;
  uniform vec3 uMistShadow;
  uniform vec3 uBloomColor;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.86, 0.51, -0.51, 0.86);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(9.7, 5.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // 1. Base vertical fog extinction gradient (denser & milkier near ground, quieter overhead)
    vec3 col = mix(uGroundFog, uMidFog, smoothstep(0.0, 0.56, uv.y));
    col = mix(col, uZenith, smoothstep(0.46, 1.0, uv.y));

    // Aspect-corrected vector from veiled sun/moon halation center
    vec2 bloomDelta = (uv - uBloomPos) * vec2(aspect, 1.0);
    float bloomDist = length(bloomDelta);

    // 2. Smooth laminar horizontal mist strata (anisotropically stretched horizontally)
    float drift = uTime * 0.11 + uFogRoll * 0.24;

    // Stratum A: Broad slow upper mist veil with gentle organic shear
    vec2 pUpper = vec2(uv.x * aspect * 0.42 - drift * 0.5, uv.y * 2.4);
    float warpA = fbm(pUpper + vec2(1.9, 3.4));
    float mistA = fbm(pUpper + vec2(warpA * 0.85, warpA * 0.24));

    // Stratum B: Mid-altitude silky horizontal fog ribbons undulating smoothly
    vec2 pMid = vec2(
      uv.x * aspect * 0.56 - drift * 1.05,
      uv.y * 3.85 + sin(uv.x * 2.4 - drift * 0.55) * 0.11
    );
    float mistB = fbm(pMid + vec2(warpA * 0.68, -drift * 0.08));

    // Stratum C: Dense ground-hugging rolling fog waves sweeping across lower half
    vec2 pLow = vec2(
      uv.x * aspect * 0.72 - drift * 1.65,
      uv.y * 4.8 - sin(uv.x * 3.1 - drift * 0.85) * 0.09
    );
    float mistC = fbm(pLow + vec2(mistB * 0.62, 2.2));

    // 3. Broad isotropic celestial fog halation (completely soft, zero crisp disc edge)
    float wideGlow = exp(-bloomDist * 1.65) * 0.40;
    float coreBloom = exp(-bloomDist * 4.2) * 0.30;
    float mistAtten = 1.0 - (uFogDensity * 0.34 + uFogRoll * 0.22) * smoothstep(0.32, 0.78, mistA);
    col += uBloomColor * (wideGlow + coreBloom) * uBloomStrength * clamp(mistAtten, 0.38, 1.08);

    // 4. Composite layered silky horizontal mist waves with lush sunlit crest vs shadow trough depth
    float upperBand = smoothstep(0.24, 0.78, mistA);
    vec3 upperCol = mix(uMistShadow, uMistHighlight, smoothstep(0.22, 0.82, mistB));
    col = mix(col, upperCol, upperBand * (0.26 + 0.24 * uFogDensity));

    float midCrest = smoothstep(0.34, 0.78, mistB);
    float midTrough = smoothstep(0.58, 0.24, mistB);
    float midHeightWeight = mix(1.0, 0.34, smoothstep(0.16, 0.96, uv.y));
    vec3 midCrestCol = mix(uMidFog, uMistHighlight, 0.58 + 0.32 * exp(-bloomDist * 1.8));
    col = mix(col, uMistShadow, midTrough * midHeightWeight * (0.16 + 0.14 * uFogDensity));
    col = mix(col, midCrestCol, clamp(midCrest * midHeightWeight * (0.42 + 0.28 * uFogDensity + 0.26 * uFogRoll), 0.0, 0.84));

    // 5. Dense lower ground-fog blanket rising higher during Dense mode or "Roll Fog Bank"
    float riseCeiling = 0.60 + uFogDensity * 0.22 + uFogRoll * 0.22;
    float groundMask = pow(1.0 - smoothstep(0.0, riseCeiling, uv.y), 1.38);
    float rollingWave = smoothstep(0.22, 0.76, mistC);
    float rollingBank = groundMask * (0.36 + 0.64 * rollingWave);
    vec3 bankCol = mix(uGroundFog, uMistHighlight, 0.44 + 0.26 * uFogRoll + 0.16 * rollingWave);
    col = mix(col, bankCol, clamp(rollingBank * (0.62 + 0.30 * uFogDensity + 0.28 * uFogRoll), 0.0, 0.90));

    // Gentle top framing to keep white hero text crisp and effortless to read
    float topDepth = smoothstep(0.56, 1.0, uv.y) * 0.11;
    col *= (1.0 - topDepth);

    // Subtle filmic vapor anti-banding micro-dither
    col += (hash(gl_FragCoord.xy + fract(uTime * 3.7) * 19.0) - 0.5) * 0.0055;

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;function $o(e,t,o){let i=e.createShader(t);return i?(e.shaderSource(i,o),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(e.deleteShader(i),null)):null}function qn(e){try{let t=e.getExtension("WEBGL_debug_renderer_info");if(!t)return!1;let o=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)||"").toLowerCase();return o.includes("swiftshader")||o.includes("llvmpipe")||o.includes("software")||o.includes("mesa offscreen")}catch{return!1}}function tt(e,t,o){return e+(t-e)*o}function at(e,t,o){return[tt(e[0],t[0],o),tt(e[1],t[1],o),tt(e[2],t[2],o)]}function Jt({timeOfDay:e,intensity:t,manualRollTrigger:o,onGpuDetected:i}){let r=z(null),f=z(null),d=z(e),g=z(t),$=z(i),H=z(null);J(()=>{d.current=e},[e]),J(()=>{g.current=t},[t]),J(()=>{$.current=i},[i]),J(()=>{o>0&&H.current?.()},[o]),J(()=>{let b=r.current,h=f.current;if(!b||!h)return;let u=h.getContext("2d");if(!u)return;let ue=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,n=null,a=null,c=!0,l=!1,he=null,y=null,Y=null,Se=null,ge=null,Fe=null,_=null,fe=null,m=null,P=null,ye=null,ce=null,de=()=>{if(n=b.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),!n)return;c=qn(n),$.current?.(!c);let q=$o(n,n.VERTEX_SHADER,Vn),re=$o(n,n.FRAGMENT_SHADER,Xn);if(!q||!re||(a=n.createProgram(),!a))return;if(n.attachShader(a,q),n.attachShader(a,re),n.linkProgram(a),!n.getProgramParameter(a,n.LINK_STATUS)){n.deleteProgram(a),a=null;return}n.useProgram(a);let E=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,E),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),n.STATIC_DRAW);let k=n.getAttribLocation(a,"aPosition");n.enableVertexAttribArray(k),n.vertexAttribPointer(k,2,n.FLOAT,!1,0,0),he=n.getUniformLocation(a,"uResolution"),y=n.getUniformLocation(a,"uTime"),Y=n.getUniformLocation(a,"uFogDensity"),Se=n.getUniformLocation(a,"uFogRoll"),ge=n.getUniformLocation(a,"uBloomStrength"),Fe=n.getUniformLocation(a,"uBloomPos"),_=n.getUniformLocation(a,"uZenith"),fe=n.getUniformLocation(a,"uMidFog"),m=n.getUniformLocation(a,"uGroundFog"),P=n.getUniformLocation(a,"uMistHighlight"),ye=n.getUniformLocation(a,"uMistShadow"),ce=n.getUniformLocation(a,"uBloomColor"),l=!0};de();let ve=q=>{q.preventDefault(),l=!1},be=()=>{de(),ie()};b.addEventListener("webglcontextlost",ve),b.addEventListener("webglcontextrestored",be);let R=window.__WEATHERFX_VIEWPORT__.width,D=window.__WEATHERFX_VIEWPORT__.height,ee=Math.min(window.devicePixelRatio||1,c?1:2),G=ft(28,R,D,8429),K=ft(16,R,D,5173),ie=()=>{R=window.__WEATHERFX_VIEWPORT__.width,D=window.__WEATHERFX_VIEWPORT__.height,ee=Math.min(window.devicePixelRatio||1,c?1:2);let q=c?.36:.72;b.width=Math.max(1,Math.floor(R*q)),b.height=Math.max(1,Math.floor(D*q)),n&&l&&n.viewport(0,0,b.width,b.height),h.width=Math.max(1,Math.floor(R*ee)),h.height=Math.max(1,Math.floor(D*ee)),u.setTransform(ee,0,0,ee,0,0),G=ft(28,R,D,8429),K=ft(16,R,D,5173)};ie(),window.addEventListener("resize",ie);let I=Pt(d.current),v=jt(g.current),S={zenith:[...I.zenith],midFog:[...I.midFog],groundFog:[...I.groundFog],mistHighlight:[...I.mistHighlight],mistShadow:[...I.mistShadow],bloomColor:[...I.bloomColor],bloomPos:[...I.bloomPos],bloomStrength:I.bloomStrength,fallbackGradient:I.fallbackGradient,fogDensity:v.fogDensity},pe=8.4,oe=performance.now(),C=10,me=0,ne=null,F=!1;H.current=()=>{C=0};let p=q=>{if(F)return;let re=Math.min(.06,Math.max(.008,(q-oe)/1e3));oe=q;let E=ue?0:re,k=jt(g.current);pe+=E*k.driftSpeed;let L=d.current,W=Pt(L),T=Math.min(1,re*3.4);S.zenith=at(S.zenith,W.zenith,T),S.midFog=at(S.midFog,W.midFog,T),S.groundFog=at(S.groundFog,W.groundFog,T),S.mistHighlight=at(S.mistHighlight,W.mistHighlight,T),S.mistShadow=at(S.mistShadow,W.mistShadow,T),S.bloomColor=at(S.bloomColor,W.bloomColor,T),S.bloomPos=[tt(S.bloomPos[0],W.bloomPos[0],T),tt(S.bloomPos[1],W.bloomPos[1],T)],S.bloomStrength=tt(S.bloomStrength,W.bloomStrength,T),S.fogDensity=tt(S.fogDensity,k.fogDensity,T),ue||(C+=re);let B=Uo(C);n&&l&&a&&(n.useProgram(a),n.uniform2f(he,b.width,b.height),n.uniform1f(y,pe),n.uniform1f(Y,S.fogDensity),n.uniform1f(Se,B),n.uniform1f(ge,S.bloomStrength),n.uniform2f(Fe,S.bloomPos[0],S.bloomPos[1]),n.uniform3f(_,S.zenith[0],S.zenith[1],S.zenith[2]),n.uniform3f(fe,S.midFog[0],S.midFog[1],S.midFog[2]),n.uniform3f(m,S.groundFog[0],S.groundFog[1],S.groundFog[2]),n.uniform3f(P,S.mistHighlight[0],S.mistHighlight[1],S.mistHighlight[2]),n.uniform3f(ye,S.mistShadow[0],S.mistShadow[1],S.mistShadow[2]),n.uniform3f(ce,S.bloomColor[0],S.bloomColor[1],S.bloomColor[2]),n.drawArrays(n.TRIANGLES,0,6)),u.clearRect(0,0,R,D);let te=Math.round(S.mistHighlight[0]*255),A=Math.round(S.mistHighlight[1]*255),s=Math.round(S.mistHighlight[2]*255),x=Math.round(S.groundFog[0]*255),M=Math.round(S.groundFog[1]*255),O=Math.round(S.groundFog[2]*255),Z=Math.min(G.length,k.bankCount),j=k.driftSpeed*(1+B*1.15);for(let w=0;w<Z;w++){let V=G[w];ue||Qt(V,re,j,pe,R);let Q=Math.min(.34,V.alpha*(.85+S.fogDensity*.65+B*.78)),X=V.layer===1?-B*46:-B*18;u.save(),u.translate(V.x,V.y+X),u.scale(1,V.ry*.88/V.rx);let U=u.createRadialGradient(0,0,V.rx*.06,0,0,V.rx);U.addColorStop(0,`rgba(${te}, ${A}, ${s}, ${Q.toFixed(3)})`),U.addColorStop(.52,`rgba(${x}, ${M}, ${O}, ${(Q*.56).toFixed(3)})`),U.addColorStop(1,`rgba(${x}, ${M}, ${O}, 0)`),u.fillStyle=U,u.beginPath(),u.arc(0,0,V.rx,0,Math.PI*2),u.fill(),u.restore()}let ae=Math.min(K.length,c?10:K.length);for(let w=0;w<ae;w++){let V=K[w];ue||Qt(V,re,j*1.45,pe+3.1,R);let Q=V.rx*.85,X=Math.max(18,V.ry*.34),U=Math.max(D*.24,V.y)-B*28,se=Math.min(.18,(.032+S.fogDensity*.052+B*.065)*(V.layer===1?1.15:.75));u.save(),u.translate(V.x,U),u.scale(1,X/Q);let ke=u.createRadialGradient(0,0,Q*.05,0,0,Q);ke.addColorStop(0,`rgba(${te}, ${A}, ${s}, ${se.toFixed(3)})`),ke.addColorStop(.55,`rgba(${te}, ${A}, ${s}, ${(se*.42).toFixed(3)})`),ke.addColorStop(1,`rgba(${te}, ${A}, ${s}, 0)`),u.fillStyle=ke,u.beginPath(),u.arc(0,0,Q,0,Math.PI*2),u.fill(),u.restore()}ue||(c?ne=window.setTimeout(()=>{F||(me=window.requestAnimationFrame(p))},46):me=window.requestAnimationFrame(p))};return me=window.requestAnimationFrame(p),()=>{F=!0,window.cancelAnimationFrame(me),ne!==null&&window.clearTimeout(ne),window.removeEventListener("resize",ie),b.removeEventListener("webglcontextlost",ve),b.removeEventListener("webglcontextrestored",be)}},[]);let N=Pt(e).fallbackGradient;return we.createElement("div",{className:"fixed inset-0 z-0 overflow-hidden pointer-events-none select-none",style:{background:N},"aria-hidden":"true","data-testid":"fog-stage"},we.createElement("canvas",{ref:r,className:"absolute inset-0 w-full h-full block","data-testid":"fog-webgl-canvas"}),we.createElement("canvas",{ref:f,className:"absolute inset-0 w-full h-full block","data-testid":"fog-overlay-canvas"}))}function Lt(e){switch(e){case"day":return{zenith:[.43,.55,.67],midHaze:[.71,.72,.7],horizonInversion:[.87,.8,.67],veilTint:[.95,.9,.79],aureoleColor:[1,.95,.82],sunPos:[.76,.8],aureoleStrength:.78,fallbackGradient:"linear-gradient(180deg, #6E8CAB 0%, #B5B8B3 54%, #DECBA9 100%)"};case"dusk":return{zenith:[.22,.24,.36],midHaze:[.58,.43,.42],horizonInversion:[.85,.57,.38],veilTint:[.94,.7,.52],aureoleColor:[1,.76,.5],sunPos:[.74,.58],aureoleStrength:.82,fallbackGradient:"linear-gradient(180deg, #383D5C 0%, #946E6B 54%, #D99161 100%)"};case"night":return{zenith:[.08,.105,.165],midHaze:[.16,.185,.25],horizonInversion:[.33,.27,.24],veilTint:[.46,.42,.4],aureoleColor:[.88,.86,.8],sunPos:[.76,.8],aureoleStrength:.46,fallbackGradient:"linear-gradient(180deg, #141B2A 0%, #292F40 54%, #54453D 100%)"}}}function eo(e){switch(e){case"light":return{intensity:"light",densityLabel:"Light",conditionLabel:"Light Haze",summaryText:"Warm dry haze softening distant hills. Bright filtered sunshine expected all afternoon.",hazeOpacity:.46,inversionHeight:.38,shimmerSpeed:.75,veilCount:10,visibilityMiles:5,visibilityBarPct:64,visibilityNote:"Light atmospheric haze gently softens far coastal ridges.",aqi:78,aqiLabel:"Moderate",pm25UgM3:24,uvIndexDay:6,humidityPct:38,dewPointOffsetF:26,windSpeedMph:7,windGustMph:11,windBearingDeg:255};case"moderate":return{intensity:"moderate",densityLabel:"Haze",conditionLabel:"Haze",summaryText:"Dry thermal inversion trapping warm golden haze across the basin through evening.",hazeOpacity:.72,inversionHeight:.5,shimmerSpeed:.92,veilCount:15,visibilityMiles:2.8,visibilityBarPct:40,visibilityNote:"Milky horizon haze is reducing clarity across valleys and freeways.",aqi:118,aqiLabel:"Unhealthy for Sensitive Groups",pm25UgM3:42,uvIndexDay:5,humidityPct:32,dewPointOffsetF:30,windSpeedMph:5,windGustMph:9,windBearingDeg:248};case"severe":return{intensity:"severe",densityLabel:"Thick",conditionLabel:"Thick Haze",summaryText:"Dense photochemical haze layer and stagnant air expected to linger until ocean breeze arrives.",hazeOpacity:.92,inversionHeight:.64,shimmerSpeed:1.08,veilCount:20,visibilityMiles:1.4,visibilityBarPct:22,visibilityNote:"Thick golden haze significantly dims distant skylines.",aqi:156,aqiLabel:"Unhealthy",pm25UgM3:64,uvIndexDay:4,humidityPct:28,dewPointOffsetF:34,windSpeedMph:4,windGustMph:7,windBearingDeg:240}}}function No(e){if(e<0||e>5)return 0;if(e<1){let i=e/1;return i*i*(3-2*i)}if(e<2)return 1;let t=(e-2)/3,o=1-t*t*(3-2*t);return Math.max(0,Math.min(1,o))}function Yn(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function to(e,t,o,i=6421){let r=Yn(i),f=[];for(let d=0;d<e;d++){let g=.85+r()*1.1;f.push({x:r()*(t+760)-380,y:o*(.28+r()*.68),rx:(280+r()*360)*g,ry:(34+r()*58)*g,alpha:.032+r()*.048,speedPx:8+r()*14,phase:r()*Math.PI*2})}return f}function Oo(e,t,o,i,r){e.x+=e.speedPx*o*t,e.y+=Math.sin(i*.25+e.phase)*1.8*t,e.x-e.rx>r+80&&(e.x=-e.rx-70)}var Zn=`
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`,Kn=`
  precision highp float;

  varying vec2 vUv;

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uHazeOpacity;
  uniform float uInversionHeight;
  uniform float uPulse;
  uniform float uAureoleStrength;
  uniform vec2 uSunPos;
  uniform vec3 uZenith;
  uniform vec3 uMidHaze;
  uniform vec3 uHorizonInversion;
  uniform vec3 uVeilTint;
  uniform vec3 uAureoleColor;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.84, 0.54, -0.54, 0.84);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.01 + vec2(7.3, 4.1);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // 1. Base dry-inversion sky gradient (washed pale sky zenith into warm luminous horizon)
    float invEdge = clamp(uInversionHeight + uPulse * 0.10, 0.25, 0.78);
    vec3 col = mix(uHorizonInversion, uMidHaze, smoothstep(0.0, invEdge, uv.y));
    col = mix(col, uZenith, smoothstep(invEdge * 0.72, 1.0, uv.y));

    // Aspect-corrected vector from veiled sun/moon
    vec2 sunDelta = (uv - uSunPos) * vec2(aspect, 1.0);
    float sunDist = length(sunDelta);

    // 2. Smooth dry photochemical haze strata & subtle vertical thermal shimmer
    float drift = uTime * 0.08 + uPulse * 0.18;
    float shimmer = sin(uv.x * 6.0 - uTime * 0.9) * 0.008 * (1.0 - uv.y);

    vec2 pInversion = vec2(uv.x * aspect * 0.48 - drift * 0.65, (uv.y + shimmer) * 3.6);
    float hazeA = fbm(pInversion + vec2(2.3, 1.1));
    float hazeB = fbm(vec2(uv.x * aspect * 0.72 - drift * 1.15, (uv.y - shimmer) * 5.2) + vec2(hazeA * 0.55, 4.2));

    // 3. Broad golden Mie-scattered solar aureole (luminous hazy glow, softly veiled core)
    float broadHalo = exp(-sunDist * 1.45) * (0.34 + 0.16 * uPulse);
    float midCorona = exp(-sunDist * 4.2) * (0.36 + 0.20 * uPulse);
    float veiledCore = exp(-sunDist * 11.5) * (0.34 + 0.14 * uPulse) * (1.0 - uHazeOpacity * 0.32);
    // Faint optical dust-haze ring around solar aureole
    float ring = exp(-pow((sunDist - 0.16) * 14.0, 2.0)) * 0.09 * (1.0 + uPulse * 0.6);
    col += uAureoleColor * (broadHalo + midCorona + veiledCore + ring) * uAureoleStrength;

    // 4. Distinct glowing horizontal inversion shelf (trapped golden basin haze)
    float shelfBand = exp(-pow((uv.y - (invEdge * 0.62)) * 3.4, 2.0));
    float shelfNoise = smoothstep(0.24, 0.80, hazeA);
    col = mix(col, uVeilTint, clamp(shelfBand * (0.28 + 0.34 * uHazeOpacity + 0.22 * uPulse) * (0.45 + 0.55 * shelfNoise), 0.0, 0.72));

    // 5. High-altitude translucent shimmering dry haze wisps
    float wispMask = smoothstep(0.32, 0.82, hazeB) * (0.18 + 0.24 * uHazeOpacity + 0.16 * uPulse);
    float lowerBias = mix(1.0, 0.30, smoothstep(0.15, 0.95, uv.y));
    col = mix(col, mix(uHorizonInversion, uVeilTint, 0.6), clamp(wispMask * lowerBias * 0.52, 0.0, 0.58));

    // Gentle top framing for clean white hero readability
    float topDepth = smoothstep(0.58, 1.0, uv.y) * 0.12;
    col *= (1.0 - topDepth);

    // Subtle filmic anti-banding dither
    col += (hash(gl_FragCoord.xy + fract(uTime * 3.1) * 17.0) - 0.5) * 0.005;

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;function Vo(e,t,o){let i=e.createShader(t);return i?(e.shaderSource(i,o),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(e.deleteShader(i),null)):null}function jn(e){try{let t=e.getExtension("WEBGL_debug_renderer_info");if(!t)return!1;let o=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)||"").toLowerCase();return o.includes("swiftshader")||o.includes("llvmpipe")||o.includes("software")||o.includes("mesa offscreen")}catch{return!1}}function Ke(e,t,o){return e+(t-e)*o}function bt(e,t,o){return[Ke(e[0],t[0],o),Ke(e[1],t[1],o),Ke(e[2],t[2],o)]}function oo({timeOfDay:e,intensity:t,manualPulseTrigger:o,onGpuDetected:i}){let r=z(null),f=z(null),d=z(e),g=z(t),$=z(i),H=z(null);J(()=>{d.current=e},[e]),J(()=>{g.current=t},[t]),J(()=>{$.current=i},[i]),J(()=>{o>0&&H.current?.()},[o]),J(()=>{let b=r.current,h=f.current;if(!b||!h)return;let u=h.getContext("2d");if(!u)return;let ue=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,n=null,a=null,c=!0,l=!1,he=null,y=null,Y=null,Se=null,ge=null,Fe=null,_=null,fe=null,m=null,P=null,ye=null,ce=null,de=()=>{if(n=b.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),!n)return;c=jn(n),$.current?.(!c);let p=Vo(n,n.VERTEX_SHADER,Zn),q=Vo(n,n.FRAGMENT_SHADER,Kn);if(!p||!q||(a=n.createProgram(),!a))return;if(n.attachShader(a,p),n.attachShader(a,q),n.linkProgram(a),!n.getProgramParameter(a,n.LINK_STATUS)){n.deleteProgram(a),a=null;return}n.useProgram(a);let re=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,re),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),n.STATIC_DRAW);let E=n.getAttribLocation(a,"aPosition");n.enableVertexAttribArray(E),n.vertexAttribPointer(E,2,n.FLOAT,!1,0,0),he=n.getUniformLocation(a,"uResolution"),y=n.getUniformLocation(a,"uTime"),Y=n.getUniformLocation(a,"uHazeOpacity"),Se=n.getUniformLocation(a,"uInversionHeight"),ge=n.getUniformLocation(a,"uPulse"),Fe=n.getUniformLocation(a,"uAureoleStrength"),_=n.getUniformLocation(a,"uSunPos"),fe=n.getUniformLocation(a,"uZenith"),m=n.getUniformLocation(a,"uMidHaze"),P=n.getUniformLocation(a,"uHorizonInversion"),ye=n.getUniformLocation(a,"uVeilTint"),ce=n.getUniformLocation(a,"uAureoleColor"),l=!0};de();let ve=p=>{p.preventDefault(),l=!1},be=()=>{de(),K()};b.addEventListener("webglcontextlost",ve),b.addEventListener("webglcontextrestored",be);let R=window.__WEATHERFX_VIEWPORT__.width,D=window.__WEATHERFX_VIEWPORT__.height,ee=Math.min(window.devicePixelRatio||1,c?1:2),G=to(20,R,D,6421),K=()=>{R=window.__WEATHERFX_VIEWPORT__.width,D=window.__WEATHERFX_VIEWPORT__.height,ee=Math.min(window.devicePixelRatio||1,c?1:2);let p=c?.36:.72;b.width=Math.max(1,Math.floor(R*p)),b.height=Math.max(1,Math.floor(D*p)),n&&l&&n.viewport(0,0,b.width,b.height),h.width=Math.max(1,Math.floor(R*ee)),h.height=Math.max(1,Math.floor(D*ee)),u.setTransform(ee,0,0,ee,0,0),G=to(20,R,D,6421)};K(),window.addEventListener("resize",K);let ie=Lt(d.current),I=eo(g.current),v={zenith:[...ie.zenith],midHaze:[...ie.midHaze],horizonInversion:[...ie.horizonInversion],veilTint:[...ie.veilTint],aureoleColor:[...ie.aureoleColor],sunPos:[...ie.sunPos],aureoleStrength:ie.aureoleStrength,fallbackGradient:ie.fallbackGradient,hazeOpacity:I.hazeOpacity,inversionHeight:I.inversionHeight},S=6.2,pe=performance.now(),oe=10,C=0,me=null,ne=!1;H.current=()=>{oe=0};let F=p=>{if(ne)return;let q=Math.min(.06,Math.max(.008,(p-pe)/1e3));pe=p;let re=ue?0:q,E=eo(g.current);S+=re*E.shimmerSpeed;let k=Lt(d.current),L=Math.min(1,q*3.4);v.zenith=bt(v.zenith,k.zenith,L),v.midHaze=bt(v.midHaze,k.midHaze,L),v.horizonInversion=bt(v.horizonInversion,k.horizonInversion,L),v.veilTint=bt(v.veilTint,k.veilTint,L),v.aureoleColor=bt(v.aureoleColor,k.aureoleColor,L),v.sunPos=[Ke(v.sunPos[0],k.sunPos[0],L),Ke(v.sunPos[1],k.sunPos[1],L)],v.aureoleStrength=Ke(v.aureoleStrength,k.aureoleStrength,L),v.hazeOpacity=Ke(v.hazeOpacity,E.hazeOpacity,L),v.inversionHeight=Ke(v.inversionHeight,E.inversionHeight,L),ue||(oe+=q);let W=No(oe);n&&l&&a&&(n.useProgram(a),n.uniform2f(he,b.width,b.height),n.uniform1f(y,S),n.uniform1f(Y,v.hazeOpacity),n.uniform1f(Se,v.inversionHeight),n.uniform1f(ge,W),n.uniform1f(Fe,v.aureoleStrength),n.uniform2f(_,v.sunPos[0],v.sunPos[1]),n.uniform3f(fe,v.zenith[0],v.zenith[1],v.zenith[2]),n.uniform3f(m,v.midHaze[0],v.midHaze[1],v.midHaze[2]),n.uniform3f(P,v.horizonInversion[0],v.horizonInversion[1],v.horizonInversion[2]),n.uniform3f(ye,v.veilTint[0],v.veilTint[1],v.veilTint[2]),n.uniform3f(ce,v.aureoleColor[0],v.aureoleColor[1],v.aureoleColor[2]),n.drawArrays(n.TRIANGLES,0,6)),u.clearRect(0,0,R,D);let T=Math.round(v.veilTint[0]*255),B=Math.round(v.veilTint[1]*255),te=Math.round(v.veilTint[2]*255),A=Math.round(v.aureoleColor[0]*255),s=Math.round(v.aureoleColor[1]*255),x=Math.round(v.aureoleColor[2]*255),M=v.sunPos[0]*R,O=(1-v.sunPos[1])*D,Z=Math.min(R,D)*(.42+W*.14),j=u.createRadialGradient(M,O,Z*.04,M,O,Z),ae=(.16+W*.14)*v.aureoleStrength;j.addColorStop(0,`rgba(${A}, ${s}, ${x}, ${ae.toFixed(3)})`),j.addColorStop(.45,`rgba(${T}, ${B}, ${te}, ${(ae*.42).toFixed(3)})`),j.addColorStop(1,`rgba(${T}, ${B}, ${te}, 0)`),u.fillStyle=j,u.fillRect(0,0,R,D);let w=Math.min(G.length,E.veilCount),V=E.shimmerSpeed*(1+W*.8);for(let Q=0;Q<w;Q++){let X=G[Q];ue||Oo(X,q,V,S,R);let U=Math.min(.16,X.alpha*(.7+v.hazeOpacity*.65+W*.65));u.save(),u.translate(X.x,X.y),u.scale(1,X.ry/X.rx);let se=u.createRadialGradient(0,0,X.rx*.05,0,0,X.rx);se.addColorStop(0,`rgba(${T}, ${B}, ${te}, ${U.toFixed(3)})`),se.addColorStop(.6,`rgba(${T}, ${B}, ${te}, ${(U*.4).toFixed(3)})`),se.addColorStop(1,`rgba(${T}, ${B}, ${te}, 0)`),u.fillStyle=se,u.beginPath(),u.arc(0,0,X.rx,0,Math.PI*2),u.fill(),u.restore()}ue||(c?me=window.setTimeout(()=>{ne||(C=window.requestAnimationFrame(F))},46):C=window.requestAnimationFrame(F))};return C=window.requestAnimationFrame(F),()=>{ne=!0,window.cancelAnimationFrame(C),me!==null&&window.clearTimeout(me),window.removeEventListener("resize",K),b.removeEventListener("webglcontextlost",ve),b.removeEventListener("webglcontextrestored",be)}},[]);let N=Lt(e).fallbackGradient;return we.createElement("div",{className:"fixed inset-0 z-0 overflow-hidden pointer-events-none select-none",style:{background:N},"aria-hidden":"true","data-testid":"haze-stage"},we.createElement("canvas",{ref:r,className:"absolute inset-0 w-full h-full block","data-testid":"haze-webgl-canvas"}),we.createElement("canvas",{ref:f,className:"absolute inset-0 w-full h-full block","data-testid":"haze-overlay-canvas"}))}function zt(e){switch(e){case"day":return{zenith:[.27,.25,.24],midSmoke:[.43,.36,.31],horizonGlow:[.6,.44,.32],plumeDark:[.19,.17,.17],plumeLit:[.74,.52,.36],sunDiscColor:[1,.56,.22],sunPos:[.76,.8],sunStrength:.88,fallbackGradient:"linear-gradient(180deg, #45403D 0%, #6E5C4F 54%, #997052 100%)"};case"dusk":return{zenith:[.14,.11,.14],midSmoke:[.38,.19,.16],horizonGlow:[.64,.28,.15],plumeDark:[.11,.08,.1],plumeLit:[.8,.38,.2],sunDiscColor:[1,.36,.14],sunPos:[.74,.56],sunStrength:.92,fallbackGradient:"linear-gradient(180deg, #241C24 0%, #613029 54%, #A34726 100%)"};case"night":return{zenith:[.055,.055,.068],midSmoke:[.12,.105,.115],horizonGlow:[.27,.16,.11],plumeDark:[.04,.04,.05],plumeLit:[.34,.23,.18],sunDiscColor:[.85,.5,.28],sunPos:[.76,.8],sunStrength:.42,fallbackGradient:"linear-gradient(180deg, #0E0E11 0%, #1F1B1D 56%, #45291C 100%)"}}}function no(e){switch(e){case"light":return{intensity:"light",densityLabel:"Light",conditionLabel:"Light Smoke",summaryText:"Elevated wildfire smoke drifting across the valley from eastern ridges. Air quality reduced.",smokeOpacity:.52,driftSpeed:.72,wispCount:12,ashCount:16,aqi:138,aqiLabel:"Unhealthy for Sensitive Groups",pm25UgM3:51,visibilityMiles:3.2,visibilityBarPct:45,visibilityNote:"Aloft smoke layer casts a bronze tint and softens distant skylines.",humidityPct:30,dewPointOffsetF:29,windSpeedMph:8,windGustMph:13,windBearingDeg:88};case"moderate":return{intensity:"moderate",densityLabel:"Smoky",conditionLabel:"Smoky",summaryText:"Air quality alert in effect. Dense regional smoke plumes lingering across the metro area.",smokeOpacity:.76,driftSpeed:.9,wispCount:18,ashCount:28,aqi:196,aqiLabel:"Unhealthy",pm25UgM3:142,visibilityMiles:1.5,visibilityBarPct:24,visibilityNote:"Thick smoke plumes reduce visibility and filter sunlight to deep copper.",humidityPct:24,dewPointOffsetF:33,windSpeedMph:10,windGustMph:16,windBearingDeg:95};case"severe":return{intensity:"severe",densityLabel:"Heavy",conditionLabel:"Heavy Smoke",summaryText:"Heavy smoke advisory. Very unhealthy air quality and drifting ash expected until onshore flow returns.",smokeOpacity:.94,driftSpeed:1.12,wispCount:24,ashCount:44,aqi:278,aqiLabel:"Very Unhealthy",pm25UgM3:228,visibilityMiles:.6,visibilityBarPct:10,visibilityNote:"Heavy surface smoke sharply restricts visibility across roads and bridges.",humidityPct:19,dewPointOffsetF:38,windSpeedMph:12,windGustMph:20,windBearingDeg:102}}}function Xo(e){if(e<0||e>5.6)return 0;if(e<1.1){let i=e/1.1;return i*i*(3-2*i)}if(e<2.3)return 1;let t=(e-2.3)/3.3,o=1-t*t*(3-2*t);return Math.max(0,Math.min(1,o))}function qo(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function io(e,t,o,i=7719){let r=qo(i),f=[];for(let d=0;d<e;d++){let g=.8+r()*1.15;f.push({x:r()*(t+720)-360,y:o*(.08+r()*.86),rx:(220+r()*320)*g,ry:(65+r()*110)*g,alpha:.05+r()*.075,speedPx:14+r()*22,phase:r()*Math.PI*2,isDark:d%3!==0})}return f}function ro(e,t,o,i=9103){let r=qo(i),f=[];for(let d=0;d<e;d++)f.push({x:r()*t,y:r()*o,size:1.1+r()*1.9,alpha:.16+r()*.24,vx:16+r()*28,vy:10+r()*18,phase:r()*Math.PI*2,spin:.8+r()*1.8});return f}function Yo(e,t,o,i,r){e.x+=e.speedPx*o*t,e.y+=Math.sin(i*.32+e.phase)*3.8*t,e.x-e.rx>r+90&&(e.x=-e.rx-80)}function Zo(e,t,o,i,r,f){e.x+=(e.vx*o+Math.sin(i*1.4+e.phase)*9)*t,e.y+=(e.vy+Math.cos(i*1.1+e.phase)*4)*t,e.x>r+18&&(e.x=-14),e.y>f+18&&(e.y=-14,e.x=(e.x+r*.37)%r)}var Qn=`
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`,Jn=`
  precision highp float;

  varying vec2 vUv;

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uSmokeOpacity;
  uniform float uPlumeSurge;
  uniform float uSunStrength;
  uniform vec2 uSunPos;
  uniform vec3 uZenith;
  uniform vec3 uMidSmoke;
  uniform vec3 uHorizonGlow;
  uniform vec3 uPlumeDark;
  uniform vec3 uPlumeLit;
  uniform vec3 uSunDiscColor;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.78, 0.62, -0.62, 0.78);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(11.3, 6.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // 1. Base smoky atmospheric gradient
    vec3 col = mix(uHorizonGlow, uMidSmoke, smoothstep(0.0, 0.54, uv.y));
    col = mix(col, uZenith, smoothstep(0.45, 1.0, uv.y));

    vec2 sunDelta = (uv - uSunPos) * vec2(aspect, 1.0);
    float sunDist = length(sunDelta);

    // 2. Heavy billowing turbulent smoke plumes (rising & curling diagonally)
    float drift = uTime * 0.14 + uPlumeSurge * 0.25;
    vec2 pBase = vec2(uv.x * aspect * 0.75 - drift * 0.7, uv.y * 1.45 - drift * 0.18);
    float qx = fbm(pBase + vec2(1.7, 5.2));
    float qy = fbm(pBase + vec2(6.4, 2.1));
    float plumeMain = fbm(pBase + vec2(qx * 1.15, qy * 0.95));

    vec2 pDetail = vec2(uv.x * aspect * 1.35 - drift * 1.25, uv.y * 2.35 - drift * 0.26);
    float plumeFine = fbm(pDetail + vec2(plumeMain * 0.85, qx * 0.55));

    // 3. Eerie smoke-filtered burnt-orange / copper sun disc (distinctive wildfire optical signature)
    float disc = smoothstep(0.056, 0.022, sunDist) * (0.72 - uSmokeOpacity * 0.24 - uPlumeSurge * 0.26);
    float copperHalo = exp(-sunDist * 4.2) * 0.44 + exp(-sunDist * 1.8) * 0.24;
    float smokeEclipse = 1.0 - (0.52 * uSmokeOpacity + 0.34 * uPlumeSurge) * smoothstep(0.32, 0.76, plumeMain);
    col += uSunDiscColor * (disc + copperHalo) * uSunStrength * clamp(smokeEclipse, 0.22, 1.0);

    // 4. Composite dense dark-ash underside + copper-tinted sunlit plume ridges
    float smokeDensity = smoothstep(0.24, 0.82, plumeMain * 0.65 + plumeFine * 0.35);
    float rimLight = smoothstep(0.35, 0.72, plumeFine) * exp(-sunDist * 1.7) * uSunStrength;
    vec3 plumeCol = mix(uPlumeDark, uMidSmoke, smoothstep(0.25, 0.80, plumeFine));
    plumeCol = mix(plumeCol, uPlumeLit, clamp(rimLight * 0.85 + (1.0 - uv.y) * 0.28, 0.0, 0.82));

    float layerAlpha = clamp(smokeDensity * (0.48 + 0.36 * uSmokeOpacity + 0.26 * uPlumeSurge), 0.0, 0.88);
    col = mix(col, plumeCol, layerAlpha);

    // 5. Lower smoldering smoky horizon haze bank
    float lowMask = pow(1.0 - smoothstep(0.0, 0.52 + uPlumeSurge * 0.16, uv.y), 1.55);
    col = mix(col, mix(uHorizonGlow, uPlumeDark, 0.35 + 0.25 * uPlumeSurge), lowMask * (0.38 + 0.26 * uSmokeOpacity));

    // Subtle upper framing so crisp white text stays effortless to read
    col *= (1.0 - smoothstep(0.62, 1.0, uv.y) * 0.14);
    col += (hash(gl_FragCoord.xy + fract(uTime * 4.1) * 23.0) - 0.5) * 0.0055;

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;function Ko(e,t,o){let i=e.createShader(t);return i?(e.shaderSource(i,o),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(e.deleteShader(i),null)):null}function ei(e){try{let t=e.getExtension("WEBGL_debug_renderer_info");if(!t)return!1;let o=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)||"").toLowerCase();return o.includes("swiftshader")||o.includes("llvmpipe")||o.includes("software")||o.includes("mesa offscreen")}catch{return!1}}function ot(e,t,o){return e+(t-e)*o}function lt(e,t,o){return[ot(e[0],t[0],o),ot(e[1],t[1],o),ot(e[2],t[2],o)]}function ao({timeOfDay:e,intensity:t,manualPlumeTrigger:o,onGpuDetected:i}){let r=z(null),f=z(null),d=z(e),g=z(t),$=z(i),H=z(null);J(()=>{d.current=e},[e]),J(()=>{g.current=t},[t]),J(()=>{$.current=i},[i]),J(()=>{o>0&&H.current?.()},[o]),J(()=>{let b=r.current,h=f.current;if(!b||!h)return;let u=h.getContext("2d");if(!u)return;let ue=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,n=null,a=null,c=!0,l=!1,he=null,y=null,Y=null,Se=null,ge=null,Fe=null,_=null,fe=null,m=null,P=null,ye=null,ce=null,de=()=>{if(n=b.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),!n)return;c=ei(n),$.current?.(!c);let q=Ko(n,n.VERTEX_SHADER,Qn),re=Ko(n,n.FRAGMENT_SHADER,Jn);if(!q||!re||(a=n.createProgram(),!a))return;if(n.attachShader(a,q),n.attachShader(a,re),n.linkProgram(a),!n.getProgramParameter(a,n.LINK_STATUS)){n.deleteProgram(a),a=null;return}n.useProgram(a);let E=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,E),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),n.STATIC_DRAW);let k=n.getAttribLocation(a,"aPosition");n.enableVertexAttribArray(k),n.vertexAttribPointer(k,2,n.FLOAT,!1,0,0),he=n.getUniformLocation(a,"uResolution"),y=n.getUniformLocation(a,"uTime"),Y=n.getUniformLocation(a,"uSmokeOpacity"),Se=n.getUniformLocation(a,"uPlumeSurge"),ge=n.getUniformLocation(a,"uSunStrength"),Fe=n.getUniformLocation(a,"uSunPos"),_=n.getUniformLocation(a,"uZenith"),fe=n.getUniformLocation(a,"uMidSmoke"),m=n.getUniformLocation(a,"uHorizonGlow"),P=n.getUniformLocation(a,"uPlumeDark"),ye=n.getUniformLocation(a,"uPlumeLit"),ce=n.getUniformLocation(a,"uSunDiscColor"),l=!0};de();let ve=q=>{q.preventDefault(),l=!1},be=()=>{de(),ie()};b.addEventListener("webglcontextlost",ve),b.addEventListener("webglcontextrestored",be);let R=window.__WEATHERFX_VIEWPORT__.width,D=window.__WEATHERFX_VIEWPORT__.height,ee=Math.min(window.devicePixelRatio||1,c?1:2),G=io(24,R,D,7719),K=ro(44,R,D,9103),ie=()=>{R=window.__WEATHERFX_VIEWPORT__.width,D=window.__WEATHERFX_VIEWPORT__.height,ee=Math.min(window.devicePixelRatio||1,c?1:2);let q=c?.36:.72;b.width=Math.max(1,Math.floor(R*q)),b.height=Math.max(1,Math.floor(D*q)),n&&l&&n.viewport(0,0,b.width,b.height),h.width=Math.max(1,Math.floor(R*ee)),h.height=Math.max(1,Math.floor(D*ee)),u.setTransform(ee,0,0,ee,0,0),G=io(24,R,D,7719),K=ro(44,R,D,9103)};ie(),window.addEventListener("resize",ie);let I=zt(d.current),v=no(g.current),S={zenith:[...I.zenith],midSmoke:[...I.midSmoke],horizonGlow:[...I.horizonGlow],plumeDark:[...I.plumeDark],plumeLit:[...I.plumeLit],sunDiscColor:[...I.sunDiscColor],sunPos:[...I.sunPos],sunStrength:I.sunStrength,fallbackGradient:I.fallbackGradient,smokeOpacity:v.smokeOpacity},pe=5.5,oe=performance.now(),C=10,me=0,ne=null,F=!1;H.current=()=>{C=0};let p=q=>{if(F)return;let re=Math.min(.06,Math.max(.008,(q-oe)/1e3));oe=q;let E=ue?0:re,k=no(g.current);pe+=E*k.driftSpeed;let L=zt(d.current),W=Math.min(1,re*3.4);S.zenith=lt(S.zenith,L.zenith,W),S.midSmoke=lt(S.midSmoke,L.midSmoke,W),S.horizonGlow=lt(S.horizonGlow,L.horizonGlow,W),S.plumeDark=lt(S.plumeDark,L.plumeDark,W),S.plumeLit=lt(S.plumeLit,L.plumeLit,W),S.sunDiscColor=lt(S.sunDiscColor,L.sunDiscColor,W),S.sunPos=[ot(S.sunPos[0],L.sunPos[0],W),ot(S.sunPos[1],L.sunPos[1],W)],S.sunStrength=ot(S.sunStrength,L.sunStrength,W),S.smokeOpacity=ot(S.smokeOpacity,k.smokeOpacity,W),ue||(C+=re);let T=Xo(C);n&&l&&a&&(n.useProgram(a),n.uniform2f(he,b.width,b.height),n.uniform1f(y,pe),n.uniform1f(Y,S.smokeOpacity),n.uniform1f(Se,T),n.uniform1f(ge,S.sunStrength),n.uniform2f(Fe,S.sunPos[0],S.sunPos[1]),n.uniform3f(_,S.zenith[0],S.zenith[1],S.zenith[2]),n.uniform3f(fe,S.midSmoke[0],S.midSmoke[1],S.midSmoke[2]),n.uniform3f(m,S.horizonGlow[0],S.horizonGlow[1],S.horizonGlow[2]),n.uniform3f(P,S.plumeDark[0],S.plumeDark[1],S.plumeDark[2]),n.uniform3f(ye,S.plumeLit[0],S.plumeLit[1],S.plumeLit[2]),n.uniform3f(ce,S.sunDiscColor[0],S.sunDiscColor[1],S.sunDiscColor[2]),n.drawArrays(n.TRIANGLES,0,6)),u.clearRect(0,0,R,D);let B=Math.round(S.plumeDark[0]*255),te=Math.round(S.plumeDark[1]*255),A=Math.round(S.plumeDark[2]*255),s=Math.round(S.plumeLit[0]*255),x=Math.round(S.plumeLit[1]*255),M=Math.round(S.plumeLit[2]*255),O=Math.min(G.length,k.wispCount),Z=k.driftSpeed*(1+T*1.1);for(let ae=0;ae<O;ae++){let w=G[ae];ue||Yo(w,re,Z,pe,R);let V=Math.min(.32,w.alpha*(.7+S.smokeOpacity*.65+T*.72)),Q=w.isDark?B:s,X=w.isDark?te:x,U=w.isDark?A:M;u.save(),u.translate(w.x,w.y),u.scale(1,w.ry/w.rx);let se=u.createRadialGradient(0,0,w.rx*.08,0,0,w.rx);se.addColorStop(0,`rgba(${Q}, ${X}, ${U}, ${V.toFixed(3)})`),se.addColorStop(.58,`rgba(${Q}, ${X}, ${U}, ${(V*.45).toFixed(3)})`),se.addColorStop(1,`rgba(${Q}, ${X}, ${U}, 0)`),u.fillStyle=se,u.beginPath(),u.arc(0,0,w.rx,0,Math.PI*2),u.fill(),u.restore()}let j=Math.min(K.length,c?Math.floor(k.ashCount*.6):k.ashCount);for(let ae=0;ae<j;ae++){let w=K[ae];ue||Zo(w,re,Z,pe,R,D);let V=w.alpha*(.6+S.smokeOpacity*.55+T*.4);u.save(),u.translate(w.x,w.y),u.rotate(pe*w.spin+w.phase),u.fillStyle=`rgba(218, 210, 202, ${V.toFixed(3)})`,u.beginPath(),u.ellipse(0,0,w.size*1.35,w.size*.55,0,0,Math.PI*2),u.fill(),u.restore()}ue||(c?ne=window.setTimeout(()=>{F||(me=window.requestAnimationFrame(p))},46):me=window.requestAnimationFrame(p))};return me=window.requestAnimationFrame(p),()=>{F=!0,window.cancelAnimationFrame(me),ne!==null&&window.clearTimeout(ne),window.removeEventListener("resize",ie),b.removeEventListener("webglcontextlost",ve),b.removeEventListener("webglcontextrestored",be)}},[]);let N=zt(e).fallbackGradient;return we.createElement("div",{className:"fixed inset-0 z-0 overflow-hidden pointer-events-none select-none",style:{background:N},"aria-hidden":"true","data-testid":"smoky-stage"},we.createElement("canvas",{ref:r,className:"absolute inset-0 w-full h-full block","data-testid":"smoky-webgl-canvas"}),we.createElement("canvas",{ref:f,className:"absolute inset-0 w-full h-full block","data-testid":"smoky-overlay-canvas"}))}function Tt(e){switch(e){case"day":return{zenith:[.14,.44,.8],midSky:[.33,.63,.91],horizon:[.64,.82,.96],wispLit:[.99,.995,1],wispShade:[.68,.8,.92],sunColor:[1,.96,.86],sunPos:[.78,.82],sunStrength:.72,streamlineRgb:[255,255,255],fallbackGradient:"linear-gradient(180deg, #2470CC 0%, #54A1E8 54%, #A3D1F5 100%)"};case"dusk":return{zenith:[.14,.21,.44],midSky:[.58,.41,.5],horizon:[.94,.61,.37],wispLit:[1,.84,.68],wispShade:[.36,.32,.48],sunColor:[1,.74,.46],sunPos:[.76,.56],sunStrength:.78,streamlineRgb:[255,236,218],fallbackGradient:"linear-gradient(180deg, #243670 0%, #946880 54%, #F09C5E 100%)"};case"night":return{zenith:[.04,.08,.19],midSky:[.09,.16,.31],horizon:[.17,.26,.43],wispLit:[.62,.72,.86],wispShade:[.13,.2,.33],sunColor:[.8,.89,1],sunPos:[.78,.82],sunStrength:.42,streamlineRgb:[216,234,255],fallbackGradient:"linear-gradient(180deg, #0A1430 0%, #17294F 54%, #2B426E 100%)"}}}function lo(e){switch(e){case"light":return{intensity:"light",levelLabel:"Light",conditionLabel:"Light Breeze",summaryText:"Crisp lakefront breeze sweeping bright fair-weather wisps across clear blue skies.",wispSpeed:.95,wispCoverage:.34,ribbonCount:8,windSpeedMph:13,windGustMph:19,windBearingDeg:305,beaufortLabel:"Force 3 \xB7 Gentle Breeze",visibilityMiles:10,humidityPct:50,feelsLikeDeltaF:-2};case"moderate":return{intensity:"moderate",levelLabel:"Breezy",conditionLabel:"Breezy",summaryText:"Brisk steady breeze from the lakefront with sunlit cirrus streaks racing overhead.",wispSpeed:1.38,wispCoverage:.44,ribbonCount:13,windSpeedMph:19,windGustMph:28,windBearingDeg:312,beaufortLabel:"Force 4 \xB7 Moderate Breeze",visibilityMiles:10,humidityPct:46,feelsLikeDeltaF:-4};case"severe":return{intensity:"severe",levelLabel:"Brisk",conditionLabel:"Brisk Breeze",summaryText:"Sustained brisk breeze with lively afternoon gusts along open avenues and shoreline.",wispSpeed:1.85,wispCoverage:.54,ribbonCount:18,windSpeedMph:24,windGustMph:35,windBearingDeg:318,beaufortLabel:"Force 5 \xB7 Fresh Breeze",visibilityMiles:10,humidityPct:44,feelsLikeDeltaF:-6}}}function jo(e){if(e<0||e>4.2)return 0;if(e<.65){let i=e/.65;return i*i*(3-2*i)}if(e<1.35)return 1;let t=(e-1.35)/2.85,o=1-t*t*(3-2*t);return Math.max(0,Math.min(1,o))}function ti(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function so(e,t,o,i=4519){let r=ti(i),f=[];for(let d=0;d<e;d++)f.push({x:r()*(t+420)-210,y:o*(.1+r()*.78),length:140+r()*210,amplitude:8+r()*16,freq:.012+r()*.011,speedPx:145+r()*140,alpha:.14+r()*.18,width:1+r()*1.1,phase:r()*Math.PI*2,hasCurl:d%2===0});return f}function Qo(e,t,o,i){e.x+=e.speedPx*o*t,e.x-e.length>i+80&&(e.x=-e.length-60)}var oi=`
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`,ni=`
  precision highp float;

  varying vec2 vUv;

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uWispCoverage;
  uniform float uGust;
  uniform float uSunStrength;
  uniform vec2 uSunPos;
  uniform vec3 uZenith;
  uniform vec3 uMidSky;
  uniform vec3 uHorizon;
  uniform vec3 uWispLit;
  uniform vec3 uWispShade;
  uniform vec3 uSunColor;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.88, 0.47, -0.47, 0.88);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.03 + vec2(8.1, 3.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // 1. Crisp sunlit / twilight / starry sky gradient
    vec3 col = mix(uHorizon, uMidSky, smoothstep(0.0, 0.52, uv.y));
    col = mix(col, uZenith, smoothstep(0.42, 1.0, uv.y));

    vec2 sunDelta = (uv - uSunPos) * vec2(aspect, 1.0);
    float sunDist = length(sunDelta);
    col += uSunColor * (exp(-sunDist * 2.2) * 0.28 + exp(-sunDist * 8.5) * 0.34) * uSunStrength;

    // 2. Fast wind-stretched feathery cirrus & fair-weather wisps gliding across upper/mid sky
    float flow = uTime * 0.42 + uGust * 0.55;
    vec2 pCirrus = vec2(uv.x * aspect * 0.55 - flow * 0.85, uv.y * 4.2 + sin(uv.x * 2.5 - flow * 0.4) * 0.14);
    float shear = fbm(pCirrus + vec2(2.4, 1.7));
    float cirrus = fbm(pCirrus + vec2(shear * 0.95, shear * 0.22));

    vec2 pFast = vec2(uv.x * aspect * 0.78 - flow * 1.45, uv.y * 5.6 - sin(uv.x * 3.8 - flow * 0.7) * 0.10);
    float fastWisp = fbm(pFast + vec2(cirrus * 0.65, 3.1));

    float upperWeight = smoothstep(0.16, 0.62, uv.y) * (1.0 - smoothstep(0.92, 1.0, uv.y) * 0.25);
    float w1 = smoothstep(0.54 - uWispCoverage * 0.22, 0.86, cirrus) * upperWeight;
    float w2 = smoothstep(0.56 - uWispCoverage * 0.20, 0.88, fastWisp) * smoothstep(0.08, 0.58, uv.y);

    vec3 wispCol = mix(uWispShade, uWispLit, smoothstep(0.28, 0.78, cirrus) + exp(-sunDist * 2.4) * 0.32);
    col = mix(col, wispCol, clamp((w1 * 0.52 + w2 * 0.38) * (1.0 + uGust * 0.22), 0.0, 0.78));

    col += (hash(gl_FragCoord.xy + fract(uTime * 5.0) * 19.0) - 0.5) * 0.0045;
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;function Jo(e,t,o){let i=e.createShader(t);return i?(e.shaderSource(i,o),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(e.deleteShader(i),null)):null}function ii(e){try{let t=e.getExtension("WEBGL_debug_renderer_info");if(!t)return!1;let o=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)||"").toLowerCase();return o.includes("swiftshader")||o.includes("llvmpipe")||o.includes("software")||o.includes("mesa offscreen")}catch{return!1}}function Xe(e,t,o){return e+(t-e)*o}function st(e,t,o){return[Xe(e[0],t[0],o),Xe(e[1],t[1],o),Xe(e[2],t[2],o)]}function uo({timeOfDay:e,intensity:t,manualGustTrigger:o,onGpuDetected:i}){let r=z(null),f=z(null),d=z(e),g=z(t),$=z(i),H=z(null);J(()=>{d.current=e},[e]),J(()=>{g.current=t},[t]),J(()=>{$.current=i},[i]),J(()=>{o>0&&H.current?.()},[o]),J(()=>{let b=r.current,h=f.current;if(!b||!h)return;let u=h.getContext("2d");if(!u)return;let ue=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,n=null,a=null,c=!0,l=!1,he=null,y=null,Y=null,Se=null,ge=null,Fe=null,_=null,fe=null,m=null,P=null,ye=null,ce=null,de=()=>{if(n=b.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),!n)return;c=ii(n),$.current?.(!c);let p=Jo(n,n.VERTEX_SHADER,oi),q=Jo(n,n.FRAGMENT_SHADER,ni);if(!p||!q||(a=n.createProgram(),!a))return;if(n.attachShader(a,p),n.attachShader(a,q),n.linkProgram(a),!n.getProgramParameter(a,n.LINK_STATUS)){n.deleteProgram(a),a=null;return}n.useProgram(a);let re=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,re),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),n.STATIC_DRAW);let E=n.getAttribLocation(a,"aPosition");n.enableVertexAttribArray(E),n.vertexAttribPointer(E,2,n.FLOAT,!1,0,0),he=n.getUniformLocation(a,"uResolution"),y=n.getUniformLocation(a,"uTime"),Y=n.getUniformLocation(a,"uWispCoverage"),Se=n.getUniformLocation(a,"uGust"),ge=n.getUniformLocation(a,"uSunStrength"),Fe=n.getUniformLocation(a,"uSunPos"),_=n.getUniformLocation(a,"uZenith"),fe=n.getUniformLocation(a,"uMidSky"),m=n.getUniformLocation(a,"uHorizon"),P=n.getUniformLocation(a,"uWispLit"),ye=n.getUniformLocation(a,"uWispShade"),ce=n.getUniformLocation(a,"uSunColor"),l=!0};de();let ve=p=>{p.preventDefault(),l=!1},be=()=>{de(),K()};b.addEventListener("webglcontextlost",ve),b.addEventListener("webglcontextrestored",be);let R=window.__WEATHERFX_VIEWPORT__.width,D=window.__WEATHERFX_VIEWPORT__.height,ee=Math.min(window.devicePixelRatio||1,c?1:2),G=so(18,R,D,4519),K=()=>{R=window.__WEATHERFX_VIEWPORT__.width,D=window.__WEATHERFX_VIEWPORT__.height,ee=Math.min(window.devicePixelRatio||1,c?1:2);let p=c?.36:.72;b.width=Math.max(1,Math.floor(R*p)),b.height=Math.max(1,Math.floor(D*p)),n&&l&&n.viewport(0,0,b.width,b.height),h.width=Math.max(1,Math.floor(R*ee)),h.height=Math.max(1,Math.floor(D*ee)),u.setTransform(ee,0,0,ee,0,0),G=so(18,R,D,4519)};K(),window.addEventListener("resize",K);let ie=Tt(d.current),I=lo(g.current),v={zenith:[...ie.zenith],midSky:[...ie.midSky],horizon:[...ie.horizon],wispLit:[...ie.wispLit],wispShade:[...ie.wispShade],sunColor:[...ie.sunColor],sunPos:[...ie.sunPos],sunStrength:ie.sunStrength,streamlineRgb:[...ie.streamlineRgb],fallbackGradient:ie.fallbackGradient,wispCoverage:I.wispCoverage},S=3.6,pe=performance.now(),oe=10,C=0,me=null,ne=!1;H.current=()=>{oe=0};let F=p=>{if(ne)return;let q=Math.min(.06,Math.max(.008,(p-pe)/1e3));pe=p;let re=ue?0:q,E=lo(g.current);ue||(oe+=q);let k=jo(oe);S+=re*E.wispSpeed*(1+k*.9);let L=Tt(d.current),W=Math.min(1,q*3.4);v.zenith=st(v.zenith,L.zenith,W),v.midSky=st(v.midSky,L.midSky,W),v.horizon=st(v.horizon,L.horizon,W),v.wispLit=st(v.wispLit,L.wispLit,W),v.wispShade=st(v.wispShade,L.wispShade,W),v.sunColor=st(v.sunColor,L.sunColor,W),v.sunPos=[Xe(v.sunPos[0],L.sunPos[0],W),Xe(v.sunPos[1],L.sunPos[1],W)],v.sunStrength=Xe(v.sunStrength,L.sunStrength,W),v.streamlineRgb=[Xe(v.streamlineRgb[0],L.streamlineRgb[0],W),Xe(v.streamlineRgb[1],L.streamlineRgb[1],W),Xe(v.streamlineRgb[2],L.streamlineRgb[2],W)],v.wispCoverage=Xe(v.wispCoverage,E.wispCoverage,W),n&&l&&a&&(n.useProgram(a),n.uniform2f(he,b.width,b.height),n.uniform1f(y,S),n.uniform1f(Y,v.wispCoverage),n.uniform1f(Se,k),n.uniform1f(ge,v.sunStrength),n.uniform2f(Fe,v.sunPos[0],v.sunPos[1]),n.uniform3f(_,v.zenith[0],v.zenith[1],v.zenith[2]),n.uniform3f(fe,v.midSky[0],v.midSky[1],v.midSky[2]),n.uniform3f(m,v.horizon[0],v.horizon[1],v.horizon[2]),n.uniform3f(P,v.wispLit[0],v.wispLit[1],v.wispLit[2]),n.uniform3f(ye,v.wispShade[0],v.wispShade[1],v.wispShade[2]),n.uniform3f(ce,v.sunColor[0],v.sunColor[1],v.sunColor[2]),n.drawArrays(n.TRIANGLES,0,6)),u.clearRect(0,0,R,D);let T=Math.round(v.streamlineRgb[0]),B=Math.round(v.streamlineRgb[1]),te=Math.round(v.streamlineRgb[2]),A=Math.min(G.length,E.ribbonCount),s=E.wispSpeed*(1+k*1.15);u.lineCap="round";for(let x=0;x<A;x++){let M=G[x];ue||Qo(M,q,s,R);let O=M.x-M.length,Z=M.x,j=Math.min(.28,M.alpha*(.64+k*.72)),ae=()=>{u.beginPath();let Q=14;for(let X=0;X<=Q;X++){let U=X/Q,se=O+M.length*U,ke=M.y+Math.sin(se*M.freq+M.phase)*M.amplitude;X===0?u.moveTo(se,ke):u.lineTo(se,ke)}if(M.hasCurl){let X=M.y+Math.sin(Z*M.freq+M.phase)*M.amplitude;u.quadraticCurveTo(Z+16,X-8,Z+8,X-18)}},w=u.createLinearGradient(O,M.y,Z,M.y);w.addColorStop(0,`rgba(${T}, ${B}, ${te}, 0)`),w.addColorStop(.4,`rgba(${T}, ${B}, ${te}, ${(j*.24).toFixed(3)})`),w.addColorStop(.8,`rgba(${T}, ${B}, ${te}, ${(j*.28).toFixed(3)})`),w.addColorStop(1,`rgba(${T}, ${B}, ${te}, 0)`),u.strokeStyle=w,u.lineWidth=M.width*4.2,ae(),u.stroke();let V=u.createLinearGradient(O,M.y,Z,M.y);V.addColorStop(0,`rgba(${T}, ${B}, ${te}, 0)`),V.addColorStop(.35,`rgba(${T}, ${B}, ${te}, ${(j*.72).toFixed(3)})`),V.addColorStop(.82,`rgba(${T}, ${B}, ${te}, ${j.toFixed(3)})`),V.addColorStop(1,`rgba(${T}, ${B}, ${te}, 0)`),u.strokeStyle=V,u.lineWidth=Math.max(.9,M.width*.85),ae(),u.stroke()}ue||(c?me=window.setTimeout(()=>{ne||(C=window.requestAnimationFrame(F))},46):C=window.requestAnimationFrame(F))};return C=window.requestAnimationFrame(F),()=>{ne=!0,window.cancelAnimationFrame(C),me!==null&&window.clearTimeout(me),window.removeEventListener("resize",K),b.removeEventListener("webglcontextlost",ve),b.removeEventListener("webglcontextrestored",be)}},[]);let N=Tt(e).fallbackGradient;return we.createElement("div",{className:"fixed inset-0 z-0 overflow-hidden pointer-events-none select-none",style:{background:N},"aria-hidden":"true","data-testid":"breezy-stage"},we.createElement("canvas",{ref:r,className:"absolute inset-0 w-full h-full block","data-testid":"breezy-webgl-canvas"}),we.createElement("canvas",{ref:f,className:"absolute inset-0 w-full h-full block","data-testid":"breezy-overlay-canvas"}))}function Rt(e){switch(e){case"day":return{zenith:[.18,.28,.39],midSky:[.31,.43,.55],horizon:[.49,.59,.68],scudLit:[.88,.93,.97],scudDark:[.23,.31,.41],horizonBreak:[.76,.85,.92],streamRgb:[232,244,255],fallbackGradient:"linear-gradient(180deg, #2E4763 0%, #4F6E8C 54%, #7D97AD 100%)"};case"dusk":return{zenith:[.11,.13,.23],midSky:[.32,.26,.35],horizon:[.64,.42,.34],scudLit:[.84,.62,.54],scudDark:[.15,.15,.24],horizonBreak:[.92,.58,.38],streamRgb:[246,224,214],fallbackGradient:"linear-gradient(180deg, #1C213B 0%, #524259 54%, #A36B57 100%)"};case"night":return{zenith:[.04,.06,.11],midSky:[.085,.125,.205],horizon:[.16,.22,.32],scudLit:[.44,.54,.68],scudDark:[.055,.08,.14],horizonBreak:[.28,.37,.5],streamRgb:[195,220,245],fallbackGradient:"linear-gradient(180deg, #0A0F1C 0%, #162034 54%, #293852 100%)"}}}function co(e){switch(e){case"light":return{intensity:"light",levelLabel:"Windy",conditionLabel:"Windy",summaryText:"Strong coastal winds funneling through the strait with fast-moving ragged cloud decks.",scudSpeed:1.55,scudDensity:.52,streamCount:16,fleckCount:44,windSpeedMph:28,windGustMph:42,windBearingDeg:342,beaufortLabel:"Force 6 \xB7 Strong Breeze",pressureInHg:29.74,feelsLikeDeltaF:-6};case"moderate":return{intensity:"moderate",levelLabel:"High",conditionLabel:"High Wind",summaryText:"High wind advisory in effect. Fierce northerly gusts whipping across harbour hills through tonight.",scudSpeed:2.25,scudDensity:.68,streamCount:24,fleckCount:72,windSpeedMph:38,windGustMph:56,windBearingDeg:348,beaufortLabel:"Force 8 \xB7 Fresh Gale",pressureInHg:29.52,feelsLikeDeltaF:-9};case"severe":return{intensity:"severe",levelLabel:"Gale",conditionLabel:"Gale Force",summaryText:"Severe gale warning. Damaging gusts up to 72 mph racing over exposed ridges and waterfront.",scudSpeed:3.05,scudDensity:.84,streamCount:32,fleckCount:105,windSpeedMph:50,windGustMph:72,windBearingDeg:352,beaufortLabel:"Force 9 \xB7 Strong Gale",pressureInHg:29.26,feelsLikeDeltaF:-12}}}function en(e){if(e<0||e>4.2)return 0;if(e<.45){let i=e/.45;return i*i*(3-2*i)}if(e<1.25)return 1;let t=(e-1.25)/2.95,o=1-t*t*(3-2*t);return Math.max(0,Math.min(1,o))}function tn(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function mo(e,t,o,i=3307){let r=tn(i),f=[];for(let d=0;d<e;d++)f.push({x:r()*(t+520)-260,y:o*(.06+r()*.86),length:190+r()*320,amplitude:6+r()*14,freq:.011+r()*.01,speedPx:320+r()*290,alpha:.14+r()*.2,width:1.1+r()*1.4,phase:r()*Math.PI*2,slope:-.045+(r()-.5)*.04});return f}function ho(e,t,o,i=6899){let r=tn(i),f=[];for(let d=0;d<e;d++)f.push({x:r()*t,y:r()*o,length:14+r()*28,speedPx:380+r()*340,vy:-22+r()*44,alpha:.1+r()*.18});return f}function on(e,t,o,i){e.x+=e.speedPx*o*t,e.x-e.length>i+90&&(e.x=-e.length-60)}function nn(e,t,o,i,r){e.x+=e.speedPx*o*t,e.y+=e.vy*o*t,e.x-e.length>i+40&&(e.x=-e.length-20,e.y=((e.y+r*.31)%r+r)%r),e.y<-20&&(e.y=r+10),e.y>r+20&&(e.y=-10)}var ri=`
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`,ai=`
  precision highp float;

  varying vec2 vUv;

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uScudDensity;
  uniform float uBurst;
  uniform vec3 uZenith;
  uniform vec3 uMidSky;
  uniform vec3 uHorizon;
  uniform vec3 uScudLit;
  uniform vec3 uScudDark;
  uniform vec3 uHorizonBreak;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.90, 0.43, -0.43, 0.90);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.05 + vec2(9.3, 4.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // 1. Moody windswept coastal sky base
    vec3 col = mix(uHorizon, uMidSky, smoothstep(0.0, 0.52, uv.y));
    col = mix(col, uZenith, smoothstep(0.42, 1.0, uv.y));

    // Bright windswept break glowing low along the horizon
    float breakBand = exp(-pow((uv.y - 0.14) * 5.2, 2.0));
    col = mix(col, uHorizonBreak, breakBand * 0.28);

    // 2. High-velocity wind-sheared scud clouds (slanted & shredded horizontally)
    float flow = uTime * 0.65 + uBurst * 0.95;
    float slantY = uv.y + uv.x * 0.08;

    vec2 pFar = vec2(uv.x * aspect * 0.62 - flow * 0.85, slantY * 3.4);
    float warp = fbm(pFar + vec2(3.1, 1.9));
    float scudFar = fbm(pFar + vec2(warp * 0.95, warp * 0.25));

    vec2 pNear = vec2(uv.x * aspect * 0.92 - flow * 1.65, slantY * 4.8 + sin(uv.x * 4.2 - flow * 0.9) * 0.10);
    float scudNear = fbm(pNear + vec2(scudFar * 0.72, 2.8));

    float farMask = smoothstep(0.46 - uScudDensity * 0.20, 0.82, scudFar) * smoothstep(0.08, 0.55, uv.y);
    float nearMask = smoothstep(0.48 - uScudDensity * 0.22, 0.84, scudNear);

    vec3 farCol = mix(uScudDark, uScudLit, smoothstep(0.26, 0.76, scudFar));
    vec3 nearCol = mix(uScudDark, uScudLit, smoothstep(0.34, 0.82, scudNear) * 0.78);

    col = mix(col, farCol, clamp(farMask * (0.48 + 0.24 * uScudDensity), 0.0, 0.76));
    col = mix(col, nearCol, clamp(nearMask * (0.42 + 0.28 * uScudDensity + 0.20 * uBurst), 0.0, 0.78));

    col *= (1.0 - smoothstep(0.62, 1.0, uv.y) * 0.12);
    col += (hash(gl_FragCoord.xy + fract(uTime * 6.3) * 29.0) - 0.5) * 0.005;
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;function rn(e,t,o){let i=e.createShader(t);return i?(e.shaderSource(i,o),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(e.deleteShader(i),null)):null}function li(e){try{let t=e.getExtension("WEBGL_debug_renderer_info");if(!t)return!1;let o=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)||"").toLowerCase();return o.includes("swiftshader")||o.includes("llvmpipe")||o.includes("software")||o.includes("mesa offscreen")}catch{return!1}}function nt(e,t,o){return e+(t-e)*o}function ut(e,t,o){return[nt(e[0],t[0],o),nt(e[1],t[1],o),nt(e[2],t[2],o)]}function go({timeOfDay:e,intensity:t,manualBurstTrigger:o,onGpuDetected:i}){let r=z(null),f=z(null),d=z(e),g=z(t),$=z(i),H=z(null);J(()=>{d.current=e},[e]),J(()=>{g.current=t},[t]),J(()=>{$.current=i},[i]),J(()=>{o>0&&H.current?.()},[o]),J(()=>{let b=r.current,h=f.current;if(!b||!h)return;let u=h.getContext("2d");if(!u)return;let ue=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,n=null,a=null,c=!0,l=!1,he=null,y=null,Y=null,Se=null,ge=null,Fe=null,_=null,fe=null,m=null,P=null,ye=()=>{if(n=b.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),!n)return;c=li(n),$.current?.(!c);let F=rn(n,n.VERTEX_SHADER,ri),p=rn(n,n.FRAGMENT_SHADER,ai);if(!F||!p||(a=n.createProgram(),!a))return;if(n.attachShader(a,F),n.attachShader(a,p),n.linkProgram(a),!n.getProgramParameter(a,n.LINK_STATUS)){n.deleteProgram(a),a=null;return}n.useProgram(a);let q=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,q),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),n.STATIC_DRAW);let re=n.getAttribLocation(a,"aPosition");n.enableVertexAttribArray(re),n.vertexAttribPointer(re,2,n.FLOAT,!1,0,0),he=n.getUniformLocation(a,"uResolution"),y=n.getUniformLocation(a,"uTime"),Y=n.getUniformLocation(a,"uScudDensity"),Se=n.getUniformLocation(a,"uBurst"),ge=n.getUniformLocation(a,"uZenith"),Fe=n.getUniformLocation(a,"uMidSky"),_=n.getUniformLocation(a,"uHorizon"),fe=n.getUniformLocation(a,"uScudLit"),m=n.getUniformLocation(a,"uScudDark"),P=n.getUniformLocation(a,"uHorizonBreak"),l=!0};ye();let ce=F=>{F.preventDefault(),l=!1},de=()=>{ye(),G()};b.addEventListener("webglcontextlost",ce),b.addEventListener("webglcontextrestored",de);let ve=window.__WEATHERFX_VIEWPORT__.width,be=window.__WEATHERFX_VIEWPORT__.height,R=Math.min(window.devicePixelRatio||1,c?1:2),D=mo(32,ve,be,3307),ee=ho(105,ve,be,6899),G=()=>{ve=window.__WEATHERFX_VIEWPORT__.width,be=window.__WEATHERFX_VIEWPORT__.height,R=Math.min(window.devicePixelRatio||1,c?1:2);let F=c?.36:.72;b.width=Math.max(1,Math.floor(ve*F)),b.height=Math.max(1,Math.floor(be*F)),n&&l&&n.viewport(0,0,b.width,b.height),h.width=Math.max(1,Math.floor(ve*R)),h.height=Math.max(1,Math.floor(be*R)),u.setTransform(R,0,0,R,0,0),D=mo(32,ve,be,3307),ee=ho(105,ve,be,6899)};G(),window.addEventListener("resize",G);let K=Rt(d.current),ie=co(g.current),I={zenith:[...K.zenith],midSky:[...K.midSky],horizon:[...K.horizon],scudLit:[...K.scudLit],scudDark:[...K.scudDark],horizonBreak:[...K.horizonBreak],streamRgb:[...K.streamRgb],fallbackGradient:K.fallbackGradient,scudDensity:ie.scudDensity},v=4.2,S=performance.now(),pe=10,oe=0,C=null,me=!1;H.current=()=>{pe=0};let ne=F=>{if(me)return;let p=Math.min(.06,Math.max(.008,(F-S)/1e3));S=F;let q=ue?0:p,re=co(g.current);ue||(pe+=p);let E=en(pe);v+=q*re.scudSpeed*(1+E*.85);let k=Rt(d.current),L=Math.min(1,p*3.4);I.zenith=ut(I.zenith,k.zenith,L),I.midSky=ut(I.midSky,k.midSky,L),I.horizon=ut(I.horizon,k.horizon,L),I.scudLit=ut(I.scudLit,k.scudLit,L),I.scudDark=ut(I.scudDark,k.scudDark,L),I.horizonBreak=ut(I.horizonBreak,k.horizonBreak,L),I.streamRgb=[nt(I.streamRgb[0],k.streamRgb[0],L),nt(I.streamRgb[1],k.streamRgb[1],L),nt(I.streamRgb[2],k.streamRgb[2],L)],I.scudDensity=nt(I.scudDensity,re.scudDensity,L),n&&l&&a&&(n.useProgram(a),n.uniform2f(he,b.width,b.height),n.uniform1f(y,v),n.uniform1f(Y,I.scudDensity),n.uniform1f(Se,E),n.uniform3f(ge,I.zenith[0],I.zenith[1],I.zenith[2]),n.uniform3f(Fe,I.midSky[0],I.midSky[1],I.midSky[2]),n.uniform3f(_,I.horizon[0],I.horizon[1],I.horizon[2]),n.uniform3f(fe,I.scudLit[0],I.scudLit[1],I.scudLit[2]),n.uniform3f(m,I.scudDark[0],I.scudDark[1],I.scudDark[2]),n.uniform3f(P,I.horizonBreak[0],I.horizonBreak[1],I.horizonBreak[2]),n.drawArrays(n.TRIANGLES,0,6)),u.clearRect(0,0,ve,be);let W=Math.round(I.streamRgb[0]),T=Math.round(I.streamRgb[1]),B=Math.round(I.streamRgb[2]),te=(.75+re.scudSpeed*.35)*(1+E*1.15),A=Math.min(D.length,re.streamCount);u.lineCap="round";for(let x=0;x<A;x++){let M=D[x];ue||on(M,p,te,ve);let O=M.x-M.length,Z=M.x,j=Math.min(.28,M.alpha*(.62+E*.65)),ae=()=>{u.beginPath();let Q=12;for(let X=0;X<=Q;X++){let U=X/Q,se=O+M.length*U,ke=M.y+(se-O)*M.slope+Math.sin(se*M.freq+M.phase)*M.amplitude;X===0?u.moveTo(se,ke):u.lineTo(se,ke)}},w=u.createLinearGradient(O,M.y,Z,M.y);w.addColorStop(0,`rgba(${W}, ${T}, ${B}, 0)`),w.addColorStop(.35,`rgba(${W}, ${T}, ${B}, ${(j*.24).toFixed(3)})`),w.addColorStop(.72,`rgba(${W}, ${T}, ${B}, ${(j*.28).toFixed(3)})`),w.addColorStop(1,`rgba(${W}, ${T}, ${B}, 0)`),u.strokeStyle=w,u.lineWidth=M.width*5.2,ae(),u.stroke();let V=u.createLinearGradient(O,M.y,Z,M.y);V.addColorStop(0,`rgba(${W}, ${T}, ${B}, 0)`),V.addColorStop(.3,`rgba(${W}, ${T}, ${B}, ${(j*.68).toFixed(3)})`),V.addColorStop(.78,`rgba(${W}, ${T}, ${B}, ${j.toFixed(3)})`),V.addColorStop(1,`rgba(${W}, ${T}, ${B}, 0)`),u.strokeStyle=V,u.lineWidth=Math.max(.85,M.width*.85),ae(),u.stroke()}let s=Math.min(ee.length,c?Math.floor(re.fleckCount*.5):re.fleckCount);for(let x=0;x<s;x++){let M=ee[x];ue||nn(M,p,te,ve,be);let O=Math.min(.24,M.alpha*(.62+E*.65)),Z=M.length*(1.2+E*.7),j=M.x-Z,ae=M.y-M.vy*.03,w=u.createLinearGradient(j,ae,M.x,M.y);w.addColorStop(0,`rgba(${W}, ${T}, ${B}, 0)`),w.addColorStop(.55,`rgba(${W}, ${T}, ${B}, ${O.toFixed(3)})`),w.addColorStop(1,`rgba(${W}, ${T}, ${B}, 0)`),u.strokeStyle=w,u.lineWidth=1.4,u.beginPath(),u.moveTo(j,ae),u.lineTo(M.x,M.y),u.stroke()}ue||(c?C=window.setTimeout(()=>{me||(oe=window.requestAnimationFrame(ne))},46):oe=window.requestAnimationFrame(ne))};return oe=window.requestAnimationFrame(ne),()=>{me=!0,window.cancelAnimationFrame(oe),C!==null&&window.clearTimeout(C),window.removeEventListener("resize",G),b.removeEventListener("webglcontextlost",ce),b.removeEventListener("webglcontextrestored",de)}},[]);let N=Rt(e).fallbackGradient;return we.createElement("div",{className:"fixed inset-0 z-0 overflow-hidden pointer-events-none select-none",style:{background:N},"aria-hidden":"true","data-testid":"windy-stage"},we.createElement("canvas",{ref:r,className:"absolute inset-0 w-full h-full block","data-testid":"windy-webgl-canvas"}),we.createElement("canvas",{ref:f,className:"absolute inset-0 w-full h-full block","data-testid":"windy-overlay-canvas"}))}function po(e){switch(e){case"day":return{zenith:[.39,.45,.52],midSky:[.51,.57,.63],horizon:[.64,.69,.74],stratusLit:[.78,.82,.86],stratusShade:[.36,.42,.49],mistVeil:[.73,.77,.81],dropRgb:[228,238,248],fallbackGradient:"linear-gradient(180deg, #637385 0%, #8291A1 55%, #A3B0BD 100%)"};case"dusk":return{zenith:[.18,.2,.28],midSky:[.31,.31,.4],horizon:[.47,.43,.48],stratusLit:[.58,.54,.6],stratusShade:[.18,.2,.28],mistVeil:[.5,.46,.52],dropRgb:[222,224,238],fallbackGradient:"linear-gradient(180deg, #2E3347 0%, #4F4F66 55%, #786E7A 100%)"};case"night":return{zenith:[.065,.095,.145],midSky:[.11,.15,.215],horizon:[.18,.23,.305],stratusLit:[.27,.33,.42],stratusShade:[.06,.085,.135],mistVeil:[.22,.28,.36],dropRgb:[194,214,235],fallbackGradient:"linear-gradient(180deg, #111825 0%, #1C2637 55%, #2E3B4E 100%)"}}}function Dt(e){switch(e){case"light":return{intensity:"light",levelLabel:"Light",conditionLabel:"Light Drizzle",summaryText:"Soft patchy drizzle drifting under a calm silver overcast sky across the city.",cloudSpeed:.42,mistVeilStrength:.28,dropCount:150,precipInPerHr:.02,precip24hIn:.2,humidityPct:86,dewPointDeltaF:-3,windSpeedMph:6,windGustMph:11,windBearingDeg:242,visibilityMiles:6,visibilityNote:"Fine droplets soften distant skylines while local streets remain clear."};case"moderate":return{intensity:"moderate",levelLabel:"Drizzle",conditionLabel:"Drizzle",summaryText:"Steady fine drizzle continuing for the next few hours with damp coastal breezes.",cloudSpeed:.56,mistVeilStrength:.42,dropCount:240,precipInPerHr:.05,precip24hIn:.4,humidityPct:91,dewPointDeltaF:-2,windSpeedMph:9,windGustMph:16,windBearingDeg:248,visibilityMiles:4.2,visibilityNote:"Persistent fine mist and drizzle softly veil horizons and harbor views."};case"severe":return{intensity:"severe",levelLabel:"Steady",conditionLabel:"Steady Drizzle",summaryText:"Thick misty drizzle blanketing the bay through evening with saturated cool air.",cloudSpeed:.72,mistVeilStrength:.58,dropCount:340,precipInPerHr:.09,precip24hIn:.7,humidityPct:95,dewPointDeltaF:-1,windSpeedMph:13,windGustMph:22,windBearingDeg:254,visibilityMiles:2.8,visibilityNote:"Dense misty drizzle lowers visibility across coastal roads and bridges."}}}function an(e){if(e<0||e>4.6)return 0;if(e<.9){let i=e/.9;return i*i*(3-2*i)}if(e<2)return 1;let t=(e-2)/2.6,o=1-t*t*(3-2*t);return Math.max(0,Math.min(1,o))}function si(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function fo(e,t,o,i=7331){let r=si(i),f=[];for(let d=0;d<e;d++){let g=r();f.push({x:r()*t,y:r()*o,length:11+g*18+r()*5,speedY:195+g*175+r()*45,driftX:20+g*28+r()*12,alpha:.14+g*.24,width:.5+g*.55,depth:g})}return f}function ln(e,t,o,i,r,f){let d=e.y,g=1+o*.35;if(e.x+=e.driftX*g*t,e.y+=e.speedY*g*t,e.depth>.58&&f.length>0)for(let $=0;$<f.length;$++){let H=f[$];if(d<=H.top&&e.y>=H.top&&e.x>=H.left+8&&e.x<=H.right-8){let N=e.x,b=H.top;return e.y=-e.length-e.x%40,{hitX:N,hitY:b}}}return e.y-e.length>r+10&&(e.y=-e.length-4,e.x=((e.x+i*.19)%i+i)%i),e.x>i+20&&(e.x-=i+30),null}var ui=`
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`,ci=`
  precision mediump float;
  varying vec2 v_uv;

  uniform vec2 u_res;
  uniform float u_time;
  uniform float u_cloudSpeed;
  uniform float u_mistVeil;
  uniform float u_shower;
  uniform vec3 u_zenith;
  uniform vec3 u_midSky;
  uniform vec3 u_horizon;
  uniform vec3 u_stratusLit;
  uniform vec3 u_stratusShade;
  uniform vec3 u_mistColor;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.84, 0.54, -0.54, 0.84);
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p = rot * p * 2.02 + vec2(9.1, 5.4);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_res.x / max(1.0, u_res.y);

    // Calm silver overcast vertical sky gradient
    vec3 sky = mix(u_horizon, u_midSky, smoothstep(0.0, 0.52, uv.y));
    sky = mix(sky, u_zenith, smoothstep(0.45, 1.0, uv.y));

    float t = u_time * (0.045 + u_cloudSpeed * 0.06);

    // High smooth nimbostratus blanket
    vec2 pUpper = vec2(uv.x * aspect * 1.15 - t * 0.65, uv.y * 2.35);
    float nUpper = fbm(pUpper);

    // Lower soft undulating drizzle clouds
    vec2 pLower = vec2(uv.x * aspect * 1.85 - t * 1.05, uv.y * 3.1 + nUpper * 0.3);
    float nLower = fbm(pLower);

    float upperBand = smoothstep(0.28, 0.92, uv.y);
    vec3 stratus = mix(u_stratusShade, u_stratusLit, smoothstep(0.25, 0.78, nUpper * 0.6 + nLower * 0.4));
    sky = mix(sky, stratus, upperBand * (0.58 + u_mistVeil * 0.24));

    // Faint diffuse bright silver break near top-center like damp daylight filtering through stratus
    float softDayGlow = exp(-length((uv - vec2(0.55, 0.82)) * vec2(aspect * 0.55, 1.35)) * 1.45);
    sky += u_stratusLit * softDayGlow * (0.12 - u_shower * 0.04);

    // Soft hanging misty drizzle veil softening the mid-to-lower horizon
    vec2 pVeil = vec2(uv.x * aspect * 2.2 - t * 0.45, uv.y * 1.4 + u_time * 0.03);
    float veilNoise = fbm(pVeil);
    float veilMask = smoothstep(0.75, 0.0, uv.y) * (0.35 + veilNoise * 0.65);
    sky = mix(sky, u_mistColor, veilMask * (u_mistVeil + u_shower * 0.16) * 0.56);

    // Subtle darkening during a passing drizzle shower
    sky *= 1.0 - u_shower * 0.07;

    // Micro-dither to prevent 8-bit banding
    float dither = (hash(gl_FragCoord.xy) - 0.5) / 255.0;
    gl_FragColor = vec4(clamp(sky + dither, 0.0, 1.0), 1.0);
  }
`;function sn(e,t,o){let i=e.createShader(t);return i?(e.shaderSource(i,o),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(e.deleteShader(i),null)):null}function di(e){try{let t=e.getExtension("WEBGL_debug_renderer_info"),o=String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)).toLowerCase();return/swiftshader|llvmpipe|software|mesa|basic render/.test(o)}catch{return!1}}function bo({timeOfDay:e,intensity:t,uiVisible:o,manualShowerTrigger:i,onGpuDetected:r}){let f=z(null),d=z(null),g=z(e),$=z(t),H=z(o),N=z(-999),b=z([]),h=z([]),u=z([]);J(()=>{g.current=e},[e]),J(()=>{$.current=t;let n=Dt(t),a=typeof window<"u"?window.__WEATHERFX_VIEWPORT__.width:1280,c=typeof window<"u"?window.__WEATHERFX_VIEWPORT__.height:800;h.current=fo(n.dropCount,a,c,7331)},[t]),J(()=>{H.current=o},[o]),J(()=>{i>0&&(N.current=performance.now()/1e3)},[i]),J(()=>{let n=f.current,a=d.current;if(!n||!a)return;let c=a.getContext("2d");if(!c)return;let l=n.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),he=l?di(l):!0;r?.(!he);let y=null,Y={};if(l){let R=sn(l,l.VERTEX_SHADER,ui),D=sn(l,l.FRAGMENT_SHADER,ci);if(R&&D){let ee=l.createProgram();if(ee&&(l.attachShader(ee,R),l.attachShader(ee,D),l.linkProgram(ee),l.getProgramParameter(ee,l.LINK_STATUS))){y=ee,l.useProgram(y);let G=new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),K=l.createBuffer();l.bindBuffer(l.ARRAY_BUFFER,K),l.bufferData(l.ARRAY_BUFFER,G,l.STATIC_DRAW);let ie=l.getAttribLocation(y,"a_pos");l.enableVertexAttribArray(ie),l.vertexAttribPointer(ie,2,l.FLOAT,!1,0,0),Y={res:l.getUniformLocation(y,"u_res"),time:l.getUniformLocation(y,"u_time"),cloudSpeed:l.getUniformLocation(y,"u_cloudSpeed"),mistVeil:l.getUniformLocation(y,"u_mistVeil"),shower:l.getUniformLocation(y,"u_shower"),zenith:l.getUniformLocation(y,"u_zenith"),midSky:l.getUniformLocation(y,"u_midSky"),horizon:l.getUniformLocation(y,"u_horizon"),stratusLit:l.getUniformLocation(y,"u_stratusLit"),stratusShade:l.getUniformLocation(y,"u_stratusShade"),mistColor:l.getUniformLocation(y,"u_mistColor")}}}}let Se=window.__WEATHERFX_VIEWPORT__.width,ge=window.__WEATHERFX_VIEWPORT__.height,Fe=Math.min(window.devicePixelRatio||1,he?1:2),_=()=>{if(!H.current){b.current=[];return}let R=document.querySelectorAll('[data-rain-collider="true"]'),D=[];R.forEach(ee=>{let G=ee.getBoundingClientRect();G.width>40&&G.top>10&&G.top<ge-10&&D.push({left:G.left,right:G.right,top:G.top})}),b.current=D},fe=()=>{Se=window.__WEATHERFX_VIEWPORT__.width,ge=window.__WEATHERFX_VIEWPORT__.height,Fe=Math.min(window.devicePixelRatio||1,he?1:2);let R=he?.36:Math.min(window.devicePixelRatio||1,1.5);n.width=Math.max(240,Math.floor(Se*R)),n.height=Math.max(160,Math.floor(ge*R)),l&&l.viewport(0,0,n.width,n.height),a.width=Math.floor(Se*Fe),a.height=Math.floor(ge*Fe),c.setTransform(Fe,0,0,Fe,0,0);let D=Dt($.current);h.current=fo(D.dropCount,Se,ge,7331),_()};fe(),window.addEventListener("resize",fe),window.addEventListener("scroll",_,{passive:!0});let m=0,P=0,ye=0,ce=!1,de=performance.now()/1e3,ve=de,be=()=>{if(ce)return;let R=performance.now()/1e3,D=Math.min(.06,Math.max(.008,R-de));de=R;let ee=R-ve;m+=D,m>.65&&(m=0,_());let G=po(g.current),K=Dt($.current),ie=an(R-N.current);l&&y&&(l.uniform2f(Y.res,n.width,n.height),l.uniform1f(Y.time,ee),l.uniform1f(Y.cloudSpeed,K.cloudSpeed),l.uniform1f(Y.mistVeil,K.mistVeilStrength),l.uniform1f(Y.shower,ie),l.uniform3fv(Y.zenith,G.zenith),l.uniform3fv(Y.midSky,G.midSky),l.uniform3fv(Y.horizon,G.horizon),l.uniform3fv(Y.stratusLit,G.stratusLit),l.uniform3fv(Y.stratusShade,G.stratusShade),l.uniform3fv(Y.mistColor,G.mistVeil),l.drawArrays(l.TRIANGLES,0,6)),c.clearRect(0,0,Se,ge);let[I,v,S]=G.dropRgb,pe=h.current,oe=u.current,C=H.current?b.current:[];c.lineCap="round";let me=Math.sin(ee*.7)*.12;for(let ne=0;ne<pe.length;ne++){let F=pe[ne],p=ln(F,D,ie,Se,ge,C);if(p&&oe.length<38)for(let E=0;E<2;E++){let k=E===0?-1:1;oe.push({x:p.hitX+k*1.5,y:p.hitY-.5,vx:k*(14+(ne+E*7)%18),vy:-(22+(ne*3+E*11)%24),radius:.75+E%2*.35,life:0,maxLife:.24+ne%4*.04})}let q=(F.driftX/Math.max(1,F.speedY)+me*.25)*F.length,re=Math.min(.46,F.alpha*(1+ie*.35));c.strokeStyle=`rgba(${I}, ${v}, ${S}, ${re.toFixed(3)})`,c.lineWidth=F.width,c.beginPath(),c.moveTo(F.x,F.y),c.lineTo(F.x-q,F.y-F.length),c.stroke()}for(let ne=oe.length-1;ne>=0;ne--){let F=oe[ne];if(F.life+=D,F.life>=F.maxLife){oe.splice(ne,1);continue}F.x+=F.vx*D,F.y+=F.vy*D,F.vy+=210*D;let p=1-F.life/F.maxLife;c.fillStyle=`rgba(${I}, ${v}, ${S}, ${(p*.42).toFixed(3)})`,c.beginPath(),c.arc(F.x,F.y,F.radius,0,Math.PI*2),c.fill()}he?ye=window.setTimeout(()=>{P=window.requestAnimationFrame(be)},46):P=window.requestAnimationFrame(be)};return P=window.requestAnimationFrame(be),()=>{ce=!0,window.removeEventListener("resize",fe),window.removeEventListener("scroll",_),window.cancelAnimationFrame(P),window.clearTimeout(ye)}},[r]);let ue=po(e);return we.createElement("div",{className:"fixed inset-0 z-0 overflow-hidden pointer-events-none",style:{background:ue.fallbackGradient},"aria-hidden":"true"},we.createElement("canvas",{ref:f,className:"absolute inset-0 w-full h-full block"}),we.createElement("canvas",{ref:d,className:"absolute inset-0 w-full h-full block"}))}function yo(e){switch(e){case"day":return{zenith:[.16,.21,.27],midSky:[.24,.3,.37],horizon:[.35,.41,.48],cloudLight:[.46,.52,.59],cloudDark:[.14,.18,.24],curtainColor:[.44,.51,.59],streakRgb:[218,234,248],sprayRgb:[195,214,232],fallbackGradient:"linear-gradient(180deg, #293645 0%, #3D4D5E 55%, #59697A 100%)"};case"dusk":return{zenith:[.09,.11,.17],midSky:[.17,.19,.27],horizon:[.28,.27,.34],cloudLight:[.35,.34,.43],cloudDark:[.08,.095,.15],curtainColor:[.32,.33,.42],streakRgb:[208,222,240],sprayRgb:[176,188,210],fallbackGradient:"linear-gradient(180deg, #171C2B 0%, #2B3045 55%, #474557 100%)"};case"night":return{zenith:[.03,.05,.085],midSky:[.06,.095,.15],horizon:[.11,.16,.23],cloudLight:[.18,.24,.33],cloudDark:[.025,.04,.075],curtainColor:[.16,.22,.3],streakRgb:[188,212,238],sprayRgb:[148,174,204],fallbackGradient:"linear-gradient(180deg, #080D16 0%, #0F1826 55%, #1C293B 100%)"}}}function Gt(e){switch(e){case"light":return{intensity:"light",levelLabel:"Steady",conditionLabel:"Steady Rain",summaryText:"Steady Pacific rain bands moving onshore with wet roadways and low cloud ceilings.",cloudSpeed:.72,curtainStrength:.36,streakCount:250,precipInPerHr:.35,precip24hIn:1.8,windSpeedMph:14,windGustMph:24,windBearingDeg:198,visibilityMiles:3.5,visibilityNote:"Steady rainfall dims mountain ridges and coastal bridges.",humidityPct:92,pressureInHg:29.72};case"moderate":return{intensity:"moderate",levelLabel:"Heavy",conditionLabel:"Heavy Rain",summaryText:"Heavy rain continuing through the evening with gusty southerly winds and ponding on roads.",cloudSpeed:.98,curtainStrength:.56,streakCount:390,precipInPerHr:.78,precip24hIn:3.2,windSpeedMph:20,windGustMph:34,windBearingDeg:205,visibilityMiles:1.8,visibilityNote:"Thick rain sheets noticeably limit visibility across bridges and highways.",humidityPct:96,pressureInHg:29.58};case"severe":return{intensity:"severe",levelLabel:"Downpour",conditionLabel:"Downpour",summaryText:"Torrential atmospheric river downpour bringing rapid runoff and low visibility through midnight.",cloudSpeed:1.32,curtainStrength:.78,streakCount:540,precipInPerHr:1.45,precip24hIn:4.9,windSpeedMph:28,windGustMph:46,windBearingDeg:212,visibilityMiles:.8,visibilityNote:"Blinding sheets of rain and road spray sharply cut forward visibility.",humidityPct:99,pressureInHg:29.41}}}function un(e){if(e<0||e>4.5)return 0;if(e<.65){let i=e/.65;return i*i*(3-2*i)}if(e<1.85)return 1;let t=(e-1.85)/2.65,o=1-t*t*(3-2*t);return Math.max(0,Math.min(1,o))}function mi(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function wo(e,t,o,i=8421){let r=mi(i),f=[];for(let d=0;d<e;d++){let g=r(),$=g<.48?0:g<.82?1:2,H=$===0?640+r()*220:$===1?940+r()*260:1280+r()*320,N=$===0?28+r()*16:$===1?44+r()*22:62+r()*28,b=$===0?110+r()*45:$===1?165+r()*60:230+r()*85,h=$===0?.85:$===1?1.25:1.75,u=$===0?.16+r()*.12:$===1?.28+r()*.16:.42+r()*.22;f.push({x:r()*(t+160)-80,y:r()*o,length:N,speedY:H,slantX:b,width:h,alpha:u,layer:$})}return f}function cn(e,t,o,i,r,f){let d=e.y,g=1+o*.34,$=1+o*.72;if(e.x+=e.slantX*$*t,e.y+=e.speedY*g*t,e.layer>=1&&f.length>0)for(let H=0;H<f.length;H++){let N=f[H];if(d<=N.top&&e.y>=N.top&&e.x>=N.left+8&&e.x<=N.right-8){let b=e.x,h=N.top;return e.y=-e.length-Math.abs(b)%70,e.x=((e.x-i*.13)%(i+120)+(i+120))%(i+120)-60,{hitX:b,hitY:h,layer:e.layer}}}return e.y-e.length>r+20&&(e.y=-e.length-10,e.x=((e.x-i*.17)%(i+160)+(i+160))%(i+160)-80),e.x>i+100&&(e.x-=i+180),null}var hi=`
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`,gi=`
  precision mediump float;
  varying vec2 v_uv;

  uniform vec2 u_res;
  uniform float u_time;
  uniform float u_cloudSpeed;
  uniform float u_curtainStrength;
  uniform float u_squall;
  uniform vec3 u_zenith;
  uniform vec3 u_midSky;
  uniform vec3 u_horizon;
  uniform vec3 u_cloudLight;
  uniform vec3 u_cloudDark;
  uniform vec3 u_curtainColor;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.82, 0.57, -0.57, 0.82);
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p = rot * p * 2.03 + vec2(11.3, 6.8);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_res.x / max(1.0, u_res.y);

    // Saturated graphite-slate rain sky gradient
    vec3 sky = mix(u_horizon, u_midSky, smoothstep(0.0, 0.5, uv.y));
    sky = mix(sky, u_zenith, smoothstep(0.42, 1.0, uv.y));

    float t = u_time * (0.065 + u_cloudSpeed * 0.085);

    // Dense rolling upper nimbostratus rain deck
    vec2 pDeck = vec2(uv.x * aspect * 1.35 - t * 0.9, uv.y * 2.4);
    float deck = fbm(pDeck);

    // Darker rain-laden lower cloud bellies
    vec2 pLow = vec2(uv.x * aspect * 2.1 - t * 1.45, uv.y * 3.2 + deck * 0.35);
    float lowCloud = fbm(pLow);

    float upperMask = smoothstep(0.24, 0.95, uv.y);
    vec3 nimbostratus = mix(u_cloudDark, u_cloudLight, smoothstep(0.26, 0.78, deck * 0.55 + lowCloud * 0.45));
    sky = mix(sky, nimbostratus, upperMask * (0.68 + u_curtainStrength * 0.2));

    // Sweeping distant diagonal rain squall curtains descending from cloud base
    float shearX = uv.x * aspect * 2.8 + uv.y * 0.85 - t * 1.7;
    float curtainA = fbm(vec2(shearX, uv.y * 0.65 + u_time * 0.14));
    float curtainB = fbm(vec2(shearX * 1.7 + 3.4, uv.y * 0.9 + u_time * 0.22));
    float curtain = smoothstep(0.32, 0.78, curtainA * 0.6 + curtainB * 0.4);
    float curtainMask = smoothstep(0.92, 0.05, uv.y);

    sky = mix(sky, u_curtainColor, curtain * curtainMask * (u_curtainStrength + u_squall * 0.22) * 0.5);

    // Darken slightly as a dense squall wall passes
    sky *= 1.0 - u_squall * 0.12;

    // Subtle lower mist spray near the bottom edge
    float sprayMask = smoothstep(0.22, 0.0, uv.y);
    sky = mix(sky, u_curtainColor * 1.08, sprayMask * (0.16 + u_curtainStrength * 0.14 + u_squall * 0.12));

    // Micro-dither to prevent banding
    float dither = (hash(gl_FragCoord.xy) - 0.5) / 255.0;
    gl_FragColor = vec4(clamp(sky + dither, 0.0, 1.0), 1.0);
  }
`;function dn(e,t,o){let i=e.createShader(t);return i?(e.shaderSource(i,o),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(e.deleteShader(i),null)):null}function pi(e){try{let t=e.getExtension("WEBGL_debug_renderer_info"),o=String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)).toLowerCase();return/swiftshader|llvmpipe|software|mesa|basic render/.test(o)}catch{return!1}}function vo({timeOfDay:e,intensity:t,uiVisible:o,manualSquallTrigger:i,onGpuDetected:r}){let f=z(null),d=z(null),g=z(e),$=z(t),H=z(o),N=z(-999),b=z([]),h=z([]),u=z([]);J(()=>{g.current=e},[e]),J(()=>{$.current=t;let n=Gt(t),a=typeof window<"u"?window.__WEATHERFX_VIEWPORT__.width:1280,c=typeof window<"u"?window.__WEATHERFX_VIEWPORT__.height:800;h.current=wo(n.streakCount,a,c,8421)},[t]),J(()=>{H.current=o},[o]),J(()=>{i>0&&(N.current=performance.now()/1e3)},[i]),J(()=>{let n=f.current,a=d.current;if(!n||!a)return;let c=a.getContext("2d");if(!c)return;let l=n.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),he=l?pi(l):!0;r?.(!he);let y=null,Y={};if(l){let R=dn(l,l.VERTEX_SHADER,hi),D=dn(l,l.FRAGMENT_SHADER,gi);if(R&&D){let ee=l.createProgram();if(ee&&(l.attachShader(ee,R),l.attachShader(ee,D),l.linkProgram(ee),l.getProgramParameter(ee,l.LINK_STATUS))){y=ee,l.useProgram(y);let G=new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),K=l.createBuffer();l.bindBuffer(l.ARRAY_BUFFER,K),l.bufferData(l.ARRAY_BUFFER,G,l.STATIC_DRAW);let ie=l.getAttribLocation(y,"a_pos");l.enableVertexAttribArray(ie),l.vertexAttribPointer(ie,2,l.FLOAT,!1,0,0),Y={res:l.getUniformLocation(y,"u_res"),time:l.getUniformLocation(y,"u_time"),cloudSpeed:l.getUniformLocation(y,"u_cloudSpeed"),curtainStrength:l.getUniformLocation(y,"u_curtainStrength"),squall:l.getUniformLocation(y,"u_squall"),zenith:l.getUniformLocation(y,"u_zenith"),midSky:l.getUniformLocation(y,"u_midSky"),horizon:l.getUniformLocation(y,"u_horizon"),cloudLight:l.getUniformLocation(y,"u_cloudLight"),cloudDark:l.getUniformLocation(y,"u_cloudDark"),curtainColor:l.getUniformLocation(y,"u_curtainColor")}}}}let Se=window.__WEATHERFX_VIEWPORT__.width,ge=window.__WEATHERFX_VIEWPORT__.height,Fe=Math.min(window.devicePixelRatio||1,he?1:2),_=()=>{if(!H.current){b.current=[];return}let R=document.querySelectorAll('[data-rain-collider="true"]'),D=[];R.forEach(ee=>{let G=ee.getBoundingClientRect();G.width>40&&G.top>10&&G.top<ge-10&&D.push({left:G.left,right:G.right,top:G.top})}),b.current=D},fe=()=>{Se=window.__WEATHERFX_VIEWPORT__.width,ge=window.__WEATHERFX_VIEWPORT__.height,Fe=Math.min(window.devicePixelRatio||1,he?1:2);let R=he?.36:Math.min(window.devicePixelRatio||1,1.5);n.width=Math.max(240,Math.floor(Se*R)),n.height=Math.max(160,Math.floor(ge*R)),l&&l.viewport(0,0,n.width,n.height),a.width=Math.floor(Se*Fe),a.height=Math.floor(ge*Fe),c.setTransform(Fe,0,0,Fe,0,0);let D=Gt($.current);h.current=wo(D.streakCount,Se,ge,8421),_()};fe(),window.addEventListener("resize",fe),window.addEventListener("scroll",_,{passive:!0});let m=0,P=0,ye=0,ce=!1,de=performance.now()/1e3,ve=de,be=()=>{if(ce)return;let R=performance.now()/1e3,D=Math.min(.055,Math.max(.008,R-de));de=R;let ee=R-ve;m+=D,m>.65&&(m=0,_());let G=yo(g.current),K=Gt($.current),ie=un(R-N.current);l&&y&&(l.uniform2f(Y.res,n.width,n.height),l.uniform1f(Y.time,ee),l.uniform1f(Y.cloudSpeed,K.cloudSpeed),l.uniform1f(Y.curtainStrength,K.curtainStrength),l.uniform1f(Y.squall,ie),l.uniform3fv(Y.zenith,G.zenith),l.uniform3fv(Y.midSky,G.midSky),l.uniform3fv(Y.horizon,G.horizon),l.uniform3fv(Y.cloudLight,G.cloudLight),l.uniform3fv(Y.cloudDark,G.cloudDark),l.uniform3fv(Y.curtainColor,G.curtainColor),l.drawArrays(l.TRIANGLES,0,6)),c.clearRect(0,0,Se,ge);let[I,v,S]=G.streakRgb,[pe,oe,C]=G.sprayRgb,me=h.current,ne=u.current,F=H.current?b.current:[];c.lineCap="round";let p=Math.sin(ee*.9)*.08+ie*.24;for(let k=0;k<me.length;k++){let L=me[k],W=cn(L,D,ie,Se,ge,F);if(W&&ne.length<95){let O=W.layer===2?3:2;for(let Z=0;Z<O;Z++){let j=(Z-(O-1)*.5)*48+((k+Z*13)%24-12);ne.push({x:W.hitX,y:W.hitY-.5,vx:j,vy:-(48+(k*7+Z*19)%58),radius:W.layer===2?1.3:.95,life:0,maxLife:.28+k%4*.045})}}let T=L.slantX/Math.max(1,L.speedY)+p*.28,B=L.length*(1+ie*.28),te=T*B,A=L.x-te,s=L.y-B,x=Math.min(.68,L.alpha*(.9+ie*.28)),M=c.createLinearGradient(A,s,L.x,L.y);M.addColorStop(0,`rgba(${I}, ${v}, ${S}, 0)`),M.addColorStop(.55,`rgba(${I}, ${v}, ${S}, ${(x*.45).toFixed(3)})`),M.addColorStop(1,`rgba(${I}, ${v}, ${S}, ${x.toFixed(3)})`),c.strokeStyle=M,c.lineWidth=L.width,c.beginPath(),c.moveTo(A,s),c.lineTo(L.x,L.y),c.stroke()}for(let k=ne.length-1;k>=0;k--){let L=ne[k];if(L.life+=D,L.life>=L.maxLife){ne.splice(k,1);continue}L.x+=L.vx*D,L.y+=L.vy*D,L.vy+=380*D;let W=1-L.life/L.maxLife;c.fillStyle=`rgba(${I}, ${v}, ${S}, ${(W*.62).toFixed(3)})`,c.beginPath(),c.arc(L.x,L.y,L.radius*(.65+W*.35),0,Math.PI*2),c.fill()}let q=ge*.16,re=c.createLinearGradient(0,ge-q,0,ge),E=.08+K.curtainStrength*.1+ie*.09;re.addColorStop(0,`rgba(${pe}, ${oe}, ${C}, 0)`),re.addColorStop(1,`rgba(${pe}, ${oe}, ${C}, ${E.toFixed(3)})`),c.fillStyle=re,c.fillRect(0,ge-q,Se,q),he?ye=window.setTimeout(()=>{P=window.requestAnimationFrame(be)},46):P=window.requestAnimationFrame(be)};return P=window.requestAnimationFrame(be),()=>{ce=!0,window.removeEventListener("resize",fe),window.removeEventListener("scroll",_),window.cancelAnimationFrame(P),window.clearTimeout(ye)}},[r]);let ue=yo(e);return we.createElement("div",{className:"fixed inset-0 z-0 overflow-hidden pointer-events-none",style:{background:ue.fallbackGradient},"aria-hidden":"true"},we.createElement("canvas",{ref:f,className:"absolute inset-0 w-full h-full block"}),we.createElement("canvas",{ref:d,className:"absolute inset-0 w-full h-full block"}))}function fi(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function mn(e,t=4.4){if(e<0||e>t)return 0;let o=t*.16,i=t*.42;if(e<o){let d=e/o;return d*d*(3-2*d)}if(e<i)return 1;let r=(e-i)/Math.max(.01,t-i),f=1-r*r*(3-2*r);return Math.max(0,Math.min(1,f))}function So(e,t,o,i=4099){let r=fi(i),f=[];for(let d=0;d<e.rainCount;d++){let g=r(),$=e.rainSpeed*(.65+g*.65);f.push({kind:"rain",x:r()*(t+240)-120,y:r()*o,vx:e.rainSlant*(.7+g*.6),vy:$,size:e.rainWidth*(.65+g*.6),length:(18+g*36)*Math.max(.7,e.rainSpeed/760),alpha:.15+g*.36,phase:r()*Math.PI*2,layer:g})}for(let d=0;d<e.snowCount;d++){let g=r();f.push({kind:"snow",x:r()*(t+160)-80,y:r()*o,vx:e.snowWindX*(.65+g*.75),vy:e.snowSpeedY*(.55+g*.85),size:e.snowSize*(.45+g*.95),length:0,alpha:.25+g*.62,phase:r()*Math.PI*2,layer:g})}for(let d=0;d<e.hailCount;d++){let g=r(),$=.42+g*g*.92;f.push({kind:"hail",x:r()*(t+180)-90,y:r()*o,vx:e.rainSlant*.88*(.76+g*.48),vy:940+g*640,size:e.hailSize*$,length:14+g*24,alpha:.22+g*.48,phase:r()*Math.PI*2,layer:g})}for(let d=0;d<e.sleetCount;d++){let g=r();f.push({kind:"sleet",x:r()*(t+160)-80,y:r()*o,vx:e.rainSlant*(.7+g*.55),vy:540+g*380,size:1.5+g*1.4,length:11+g*12,alpha:.36+g*.42,phase:r()*Math.PI*2,layer:g})}for(let d=0;d<e.frostSparkleCount;d++){let g=r();f.push({kind:"frost",x:r()*t,y:r()*o,vx:8+r()*18,vy:4+r()*14,size:1.1+g*1.9,length:0,alpha:.22+g*.52,phase:r()*Math.PI*2,layer:g})}for(let d=0;d<e.windStreakCount;d++){let g=r();f.push({kind:"wind",x:r()*(t+320),y:r()*o,vx:380+g*520,vy:(r()-.5)*45,size:1.2+g*1.8,length:110+g*190,alpha:.1+g*.18,phase:r()*Math.PI*2,layer:g})}return f}function hn(e,t,o,i,r,f,d,g){let $=e.y,H=1+i*.42;if(e.kind==="snow"){let N=Math.sin(o*(1.4+e.layer*1.6)+e.phase)*(24+e.layer*20);e.x+=(e.vx*(1+i*.85)+N)*t,e.y+=e.vy*H*t}else e.kind==="frost"?(e.x+=(e.vx+Math.sin(o*.8+e.phase)*10)*t,e.y+=(e.vy+Math.cos(o*.6+e.phase)*6)*t):e.kind==="wind"?(e.x+=e.vx*(1+i*.75)*t,e.y+=e.vy*t):(e.x+=e.vx*(1+i*.6)*t,e.y+=e.vy*H*t);if(g!=="none"&&g!=="snow-cap"&&d.length>0&&e.layer>.45&&(e.kind==="rain"||e.kind==="hail"||e.kind==="sleet"))for(let N=0;N<d.length;N++){let b=d[N];if($<=b.top&&e.y>=b.top&&e.x>=b.left+8&&e.x<=b.right-8){let h=e.x,u=b.top;return e.y=-e.length-12-Math.abs(h)%55,{hitX:h,hitY:u,isIce:e.kind==="hail"||e.kind==="sleet"||g==="ice-glaze"}}}return e.kind==="wind"?e.x-e.length>r+80&&(e.x=-40,e.y=((e.y+f*.27)%f+f)%f):(e.y-e.length>f+24&&(e.y=-e.length-12,e.x=((e.x+r*.17)%(r+180)+(r+180))%(r+180)-90),e.x>r+140?e.x-=r+240:e.x<-140&&(e.x+=r+240)),null}function Ge(e){return e==="light"?.65:e==="moderate"?1:1.45}var gn={"isolated-thunderstorm":{id:"isolated-thunderstorm",label:"Isolated T-Storm",city:"Denver",icon:"isolated-thunder",audioProfile:"thunder-isolated",levelLabels:["Distant","Isolated","Active"],intensityAriaLabel:"Cell intensity",effectLabel:"Distant Bolt",pureEffectLabel:"Bolt",effectIcon:"zap",effectButtonClass:"bg-sky-400/25 hover:bg-sky-400/35 border border-sky-200/35",rangeBarGradient:"linear-gradient(90deg, #60A5FA 0%, #93C5FD 55%, #FDE047 100%)",palettes:{day:{zenith:[.085,.13,.205],midSky:[.155,.21,.295],horizon:[.27,.335,.415],cloudLight:[.46,.53,.61],cloudDark:[.065,.095,.148],accentGlow:[.78,.88,1],particleRgb:[204,224,245],fallbackGradient:"linear-gradient(180deg, #162134 0%, #27364B 55%, #45556A 100%)",cardBg:"rgba(22, 33, 49, 0.54)",cardBgGpu:"rgba(22, 33, 49, 0.38)",cardBorder:"rgba(210, 228, 250, 0.20)",dockBg:"rgba(17, 26, 40, 0.84)",dockBgGpu:"rgba(17, 26, 40, 0.60)"},dusk:{zenith:[.08,.11,.21],midSky:[.19,.18,.31],horizon:[.42,.31,.34],cloudLight:[.56,.44,.48],cloudDark:[.08,.09,.16],accentGlow:[.84,.62,.52],particleRgb:[208,216,238],fallbackGradient:"linear-gradient(180deg, #141C36 0%, #302E4F 55%, #6B4F57 100%)",cardBg:"rgba(32, 28, 48, 0.56)",cardBgGpu:"rgba(32, 28, 48, 0.40)",cardBorder:"rgba(236, 220, 224, 0.18)",dockBg:"rgba(24, 21, 38, 0.85)",dockBgGpu:"rgba(24, 21, 38, 0.62)"},night:{zenith:[.03,.05,.105],midSky:[.068,.102,.18],horizon:[.125,.172,.265],cloudLight:[.22,.28,.4],cloudDark:[.03,.045,.088],accentGlow:[.58,.72,.96],particleRgb:[188,214,242],fallbackGradient:"linear-gradient(180deg, #080D1B 0%, #111A2E 55%, #202C44 100%)",cardBg:"rgba(14, 22, 38, 0.58)",cardBgGpu:"rgba(14, 22, 38, 0.42)",cardBorder:"rgba(204, 224, 248, 0.15)",dockBg:"rgba(11, 18, 32, 0.86)",dockBgGpu:"rgba(11, 18, 32, 0.64)"}},getVisualConfig:e=>{let t=Ge(e);return{cloudCoverage:Math.min(.92,.66+t*.18),cloudSpeed:.62*t,cloudDarkness:.62+t*.16,sunStrength:0,sunPos:[.82,.76],rainbowStrength:0,cycloneSwirl:0,frostGlow:0,snowDriftFog:0,rainCount:Math.round(110*t),rainSpeed:760,rainSlant:95,rainWidth:1.05,snowCount:0,snowSize:0,snowSpeedY:0,snowWindX:0,hailCount:0,hailSize:0,sleetCount:0,frostSparkleCount:0,windStreakCount:0,lightningMode:"isolated",lightningIntervalSec:e==="severe"?4.2:e==="moderate"?6.5:9.2,cardColliderMode:"rain-splash"}},getHeaderData:(e,t)=>({tempF:t==="day"?74:t==="dusk"?67:59,highF:79,lowF:55,conditionLabel:e==="light"?"Distant Storm":e==="moderate"?"Isolated Thunderstorm":"Active Storm Cell",summaryText:e==="severe"?"A localized Front Range thunderhead is producing brief downpours and occasional cloud-to-ground lightning.":"An isolated afternoon thunderhead is drifting east beneath darkened storm clouds with occasional lightning."}),getHourly:(e,t)=>{let o=t==="day"?74:t==="dusk"?67:59,i=e==="severe"?"55%":e==="moderate"?"40%":"30%";return[{time:"Now",icon:"isolated-thunder",tempF:o,badge:i,isNow:!0},{time:"3 PM",icon:"isolated-thunder",tempF:o+2,badge:i},{time:"4 PM",icon:"rain",tempF:o+1,badge:"35%"},{time:"5 PM",icon:"partly-cloudy",tempF:o-1},{time:"6 PM",icon:"partly-cloudy",tempF:o-3},{time:"7:36",icon:"sunset",tempF:o-5,isEvent:!0},{time:"8 PM",icon:"moon-cloudy",tempF:o-7},{time:"9 PM",icon:"moon",tempF:o-9},{time:"10 PM",icon:"moon",tempF:o-10},{time:"11 PM",icon:"moon",tempF:o-12}]},getDaily:()=>[{day:"Today",icon:"isolated-thunder",lowF:55,highF:79,precipChance:45,isToday:!0},{day:"Thu",icon:"partly-cloudy",lowF:54,highF:81},{day:"Fri",icon:"sun",lowF:56,highF:84},{day:"Sat",icon:"isolated-thunder",lowF:55,highF:80,precipChance:40},{day:"Sun",icon:"partly-cloudy",lowF:53,highF:78},{day:"Mon",icon:"sun",lowF:54,highF:82},{day:"Tue",icon:"sun",lowF:57,highF:85},{day:"Wed",icon:"partly-cloudy",lowF:56,highF:81},{day:"Thu",icon:"isolated-thunder",lowF:54,highF:77,precipChance:35},{day:"Fri",icon:"sun",lowF:53,highF:80}],getTelemetry:e=>{let t=e==="severe"?"0.28\u2033":e==="moderate"?"0.14\u2033":"0.06\u2033",o=e==="severe"?22:e==="moderate"?15:10,i=e==="severe"?36:e==="moderate"?25:17;return[{icon:"zap",title:"Isolated Cell",value:e==="severe"?"3.1 mi W":e==="moderate"?"5.8 mi W":"9.4 mi NW",subtitle:"Single storm cell nearby",detail:"Dry air surrounds the localized core; brief thunder rumbles remain sporadic.",testId:"extended-primary-readout"},{icon:"wind",title:"Wind",value:`${o} mph`,subtitle:"Outflow breeze",detail:"Localized gust front ahead of the passing cell.",isWindCompass:!0,windSpeedMph:o,windGustMph:i,windBearingDeg:285,windDirLabel:"285\xB0 WNW"},{icon:"droplets",title:"Precipitation",value:t,subtitle:"in last hour",detail:"Brief localized rain shaft beneath the anvil; clearing quickly behind it."},{icon:"eye",title:"Visibility",value:e==="severe"?"5.5 mi":"8.5 mi",subtitle:"Clear outside rain shaft",detail:"High mountain air remains crisp beyond the isolated shower core."}]}},rain:{id:"rain",label:"Rain",city:"Portland, ME",icon:"rain",audioProfile:"rain",levelLabels:["Light","Rain","Steady"],intensityAriaLabel:"Rain intensity",effectLabel:"Rain Shower",pureEffectLabel:"Shower",effectIcon:"rain",effectButtonClass:"bg-sky-300/20 hover:bg-sky-300/30 border border-sky-200/30",rangeBarGradient:"linear-gradient(90deg, #60A5FA 0%, #38BDF8 60%, #7DD3FC 100%)",palettes:{day:{zenith:[.22,.3,.4],midSky:[.33,.41,.5],horizon:[.47,.54,.62],cloudLight:[.68,.74,.8],cloudDark:[.24,.3,.38],accentGlow:[.74,.82,.9],particleRgb:[214,232,248],fallbackGradient:"linear-gradient(180deg, #384D66 0%, #546980 55%, #788A9E 100%)",cardBg:"rgba(42, 56, 74, 0.48)",cardBgGpu:"rgba(42, 56, 74, 0.32)",cardBorder:"rgba(224, 238, 255, 0.22)",dockBg:"rgba(32, 44, 60, 0.82)",dockBgGpu:"rgba(32, 44, 60, 0.58)"},dusk:{zenith:[.11,.16,.25],midSky:[.2,.25,.36],horizon:[.36,.38,.48],cloudLight:[.48,.5,.6],cloudDark:[.13,.16,.24],accentGlow:[.64,.68,.8],particleRgb:[204,222,242],fallbackGradient:"linear-gradient(180deg, #1C2940 0%, #33405C 55%, #5C617A 100%)",cardBg:"rgba(28, 38, 56, 0.52)",cardBgGpu:"rgba(28, 38, 56, 0.36)",cardBorder:"rgba(216, 232, 250, 0.18)",dockBg:"rgba(22, 30, 46, 0.84)",dockBgGpu:"rgba(22, 30, 46, 0.60)"},night:{zenith:[.04,.065,.12],midSky:[.08,.12,.19],horizon:[.13,.18,.26],cloudLight:[.22,.28,.38],cloudDark:[.045,.065,.11],accentGlow:[.45,.6,.82],particleRgb:[182,208,236],fallbackGradient:"linear-gradient(180deg, #0A111F 0%, #141F30 55%, #212E42 100%)",cardBg:"rgba(15, 24, 38, 0.58)",cardBgGpu:"rgba(15, 24, 38, 0.42)",cardBorder:"rgba(204, 224, 248, 0.15)",dockBg:"rgba(11, 18, 30, 0.86)",dockBgGpu:"rgba(11, 18, 30, 0.64)"}},getVisualConfig:e=>{let t=Ge(e);return{cloudCoverage:Math.min(.95,.72+t*.15),cloudSpeed:.48*t,cloudDarkness:.34+t*.16,sunStrength:0,sunPos:[.5,.8],rainbowStrength:0,cycloneSwirl:0,frostGlow:0,snowDriftFog:0,rainCount:Math.round(170*t),rainSpeed:760,rainSlant:82,rainWidth:1.15,snowCount:0,snowSize:0,snowSpeedY:0,snowWindX:0,hailCount:0,hailSize:0,sleetCount:0,frostSparkleCount:0,windStreakCount:0,lightningMode:"none",lightningIntervalSec:0,cardColliderMode:"rain-splash"}},getHeaderData:(e,t)=>({tempF:t==="day"?56:t==="dusk"?52:48,highF:59,lowF:46,conditionLabel:e==="light"?"Light Rain":e==="moderate"?"Rain":"Steady Rain",summaryText:e==="severe"?"Steady coastal rain continues through the afternoon with slick roads and reduced visibility.":"Moderate rain falling steadily from overcast skies along the Maine coast."}),getHourly:(e,t)=>{let o=t==="day"?56:t==="dusk"?52:48,i=e==="severe"?"95%":e==="moderate"?"85%":"70%";return[{time:"Now",icon:"rain",tempF:o,badge:i,isNow:!0},{time:"2 PM",icon:"rain",tempF:o+1,badge:i},{time:"3 PM",icon:"rain",tempF:o+1,badge:"80%"},{time:"4 PM",icon:"rain",tempF:o,badge:"75%"},{time:"5 PM",icon:"drizzle",tempF:o-1,badge:"60%"},{time:"6:14",icon:"sunset",tempF:o-2,isEvent:!0},{time:"7 PM",icon:"drizzle",tempF:o-3,badge:"45%"},{time:"8 PM",icon:"cloudy",tempF:o-4},{time:"9 PM",icon:"cloudy",tempF:o-5},{time:"10 PM",icon:"moon-cloudy",tempF:o-6}]},getDaily:()=>[{day:"Today",icon:"rain",lowF:46,highF:59,precipChance:90,isToday:!0},{day:"Thu",icon:"drizzle",lowF:45,highF:58,precipChance:60},{day:"Fri",icon:"partly-cloudy",lowF:44,highF:62},{day:"Sat",icon:"sun",lowF:47,highF:66},{day:"Sun",icon:"partly-cloudy",lowF:48,highF:64},{day:"Mon",icon:"rain",lowF:46,highF:57,precipChance:80},{day:"Tue",icon:"rain",lowF:45,highF:55,precipChance:75},{day:"Wed",icon:"cloudy",lowF:44,highF:59},{day:"Thu",icon:"partly-cloudy",lowF:46,highF:63},{day:"Fri",icon:"sun",lowF:48,highF:65}],getTelemetry:e=>{let t=e==="severe"?"0.32\u2033":e==="moderate"?"0.18\u2033":"0.09\u2033",o=e==="severe"?18:e==="moderate"?13:9,i=e==="severe"?27:e==="moderate"?20:14;return[{icon:"droplets",title:"Precipitation",value:t,subtitle:"in last hour",detail:"0.85\u2033 expected in the next 6 hours as the coastal front moves ashore.",testId:"extended-primary-readout"},{icon:"wind",title:"Wind",value:`${o} mph`,subtitle:"Onshore breeze",detail:"Steady southeasterly Atlantic breeze pushing rain bands inland.",isWindCompass:!0,windSpeedMph:o,windGustMph:i,windBearingDeg:145,windDirLabel:"145\xB0 SE"},{icon:"droplets",title:"Humidity",value:e==="severe"?"94%":"89%",subtitle:"The dew point is 53\xB0",detail:"Saturated maritime air mass keeps pavements glistening all afternoon."},{icon:"eye",title:"Visibility",value:e==="severe"?"3.5 mi":"5.5 mi",subtitle:"Lightly reduced by rain",detail:"Harbor mist blends with steady rain across Casco Bay."}]}},"sun-showers":{id:"sun-showers",label:"Sun Showers",city:"Honolulu",icon:"sun-showers",audioProfile:"sun-showers",levelLabels:["Light","Sun Showers","Passing"],intensityAriaLabel:"Sun shower intensity",effectLabel:"Rainbow Burst",pureEffectLabel:"Rainbow",effectIcon:"sun",effectButtonClass:"bg-amber-300/25 hover:bg-amber-300/35 border border-amber-200/40",rangeBarGradient:"linear-gradient(90deg, #38BDF8 0%, #FACC15 55%, #FB923C 100%)",palettes:{day:{zenith:[.16,.48,.8],midSky:[.3,.62,.88],horizon:[.62,.8,.92],cloudLight:[.98,.97,.93],cloudDark:[.46,.58,.72],accentGlow:[1,.94,.74],particleRgb:[248,244,220],fallbackGradient:"linear-gradient(180deg, #297ACC 0%, #4D9EE0 55%, #9ECCEB 100%)",cardBg:"rgba(34, 96, 152, 0.44)",cardBgGpu:"rgba(34, 96, 152, 0.28)",cardBorder:"rgba(255, 250, 232, 0.28)",dockBg:"rgba(24, 72, 118, 0.80)",dockBgGpu:"rgba(24, 72, 118, 0.56)"},dusk:{zenith:[.16,.28,.54],midSky:[.44,.42,.58],horizon:[.88,.58,.42],cloudLight:[.98,.76,.58],cloudDark:[.28,.26,.4],accentGlow:[1,.74,.44],particleRgb:[255,236,206],fallbackGradient:"linear-gradient(180deg, #29478A 0%, #706B94 55%, #E0946B 100%)",cardBg:"rgba(70, 52, 76, 0.48)",cardBgGpu:"rgba(70, 52, 76, 0.34)",cardBorder:"rgba(255, 236, 214, 0.24)",dockBg:"rgba(54, 38, 60, 0.82)",dockBgGpu:"rgba(54, 38, 60, 0.58)"},night:{zenith:[.04,.1,.22],midSky:[.09,.18,.34],horizon:[.16,.27,.44],cloudLight:[.36,.46,.62],cloudDark:[.06,.1,.19],accentGlow:[.68,.84,1],particleRgb:[210,232,255],fallbackGradient:"linear-gradient(180deg, #0A1A38 0%, #172E57 55%, #294570 100%)",cardBg:"rgba(18, 34, 60, 0.56)",cardBgGpu:"rgba(18, 34, 60, 0.40)",cardBorder:"rgba(216, 236, 255, 0.18)",dockBg:"rgba(13, 26, 48, 0.85)",dockBgGpu:"rgba(13, 26, 48, 0.62)"}},getVisualConfig:(e,t)=>{let o=Ge(e);return{cloudCoverage:Math.min(.62,.34+o*.15),cloudSpeed:.58*o,cloudDarkness:.14+o*.08,sunStrength:t==="night"?0:t==="dusk"?.62:.85,sunPos:[.78,t==="dusk"?.26:.78],rainbowStrength:t==="night"?0:t==="dusk"?.55:.9,cycloneSwirl:0,frostGlow:0,snowDriftFog:0,rainCount:Math.round(115*o),rainSpeed:640,rainSlant:68,rainWidth:1,snowCount:0,snowSize:0,snowSpeedY:0,snowWindX:0,hailCount:0,hailSize:0,sleetCount:0,frostSparkleCount:0,windStreakCount:0,lightningMode:"none",lightningIntervalSec:0,cardColliderMode:"rain-splash"}},getHeaderData:(e,t)=>({tempF:t==="day"?81:t==="dusk"?77:72,highF:84,lowF:71,conditionLabel:e==="light"?"Light Sun Showers":e==="moderate"?"Sun Showers":"Passing Sun Showers",summaryText:"Warm trade-wind mist showers are drifting off the Ko\u02BBolau ridges through bright Pacific sunshine with vivid rainbows."}),getHourly:(e,t)=>{let o=t==="day"?81:t==="dusk"?77:72,i=e==="severe"?"50%":e==="moderate"?"35%":"25%";return[{time:"Now",icon:"sun-showers",tempF:o,badge:i,isNow:!0},{time:"2 PM",icon:"sun-showers",tempF:o+1,badge:i},{time:"3 PM",icon:"partly-cloudy",tempF:o+2},{time:"4 PM",icon:"sun-showers",tempF:o+1,badge:"30%"},{time:"5 PM",icon:"sun",tempF:o},{time:"6:38",icon:"sunset",tempF:o-2,isEvent:!0},{time:"7 PM",icon:"moon-cloudy",tempF:o-4},{time:"8 PM",icon:"moon",tempF:o-5},{time:"9 PM",icon:"moon",tempF:o-6},{time:"10 PM",icon:"moon",tempF:o-7}]},getDaily:()=>[{day:"Today",icon:"sun-showers",lowF:71,highF:84,precipChance:40,isToday:!0},{day:"Thu",icon:"sun-showers",lowF:72,highF:84,precipChance:35},{day:"Fri",icon:"partly-cloudy",lowF:71,highF:85},{day:"Sat",icon:"sun",lowF:72,highF:86},{day:"Sun",icon:"sun-showers",lowF:71,highF:84,precipChance:30},{day:"Mon",icon:"partly-cloudy",lowF:72,highF:85},{day:"Tue",icon:"sun",lowF:73,highF:86},{day:"Wed",icon:"sun-showers",lowF:72,highF:83,precipChance:45},{day:"Thu",icon:"partly-cloudy",lowF:71,highF:84},{day:"Fri",icon:"sun",lowF:72,highF:85}],getTelemetry:e=>{let t=e==="severe"?19:e==="moderate"?14:10,o=e==="severe"?27:e==="moderate"?21:15;return[{icon:"sun",title:"UV & Rainbow",value:"High \xB7 7",subtitle:"Bright sun through mist",detail:"Low-angle sun beams refract through trade-wind showers, forming crisp double arcs.",testId:"extended-primary-readout",meterPct:68,meterGradient:"linear-gradient(90deg, #38BDF8 0%, #4ADE80 35%, #FACC15 70%, #F97316 100%)"},{icon:"wind",title:"Trade Winds",value:`${t} mph`,subtitle:"Steady ENE breeze",detail:"Warm Pacific trade winds carry brief passing showers across Waikiki.",isWindCompass:!0,windSpeedMph:t,windGustMph:o,windBearingDeg:65,windDirLabel:"65\xB0 ENE"},{icon:"droplets",title:"Precipitation",value:e==="severe"?"0.09\u2033":"0.04\u2033",subtitle:"Passing mist shower",detail:"Light warm raindrops evaporate rapidly on sun-warmed pavement."},{icon:"eye",title:"Visibility",value:"9.5 mi",subtitle:"Clear across O\u02BBahu",detail:"Crisp ocean horizon with shimmering sunlit rain curtains over the ridges."}]}},"scattered-thunderstorm":{id:"scattered-thunderstorm",label:"Scattered T-Storm",city:"Orlando",icon:"thunderstorm",audioProfile:"thunder-scattered",levelLabels:["Widely","Scattered","Numerous"],intensityAriaLabel:"Storm coverage",effectLabel:"Lightning Flash",pureEffectLabel:"Flash",effectIcon:"zap",effectButtonClass:"bg-indigo-400/25 hover:bg-indigo-400/35 border border-indigo-200/35",rangeBarGradient:"linear-gradient(90deg, #60A5FA 0%, #818CF8 55%, #FDE047 100%)",palettes:{day:{zenith:[.13,.21,.34],midSky:[.22,.31,.44],horizon:[.4,.48,.57],cloudLight:[.72,.77,.84],cloudDark:[.13,.17,.26],accentGlow:[.92,.88,.76],particleRgb:[212,232,250],fallbackGradient:"linear-gradient(180deg, #213657 0%, #384F70 55%, #667A91 100%)",cardBg:"rgba(28, 42, 64, 0.52)",cardBgGpu:"rgba(28, 42, 64, 0.36)",cardBorder:"rgba(220, 236, 255, 0.21)",dockBg:"rgba(20, 32, 50, 0.84)",dockBgGpu:"rgba(20, 32, 50, 0.60)"},dusk:{zenith:[.08,.11,.23],midSky:[.2,.18,.34],horizon:[.46,.33,.38],cloudLight:[.64,.48,.56],cloudDark:[.09,.1,.19],accentGlow:[.92,.6,.52],particleRgb:[206,218,240],fallbackGradient:"linear-gradient(180deg, #141C3B 0%, #332E57 55%, #755461 100%)",cardBg:"rgba(34, 28, 52, 0.55)",cardBgGpu:"rgba(34, 28, 52, 0.38)",cardBorder:"rgba(238, 224, 245, 0.18)",dockBg:"rgba(26, 22, 42, 0.85)",dockBgGpu:"rgba(26, 22, 42, 0.62)"},night:{zenith:[.025,.045,.105],midSky:[.06,.095,.18],horizon:[.115,.165,.265],cloudLight:[.21,.27,.4],cloudDark:[.028,.042,.085],accentGlow:[.56,.72,.96],particleRgb:[184,212,242],fallbackGradient:"linear-gradient(180deg, #060B1B 0%, #0F182E 55%, #1D2A44 100%)",cardBg:"rgba(12, 20, 36, 0.60)",cardBgGpu:"rgba(12, 20, 36, 0.44)",cardBorder:"rgba(200, 222, 250, 0.15)",dockBg:"rgba(9, 16, 30, 0.88)",dockBgGpu:"rgba(9, 16, 30, 0.66)"}},getVisualConfig:(e,t)=>{let o=Ge(e);return{cloudCoverage:Math.min(.92,.64+o*.18),cloudSpeed:.72*o,cloudDarkness:.54+o*.18,sunStrength:t==="night"?0:t==="dusk"?.22:.25,sunPos:[.76,t==="dusk"?.24:.74],rainbowStrength:0,cycloneSwirl:0,frostGlow:0,snowDriftFog:0,rainCount:Math.round(165*o),rainSpeed:840,rainSlant:115,rainWidth:1.2,snowCount:0,snowSize:0,snowSpeedY:0,snowWindX:0,hailCount:0,hailSize:0,sleetCount:0,frostSparkleCount:0,windStreakCount:Math.round(6*o),lightningMode:"scattered",lightningIntervalSec:e==="severe"?3.1:e==="moderate"?4.4:6.4,cardColliderMode:"rain-splash"}},getHeaderData:(e,t)=>({tempF:t==="day"?86:t==="dusk"?80:75,highF:90,lowF:74,conditionLabel:e==="light"?"Widely Scattered Storms":e==="moderate"?"Scattered Thunderstorm":"Numerous Thunderstorms",summaryText:"Sea-breeze convergence is firing multiple afternoon thunderheads across Central Florida with frequent cloud-to-ground strikes."}),getHourly:(e,t)=>{let o=t==="day"?86:t==="dusk"?80:75,i=e==="severe"?"80%":e==="moderate"?"65%":"50%";return[{time:"Now",icon:"thunderstorm",tempF:o,badge:i,isNow:!0},{time:"3 PM",icon:"thunderstorm",tempF:o+1,badge:i},{time:"4 PM",icon:"isolated-thunder",tempF:o,badge:"60%"},{time:"5 PM",icon:"rain",tempF:o-2,badge:"50%"},{time:"6 PM",icon:"partly-cloudy",tempF:o-4},{time:"7:48",icon:"sunset",tempF:o-5,isEvent:!0},{time:"8 PM",icon:"moon-cloudy",tempF:o-7},{time:"9 PM",icon:"moon-cloudy",tempF:o-8},{time:"10 PM",icon:"moon",tempF:o-9},{time:"11 PM",icon:"moon",tempF:o-10}]},getDaily:()=>[{day:"Today",icon:"thunderstorm",lowF:74,highF:90,precipChance:70,isToday:!0},{day:"Thu",icon:"thunderstorm",lowF:75,highF:91,precipChance:65},{day:"Fri",icon:"isolated-thunder",lowF:75,highF:90,precipChance:55},{day:"Sat",icon:"thunderstorm",lowF:74,highF:89,precipChance:70},{day:"Sun",icon:"partly-cloudy",lowF:75,highF:92},{day:"Mon",icon:"isolated-thunder",lowF:76,highF:91,precipChance:50},{day:"Tue",icon:"thunderstorm",lowF:75,highF:89,precipChance:65},{day:"Wed",icon:"sun-showers",lowF:74,highF:90,precipChance:45},{day:"Thu",icon:"thunderstorm",lowF:75,highF:90,precipChance:60},{day:"Fri",icon:"partly-cloudy",lowF:75,highF:91}],getTelemetry:e=>{let t=e==="severe"?"18 / min":e==="moderate"?"11 / min":"6 / min",o=e==="severe"?24:e==="moderate"?17:12,i=e==="severe"?38:e==="moderate"?28:20;return[{icon:"zap",title:"Lightning Activity",value:t,subtitle:"Multiple convective cells",detail:"Active strikes detected across Orange and Osceola counties as cells build.",testId:"extended-primary-readout"},{icon:"wind",title:"Wind",value:`${o} mph`,subtitle:"Shifting outflow gusts",detail:"Sea-breeze boundaries collide, generating brief gusty downdrafts.",isWindCompass:!0,windSpeedMph:o,windGustMph:i,windBearingDeg:130,windDirLabel:"130\xB0 SE"},{icon:"droplets",title:"Humidity",value:"84%",subtitle:"Dew point is a muggy 76\xB0",detail:"Tropical moisture fuels tall afternoon cumulonimbus towers."},{icon:"droplets",title:"Precipitation",value:e==="severe"?"0.62\u2033":"0.35\u2033",subtitle:"in last hour",detail:"Brief torrential downpours beneath scattered cells."}]}},"strong-storms":{id:"strong-storms",label:"Strong Storms",city:"Oklahoma City",icon:"strong-storm",audioProfile:"strong-storms",levelLabels:["Strong","Severe","Supercell"],intensityAriaLabel:"Storm severity",effectLabel:"Severe Strike",pureEffectLabel:"Strike",effectIcon:"zap",effectButtonClass:"bg-teal-400/25 hover:bg-teal-400/35 border border-teal-200/35",rangeBarGradient:"linear-gradient(90deg, #38BDF8 0%, #2DD4BF 45%, #FACC15 100%)",palettes:{day:{zenith:[.06,.11,.14],midSky:[.11,.2,.22],horizon:[.22,.33,.32],cloudLight:[.42,.54,.54],cloudDark:[.05,.09,.11],accentGlow:[.64,.88,.82],particleRgb:[204,232,238],fallbackGradient:"linear-gradient(180deg, #0F1C24 0%, #1C3338 55%, #385452 100%)",cardBg:"rgba(18, 34, 38, 0.56)",cardBgGpu:"rgba(18, 34, 38, 0.40)",cardBorder:"rgba(196, 238, 234, 0.19)",dockBg:"rgba(12, 24, 28, 0.86)",dockBgGpu:"rgba(12, 24, 28, 0.64)"},dusk:{zenith:[.04,.07,.12],midSky:[.12,.15,.22],horizon:[.3,.26,.28],cloudLight:[.42,.38,.44],cloudDark:[.04,.06,.1],accentGlow:[.8,.68,.62],particleRgb:[198,218,232],fallbackGradient:"linear-gradient(180deg, #0A121F 0%, #1F2638 55%, #4D4247 100%)",cardBg:"rgba(22, 24, 36, 0.58)",cardBgGpu:"rgba(22, 24, 36, 0.42)",cardBorder:"rgba(224, 218, 238, 0.17)",dockBg:"rgba(16, 18, 28, 0.88)",dockBgGpu:"rgba(16, 18, 28, 0.66)"},night:{zenith:[.018,.032,.058],midSky:[.04,.075,.105],horizon:[.085,.14,.17],cloudLight:[.16,.24,.28],cloudDark:[.015,.025,.045],accentGlow:[.5,.82,.86],particleRgb:[178,214,232],fallbackGradient:"linear-gradient(180deg, #05080F 0%, #0A131B 55%, #16242B 100%)",cardBg:"rgba(10, 18, 26, 0.62)",cardBgGpu:"rgba(10, 18, 26, 0.46)",cardBorder:"rgba(182, 224, 236, 0.15)",dockBg:"rgba(7, 13, 20, 0.90)",dockBgGpu:"rgba(7, 13, 20, 0.68)"}},getVisualConfig:e=>{let t=Ge(e);return{cloudCoverage:Math.min(.98,.84+t*.12),cloudSpeed:1.45*t,cloudDarkness:.78+t*.14,sunStrength:0,sunPos:[.5,.8],rainbowStrength:0,cycloneSwirl:.18,frostGlow:0,snowDriftFog:0,rainCount:Math.round(340*t),rainSpeed:1120,rainSlant:245,rainWidth:1.35,snowCount:0,snowSize:0,snowSpeedY:0,snowWindX:0,hailCount:0,hailSize:0,sleetCount:0,frostSparkleCount:0,windStreakCount:Math.round(18*t),lightningMode:"severe",lightningIntervalSec:e==="severe"?1.7:e==="moderate"?2.4:3.6,cardColliderMode:"rain-splash"}},getHeaderData:(e,t)=>({tempF:t==="day"?72:t==="dusk"?66:62,highF:78,lowF:58,conditionLabel:e==="light"?"Strong Storms":e==="moderate"?"Severe Storms":"Supercell Storm",summaryText:"A severe Plains squall line with rotating shelf clouds, damaging straight-line gusts, and intense lightning is sweeping east."}),getHourly:(e,t)=>{let o=t==="day"?72:t==="dusk"?66:62,i=e==="severe"?"100%":e==="moderate"?"95%":"85%";return[{time:"Now",icon:"strong-storm",tempF:o,badge:i,isNow:!0},{time:"5 PM",icon:"strong-storm",tempF:o-1,badge:i},{time:"6 PM",icon:"thunderstorm",tempF:o-3,badge:"85%"},{time:"7 PM",icon:"heavy-rain",tempF:o-5,badge:"75%"},{time:"8:11",icon:"sunset",tempF:o-6,isEvent:!0},{time:"9 PM",icon:"rain",tempF:o-7,badge:"55%"},{time:"10 PM",icon:"cloudy",tempF:o-9},{time:"11 PM",icon:"moon-cloudy",tempF:o-10},{time:"12 AM",icon:"moon",tempF:o-11},{time:"1 AM",icon:"moon",tempF:o-12}]},getDaily:()=>[{day:"Today",icon:"strong-storm",lowF:58,highF:78,precipChance:95,isToday:!0},{day:"Thu",icon:"partly-cloudy",lowF:54,highF:76},{day:"Fri",icon:"sun",lowF:57,highF:81},{day:"Sat",icon:"windy",lowF:61,highF:84},{day:"Sun",icon:"strong-storm",lowF:59,highF:79,precipChance:85},{day:"Mon",icon:"rain",lowF:55,highF:73,precipChance:65},{day:"Tue",icon:"partly-cloudy",lowF:53,highF:77},{day:"Wed",icon:"sun",lowF:56,highF:82},{day:"Thu",icon:"isolated-thunder",lowF:60,highF:83,precipChance:40},{day:"Fri",icon:"sun",lowF:58,highF:80}],getTelemetry:e=>{let t=e==="severe"?46:e==="moderate"?35:26,o=e==="severe"?68:e==="moderate"?54:42,i=e==="severe"?"991 mb":e==="moderate"?"998 mb":"1003 mb";return[{icon:"zap",title:"Severe Cell",value:e==="severe"?"34 / min":"24 / min",subtitle:"Severe Thunderstorm Warning",detail:"Intense cloud-to-ground lightning and wind-driven rain walls crossing the metro.",testId:"extended-primary-readout"},{icon:"wind",title:"Damaging Gusts",value:`${t} mph`,subtitle:"Outflow surge",detail:"Straight-line gusts up to 68 mph ahead of the gust front.",isWindCompass:!0,windSpeedMph:t,windGustMph:o,windBearingDeg:245,windDirLabel:"245\xB0 WSW"},{icon:"gauge",title:"Pressure",value:i,subtitle:"Falling rapidly",detail:"Sharp mesolow pressure drop marks the arriving supercell shelf."},{icon:"droplets",title:"Rainfall Rate",value:e==="severe"?"1.65\u2033/hr":"1.10\u2033/hr",subtitle:"Torrential core",detail:"Flash ponding likely on underpasses and low-lying Plains roadways."}]}},frigid:{id:"frigid",label:"Frigid",city:"Fairbanks",icon:"frigid",audioProfile:"frigid",levelLabels:["Bitter","Frigid","Extreme"],intensityAriaLabel:"Arctic cold intensity",effectLabel:"Arctic Shimmer",pureEffectLabel:"Shimmer",effectIcon:"snowflake",effectButtonClass:"bg-cyan-300/20 hover:bg-cyan-300/30 border border-cyan-100/35",rangeBarGradient:"linear-gradient(90deg, #38BDF8 0%, #67E8F9 55%, #E0F2FE 100%)",palettes:{day:{zenith:[.1,.25,.48],midSky:[.24,.46,.68],horizon:[.68,.85,.95],cloudLight:[.9,.96,1],cloudDark:[.42,.58,.76],accentGlow:[.8,.95,1],particleRgb:[232,248,255],fallbackGradient:"linear-gradient(180deg, #1A407A 0%, #3D75AD 55%, #ADD9F2 100%)",cardBg:"rgba(24, 58, 98, 0.48)",cardBgGpu:"rgba(24, 58, 98, 0.32)",cardBorder:"rgba(216, 245, 255, 0.30)",dockBg:"rgba(18, 44, 78, 0.82)",dockBgGpu:"rgba(18, 44, 78, 0.58)"},dusk:{zenith:[.07,.14,.3],midSky:[.22,.28,.5],horizon:[.64,.52,.66],cloudLight:[.82,.72,.86],cloudDark:[.18,.22,.4],accentGlow:[.76,.88,1],particleRgb:[228,240,255],fallbackGradient:"linear-gradient(180deg, #12244D 0%, #384780 55%, #A385A8 100%)",cardBg:"rgba(32, 38, 72, 0.52)",cardBgGpu:"rgba(32, 38, 72, 0.36)",cardBorder:"rgba(220, 236, 255, 0.24)",dockBg:"rgba(24, 30, 58, 0.84)",dockBgGpu:"rgba(24, 30, 58, 0.60)"},night:{zenith:[.02,.06,.14],midSky:[.06,.14,.26],horizon:[.14,.28,.42],cloudLight:[.28,.44,.6],cloudDark:[.04,.08,.16],accentGlow:[.54,.88,.96],particleRgb:[214,242,255],fallbackGradient:"linear-gradient(180deg, #050F24 0%, #0F2442 55%, #24476B 100%)",cardBg:"rgba(12, 26, 48, 0.58)",cardBgGpu:"rgba(12, 26, 48, 0.42)",cardBorder:"rgba(196, 236, 255, 0.20)",dockBg:"rgba(9, 20, 38, 0.86)",dockBgGpu:"rgba(9, 20, 38, 0.64)"}},getVisualConfig:(e,t)=>{let o=Ge(e);return{cloudCoverage:.18,cloudSpeed:.22*o,cloudDarkness:.08,sunStrength:t==="night"?0:t==="dusk"?.38:.5,sunPos:[.58,t==="dusk"?.16:.36],rainbowStrength:0,cycloneSwirl:0,frostGlow:Math.min(1,.65+o*.22),snowDriftFog:.18,rainCount:0,rainSpeed:0,rainSlant:0,rainWidth:0,snowCount:0,snowSize:0,snowSpeedY:0,snowWindX:0,hailCount:0,hailSize:0,sleetCount:0,frostSparkleCount:Math.round(95*o),windStreakCount:Math.round(4*o),lightningMode:"none",lightningIntervalSec:0,cardColliderMode:"ice-glaze"}},getHeaderData:(e,t)=>{let o=e==="severe"?-8:e==="light"?6:0;return{tempF:(t==="day"?-18:t==="dusk"?-23:-28)+o,highF:-12+o,lowF:-31+o,conditionLabel:e==="light"?"Bitter Cold":e==="moderate"?"Frigid":"Extreme Cold",summaryText:"Dangerously cold arctic air hangs over the Tanana Valley with suspended diamond-dust ice crystals shimmering in crisp air."}},getHourly:(e,t)=>{let i=(t==="day"?-18:t==="dusk"?-23:-28)+(e==="severe"?-8:e==="light"?6:0);return[{time:"Now",icon:"frigid",tempF:i,isNow:!0},{time:"1 PM",icon:"frigid",tempF:i+2},{time:"2 PM",icon:"frigid",tempF:i+3},{time:"3:02",icon:"sunset",tempF:i+1,isEvent:!0},{time:"4 PM",icon:"frigid",tempF:i-2},{time:"5 PM",icon:"frigid",tempF:i-4},{time:"6 PM",icon:"frigid",tempF:i-6},{time:"7 PM",icon:"frigid",tempF:i-8},{time:"8 PM",icon:"frigid",tempF:i-10},{time:"9 PM",icon:"frigid",tempF:i-11}]},getDaily:e=>{let t=e==="severe"?-8:e==="light"?6:0;return[{day:"Today",icon:"frigid",lowF:-31+t,highF:-12+t,isToday:!0},{day:"Thu",icon:"frigid",lowF:-33+t,highF:-15+t},{day:"Fri",icon:"frigid",lowF:-29+t,highF:-11+t},{day:"Sat",icon:"flurries",lowF:-22+t,highF:-6+t,precipChance:30},{day:"Sun",icon:"frigid",lowF:-26+t,highF:-10+t},{day:"Mon",icon:"frigid",lowF:-30+t,highF:-14+t},{day:"Tue",icon:"partly-cloudy",lowF:-24+t,highF:-8+t},{day:"Wed",icon:"frigid",lowF:-28+t,highF:-12+t},{day:"Thu",icon:"frigid",lowF:-31+t,highF:-15+t},{day:"Fri",icon:"sun-flurries",lowF:-25+t,highF:-9+t,precipChance:25}]},getTelemetry:e=>{let t=e==="severe"?"-48\xB0":e==="moderate"?"-36\xB0":"-26\xB0",o=e==="severe"?14:e==="moderate"?9:6,i=e==="severe"?21:e==="moderate"?14:9;return[{icon:"thermometer",title:"Wind Chill",value:t,subtitle:"Frostbite risk in 10 min",detail:"Sub-zero arctic inversion makes even a light drainage breeze feel biting.",testId:"extended-primary-readout"},{icon:"wind",title:"Arctic Breeze",value:`${o} mph`,subtitle:"Dry polar air",detail:"Light katabatic flow settling down across the interior valley.",isWindCompass:!0,windSpeedMph:o,windGustMph:i,windBearingDeg:20,windDirLabel:"20\xB0 NNE"},{icon:"eye",title:"Visibility",value:"6.0 mi",subtitle:"Ice fog & diamond dust",detail:"Suspended ice crystals catch low arctic light near the horizon."},{icon:"snowflake",title:"Dew Point",value:e==="severe"?"-34\xB0":"-24\xB0",subtitle:"Bone-dry polar air",detail:"Moisture instantly sublimates into sparkling airborne ice needles."}]}},hail:{id:"hail",label:"Hail",city:"Dallas",icon:"hail",audioProfile:"hail",levelLabels:["Small","Hail","Large"],intensityAriaLabel:"Hailstone intensity",effectLabel:"Hail Burst",pureEffectLabel:"Hail",effectIcon:"hail",effectButtonClass:"bg-cyan-300/25 hover:bg-cyan-300/35 border border-cyan-100/40",rangeBarGradient:"linear-gradient(90deg, #67E8F9 0%, #38BDF8 55%, #818CF8 100%)",palettes:{day:{zenith:[.1,.17,.21],midSky:[.18,.27,.3],horizon:[.33,.43,.44],cloudLight:[.58,.68,.7],cloudDark:[.09,.14,.18],accentGlow:[.76,.94,.96],particleRgb:[232,246,255],fallbackGradient:"linear-gradient(180deg, #1A2B36 0%, #2E454D 55%, #546E70 100%)",cardBg:"rgba(24, 42, 50, 0.54)",cardBgGpu:"rgba(24, 42, 50, 0.38)",cardBorder:"rgba(220, 244, 255, 0.24)",dockBg:"rgba(18, 32, 40, 0.85)",dockBgGpu:"rgba(18, 32, 40, 0.62)"},dusk:{zenith:[.06,.1,.16],midSky:[.14,.19,.26],horizon:[.29,.31,.36],cloudLight:[.44,.48,.54],cloudDark:[.06,.09,.14],accentGlow:[.74,.84,.94],particleRgb:[226,240,255],fallbackGradient:"linear-gradient(180deg, #0F1A29 0%, #243042 55%, #4A4F5C 100%)",cardBg:"rgba(22, 30, 44, 0.56)",cardBgGpu:"rgba(22, 30, 44, 0.40)",cardBorder:"rgba(218, 238, 255, 0.20)",dockBg:"rgba(16, 24, 36, 0.86)",dockBgGpu:"rgba(16, 24, 36, 0.64)"},night:{zenith:[.024,.045,.08],midSky:[.055,.095,.14],horizon:[.105,.165,.22],cloudLight:[.2,.28,.35],cloudDark:[.025,.04,.07],accentGlow:[.58,.86,.96],particleRgb:[216,238,255],fallbackGradient:"linear-gradient(180deg, #060B14 0%, #0E1824 55%, #1B2A38 100%)",cardBg:"rgba(12, 22, 34, 0.60)",cardBgGpu:"rgba(12, 22, 34, 0.44)",cardBorder:"rgba(204, 234, 255, 0.18)",dockBg:"rgba(9, 17, 28, 0.88)",dockBgGpu:"rgba(9, 17, 28, 0.66)"}},getVisualConfig:e=>{let t=Ge(e);return{cloudCoverage:Math.min(.96,.8+t*.14),cloudSpeed:1.18*t,cloudDarkness:.68+t*.16,sunStrength:0,sunPos:[.5,.8],rainbowStrength:0,cycloneSwirl:.08,frostGlow:.12,snowDriftFog:0,rainCount:Math.round(185*t),rainSpeed:980,rainSlant:165,rainWidth:1,snowCount:0,snowSize:0,snowSpeedY:0,snowWindX:0,hailCount:Math.round(115*t),hailSize:e==="severe"?2.5:e==="moderate"?2:1.55,sleetCount:0,frostSparkleCount:0,windStreakCount:Math.round(10*t),lightningMode:"scattered",lightningIntervalSec:e==="severe"?3.4:e==="moderate"?5.2:7.5,cardColliderMode:"hail-bounce"}},getHeaderData:(e,t)=>({tempF:t==="day"?64:t==="dusk"?60:56,highF:74,lowF:53,conditionLabel:e==="light"?"Small Hail":e==="moderate"?"Hail":"Large Hail",summaryText:"A deep hail-bearing updraft is dropping quarter-sized ice stones across North Texas with brisk downdraft gusts."}),getHourly:(e,t)=>{let o=t==="day"?64:t==="dusk"?60:56,i=e==="severe"?"95%":e==="moderate"?"85%":"70%";return[{time:"Now",icon:"hail",tempF:o,badge:i,isNow:!0},{time:"4 PM",icon:"hail",tempF:o-1,badge:i},{time:"5 PM",icon:"strong-storm",tempF:o-2,badge:"80%"},{time:"6 PM",icon:"rain",tempF:o-4,badge:"65%"},{time:"7:54",icon:"sunset",tempF:o-5,isEvent:!0},{time:"8 PM",icon:"cloudy",tempF:o-6},{time:"9 PM",icon:"moon-cloudy",tempF:o-7},{time:"10 PM",icon:"moon",tempF:o-8},{time:"11 PM",icon:"moon",tempF:o-9},{time:"12 AM",icon:"moon",tempF:o-10}]},getDaily:()=>[{day:"Today",icon:"hail",lowF:53,highF:74,precipChance:90,isToday:!0},{day:"Thu",icon:"partly-cloudy",lowF:52,highF:76},{day:"Fri",icon:"sun",lowF:55,highF:80},{day:"Sat",icon:"sun",lowF:58,highF:83},{day:"Sun",icon:"isolated-thunder",lowF:60,highF:81,precipChance:45},{day:"Mon",icon:"hail",lowF:56,highF:75,precipChance:75},{day:"Tue",icon:"rain",lowF:54,highF:72,precipChance:60},{day:"Wed",icon:"partly-cloudy",lowF:53,highF:77},{day:"Thu",icon:"sun",lowF:56,highF:82},{day:"Fri",icon:"sun",lowF:59,highF:85}],getTelemetry:e=>{let t=e==="severe"?"1.5\u2033 \xB7 Ping Pong":e==="moderate"?"1.0\u2033 \xB7 Quarter":"0.5\u2033 \xB7 Pea",o=e==="severe"?38:e==="moderate"?28:20,i=e==="severe"?56:e==="moderate"?42:30;return[{icon:"snowflake",title:"Hail Size",value:t,subtitle:"High-reflectivity core",detail:"Move vehicles under shelter as dense hailstones rebound across hard surfaces.",testId:"extended-primary-readout"},{icon:"wind",title:"Downdraft Wind",value:`${o} mph`,subtitle:"Cold core outflow",detail:"Hail-cooled air rushes outward ahead of the storm shaft.",isWindCompass:!0,windSpeedMph:o,windGustMph:i,windBearingDeg:300,windDirLabel:"300\xB0 WNW"},{icon:"droplets",title:"Precipitation",value:e==="severe"?"0.95\u2033":"0.58\u2033",subtitle:"Rain & hail liquid eq.",detail:"Rapid ice accumulation whitening lawns and roofs in minutes."},{icon:"zap",title:"Storm Core",value:"64 dBZ",subtitle:"Moving ENE at 28 mph",detail:"Elevated hail core aloft producing green-tinted sky scatter."}]}},flurries:{id:"flurries",label:"Flurries",city:"Burlington",icon:"flurries",audioProfile:"flurries",levelLabels:["Passing","Flurries","Steady"],intensityAriaLabel:"Flurry density",effectLabel:"Flurry Drift",pureEffectLabel:"Flurry",effectIcon:"snowflake",effectButtonClass:"bg-sky-200/20 hover:bg-sky-200/30 border border-sky-100/35",rangeBarGradient:"linear-gradient(90deg, #93C5FD 0%, #BAE6FD 55%, #F0F9FF 100%)",palettes:{day:{zenith:[.34,.44,.56],midSky:[.47,.56,.67],horizon:[.64,.71,.8],cloudLight:[.86,.9,.96],cloudDark:[.38,.46,.58],accentGlow:[.9,.95,1],particleRgb:[244,249,255],fallbackGradient:"linear-gradient(180deg, #57708F 0%, #788FAB 55%, #A3B5CC 100%)",cardBg:"rgba(54, 70, 92, 0.46)",cardBgGpu:"rgba(54, 70, 92, 0.30)",cardBorder:"rgba(235, 245, 255, 0.26)",dockBg:"rgba(40, 54, 74, 0.80)",dockBgGpu:"rgba(40, 54, 74, 0.56)"},dusk:{zenith:[.14,.2,.34],midSky:[.27,.32,.48],horizon:[.48,.48,.62],cloudLight:[.68,.68,.8],cloudDark:[.18,.22,.35],accentGlow:[.8,.82,.96],particleRgb:[238,244,255],fallbackGradient:"linear-gradient(180deg, #243357 0%, #45527A 55%, #7A7A9E 100%)",cardBg:"rgba(34, 42, 68, 0.52)",cardBgGpu:"rgba(34, 42, 68, 0.36)",cardBorder:"rgba(228, 238, 255, 0.22)",dockBg:"rgba(26, 33, 56, 0.84)",dockBgGpu:"rgba(26, 33, 56, 0.60)"},night:{zenith:[.055,.085,.16],midSky:[.105,.155,.25],horizon:[.18,.24,.35],cloudLight:[.32,.39,.52],cloudDark:[.06,.09,.16],accentGlow:[.68,.8,.96],particleRgb:[228,240,255],fallbackGradient:"linear-gradient(180deg, #0E1629 0%, #1B2740 55%, #2E3D59 100%)",cardBg:"rgba(18, 28, 46, 0.56)",cardBgGpu:"rgba(18, 28, 46, 0.40)",cardBorder:"rgba(214, 232, 255, 0.18)",dockBg:"rgba(13, 22, 38, 0.86)",dockBgGpu:"rgba(13, 22, 38, 0.62)"}},getVisualConfig:e=>{let t=Ge(e);return{cloudCoverage:Math.min(.88,.64+t*.14),cloudSpeed:.34*t,cloudDarkness:.2+t*.08,sunStrength:0,sunPos:[.6,.72],rainbowStrength:0,cycloneSwirl:0,frostGlow:.24,snowDriftFog:.08,rainCount:0,rainSpeed:0,rainSlant:0,rainWidth:0,snowCount:Math.round(85*t),snowSize:2.6,snowSpeedY:48,snowWindX:16,hailCount:0,hailSize:0,sleetCount:0,frostSparkleCount:Math.round(14*t),windStreakCount:0,lightningMode:"none",lightningIntervalSec:0,cardColliderMode:"snow-cap"}},getHeaderData:(e,t)=>({tempF:t==="day"?29:t==="dusk"?25:21,highF:31,lowF:18,conditionLabel:e==="light"?"Passing Flurries":e==="moderate"?"Flurries":"Steady Flurries",summaryText:"Light snow flurries are drifting down off Lake Champlain with little to no accumulation expected."}),getHourly:(e,t)=>{let o=t==="day"?29:t==="dusk"?25:21,i=e==="severe"?"55%":e==="moderate"?"40%":"25%";return[{time:"Now",icon:"flurries",tempF:o,badge:i,isNow:!0},{time:"2 PM",icon:"flurries",tempF:o+1,badge:i},{time:"3 PM",icon:"flurries",tempF:o,badge:"35%"},{time:"4:28",icon:"sunset",tempF:o-2,isEvent:!0},{time:"5 PM",icon:"cloudy",tempF:o-3},{time:"6 PM",icon:"flurries",tempF:o-4,badge:"30%"},{time:"7 PM",icon:"cloudy",tempF:o-5},{time:"8 PM",icon:"moon-cloudy",tempF:o-6},{time:"9 PM",icon:"moon-cloudy",tempF:o-7},{time:"10 PM",icon:"moon",tempF:o-8}]},getDaily:()=>[{day:"Today",icon:"flurries",lowF:18,highF:31,precipChance:40,isToday:!0},{day:"Thu",icon:"partly-cloudy",lowF:15,highF:28},{day:"Fri",icon:"snow",lowF:19,highF:30,precipChance:80},{day:"Sat",icon:"flurries",lowF:14,highF:26,precipChance:35},{day:"Sun",icon:"sun",lowF:11,highF:29},{day:"Mon",icon:"partly-cloudy",lowF:16,highF:33},{day:"Tue",icon:"flurries",lowF:20,highF:32,precipChance:45},{day:"Wed",icon:"cloudy",lowF:18,highF:30},{day:"Thu",icon:"snow",lowF:17,highF:28,precipChance:70},{day:"Fri",icon:"partly-cloudy",lowF:13,highF:27}],getTelemetry:e=>{let t=e==="severe"?12:e==="moderate"?8:5,o=e==="severe"?19:e==="moderate"?14:9;return[{icon:"snowflake",title:"Snowfall",value:e==="severe"?"0.4\u2033":"Trace",subtitle:"Light dusting possible",detail:"Dry powdery flakes flutter lightly without sticking to treated roads.",testId:"extended-primary-readout"},{icon:"wind",title:"Wind",value:`${t} mph`,subtitle:"Crisp lake breeze",detail:"Gentle northwesterly breeze carries thin lake-effect snow ribbons inland.",isWindCompass:!0,windSpeedMph:t,windGustMph:o,windBearingDeg:315,windDirLabel:"315\xB0 NW"},{icon:"thermometer",title:"Feels Like",value:"21\xB0",subtitle:"Crisp winter air",detail:"Light winds keep the afternoon chill mild for northern Vermont."},{icon:"eye",title:"Visibility",value:"7.5 mi",subtitle:"Clear between bursts",detail:"Green Mountain ridges remain faintly visible through light flurries."}]}},sleet:{id:"sleet",label:"Sleet",city:"Boston",icon:"sleet",audioProfile:"sleet",levelLabels:["Light","Sleet","Heavy"],intensityAriaLabel:"Sleet intensity",effectLabel:"Ice Pellet Burst",pureEffectLabel:"Pellets",effectIcon:"hail",effectButtonClass:"bg-sky-300/20 hover:bg-sky-300/30 border border-sky-100/35",rangeBarGradient:"linear-gradient(90deg, #60A5FA 0%, #93C5FD 55%, #E0F2FE 100%)",palettes:{day:{zenith:[.24,.31,.39],midSky:[.36,.42,.5],horizon:[.53,.58,.65],cloudLight:[.74,.79,.85],cloudDark:[.26,.32,.4],accentGlow:[.8,.9,.98],particleRgb:[228,242,255],fallbackGradient:"linear-gradient(180deg, #3D4F63 0%, #5C6B80 55%, #8794A6 100%)",cardBg:"rgba(42, 54, 70, 0.50)",cardBgGpu:"rgba(42, 54, 70, 0.34)",cardBorder:"rgba(222, 240, 255, 0.25)",dockBg:"rgba(30, 40, 56, 0.82)",dockBgGpu:"rgba(30, 40, 56, 0.58)"},dusk:{zenith:[.11,.16,.25],midSky:[.21,.26,.37],horizon:[.39,.42,.52],cloudLight:[.56,.59,.69],cloudDark:[.13,.17,.25],accentGlow:[.72,.82,.94],particleRgb:[220,236,252],fallbackGradient:"linear-gradient(180deg, #1C2940 0%, #36425E 55%, #636B85 100%)",cardBg:"rgba(28, 38, 56, 0.54)",cardBgGpu:"rgba(28, 38, 56, 0.38)",cardBorder:"rgba(216, 234, 252, 0.20)",dockBg:"rgba(20, 29, 45, 0.85)",dockBgGpu:"rgba(20, 29, 45, 0.62)"},night:{zenith:[.04,.07,.125],midSky:[.085,.125,.195],horizon:[.145,.195,.275],cloudLight:[.26,.33,.43],cloudDark:[.045,.07,.12],accentGlow:[.62,.8,.96],particleRgb:[212,234,255],fallbackGradient:"linear-gradient(180deg, #0A1220 0%, #162032 55%, #253246 100%)",cardBg:"rgba(15, 24, 38, 0.58)",cardBgGpu:"rgba(15, 24, 38, 0.42)",cardBorder:"rgba(206, 230, 255, 0.18)",dockBg:"rgba(11, 19, 32, 0.86)",dockBgGpu:"rgba(11, 19, 32, 0.64)"}},getVisualConfig:e=>{let t=Ge(e);return{cloudCoverage:Math.min(.95,.78+t*.13),cloudSpeed:.78*t,cloudDarkness:.38+t*.14,sunStrength:0,sunPos:[.5,.8],rainbowStrength:0,cycloneSwirl:0,frostGlow:.32,snowDriftFog:.12,rainCount:Math.round(55*t),rainSpeed:680,rainSlant:155,rainWidth:1,snowCount:0,snowSize:0,snowSpeedY:0,snowWindX:0,hailCount:0,hailSize:0,sleetCount:Math.round(210*t),frostSparkleCount:0,windStreakCount:Math.round(8*t),lightningMode:"none",lightningIntervalSec:0,cardColliderMode:"hail-bounce"}},getHeaderData:(e,t)=>({tempF:t==="day"?31:t==="dusk"?30:28,highF:33,lowF:26,conditionLabel:e==="light"?"Light Sleet":e==="moderate"?"Sleet":"Heavy Sleet",summaryText:"Crisp ice pellets are pinging across Back Bay sidewalks as cold northeast air undercuts a warm layer aloft."}),getHourly:(e,t)=>{let o=t==="day"?31:t==="dusk"?30:28,i=e==="severe"?"95%":e==="moderate"?"85%":"70%";return[{time:"Now",icon:"sleet",tempF:o,badge:i,isNow:!0},{time:"2 PM",icon:"sleet",tempF:o,badge:i},{time:"3 PM",icon:"sleet",tempF:o-1,badge:"80%"},{time:"4:39",icon:"sunset",tempF:o-1,isEvent:!0},{time:"5 PM",icon:"wintry-mix",tempF:o-2,badge:"75%"},{time:"6 PM",icon:"snow",tempF:o-2,badge:"70%"},{time:"7 PM",icon:"snow",tempF:o-3,badge:"60%"},{time:"8 PM",icon:"flurries",tempF:o-4,badge:"40%"},{time:"9 PM",icon:"cloudy",tempF:o-4},{time:"10 PM",icon:"moon-cloudy",tempF:o-5}]},getDaily:()=>[{day:"Today",icon:"sleet",lowF:26,highF:33,precipChance:90,isToday:!0},{day:"Thu",icon:"flurries",lowF:22,highF:31,precipChance:35},{day:"Fri",icon:"partly-cloudy",lowF:20,highF:34},{day:"Sat",icon:"sun",lowF:23,highF:38},{day:"Sun",icon:"rain",lowF:32,highF:43,precipChance:75},{day:"Mon",icon:"sleet",lowF:27,highF:34,precipChance:80},{day:"Tue",icon:"snow",lowF:24,highF:31,precipChance:70},{day:"Wed",icon:"partly-cloudy",lowF:19,highF:32},{day:"Thu",icon:"sun",lowF:22,highF:36},{day:"Fri",icon:"cloudy",lowF:26,highF:37}],getTelemetry:e=>{let t=e==="severe"?24:e==="moderate"?18:12,o=e==="severe"?37:e==="moderate"?28:19;return[{icon:"snowflake",title:"Ice Pellets",value:e==="severe"?"0.6\u2033":"0.3\u2033",subtitle:"Crunch slush & pellets",detail:"Refrozen raindrops bounce sharply off windshields and rapidly coat untreated bridges.",testId:"extended-primary-readout"},{icon:"wind",title:"Nor\u2019easter Wind",value:`${t} mph`,subtitle:"Biting harbor gusts",detail:"Raw northeasterly gusts drive sleet diagonally off Massachusetts Bay.",isWindCompass:!0,windSpeedMph:t,windGustMph:o,windBearingDeg:45,windDirLabel:"45\xB0 NE"},{icon:"thermometer",title:"Feels Like",value:"19\xB0",subtitle:"Raw coastal chill",detail:"Sub-freezing surface air locks below a shallow warm nose at 3,500 ft."},{icon:"eye",title:"Visibility",value:e==="severe"?"2.0 mi":"3.5 mi",subtitle:"Hazy sleet curtain",detail:"Dense ice pellets blur the Boston Harbor skyline."}]}},snow:{id:"snow",label:"Snow",city:"Zurich",icon:"snow",audioProfile:"snow",levelLabels:["Light","Snow","Heavy"],intensityAriaLabel:"Snowfall intensity",effectLabel:"Snow Squall",pureEffectLabel:"Squall",effectIcon:"snowflake",effectButtonClass:"bg-sky-200/25 hover:bg-sky-200/35 border border-white/40",rangeBarGradient:"linear-gradient(90deg, #93C5FD 0%, #E0F2FE 55%, #FFFFFF 100%)",palettes:{day:{zenith:[.32,.42,.54],midSky:[.46,.55,.66],horizon:[.68,.74,.82],cloudLight:[.9,.94,.98],cloudDark:[.38,.46,.57],accentGlow:[.94,.97,1],particleRgb:[250,253,255],fallbackGradient:"linear-gradient(180deg, #526B8A 0%, #758CA8 55%, #ADBCD1 100%)",cardBg:"rgba(54, 68, 88, 0.46)",cardBgGpu:"rgba(54, 68, 88, 0.30)",cardBorder:"rgba(242, 248, 255, 0.28)",dockBg:"rgba(38, 52, 70, 0.80)",dockBgGpu:"rgba(38, 52, 70, 0.56)"},dusk:{zenith:[.13,.19,.33],midSky:[.26,.32,.48],horizon:[.5,.52,.66],cloudLight:[.74,.76,.88],cloudDark:[.18,.22,.36],accentGlow:[.84,.88,1],particleRgb:[244,248,255],fallbackGradient:"linear-gradient(180deg, #213054 0%, #42527A 55%, #8085A8 100%)",cardBg:"rgba(32, 42, 66, 0.52)",cardBgGpu:"rgba(32, 42, 66, 0.36)",cardBorder:"rgba(232, 240, 255, 0.24)",dockBg:"rgba(24, 32, 54, 0.84)",dockBgGpu:"rgba(24, 32, 54, 0.60)"},night:{zenith:[.05,.085,.16],midSky:[.105,.155,.26],horizon:[.19,.26,.38],cloudLight:[.36,.43,.56],cloudDark:[.06,.095,.17],accentGlow:[.76,.86,1],particleRgb:[238,246,255],fallbackGradient:"linear-gradient(180deg, #0D1629 0%, #1B2742 55%, #304261 100%)",cardBg:"rgba(18, 28, 48, 0.56)",cardBgGpu:"rgba(18, 28, 48, 0.40)",cardBorder:"rgba(220, 236, 255, 0.20)",dockBg:"rgba(13, 21, 38, 0.86)",dockBgGpu:"rgba(13, 21, 38, 0.62)"}},getVisualConfig:e=>{let t=Ge(e);return{cloudCoverage:Math.min(.95,.78+t*.13),cloudSpeed:.42*t,cloudDarkness:.22+t*.1,sunStrength:0,sunPos:[.55,.75],rainbowStrength:0,cycloneSwirl:0,frostGlow:.3,snowDriftFog:.22,rainCount:0,rainSpeed:0,rainSlant:0,rainWidth:0,snowCount:Math.round(220*t),snowSize:3.8,snowSpeedY:72,snowWindX:26,hailCount:0,hailSize:0,sleetCount:0,frostSparkleCount:Math.round(18*t),windStreakCount:0,lightningMode:"none",lightningIntervalSec:0,cardColliderMode:"snow-cap"}},getHeaderData:(e,t)=>({tempF:t==="day"?27:t==="dusk"?24:21,highF:29,lowF:19,conditionLabel:e==="light"?"Light Snow":e==="moderate"?"Snow":"Heavy Snow",summaryText:"Steady Alpine snow is blanketing Zurich\u2019s rooftops and Limmat promenades in hushed, powdery layers."}),getHourly:(e,t)=>{let o=t==="day"?27:t==="dusk"?24:21,i=e==="severe"?"100%":e==="moderate"?"90%":"75%";return[{time:"Now",icon:"snow",tempF:o,badge:i,isNow:!0},{time:"2 PM",icon:"snow",tempF:o,badge:i},{time:"3 PM",icon:"snow",tempF:o-1,badge:"85%"},{time:"4:44",icon:"sunset",tempF:o-1,isEvent:!0},{time:"5 PM",icon:"snow",tempF:o-2,badge:"80%"},{time:"6 PM",icon:"snow",tempF:o-3,badge:"70%"},{time:"7 PM",icon:"flurries",tempF:o-4,badge:"50%"},{time:"8 PM",icon:"flurries",tempF:o-5,badge:"35%"},{time:"9 PM",icon:"cloudy",tempF:o-5},{time:"10 PM",icon:"moon-cloudy",tempF:o-6}]},getDaily:()=>[{day:"Today",icon:"snow",lowF:19,highF:29,precipChance:95,isToday:!0},{day:"Thu",icon:"flurries",lowF:17,highF:27,precipChance:45},{day:"Fri",icon:"sun-flurries",lowF:15,highF:28,precipChance:30},{day:"Sat",icon:"sun",lowF:14,highF:30},{day:"Sun",icon:"partly-cloudy",lowF:18,highF:33},{day:"Mon",icon:"snow",lowF:21,highF:30,precipChance:85},{day:"Tue",icon:"snow",lowF:20,highF:28,precipChance:80},{day:"Wed",icon:"cloudy",lowF:16,highF:27},{day:"Thu",icon:"partly-cloudy",lowF:15,highF:31},{day:"Fri",icon:"sun",lowF:18,highF:34}],getTelemetry:e=>{let t=e==="severe"?"7.5\u2033":e==="moderate"?"4.5\u2033":"2.0\u2033",o=e==="severe"?14:e==="moderate"?9:6,i=e==="severe"?22:e==="moderate"?15:10;return[{icon:"snowflake",title:"Snowfall",value:t,subtitle:"Expected by midnight",detail:"Light fluffy dendrites piling steadily across Lake Zurich and the foothills.",testId:"extended-primary-readout"},{icon:"wind",title:"Wind",value:`${o} mph`,subtitle:"Gentle alpine drift",detail:"Soft northeasterly Bise breeze causes gentle drifting over rooftops.",isWindCompass:!0,windSpeedMph:o,windGustMph:i,windBearingDeg:55,windDirLabel:"55\xB0 NE"},{icon:"eye",title:"Visibility",value:e==="severe"?"0.8 mi":"1.8 mi",subtitle:"Soft snow curtain",detail:"Distant Uetliberg ridge disappears into a peaceful veil of snow."},{icon:"thermometer",title:"Feels Like",value:"18\xB0",subtitle:"Crisp winter hush",detail:"Fresh powder muffles city sound as temperatures hold steady below freezing."}]}},"sun-flurries":{id:"sun-flurries",label:"Sun Flurries",city:"Aspen",icon:"sun-flurries",audioProfile:"sun-flurries",levelLabels:["Light","Sun Flurries","Sparkling"],intensityAriaLabel:"Sun flurry intensity",effectLabel:"Sunlit Flurry",pureEffectLabel:"Sparkle",effectIcon:"sun",effectButtonClass:"bg-sky-300/25 hover:bg-sky-300/35 border border-amber-100/45",rangeBarGradient:"linear-gradient(90deg, #38BDF8 0%, #BAE6FD 55%, #FDE047 100%)",palettes:{day:{zenith:[.14,.44,.78],midSky:[.28,.59,.88],horizon:[.68,.84,.96],cloudLight:[.98,.99,1],cloudDark:[.48,.62,.78],accentGlow:[1,.96,.82],particleRgb:[252,253,255],fallbackGradient:"linear-gradient(180deg, #2470C7 0%, #4796E0 55%, #ADD6F5 100%)",cardBg:"rgba(32, 86, 146, 0.44)",cardBgGpu:"rgba(32, 86, 146, 0.28)",cardBorder:"rgba(244, 250, 255, 0.30)",dockBg:"rgba(22, 64, 114, 0.80)",dockBgGpu:"rgba(22, 64, 114, 0.56)"},dusk:{zenith:[.14,.24,.48],midSky:[.38,.4,.62],horizon:[.84,.62,.56],cloudLight:[.96,.8,.74],cloudDark:[.24,.26,.44],accentGlow:[1,.8,.62],particleRgb:[255,244,236],fallbackGradient:"linear-gradient(180deg, #243D7A 0%, #61669E 55%, #D69E8F 100%)",cardBg:"rgba(54, 48, 82, 0.48)",cardBgGpu:"rgba(54, 48, 82, 0.34)",cardBorder:"rgba(255, 238, 232, 0.25)",dockBg:"rgba(40, 36, 66, 0.82)",dockBgGpu:"rgba(40, 36, 66, 0.58)"},night:{zenith:[.04,.1,.22],midSky:[.09,.18,.34],horizon:[.18,.29,.46],cloudLight:[.38,.49,.66],cloudDark:[.06,.1,.2],accentGlow:[.78,.9,1],particleRgb:[236,246,255],fallbackGradient:"linear-gradient(180deg, #0A1A38 0%, #172E57 55%, #2E4A75 100%)",cardBg:"rgba(18, 34, 62, 0.56)",cardBgGpu:"rgba(18, 34, 62, 0.40)",cardBorder:"rgba(222, 240, 255, 0.20)",dockBg:"rgba(12, 26, 48, 0.85)",dockBgGpu:"rgba(12, 26, 48, 0.62)"}},getVisualConfig:(e,t)=>{let o=Ge(e);return{cloudCoverage:Math.min(.55,.28+o*.14),cloudSpeed:.44*o,cloudDarkness:.1,sunStrength:t==="night"?0:t==="dusk"?.56:.82,sunPos:[.76,t==="dusk"?.24:.74],rainbowStrength:t==="day"?.22:0,cycloneSwirl:0,frostGlow:.36,snowDriftFog:.08,rainCount:0,rainSpeed:0,rainSlant:0,rainWidth:0,snowCount:Math.round(95*o),snowSize:2.8,snowSpeedY:52,snowWindX:22,hailCount:0,hailSize:0,sleetCount:0,frostSparkleCount:Math.round(35*o),windStreakCount:0,lightningMode:"none",lightningIntervalSec:0,cardColliderMode:"snow-cap"}},getHeaderData:(e,t)=>({tempF:t==="day"?26:t==="dusk"?21:14,highF:29,lowF:11,conditionLabel:e==="light"?"Light Sun Flurries":e==="moderate"?"Sun Flurries":"Sparkling Flurries",summaryText:"Bright high-altitude sunshine illuminates crystalline flurries drifting off Aspen Mountain with faint sundog halos."}),getHourly:(e,t)=>{let o=t==="day"?26:t==="dusk"?21:14,i=e==="severe"?"45%":e==="moderate"?"30%":"20%";return[{time:"Now",icon:"sun-flurries",tempF:o,badge:i,isNow:!0},{time:"2 PM",icon:"sun-flurries",tempF:o+2,badge:i},{time:"3 PM",icon:"sun-flurries",tempF:o+1,badge:"25%"},{time:"4 PM",icon:"partly-cloudy",tempF:o-1},{time:"5:08",icon:"sunset",tempF:o-4,isEvent:!0},{time:"6 PM",icon:"moon-cloudy",tempF:o-6},{time:"7 PM",icon:"moon",tempF:o-8},{time:"8 PM",icon:"moon",tempF:o-10},{time:"9 PM",icon:"moon",tempF:o-11},{time:"10 PM",icon:"moon",tempF:o-12}]},getDaily:()=>[{day:"Today",icon:"sun-flurries",lowF:11,highF:29,precipChance:35,isToday:!0},{day:"Thu",icon:"sun",lowF:9,highF:32},{day:"Fri",icon:"sun-flurries",lowF:12,highF:30,precipChance:30},{day:"Sat",icon:"snow",lowF:15,highF:26,precipChance:80},{day:"Sun",icon:"snow",lowF:12,highF:24,precipChance:75},{day:"Mon",icon:"sun-flurries",lowF:8,highF:27,precipChance:30},{day:"Tue",icon:"sun",lowF:10,highF:33},{day:"Wed",icon:"partly-cloudy",lowF:14,highF:34},{day:"Thu",icon:"flurries",lowF:13,highF:28,precipChance:40},{day:"Fri",icon:"sun",lowF:11,highF:31}],getTelemetry:e=>{let t=e==="severe"?14:e==="moderate"?10:6,o=e==="severe"?22:e==="moderate"?16:10;return[{icon:"sun",title:"Alpine UV & Glare",value:"Moderate \xB7 5",subtitle:"High snow reflection",detail:"Crisp mountain sunlight refracts off airborne snow plates, creating sparkling prisms.",testId:"extended-primary-readout",meterPct:50,meterGradient:"linear-gradient(90deg, #38BDF8 0%, #7DD3FC 45%, #FACC15 100%)"},{icon:"wind",title:"Ridge Breeze",value:`${t} mph`,subtitle:"Spindrift off peaks",detail:"Light westerly crest flow shakes crystalline flakes into sunlit blue sky.",isWindCompass:!0,windSpeedMph:t,windGustMph:o,windBearingDeg:270,windDirLabel:"270\xB0 W"},{icon:"snowflake",title:"Snow Quality",value:"Champagne",subtitle:"Dry alpine powder",detail:"Low humidity keeps snow crystals light, sparkling, and non-sticky."},{icon:"eye",title:"Visibility",value:"10 mi",subtitle:"Crystal clear peaks",detail:"Unobstructed views across the Elk Mountains through sunlit flurries."}]}},"wintry-mix":{id:"wintry-mix",label:"Wintry Mix",city:"Toronto",icon:"wintry-mix",audioProfile:"wintry-mix",levelLabels:["Light","Wintry Mix","Heavy"],intensityAriaLabel:"Wintry mix intensity",effectLabel:"Mixed Squall",pureEffectLabel:"Squall",effectIcon:"snowflake",effectButtonClass:"bg-sky-300/20 hover:bg-sky-300/30 border border-sky-100/35",rangeBarGradient:"linear-gradient(90deg, #60A5FA 0%, #93C5FD 50%, #E0F2FE 100%)",palettes:{day:{zenith:[.24,.31,.4],midSky:[.36,.43,.51],horizon:[.54,.59,.66],cloudLight:[.76,.81,.87],cloudDark:[.27,.33,.41],accentGlow:[.84,.9,.96],particleRgb:[232,243,255],fallbackGradient:"linear-gradient(180deg, #3D4F66 0%, #5C6E82 55%, #8A96A8 100%)",cardBg:"rgba(42, 54, 70, 0.50)",cardBgGpu:"rgba(42, 54, 70, 0.34)",cardBorder:"rgba(226, 240, 255, 0.24)",dockBg:"rgba(30, 41, 56, 0.82)",dockBgGpu:"rgba(30, 41, 56, 0.58)"},dusk:{zenith:[.11,.16,.25],midSky:[.22,.27,.38],horizon:[.4,.43,.53],cloudLight:[.58,.61,.72],cloudDark:[.13,.17,.26],accentGlow:[.76,.84,.96],particleRgb:[224,238,252],fallbackGradient:"linear-gradient(180deg, #1C2940 0%, #384561 55%, #666E87 100%)",cardBg:"rgba(28, 38, 56, 0.54)",cardBgGpu:"rgba(28, 38, 56, 0.38)",cardBorder:"rgba(218, 236, 252, 0.20)",dockBg:"rgba(20, 29, 46, 0.85)",dockBgGpu:"rgba(20, 29, 46, 0.62)"},night:{zenith:[.042,.07,.13],midSky:[.088,.13,.205],horizon:[.155,.21,.295],cloudLight:[.28,.35,.45],cloudDark:[.048,.072,.125],accentGlow:[.66,.82,.96],particleRgb:[216,236,255],fallbackGradient:"linear-gradient(180deg, #0B1221 0%, #162134 55%, #27364B 100%)",cardBg:"rgba(15, 25, 40, 0.58)",cardBgGpu:"rgba(15, 25, 40, 0.42)",cardBorder:"rgba(208, 230, 255, 0.18)",dockBg:"rgba(11, 19, 32, 0.86)",dockBgGpu:"rgba(11, 19, 32, 0.64)"}},getVisualConfig:e=>{let t=Ge(e);return{cloudCoverage:Math.min(.96,.82+t*.12),cloudSpeed:.72*t,cloudDarkness:.36+t*.14,sunStrength:0,sunPos:[.5,.8],rainbowStrength:0,cycloneSwirl:0,frostGlow:.24,snowDriftFog:.16,rainCount:Math.round(115*t),rainSpeed:710,rainSlant:118,rainWidth:1.1,snowCount:Math.round(95*t),snowSize:3.4,snowSpeedY:82,snowWindX:54,hailCount:0,hailSize:0,sleetCount:Math.round(65*t),frostSparkleCount:0,windStreakCount:Math.round(6*t),lightningMode:"none",lightningIntervalSec:0,cardColliderMode:"rain-splash"}},getHeaderData:(e,t)=>({tempF:t==="day"?33:t==="dusk"?32:30,highF:35,lowF:28,conditionLabel:e==="light"?"Light Wintry Mix":e==="moderate"?"Wintry Mix":"Heavy Wintry Mix",summaryText:"A slushy mix of wet snowflakes, cold rain, and occasional sleet pellets is sweeping off Lake Ontario."}),getHourly:(e,t)=>{let o=t==="day"?33:t==="dusk"?32:30,i=e==="severe"?"95%":e==="moderate"?"85%":"75%";return[{time:"Now",icon:"wintry-mix",tempF:o,badge:i,isNow:!0},{time:"2 PM",icon:"wintry-mix",tempF:o,badge:i},{time:"3 PM",icon:"sleet",tempF:o-1,badge:"80%"},{time:"4:56",icon:"sunset",tempF:o-1,isEvent:!0},{time:"5 PM",icon:"wintry-mix",tempF:o-2,badge:"75%"},{time:"6 PM",icon:"snow",tempF:o-2,badge:"70%"},{time:"7 PM",icon:"snow",tempF:o-3,badge:"60%"},{time:"8 PM",icon:"flurries",tempF:o-4,badge:"45%"},{time:"9 PM",icon:"cloudy",tempF:o-5},{time:"10 PM",icon:"moon-cloudy",tempF:o-5}]},getDaily:()=>[{day:"Today",icon:"wintry-mix",lowF:28,highF:35,precipChance:90,isToday:!0},{day:"Thu",icon:"snow",lowF:22,highF:30,precipChance:75},{day:"Fri",icon:"partly-cloudy",lowF:18,highF:29},{day:"Sat",icon:"sun",lowF:20,highF:33},{day:"Sun",icon:"wintry-mix",lowF:29,highF:36,precipChance:80},{day:"Mon",icon:"rain",lowF:33,highF:41,precipChance:70},{day:"Tue",icon:"cloudy",lowF:28,highF:36},{day:"Wed",icon:"flurries",lowF:21,highF:30,precipChance:40},{day:"Thu",icon:"partly-cloudy",lowF:19,highF:31},{day:"Fri",icon:"sun",lowF:22,highF:35}],getTelemetry:e=>{let t=e==="severe"?22:e==="moderate"?16:11,o=e==="severe"?34:e==="moderate"?25:18;return[{icon:"droplets",title:"Mixed Precip",value:e==="severe"?"0.42\u2033":"0.24\u2033",subtitle:"Rain, wet snow & sleet",detail:"Slushy accumulation near the freezing line creates slippery evening commutes.",testId:"extended-primary-readout"},{icon:"wind",title:"Lake Wind",value:`${t} mph`,subtitle:"Raw easterly flow",detail:"Damp easterly winds off Lake Ontario keep conditions raw along the waterfront.",isWindCompass:!0,windSpeedMph:t,windGustMph:o,windBearingDeg:80,windDirLabel:"80\xB0 E"},{icon:"thermometer",title:"Feels Like",value:"22\xB0",subtitle:"Hovering near 32\xB0",detail:"Surface temperatures straddle freezing, causing precipitation type to shift block-by-block."},{icon:"eye",title:"Visibility",value:e==="severe"?"1.5 mi":"2.8 mi",subtitle:"Misty slush veil",detail:"CN Tower upper pod obscured inside low Great Lakes stratus."}]}},blizzard:{id:"blizzard",label:"Blizzard",city:"Buffalo",icon:"blizzard",audioProfile:"blizzard",levelLabels:["Severe","Blizzard","Whiteout"],intensityAriaLabel:"Blizzard severity",effectLabel:"Whiteout Gust",pureEffectLabel:"Whiteout",effectIcon:"wind",effectButtonClass:"bg-white/25 hover:bg-white/35 border border-sky-100/45",rangeBarGradient:"linear-gradient(90deg, #60A5FA 0%, #BAE6FD 50%, #F8FAFC 100%)",palettes:{day:{zenith:[.46,.54,.63],midSky:[.62,.69,.76],horizon:[.8,.84,.89],cloudLight:[.95,.97,1],cloudDark:[.48,.56,.66],accentGlow:[.96,.98,1],particleRgb:[252,254,255],fallbackGradient:"linear-gradient(180deg, #758AA1 0%, #9EB0C2 55%, #CCD6E3 100%)",cardBg:"rgba(54, 68, 86, 0.52)",cardBgGpu:"rgba(54, 68, 86, 0.38)",cardBorder:"rgba(244, 250, 255, 0.30)",dockBg:"rgba(38, 50, 68, 0.84)",dockBgGpu:"rgba(38, 50, 68, 0.62)"},dusk:{zenith:[.16,.22,.34],midSky:[.3,.36,.5],horizon:[.54,.58,.7],cloudLight:[.78,.82,.92],cloudDark:[.22,.27,.4],accentGlow:[.86,.9,1],particleRgb:[246,250,255],fallbackGradient:"linear-gradient(180deg, #293857 0%, #4D5C80 55%, #8A94B3 100%)",cardBg:"rgba(32, 42, 64, 0.56)",cardBgGpu:"rgba(32, 42, 64, 0.40)",cardBorder:"rgba(236, 244, 255, 0.25)",dockBg:"rgba(24, 32, 52, 0.86)",dockBgGpu:"rgba(24, 32, 52, 0.64)"},night:{zenith:[.06,.095,.17],midSky:[.13,.185,.29],horizon:[.24,.31,.43],cloudLight:[.42,.49,.62],cloudDark:[.08,.12,.2],accentGlow:[.8,.9,1],particleRgb:[242,248,255],fallbackGradient:"linear-gradient(180deg, #0F182B 0%, #212F4A 55%, #3D4F6E 100%)",cardBg:"rgba(18, 28, 46, 0.60)",cardBgGpu:"rgba(18, 28, 46, 0.44)",cardBorder:"rgba(224, 238, 255, 0.22)",dockBg:"rgba(14, 22, 38, 0.88)",dockBgGpu:"rgba(14, 22, 38, 0.66)"}},getVisualConfig:e=>{let t=Ge(e);return{cloudCoverage:.96,cloudSpeed:2.3*t,cloudDarkness:.26+t*.12,sunStrength:0,sunPos:[.5,.8],rainbowStrength:0,cycloneSwirl:0,frostGlow:.55,snowDriftFog:Math.min(.95,.68+t*.16),rainCount:0,rainSpeed:0,rainSlant:0,rainWidth:0,snowCount:Math.round(360*t),snowSize:3.4,snowSpeedY:145,snowWindX:340,hailCount:0,hailSize:0,sleetCount:0,frostSparkleCount:Math.round(25*t),windStreakCount:Math.round(26*t),lightningMode:"none",lightningIntervalSec:0,cardColliderMode:"snow-cap"}},getHeaderData:(e,t)=>({tempF:t==="day"?14:t==="dusk"?11:7,highF:17,lowF:4,conditionLabel:e==="light"?"Severe Snowstorm":e==="moderate"?"Blizzard":"Whiteout Blizzard",summaryText:"Blizzard Warning in effect: fierce Lake Erie snow bands and 65 mph gusts are producing zero-visibility whiteouts."}),getHourly:(e,t)=>{let o=t==="day"?14:t==="dusk"?11:7,i=e==="severe"?"100%":e==="moderate"?"95%":"90%";return[{time:"Now",icon:"blizzard",tempF:o,badge:i,isNow:!0},{time:"2 PM",icon:"blizzard",tempF:o,badge:i},{time:"3 PM",icon:"blizzard",tempF:o-1,badge:"95%"},{time:"4:48",icon:"sunset",tempF:o-2,isEvent:!0},{time:"5 PM",icon:"blizzard",tempF:o-3,badge:"90%"},{time:"6 PM",icon:"blowing-snow",tempF:o-4,badge:"85%"},{time:"7 PM",icon:"blowing-snow",tempF:o-5,badge:"75%"},{time:"8 PM",icon:"snow",tempF:o-6,badge:"65%"},{time:"9 PM",icon:"snow",tempF:o-7,badge:"55%"},{time:"10 PM",icon:"flurries",tempF:o-8,badge:"40%"}]},getDaily:()=>[{day:"Today",icon:"blizzard",lowF:4,highF:17,precipChance:100,isToday:!0},{day:"Thu",icon:"blowing-snow",lowF:2,highF:16,precipChance:80},{day:"Fri",icon:"snow",lowF:6,highF:20,precipChance:70},{day:"Sat",icon:"flurries",lowF:10,highF:24,precipChance:40},{day:"Sun",icon:"partly-cloudy",lowF:12,highF:28},{day:"Mon",icon:"cloudy",lowF:16,highF:31},{day:"Tue",icon:"snow",lowF:15,highF:27,precipChance:75},{day:"Wed",icon:"flurries",lowF:11,highF:25,precipChance:45},{day:"Thu",icon:"partly-cloudy",lowF:13,highF:29},{day:"Fri",icon:"sun",lowF:16,highF:33}],getTelemetry:e=>{let t=e==="severe"?58:e==="moderate"?48:36,o=e==="severe"?76:e==="moderate"?65:50;return[{icon:"eye",title:"Visibility",value:e==="severe"?"0.1 mi":e==="moderate"?"0.25 mi":"0.5 mi",subtitle:"Whiteout conditions",detail:"Travel is hazardous across Western New York as wind-whipped snow buries roadways.",testId:"extended-primary-readout"},{icon:"wind",title:"Blizzard Wind",value:`${t} mph`,subtitle:"Howling lake gusts",detail:"Sustained gales off Lake Erie pile multi-foot drifts against windward walls.",isWindCompass:!0,windSpeedMph:t,windGustMph:o,windBearingDeg:240,windDirLabel:"240\xB0 WSW"},{icon:"snowflake",title:"Snow Rate",value:e==="severe"?"3.5\u2033/hr":"2.2\u2033/hr",subtitle:"18\u201326\u2033 storm total",detail:"Intense lake-effect snow plumes locked over downtown Buffalo."},{icon:"thermometer",title:"Wind Chill",value:e==="severe"?"-18\xB0":"-11\xB0",subtitle:"Dangerous exposure",detail:"Extreme gusts strip heat rapidly; stay indoors until the band shifts south."}]}},"blowing-snow":{id:"blowing-snow",label:"Blowing Snow",city:"Minneapolis",icon:"blowing-snow",audioProfile:"blowing-snow",levelLabels:["Drifting","Blowing","Ground Blizzard"],intensityAriaLabel:"Snow drift intensity",effectLabel:"Snow Drift Gust",pureEffectLabel:"Drift",effectIcon:"wind",effectButtonClass:"bg-sky-200/25 hover:bg-sky-200/35 border border-white/40",rangeBarGradient:"linear-gradient(90deg, #38BDF8 0%, #BAE6FD 55%, #F8FAFC 100%)",palettes:{day:{zenith:[.22,.42,.66],midSky:[.44,.6,.78],horizon:[.82,.88,.94],cloudLight:[.95,.97,1],cloudDark:[.46,.58,.72],accentGlow:[.96,.98,1],particleRgb:[250,253,255],fallbackGradient:"linear-gradient(180deg, #386BA8 0%, #7099C7 55%, #D1E0F0 100%)",cardBg:"rgba(42, 68, 100, 0.50)",cardBgGpu:"rgba(42, 68, 100, 0.34)",cardBorder:"rgba(240, 248, 255, 0.30)",dockBg:"rgba(30, 50, 76, 0.82)",dockBgGpu:"rgba(30, 50, 76, 0.58)"},dusk:{zenith:[.12,.2,.38],midSky:[.28,.36,.55],horizon:[.64,.64,.76],cloudLight:[.84,.84,.94],cloudDark:[.2,.26,.42],accentGlow:[.92,.88,.98],particleRgb:[246,250,255],fallbackGradient:"linear-gradient(180deg, #1F3361 0%, #475C8C 55%, #A3A3C2 100%)",cardBg:"rgba(32, 42, 68, 0.54)",cardBgGpu:"rgba(32, 42, 68, 0.38)",cardBorder:"rgba(234, 242, 255, 0.25)",dockBg:"rgba(24, 32, 54, 0.85)",dockBgGpu:"rgba(24, 32, 54, 0.62)"},night:{zenith:[.045,.085,.17],midSky:[.1,.165,.28],horizon:[.22,.3,.44],cloudLight:[.4,.49,.64],cloudDark:[.06,.1,.19],accentGlow:[.76,.88,1],particleRgb:[238,246,255],fallbackGradient:"linear-gradient(180deg, #0B162B 0%, #1A2A47 55%, #384D70 100%)",cardBg:"rgba(16, 28, 48, 0.58)",cardBgGpu:"rgba(16, 28, 48, 0.42)",cardBorder:"rgba(220, 236, 255, 0.20)",dockBg:"rgba(12, 22, 38, 0.86)",dockBgGpu:"rgba(12, 22, 38, 0.64)"}},getVisualConfig:(e,t)=>{let o=Ge(e);return{cloudCoverage:.35,cloudSpeed:1.65*o,cloudDarkness:.16,sunStrength:t==="night"?0:t==="dusk"?.36:.45,sunPos:[.7,t==="dusk"?.22:.64],rainbowStrength:0,cycloneSwirl:0,frostGlow:.48,snowDriftFog:Math.min(.88,.52+o*.16),rainCount:0,rainSpeed:0,rainSlant:0,rainWidth:0,snowCount:Math.round(240*o),snowSize:2.8,snowSpeedY:42,snowWindX:380,hailCount:0,hailSize:0,sleetCount:0,frostSparkleCount:Math.round(32*o),windStreakCount:Math.round(22*o),lightningMode:"none",lightningIntervalSec:0,cardColliderMode:"snow-cap"}},getHeaderData:(e,t)=>({tempF:t==="day"?9:t==="dusk"?4:-1,highF:12,lowF:-4,conditionLabel:e==="light"?"Drifting Snow":e==="moderate"?"Blowing Snow":"Ground Blizzard",summaryText:"Even under a bright winter sky, biting northwest gales are lifting loose powder off the plains into swirling snow plumes."}),getHourly:(e,t)=>{let o=t==="day"?9:t==="dusk"?4:-1;return[{time:"Now",icon:"blowing-snow",tempF:o,isNow:!0},{time:"2 PM",icon:"blowing-snow",tempF:o+1},{time:"3 PM",icon:"blowing-snow",tempF:o},{time:"4 PM",icon:"blowing-snow",tempF:o-2},{time:"4:59",icon:"sunset",tempF:o-4,isEvent:!0},{time:"6 PM",icon:"blowing-snow",tempF:o-6},{time:"7 PM",icon:"windy",tempF:o-8},{time:"8 PM",icon:"frigid",tempF:o-9},{time:"9 PM",icon:"frigid",tempF:o-10},{time:"10 PM",icon:"frigid",tempF:o-11}]},getDaily:()=>[{day:"Today",icon:"blowing-snow",lowF:-4,highF:12,isToday:!0},{day:"Thu",icon:"frigid",lowF:-9,highF:6},{day:"Fri",icon:"sun",lowF:-6,highF:14},{day:"Sat",icon:"partly-cloudy",lowF:2,highF:20},{day:"Sun",icon:"snow",lowF:8,highF:22,precipChance:75},{day:"Mon",icon:"blowing-snow",lowF:-2,highF:13},{day:"Tue",icon:"sun",lowF:-5,highF:15},{day:"Wed",icon:"partly-cloudy",lowF:4,highF:23},{day:"Thu",icon:"flurries",lowF:10,highF:25,precipChance:35},{day:"Fri",icon:"sun",lowF:6,highF:21}],getTelemetry:e=>{let t=e==="severe"?42:e==="moderate"?32:23,o=e==="severe"?58:e==="moderate"?46:34,i=e==="severe"?"0.5 mi":e==="moderate"?"1.2 mi":"2.5 mi";return[{icon:"wind",title:"Prairie Gusts",value:`${t} mph`,subtitle:"Ground-level snow plumes",detail:"Strong northwest winds whip fresh dry snow horizontally across open highways.",testId:"extended-primary-readout",isWindCompass:!0,windSpeedMph:t,windGustMph:o,windBearingDeg:315,windDirLabel:"315\xB0 NW"},{icon:"eye",title:"Surface Visibility",value:i,subtitle:"Clear overhead, hazy low",detail:"Sun shines above while dense snow ribbons race across ground level."},{icon:"thermometer",title:"Wind Chill",value:e==="severe"?"-22\xB0":"-14\xB0",subtitle:"Biting plains wind",detail:"Exposed skin cools rapidly in steady sub-freezing airflow."},{icon:"snowflake",title:"Drift Depth",value:e==="severe"?"2\u20133 ft":"1\u20132 ft",subtitle:"Deep leeward drifts",detail:"Freshly cleared driveways rapidly refill along north-south corridors."}]}},"freezing-drizzle":{id:"freezing-drizzle",label:"Freezing Drizzle",city:"Montreal",icon:"freezing-drizzle",audioProfile:"freezing-drizzle",levelLabels:["Light","Freezing","Glaze"],intensityAriaLabel:"Freezing drizzle intensity",effectLabel:"Ice Mist",pureEffectLabel:"Glaze",effectIcon:"snowflake",effectButtonClass:"bg-cyan-200/20 hover:bg-cyan-200/30 border border-cyan-100/40",rangeBarGradient:"linear-gradient(90deg, #67E8F9 0%, #93C5FD 55%, #E0F2FE 100%)",palettes:{day:{zenith:[.3,.37,.45],midSky:[.43,.49,.57],horizon:[.62,.67,.74],cloudLight:[.8,.85,.9],cloudDark:[.33,.39,.47],accentGlow:[.8,.93,1],particleRgb:[224,242,255],fallbackGradient:"linear-gradient(180deg, #4D5E73 0%, #6E7D91 55%, #9EABBD 100%)",cardBg:"rgba(46, 58, 74, 0.48)",cardBgGpu:"rgba(46, 58, 74, 0.32)",cardBorder:"rgba(218, 242, 255, 0.28)",dockBg:"rgba(34, 44, 58, 0.82)",dockBgGpu:"rgba(34, 44, 58, 0.58)"},dusk:{zenith:[.13,.18,.28],midSky:[.24,.29,.41],horizon:[.44,.47,.58],cloudLight:[.62,.66,.76],cloudDark:[.15,.19,.28],accentGlow:[.74,.88,.98],particleRgb:[218,238,255],fallbackGradient:"linear-gradient(180deg, #212E47 0%, #3D4A69 55%, #707894 100%)",cardBg:"rgba(30, 40, 58, 0.54)",cardBgGpu:"rgba(30, 40, 58, 0.38)",cardBorder:"rgba(214, 238, 255, 0.22)",dockBg:"rgba(22, 31, 48, 0.85)",dockBgGpu:"rgba(22, 31, 48, 0.62)"},night:{zenith:[.045,.075,.135],midSky:[.095,.14,.22],horizon:[.165,.225,.315],cloudLight:[.3,.38,.48],cloudDark:[.05,.08,.13],accentGlow:[.66,.86,1],particleRgb:[210,236,255],fallbackGradient:"linear-gradient(180deg, #0B1322 0%, #182438 55%, #2A3950 100%)",cardBg:"rgba(16, 26, 42, 0.58)",cardBgGpu:"rgba(16, 26, 42, 0.42)",cardBorder:"rgba(204, 234, 255, 0.20)",dockBg:"rgba(12, 20, 34, 0.86)",dockBgGpu:"rgba(12, 20, 34, 0.64)"}},getVisualConfig:e=>{let t=Ge(e);return{cloudCoverage:Math.min(.96,.84+t*.1),cloudSpeed:.32*t,cloudDarkness:.28+t*.1,sunStrength:0,sunPos:[.5,.8],rainbowStrength:0,cycloneSwirl:0,frostGlow:.35+t*.12,snowDriftFog:.24,rainCount:Math.round(145*t),rainSpeed:280,rainSlant:42,rainWidth:.7,snowCount:0,snowSize:0,snowSpeedY:0,snowWindX:0,hailCount:0,hailSize:0,sleetCount:0,frostSparkleCount:Math.round(28*t),windStreakCount:0,lightningMode:"none",lightningIntervalSec:0,cardColliderMode:"ice-glaze"}},getHeaderData:(e,t)=>({tempF:t==="day"?28:t==="dusk"?27:25,highF:30,lowF:23,conditionLabel:e==="light"?"Light Freezing Drizzle":e==="moderate"?"Freezing Drizzle":"Glazing Drizzle",summaryText:"Supercooled misty drizzle is freezing on contact across Montreal sidewalks, handrails, and Mount Royal stairs."}),getHourly:(e,t)=>{let o=t==="day"?28:t==="dusk"?27:25,i=e==="severe"?"85%":e==="moderate"?"70%":"55%";return[{time:"Now",icon:"freezing-drizzle",tempF:o,badge:i,isNow:!0},{time:"2 PM",icon:"freezing-drizzle",tempF:o,badge:i},{time:"3 PM",icon:"freezing-drizzle",tempF:o-1,badge:"65%"},{time:"4:31",icon:"sunset",tempF:o-1,isEvent:!0},{time:"5 PM",icon:"freezing-drizzle",tempF:o-2,badge:"60%"},{time:"6 PM",icon:"fog",tempF:o-2},{time:"7 PM",icon:"cloudy",tempF:o-3},{time:"8 PM",icon:"flurries",tempF:o-4,badge:"35%"},{time:"9 PM",icon:"cloudy",tempF:o-4},{time:"10 PM",icon:"moon-cloudy",tempF:o-5}]},getDaily:()=>[{day:"Today",icon:"freezing-drizzle",lowF:23,highF:30,precipChance:75,isToday:!0},{day:"Thu",icon:"cloudy",lowF:18,highF:27},{day:"Fri",icon:"snow",lowF:16,highF:25,precipChance:80},{day:"Sat",icon:"flurries",lowF:12,highF:23,precipChance:40},{day:"Sun",icon:"partly-cloudy",lowF:10,highF:24},{day:"Mon",icon:"freezing-drizzle",lowF:21,highF:29,precipChance:65},{day:"Tue",icon:"sleet",lowF:24,highF:32,precipChance:75},{day:"Wed",icon:"cloudy",lowF:19,highF:28},{day:"Thu",icon:"sun",lowF:14,highF:26},{day:"Fri",icon:"partly-cloudy",lowF:16,highF:29}],getTelemetry:e=>{let t=e==="severe"?"0.14\u2033":e==="moderate"?"0.08\u2033":"0.03\u2033",o=e==="severe"?14:e==="moderate"?10:6,i=e==="severe"?21:e==="moderate"?15:10;return[{icon:"snowflake",title:"Ice Accretion",value:t,subtitle:"Thin black-ice glaze",detail:"Invisible ice film forming instantly on untreated concrete and metal railings.",testId:"extended-primary-readout"},{icon:"wind",title:"Valley Wind",value:`${o} mph`,subtitle:"St. Lawrence drainage",detail:"Chilly northeast flow funnels shallow sub-freezing air along the river valley.",isWindCompass:!0,windSpeedMph:o,windGustMph:i,windBearingDeg:40,windDirLabel:"40\xB0 NE"},{icon:"thermometer",title:"Feels Like",value:"18\xB0",subtitle:"Damp freezing mist",detail:"High humidity and sub-freezing mist chill surfaces below 28\xB0."},{icon:"eye",title:"Visibility",value:e==="severe"?"1.5 mi":"2.5 mi",subtitle:"Freezing mist veil",detail:"Low stratus and supercooled mist soften skyline edges across Old Montreal."}]}},"freezing-rain":{id:"freezing-rain",label:"Freezing Rain",city:"Ottawa",icon:"freezing-rain",audioProfile:"freezing-rain",levelLabels:["Light","Freezing Rain","Ice Storm"],intensityAriaLabel:"Freezing rain intensity",effectLabel:"Glaze Squall",pureEffectLabel:"Glaze",effectIcon:"rain",effectButtonClass:"bg-cyan-300/25 hover:bg-cyan-300/35 border border-cyan-100/45",rangeBarGradient:"linear-gradient(90deg, #38BDF8 0%, #67E8F9 55%, #E0F2FE 100%)",palettes:{day:{zenith:[.18,.25,.34],midSky:[.28,.36,.46],horizon:[.46,.54,.63],cloudLight:[.68,.76,.84],cloudDark:[.2,.27,.36],accentGlow:[.74,.92,1],particleRgb:[224,245,255],fallbackGradient:"linear-gradient(180deg, #2E4057 0%, #475C75 55%, #758AA1 100%)",cardBg:"rgba(32, 46, 64, 0.52)",cardBgGpu:"rgba(32, 46, 64, 0.36)",cardBorder:"rgba(208, 240, 255, 0.30)",dockBg:"rgba(22, 34, 50, 0.84)",dockBgGpu:"rgba(22, 34, 50, 0.60)"},dusk:{zenith:[.09,.14,.24],midSky:[.18,.24,.36],horizon:[.35,.4,.52],cloudLight:[.52,.58,.7],cloudDark:[.1,.15,.24],accentGlow:[.7,.88,1],particleRgb:[216,240,255],fallbackGradient:"linear-gradient(180deg, #17243D 0%, #2E3D5C 55%, #596685 100%)",cardBg:"rgba(24, 34, 54, 0.56)",cardBgGpu:"rgba(24, 34, 54, 0.40)",cardBorder:"rgba(204, 236, 255, 0.24)",dockBg:"rgba(18, 27, 44, 0.86)",dockBgGpu:"rgba(18, 27, 44, 0.64)"},night:{zenith:[.03,.06,.12],midSky:[.07,.115,.195],horizon:[.135,.195,.285],cloudLight:[.25,.34,.45],cloudDark:[.035,.06,.11],accentGlow:[.6,.86,1],particleRgb:[208,238,255],fallbackGradient:"linear-gradient(180deg, #080F1F 0%, #121D32 55%, #223249 100%)",cardBg:"rgba(13, 22, 38, 0.60)",cardBgGpu:"rgba(13, 22, 38, 0.44)",cardBorder:"rgba(196, 234, 255, 0.22)",dockBg:"rgba(10, 17, 30, 0.88)",dockBgGpu:"rgba(10, 17, 30, 0.66)"}},getVisualConfig:e=>{let t=Ge(e);return{cloudCoverage:Math.min(.97,.86+t*.1),cloudSpeed:.88*t,cloudDarkness:.46+t*.15,sunStrength:0,sunPos:[.5,.8],rainbowStrength:0,cycloneSwirl:0,frostGlow:Math.min(.75,.45+t*.16),snowDriftFog:.14,rainCount:Math.round(280*t),rainSpeed:790,rainSlant:130,rainWidth:1.3,snowCount:0,snowSize:0,snowSpeedY:0,snowWindX:0,hailCount:0,hailSize:0,sleetCount:Math.round(35*t),frostSparkleCount:Math.round(24*t),windStreakCount:Math.round(10*t),lightningMode:"none",lightningIntervalSec:0,cardColliderMode:"ice-glaze"}},getHeaderData:(e,t)=>({tempF:t==="day"?29:t==="dusk"?28:26,highF:31,lowF:24,conditionLabel:e==="light"?"Light Freezing Rain":e==="moderate"?"Freezing Rain":"Ice Storm",summaryText:"Freezing Rain Warning: steady rain is encasing Ottawa branches, power lines, and roadways in thick clear glaze ice."}),getHourly:(e,t)=>{let o=t==="day"?29:t==="dusk"?28:26,i=e==="severe"?"100%":e==="moderate"?"95%":"80%";return[{time:"Now",icon:"freezing-rain",tempF:o,badge:i,isNow:!0},{time:"2 PM",icon:"freezing-rain",tempF:o,badge:i},{time:"3 PM",icon:"freezing-rain",tempF:o-1,badge:"90%"},{time:"4:38",icon:"sunset",tempF:o-1,isEvent:!0},{time:"5 PM",icon:"freezing-rain",tempF:o-2,badge:"85%"},{time:"6 PM",icon:"sleet",tempF:o-2,badge:"75%"},{time:"7 PM",icon:"freezing-drizzle",tempF:o-3,badge:"60%"},{time:"8 PM",icon:"cloudy",tempF:o-4},{time:"9 PM",icon:"cloudy",tempF:o-5},{time:"10 PM",icon:"moon-cloudy",tempF:o-6}]},getDaily:()=>[{day:"Today",icon:"freezing-rain",lowF:24,highF:31,precipChance:95,isToday:!0},{day:"Thu",icon:"freezing-drizzle",lowF:20,highF:29,precipChance:60},{day:"Fri",icon:"cloudy",lowF:16,highF:26},{day:"Sat",icon:"partly-cloudy",lowF:12,highF:25},{day:"Sun",icon:"sun",lowF:10,highF:28},{day:"Mon",icon:"snow",lowF:18,highF:29,precipChance:80},{day:"Tue",icon:"flurries",lowF:15,highF:26,precipChance:40},{day:"Wed",icon:"partly-cloudy",lowF:11,highF:24},{day:"Thu",icon:"sun",lowF:12,highF:27},{day:"Fri",icon:"cloudy",lowF:19,highF:31}],getTelemetry:e=>{let t=e==="severe"?"0.65\u2033":e==="moderate"?"0.35\u2033":"0.15\u2033",o=e==="severe"?22:e==="moderate"?16:11,i=e==="severe"?35:e==="moderate"?26:17;return[{icon:"snowflake",title:"Ice Accumulation",value:t,subtitle:"Heavy clear glaze",detail:"Significant ice load weighing down tree limbs and utility lines along the Rideau Canal.",testId:"extended-primary-readout"},{icon:"wind",title:"Wind",value:`${o} mph`,subtitle:"Ice-laden gust risk",detail:"Northeast winds add stress to glazed branches and power spans.",isWindCompass:!0,windSpeedMph:o,windGustMph:i,windBearingDeg:50,windDirLabel:"50\xB0 NE"},{icon:"gauge",title:"Pressure",value:"1004 mb",subtitle:"Falling slowly",detail:"Warm front overriding trapped sub-freezing Ottawa Valley air."},{icon:"eye",title:"Visibility",value:e==="severe"?"1.2 mi":"2.2 mi",subtitle:"Heavy icy rain curtain",detail:"Glare reflects sharply off ice-coated Parliament Hill streets."}]}},hurricane:{id:"hurricane",label:"Hurricane",city:"Miami",icon:"hurricane",audioProfile:"hurricane",levelLabels:["Cat 1","Cat 3","Cat 5"],intensityAriaLabel:"Hurricane category",effectLabel:"Eyewall Gust",pureEffectLabel:"Eyewall",effectIcon:"wind",effectButtonClass:"bg-rose-400/25 hover:bg-rose-400/35 border border-rose-200/40",rangeBarGradient:"linear-gradient(90deg, #38BDF8 0%, #FB923C 55%, #F43F5E 100%)",palettes:{day:{zenith:[.048,.082,.125],midSky:[.105,.16,.21],horizon:[.215,.285,.335],cloudLight:[.42,.5,.56],cloudDark:[.038,.062,.095],accentGlow:[.64,.82,.88],particleRgb:[206,228,240],fallbackGradient:"linear-gradient(180deg, #0C1520 0%, #1B2936 55%, #374955 100%)",cardBg:"rgba(15, 27, 36, 0.58)",cardBgGpu:"rgba(15, 27, 36, 0.42)",cardBorder:"rgba(198, 228, 240, 0.20)",dockBg:"rgba(10, 19, 27, 0.88)",dockBgGpu:"rgba(10, 19, 27, 0.66)"},dusk:{zenith:[.04,.068,.12],midSky:[.115,.145,.215],horizon:[.27,.23,.28],cloudLight:[.4,.39,.46],cloudDark:[.035,.055,.098],accentGlow:[.76,.64,.68],particleRgb:[204,220,236],fallbackGradient:"linear-gradient(180deg, #0A111F 0%, #1D2537 55%, #453B47 100%)",cardBg:"rgba(18, 22, 36, 0.60)",cardBgGpu:"rgba(18, 22, 36, 0.44)",cardBorder:"rgba(220, 218, 238, 0.18)",dockBg:"rgba(13, 17, 28, 0.88)",dockBgGpu:"rgba(13, 17, 28, 0.66)"},night:{zenith:[.015,.03,.058],midSky:[.038,.072,.11],horizon:[.082,.132,.18],cloudLight:[.17,.24,.31],cloudDark:[.012,.024,.048],accentGlow:[.52,.76,.86],particleRgb:[188,218,236],fallbackGradient:"linear-gradient(180deg, #04080F 0%, #0A121C 55%, #15222E 100%)",cardBg:"rgba(9, 18, 28, 0.62)",cardBgGpu:"rgba(9, 18, 28, 0.46)",cardBorder:"rgba(188, 224, 240, 0.16)",dockBg:"rgba(6, 13, 21, 0.90)",dockBgGpu:"rgba(6, 13, 21, 0.68)"}},getVisualConfig:e=>{let t=Ge(e);return{cloudCoverage:.97,cloudSpeed:2.9*t,cloudDarkness:.78+t*.14,sunStrength:0,sunPos:[.5,.52],rainbowStrength:0,cycloneSwirl:Math.min(1,.82+t*.14),frostGlow:0,snowDriftFog:.06,rainCount:Math.round(460*t),rainSpeed:1360,rainSlant:490,rainWidth:1.02,snowCount:0,snowSize:0,snowSpeedY:0,snowWindX:0,hailCount:0,hailSize:0,sleetCount:0,frostSparkleCount:0,windStreakCount:Math.round(28*t),lightningMode:"outer-band",lightningIntervalSec:e==="severe"?3.2:e==="moderate"?4.8:6.8,cardColliderMode:"rain-splash"}},getHeaderData:(e,t)=>({tempF:t==="day"?79:t==="dusk"?77:76,highF:81,lowF:74,conditionLabel:e==="light"?"Category 1 Hurricane":e==="moderate"?"Category 3 Hurricane":"Category 5 Hurricane",summaryText:"Hurricane Warning: violent spiraling eyewall bands, horizontal rain sheets, and life-threatening storm surge along Biscayne Bay."}),getHourly:(e,t)=>{let o=t==="day"?79:t==="dusk"?77:76;return[{time:"Now",icon:"hurricane",tempF:o,badge:"100%",isNow:!0},{time:"3 PM",icon:"hurricane",tempF:o,badge:"100%"},{time:"4 PM",icon:"hurricane",tempF:o-1,badge:"100%"},{time:"5 PM",icon:"hurricane",tempF:o-1,badge:"95%"},{time:"6 PM",icon:"tropical-storm",tempF:o-2,badge:"95%"},{time:"7:22",icon:"sunset",tempF:o-2,isEvent:!0},{time:"8 PM",icon:"tropical-storm",tempF:o-3,badge:"90%"},{time:"9 PM",icon:"heavy-rain",tempF:o-3,badge:"85%"},{time:"10 PM",icon:"heavy-rain",tempF:o-4,badge:"75%"},{time:"11 PM",icon:"rain",tempF:o-4,badge:"60%"}]},getDaily:()=>[{day:"Today",icon:"hurricane",lowF:74,highF:81,precipChance:100,isToday:!0},{day:"Thu",icon:"tropical-storm",lowF:75,highF:83,precipChance:90},{day:"Fri",icon:"rain",lowF:76,highF:85,precipChance:70},{day:"Sat",icon:"partly-cloudy",lowF:77,highF:87},{day:"Sun",icon:"sun",lowF:78,highF:89},{day:"Mon",icon:"sun-showers",lowF:78,highF:88,precipChance:35},{day:"Tue",icon:"partly-cloudy",lowF:77,highF:89},{day:"Wed",icon:"isolated-thunder",lowF:77,highF:88,precipChance:45},{day:"Thu",icon:"partly-cloudy",lowF:78,highF:89},{day:"Fri",icon:"sun",lowF:78,highF:90}],getTelemetry:e=>{let t=e==="severe"?160:e==="moderate"?125:85,o=e==="severe"?195:e==="moderate"?155:105,i=e==="severe"?"916 mb":e==="moderate"?"948 mb":"978 mb",r=e==="severe"?"12\u201316 ft":e==="moderate"?"7\u201310 ft":"3\u20135 ft";return[{icon:"wind",title:"Eyewall Winds",value:`${t} mph`,subtitle:`Gusts to ${o} mph`,detail:"Extreme cyclonic rotation bending palms flat along Miami Beach.",testId:"extended-primary-readout",isWindCompass:!0,windSpeedMph:t,windGustMph:o,windBearingDeg:110,windDirLabel:"110\xB0 ESE"},{icon:"gauge",title:"Central Pressure",value:i,subtitle:"Deepening eye",detail:"Steep barometric gradient fueling violent inner eyewall convection."},{icon:"droplets",title:"Storm Surge",value:r,subtitle:"Above normal tide",detail:"Coastal inundation surging into low-lying barrier islands and canals."},{icon:"droplets",title:"Rainfall Rate",value:e==="severe"?"3.4\u2033/hr":"2.4\u2033/hr",subtitle:"10\u201315\u2033 storm total",detail:"Horizontal rain bands reduce visibility to near zero across causeways."}]}},"tropical-storm":{id:"tropical-storm",label:"Tropical Storm",city:"San Juan",icon:"tropical-storm",audioProfile:"tropical-storm",levelLabels:["Depression","Tropical Storm","Strong"],intensityAriaLabel:"Tropical storm intensity",effectLabel:"Rainband Surge",pureEffectLabel:"Rainband",effectIcon:"wind",effectButtonClass:"bg-teal-300/25 hover:bg-teal-300/35 border border-teal-100/40",rangeBarGradient:"linear-gradient(90deg, #38BDF8 0%, #2DD4BF 55%, #F59E0B 100%)",palettes:{day:{zenith:[.075,.145,.205],midSky:[.145,.235,.305],horizon:[.28,.385,.44],cloudLight:[.54,.64,.7],cloudDark:[.065,.115,.168],accentGlow:[.7,.86,.9],particleRgb:[212,234,245],fallbackGradient:"linear-gradient(180deg, #132534 0%, #253C4E 55%, #476270 100%)",cardBg:"rgba(20, 36, 48, 0.55)",cardBgGpu:"rgba(20, 36, 48, 0.39)",cardBorder:"rgba(204, 234, 245, 0.21)",dockBg:"rgba(14, 27, 38, 0.86)",dockBgGpu:"rgba(14, 27, 38, 0.63)"},dusk:{zenith:[.06,.105,.185],midSky:[.155,.195,.295],horizon:[.34,.3,.36],cloudLight:[.5,.49,.58],cloudDark:[.06,.088,.155],accentGlow:[.82,.68,.68],particleRgb:[210,226,242],fallbackGradient:"linear-gradient(180deg, #0F1B2F 0%, #27324B 55%, #574D5C 100%)",cardBg:"rgba(24, 30, 48, 0.56)",cardBgGpu:"rgba(24, 30, 48, 0.40)",cardBorder:"rgba(224, 228, 244, 0.19)",dockBg:"rgba(18, 24, 38, 0.86)",dockBgGpu:"rgba(18, 24, 38, 0.64)"},night:{zenith:[.022,.045,.088],midSky:[.055,.098,.152],horizon:[.11,.172,.238],cloudLight:[.22,.31,.4],cloudDark:[.022,.04,.078],accentGlow:[.56,.8,.88],particleRgb:[194,224,240],fallbackGradient:"linear-gradient(180deg, #060C16 0%, #0E1927 55%, #1C2C3D 100%)",cardBg:"rgba(11, 22, 36, 0.60)",cardBgGpu:"rgba(11, 22, 36, 0.44)",cardBorder:"rgba(194, 228, 244, 0.17)",dockBg:"rgba(8, 17, 28, 0.88)",dockBgGpu:"rgba(8, 17, 28, 0.66)"}},getVisualConfig:e=>{let t=Ge(e);return{cloudCoverage:Math.min(.96,.86+t*.1),cloudSpeed:2*t,cloudDarkness:.62+t*.14,sunStrength:0,sunPos:[.5,.58],rainbowStrength:0,cycloneSwirl:Math.min(.82,.48+t*.14),frostGlow:0,snowDriftFog:.03,rainCount:Math.round(370*t),rainSpeed:1080,rainSlant:315,rainWidth:.98,snowCount:0,snowSize:0,snowSpeedY:0,snowWindX:0,hailCount:0,hailSize:0,sleetCount:0,frostSparkleCount:0,windStreakCount:Math.round(20*t),lightningMode:"outer-band",lightningIntervalSec:e==="severe"?4.4:e==="moderate"?6.2:8.5,cardColliderMode:"rain-splash"}},getHeaderData:(e,t)=>({tempF:t==="day"?81:t==="dusk"?79:77,highF:83,lowF:76,conditionLabel:e==="light"?"Tropical Depression":e==="moderate"?"Tropical Storm":"Strong Tropical Storm",summaryText:"Tropical Storm Warning: sweeping Caribbean spiral rainbands are lashing Old San Juan with gusty squalls and flash flood risk."}),getHourly:(e,t)=>{let o=t==="day"?81:t==="dusk"?79:77,i=e==="severe"?"100%":e==="moderate"?"95%":"85%";return[{time:"Now",icon:"tropical-storm",tempF:o,badge:i,isNow:!0},{time:"3 PM",icon:"tropical-storm",tempF:o,badge:i},{time:"4 PM",icon:"tropical-storm",tempF:o-1,badge:"95%"},{time:"5 PM",icon:"heavy-rain",tempF:o-1,badge:"90%"},{time:"6:36",icon:"sunset",tempF:o-2,isEvent:!0},{time:"7 PM",icon:"tropical-storm",tempF:o-2,badge:"85%"},{time:"8 PM",icon:"heavy-rain",tempF:o-3,badge:"80%"},{time:"9 PM",icon:"rain",tempF:o-3,badge:"70%"},{time:"10 PM",icon:"rain",tempF:o-4,badge:"60%"},{time:"11 PM",icon:"isolated-thunder",tempF:o-4,badge:"45%"}]},getDaily:()=>[{day:"Today",icon:"tropical-storm",lowF:76,highF:83,precipChance:95,isToday:!0},{day:"Thu",icon:"heavy-rain",lowF:76,highF:84,precipChance:85},{day:"Fri",icon:"thunderstorm",lowF:77,highF:86,precipChance:60},{day:"Sat",icon:"sun-showers",lowF:77,highF:87,precipChance:40},{day:"Sun",icon:"partly-cloudy",lowF:78,highF:88},{day:"Mon",icon:"sun",lowF:78,highF:89},{day:"Tue",icon:"sun-showers",lowF:78,highF:88,precipChance:35},{day:"Wed",icon:"partly-cloudy",lowF:77,highF:88},{day:"Thu",icon:"isolated-thunder",lowF:77,highF:87,precipChance:45},{day:"Fri",icon:"sun",lowF:78,highF:89}],getTelemetry:e=>{let t=e==="severe"?68:e==="moderate"?58:38,o=e==="severe"?86:e==="moderate"?74:50,i=e==="severe"?"984 mb":e==="moderate"?"992 mb":"1001 mb";return[{icon:"wind",title:"Tropical Wind",value:`${t} mph`,subtitle:`Squall gusts to ${o} mph`,detail:"Spiraling Atlantic feeder bands surge across El Morro and coastal bays.",testId:"extended-primary-readout",isWindCompass:!0,windSpeedMph:t,windGustMph:o,windBearingDeg:95,windDirLabel:"95\xB0 E"},{icon:"gauge",title:"Pressure",value:i,subtitle:"Falling steadily",detail:"Broad warm-core circulation organizing north of Puerto Rico."},{icon:"droplets",title:"Rainfall Total",value:e==="severe"?"5.8\u2033":"3.6\u2033",subtitle:"Flash flood risk",detail:"Training tropical downpours swell mountain streams and urban drainage."},{icon:"droplets",title:"Humidity",value:"96%",subtitle:"Dew point 79\xB0",detail:"Saturated Caribbean air mass fuels deep warm-rain microphysics."}]}}};function Fo(e){return e in gn}function ct(e){let t=gn[e];if(!t)throw new Error(`Extended weather condition not registered: ${e}`);return t}var bi=`
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`,yi=`
  precision mediump float;
  varying vec2 v_uv;

  uniform vec2 u_res;
  uniform float u_time;
  uniform float u_cloudCov;
  uniform float u_cloudSpeed;
  uniform float u_cloudDark;
  uniform float u_sunStrength;
  uniform vec2 u_sunPos;
  uniform float u_rainbow;
  uniform float u_cyclone;
  uniform float u_frostGlow;
  uniform float u_snowDrift;
  uniform float u_flash;
  uniform vec2 u_flashPos;
  uniform float u_burst;

  uniform vec3 u_zenith;
  uniform vec3 u_midSky;
  uniform vec3 u_horizon;
  uniform vec3 u_cloudLight;
  uniform vec3 u_cloudDarkCol;
  uniform vec3 u_accent;

  float hash(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p = rot * p * 2.04 + vec2(11.3, 7.7);
      amp *= 0.5;
    }
    return v;
  }

  // Rounded billowing cumulus puff noise (Apple Weather volumetric cloud lobes)
  float billowFbm(vec2 p) {
    float v = 0.0;
    float amp = 0.54;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      float n = noise(p);
      float puff = 1.0 - abs(n * 2.0 - 1.0);
      v += amp * puff * puff;
      p = rot * p * 2.08 + vec2(5.2, 13.1);
      amp *= 0.48;
    }
    return v;
  }

  vec3 rainbowSpectrum(float t) {
    vec3 c = vec3(0.0);
    c.r = smoothstep(0.45, 0.78, t) * (1.0 - smoothstep(0.88, 1.0, t)) + smoothstep(0.0, 0.16, t) * (1.0 - smoothstep(0.16, 0.30, t)) * 0.35;
    c.g = smoothstep(0.22, 0.52, t) * (1.0 - smoothstep(0.70, 0.92, t));
    c.b = smoothstep(0.02, 0.28, t) * (1.0 - smoothstep(0.44, 0.64, t));
    return c;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_res.x / max(1.0, u_res.y);

    // 1. Base vertical atmospheric sky gradient
    vec3 sky = mix(u_horizon, u_midSky, smoothstep(0.0, 0.52, uv.y));
    sky = mix(sky, u_zenith, smoothstep(0.40, 1.0, uv.y));
    sky += u_horizon * pow(1.0 - uv.y, 2.8) * 0.12;

    // 2. Smooth physical Mie-scattering solar corona & atmospheric bloom
    if (u_sunStrength > 0.01) {
      vec2 dSun = (uv - u_sunPos) * vec2(aspect, 1.0);
      float dist = length(dSun);
      float core = exp(-dist * 10.5) * 0.85;
      float innerHalo = exp(-dist * 3.4) * 0.44;
      float outerWash = exp(-dist * 1.15) * 0.22;
      sky += u_accent * (core + innerHalo + outerWash) * u_sunStrength * (1.0 + u_burst * 0.22);
    }

    // 3. Soft atmospheric rainbow arc (Sun showers / Sun flurries prism)
    if (u_rainbow > 0.01) {
      vec2 bowCenter = vec2(0.42, -0.18);
      vec2 dBow = (uv - bowCenter) * vec2(aspect * 0.72, 1.0);
      float r = length(dBow);
      float bandT = (r - 0.78) / 0.14;
      if (bandT > 0.0 && bandT < 1.0) {
        float arcEnv = sin(bandT * 3.14159) * smoothstep(0.10, 0.55, uv.y);
        vec3 spec = rainbowSpectrum(bandT);
        sky += spec * arcEnv * u_rainbow * (0.28 + u_burst * 0.20);
      }
    }

    // 4. Sculpted Multi-Layer iOS Volumetric Cloud Decks + Cyclonic Tempest Wind Shear
    float drift = u_time * (0.032 + u_cloudSpeed * 0.052);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);

    // For Hurricane & Tropical Storm: authentic curved feeder-band inflow shear (never a cartoony pinwheel)
    if (u_cyclone > 0.02) {
      float bandCurve = sin(uv.x * 2.6 + uv.y * 1.8 - u_time * (0.12 + u_cyclone * 0.18)) * 0.14 * u_cyclone;
      float shearX = (uv.y - 0.5) * 0.52 * u_cyclone + bandCurve;
      p.x += shearX;
      p.y += (uv.x - 0.5) * 0.16 * u_cyclone;
    }

    // Turbulent domain warp for organic billowing thunderheads
    vec2 warp = vec2(
      fbm(p * vec2(1.45, 2.15) + vec2(-drift * 0.72, 0.0)),
      fbm(p * vec2(1.45, 2.15) + vec2(drift * 0.48, 3.7))
    );

    // Layer A: Luminous upper anvil / billowing overcast cloud deck
    vec2 upperCoord = p * vec2(1.65 - u_cyclone * 0.28, 2.65 + u_cyclone * 0.75) + vec2(-drift * 0.65, 0.0) + (warp - 0.5) * 0.54;
    float upperPuff = billowFbm(upperCoord);
    float upperMask = smoothstep(0.56 - u_cloudCov * 0.42, 0.88, upperPuff) * smoothstep(0.08, 0.72, uv.y);

    // Layer B: Sculpted mid-altitude cumulonimbus billows with directional ridge lighting
    vec2 midCoord = p * vec2(2.15 - u_cyclone * 0.42, 3.45 + u_cyclone * 1.05) + vec2(-drift * 1.18, 1.4) + (warp - 0.5) * 0.66;
    float midDensity = mix(fbm(midCoord), billowFbm(midCoord * 0.92), 0.56);
    float ridgeGrad = fbm(midCoord + vec2(-0.07, 0.13));
    float crestLight = clamp((midDensity - ridgeGrad) * 3.8 + 0.45, 0.0, 1.0);

    float canopyEnv = smoothstep(0.04, 0.68, uv.y) * (0.58 + u_cloudCov * 0.42);
    float midMask = smoothstep(0.68 - u_cloudCov * 0.48, 0.88, midDensity) * canopyEnv;

    // Layer C: Dark brooding foreground storm shelf (prominent in thunderstorms, hail, hurricane, tropical storm)
    float shelfWeight = smoothstep(0.28, 0.85, u_cloudDark) * (0.65 + u_cyclone * 0.45);
    vec2 shelfCoord = p * vec2(2.65 - u_cyclone * 0.65, 4.4 + u_cyclone * 1.45) + vec2(-drift * (1.85 + u_cyclone * 1.35), 4.1) + (warp - 0.5) * 0.48;
    float shelfRaw = fbm(shelfCoord);
    float shelfMask = smoothstep(0.58 - u_cloudCov * 0.26 - u_cyclone * 0.08, 0.85, shelfRaw) * smoothstep(0.24, 0.92, uv.y) * shelfWeight;

    // Shade upper deck -> ridge-lit mid cumulonimbus -> brooding foreground shelf
    vec3 col = mix(sky, mix(u_midSky, u_cloudLight, 0.64), upperMask * (0.42 + u_cloudCov * 0.16));

    vec3 midCloudCol = mix(u_cloudDarkCol, u_cloudLight, pow(crestLight, 1.15) * (0.38 + (1.0 - u_cloudDark) * 0.42 + 0.25 * uv.y));
    midCloudCol = mix(midCloudCol, u_cloudDarkCol * 0.82, smoothstep(0.38, 0.80, midDensity) * (1.0 - crestLight) * (0.32 + u_cloudDark * 0.42));

    if (u_sunStrength > 0.05) {
      float rim = smoothstep(0.32, 0.78, crestLight) * (1.0 - smoothstep(0.66, 0.96, upperPuff));
      midCloudCol += u_accent * rim * u_sunStrength * 0.30;
    }

    col = mix(col, midCloudCol, clamp(midMask * (0.68 + u_cloudCov * 0.28), 0.0, 0.95));

    vec3 shelfCol = mix(u_cloudDarkCol * 0.74, mix(u_cloudDarkCol, u_cloudLight, 0.28), crestLight * 0.42);
    col = mix(col, shelfCol, clamp(shelfMask * 0.78, 0.0, 0.82));

    // 4b. Dedicated iOS Hurricane & Tropical Storm Tempest Layers:
    // Fast-scudding ragged low storm clouds + surging rainband waves + slanted coastal rain-curtain mist
    if (u_cyclone > 0.12) {
      float cyc = smoothstep(0.12, 0.95, u_cyclone);
      float burstBoost = 1.0 + u_burst * 0.35;

      // Fast racing low ragged scud streaks tearing rapidly across upper/mid sky
      vec2 scudUv = vec2(p.x * 1.45 - u_time * (0.34 + cyc * 0.42) * burstBoost, p.y * 5.6 + p.x * 0.55);
      float scudRaw = fbm(scudUv + (warp - 0.5) * 0.42);
      float scudMask = smoothstep(0.46, 0.79, scudRaw) * smoothstep(0.18, 0.88, uv.y) * cyc;
      vec3 scudCol = mix(u_cloudDarkCol * 0.65, u_midSky * 0.78, smoothstep(0.50, 0.82, scudRaw) * 0.5);
      col = mix(col, scudCol, clamp(scudMask * 0.64, 0.0, 0.68));

      // Sweeping diagonal atmospheric rain curtains & sea-spray mist veils across lower 72%
      vec2 curtainUv = vec2((uv.x * aspect - uv.y * (0.36 + cyc * 0.24)) * 3.1 - u_time * (0.42 + cyc * 0.48), uv.y * 1.35);
      float curtain = fbm(curtainUv);
      float bandSurge = 0.62 + 0.38 * sin(uv.x * 4.5 - u_time * (0.75 + cyc * 0.65));
      float curtainMask = smoothstep(0.76, 0.0, uv.y) * smoothstep(0.28, 0.78, curtain) * bandSurge * cyc;
      vec3 mistCol = mix(u_midSky, u_horizon, 0.68) * (1.02 + u_burst * 0.08);
      col = mix(col, mistCol, clamp(curtainMask * (0.42 + cyc * 0.20), 0.0, 0.62));
    } else if (u_cloudDark > 0.48) {
      // Soft descending rain-curtain mist near lower third for brooding storms & hail
      float rainMist = smoothstep(0.58, 0.0, uv.y) * (0.12 + 0.16 * upperPuff);
      col = mix(col, mix(u_midSky, u_horizon, 0.60), rainMist * 0.36);
    }

    // 5. Signature iOS Weather Internal Subsurface Sheet Lightning
    // Illuminates cloud fissures & upper billows organically from WITHIN (no circular spotlight orb!)
    if (u_flash > 0.004) {
      vec2 delta = (uv - u_flashPos) * vec2(aspect * 0.72, 1.15);
      float fDist = length(delta);
      float core = exp(-fDist * fDist / 0.055);
      float halo = exp(-fDist / 0.48);
      float scatter = clamp(u_flash * (core * 0.72 + halo * 0.56), 0.0, 1.25);

      float cloudTexture = 0.22 + 0.95 * pow(upperPuff, 1.35) + 0.52 * pow(crestLight, 1.5);
      float internalGlow = cloudTexture * (1.0 - shelfMask * 0.68);
      float shelfRim = smoothstep(0.16, 0.54, shelfMask) * (1.0 - smoothstep(0.54, 0.85, shelfMask)) * 1.1;
      float ambientLift = u_flash * (0.05 + 0.07 * (1.0 - uv.y));
      col += vec3(0.74, 0.86, 1.0) * (scatter * (internalGlow * 0.52 + shelfRim * 0.44) + ambientLift);
    }

    // 6. Crystalline arctic horizon shimmer (Frigid / Freezing conditions)
    if (u_frostGlow > 0.01) {
      float horizonBand = exp(-pow((uv.y - 0.12) * 3.8, 2.0));
      col = mix(col, u_accent, horizonBand * u_frostGlow * 0.32);
    }

    // 7. Ground-level blowing snow / blizzard whiteout veil
    if (u_snowDrift > 0.01) {
      float driftNoise = fbm(vec2(uv.x * aspect * 2.2 - u_time * 0.55, uv.y * 2.6));
      float lowMask = smoothstep(0.62, 0.0, uv.y) * (0.45 + driftNoise * 0.55);
      col = mix(col, u_cloudLight * 1.06, clamp(lowMask * (u_snowDrift + u_burst * 0.25) * 0.78, 0.0, 0.88));
    }

    // Subtle atmospheric framing vignette for stormy/cyclonic scenes
    float vigStrength = clamp(u_cloudDark * 0.14 + u_cyclone * 0.10, 0.0, 0.20);
    vec2 vigUv = uv * (1.0 - uv);
    float vig = pow(clamp(vigUv.x * vigUv.y * 15.0, 0.0, 1.0), 0.16);
    col *= mix(1.0 - vigStrength, 1.0, vig);

    // Micro-dither to eliminate 8-bit banding
    float dither = (hash(gl_FragCoord.xy) - 0.5) / 255.0;
    gl_FragColor = vec4(clamp(col + dither, 0.0, 1.0), 1.0);
  }
`;function pn(e,t,o){let i=e.createShader(t);return i?(e.shaderSource(i,o),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(e.deleteShader(i),null)):null}function wi(e){try{let t=e.getExtension("WEBGL_debug_renderer_info"),o=String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)).toLowerCase();return/swiftshader|llvmpipe|software|mesa|basic render/.test(o)}catch{return!1}}function Mo({mode:e,timeOfDay:t,intensity:o,uiVisible:i,manualTrigger:r,onLightningStrike:f,onGpuDetected:d}){let g=z(null),$=z(null),H=z(e),N=z(t),b=z(o),h=z(i),u=z(f),ue=z(-999),n=z(-999),a=z([.55,.84]),c=z([640,120]),l=z(null),he=z(0),y=z(100),Y=z([]),Se=z([]),ge=z([]);J(()=>{u.current=f},[f]),J(()=>{H.current=e,N.current=t,b.current=o;let fe=ct(e).getVisualConfig(o,t),m=typeof window<"u"?window.__WEATHERFX_VIEWPORT__.width:1280,P=typeof window<"u"?window.__WEATHERFX_VIEWPORT__.height:800;Y.current=So(fe,m,P,4099+e.length*97),Se.current=[],he.current=performance.now()/1e3+Math.min(3.5,fe.lightningIntervalSec*.55)},[e,t,o]),J(()=>{h.current=i},[i]),J(()=>{if(r<=0)return;let _=performance.now()/1e3;ue.current=_;let m=ct(H.current).getVisualConfig(b.current,N.current);if(m.lightningMode!=="none"){let P=typeof window<"u"?window.__WEATHERFX_VIEWPORT__.width:1280,ye=typeof window<"u"?window.__WEATHERFX_VIEWPORT__.height:800,ce=m.lightningMode==="isolated"?.24+Math.random()*.28:.16+Math.random()*.68,de=.09+Math.random()*.08;n.current=_,a.current=[ce,1-de],c.current=[P*ce,ye*de],y.current+=1,l.current=ht(P*ce,ye*de,ye*(m.lightningMode==="severe"?.68:.54),P*.14,Math.floor(_*1e3)+y.current*137),u.current?.({id:y.current,hasBolt:!0,distanceMiles:m.lightningMode==="isolated"?4.2:1.6,bearing:"W"})}},[r]),J(()=>{let _=g.current,fe=$.current;if(!_||!fe)return;let m=fe.getContext("2d");if(!m)return;let P=_.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),ye=P?wi(P):!0;d?.(!ye);let ce=null,de={};if(P){let oe=pn(P,P.VERTEX_SHADER,bi),C=pn(P,P.FRAGMENT_SHADER,yi);if(oe&&C){let me=P.createProgram();if(me&&(P.attachShader(me,oe),P.attachShader(me,C),P.linkProgram(me),P.getProgramParameter(me,P.LINK_STATUS))){ce=me,P.useProgram(ce);let ne=new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),F=P.createBuffer();P.bindBuffer(P.ARRAY_BUFFER,F),P.bufferData(P.ARRAY_BUFFER,ne,P.STATIC_DRAW);let p=P.getAttribLocation(ce,"a_pos");P.enableVertexAttribArray(p),P.vertexAttribPointer(p,2,P.FLOAT,!1,0,0),de={res:P.getUniformLocation(ce,"u_res"),time:P.getUniformLocation(ce,"u_time"),cloudCov:P.getUniformLocation(ce,"u_cloudCov"),cloudSpeed:P.getUniformLocation(ce,"u_cloudSpeed"),cloudDark:P.getUniformLocation(ce,"u_cloudDark"),sunStrength:P.getUniformLocation(ce,"u_sunStrength"),sunPos:P.getUniformLocation(ce,"u_sunPos"),rainbow:P.getUniformLocation(ce,"u_rainbow"),cyclone:P.getUniformLocation(ce,"u_cyclone"),frostGlow:P.getUniformLocation(ce,"u_frostGlow"),snowDrift:P.getUniformLocation(ce,"u_snowDrift"),flash:P.getUniformLocation(ce,"u_flash"),flashPos:P.getUniformLocation(ce,"u_flashPos"),burst:P.getUniformLocation(ce,"u_burst"),zenith:P.getUniformLocation(ce,"u_zenith"),midSky:P.getUniformLocation(ce,"u_midSky"),horizon:P.getUniformLocation(ce,"u_horizon"),cloudLight:P.getUniformLocation(ce,"u_cloudLight"),cloudDarkCol:P.getUniformLocation(ce,"u_cloudDarkCol"),accent:P.getUniformLocation(ce,"u_accent")}}}}let ve=window.__WEATHERFX_VIEWPORT__.width,be=window.__WEATHERFX_VIEWPORT__.height,R=Math.min(window.devicePixelRatio||1,ye?1:2),D=()=>{if(!h.current){ge.current=[];return}let oe=document.querySelectorAll('[data-rain-collider="true"]'),C=[];oe.forEach(me=>{let ne=me.getBoundingClientRect();ne.width>40&&ne.top>10&&ne.top<be-10&&C.push({left:ne.left,right:ne.right,top:ne.top})}),ge.current=C},ee=()=>{ve=window.__WEATHERFX_VIEWPORT__.width,be=window.__WEATHERFX_VIEWPORT__.height,R=Math.min(window.devicePixelRatio||1,ye?1:2);let oe=ye?.36:Math.min(window.devicePixelRatio||1,1.5);_.width=Math.max(240,Math.floor(ve*oe)),_.height=Math.max(160,Math.floor(be*oe)),P&&P.viewport(0,0,_.width,_.height),fe.width=Math.floor(ve*R),fe.height=Math.floor(be*R),m.setTransform(R,0,0,R,0,0);let me=ct(H.current).getVisualConfig(b.current,N.current);Y.current=So(me,ve,be,4099+H.current.length*97),D()};ee(),window.addEventListener("resize",ee),window.addEventListener("scroll",D,{passive:!0});let G=0,K=0,ie=0,I=!1,v=performance.now()/1e3,S=v,pe=()=>{if(I)return;let oe=performance.now()/1e3,C=Math.min(.055,Math.max(.008,oe-v));v=oe;let me=oe-S;G+=C,G>.65&&(G=0,D());let ne=ct(H.current),F=ne.palettes[N.current],p=ne.getVisualConfig(b.current,N.current),q=mn(oe-ue.current);if(p.lightningMode!=="none"&&oe>=he.current){he.current=oe+p.lightningIntervalSec*(.7+Math.random()*.65);let A=p.lightningMode==="isolated"?.22+Math.random()*.3:.14+Math.random()*.72,s=.09+Math.random()*.09;n.current=oe,a.current=[A,1-s],c.current=[ve*A,be*s];let x=p.lightningMode==="severe"||p.lightningMode==="scattered"&&Math.random()>.35||p.lightningMode==="isolated"&&Math.random()>.48||p.lightningMode==="outer-band"&&Math.random()>.68;y.current+=1,l.current=x?ht(ve*A,be*s,be*(p.lightningMode==="severe"?.66:.52),ve*.14,Math.floor(oe*1e3)+y.current*193):null,u.current?.({id:y.current,hasBolt:x,distanceMiles:p.lightningMode==="severe"?1.4:p.lightningMode==="isolated"?5.2:2.8,bearing:A<.45?"NW":"NE"})}let re=mt(oe-n.current,.72,!0);if(P&&ce&&(P.uniform2f(de.res,_.width,_.height),P.uniform1f(de.time,me),P.uniform1f(de.cloudCov,p.cloudCoverage),P.uniform1f(de.cloudSpeed,p.cloudSpeed),P.uniform1f(de.cloudDark,p.cloudDarkness),P.uniform1f(de.sunStrength,p.sunStrength),P.uniform2f(de.sunPos,p.sunPos[0],p.sunPos[1]),P.uniform1f(de.rainbow,p.rainbowStrength),P.uniform1f(de.cyclone,p.cycloneSwirl),P.uniform1f(de.frostGlow,p.frostGlow),P.uniform1f(de.snowDrift,p.snowDriftFog),P.uniform1f(de.flash,re),P.uniform2f(de.flashPos,a.current[0],a.current[1]),P.uniform1f(de.burst,q),P.uniform3fv(de.zenith,F.zenith),P.uniform3fv(de.midSky,F.midSky),P.uniform3fv(de.horizon,F.horizon),P.uniform3fv(de.cloudLight,F.cloudLight),P.uniform3fv(de.cloudDarkCol,F.cloudDark),P.uniform3fv(de.accent,F.accentGlow),P.drawArrays(P.TRIANGLES,0,6)),m.clearRect(0,0,ve,be),re>.14&&l.current){let A=l.current,s=Math.min(1,re*1.15)*.92,[x,M]=c.current;m.save(),m.globalCompositeOperation="lighter",m.lineCap="round",m.lineJoin="round",m.save(),m.translate(x,M),m.scale(1.65,.62);let O=Math.min(ve,be)*.16,Z=m.createRadialGradient(0,0,2,0,0,O);Z.addColorStop(0,`rgba(205, 228, 255, ${(s*.22).toFixed(3)})`),Z.addColorStop(.45,`rgba(145, 192, 255, ${(s*.1).toFixed(3)})`),Z.addColorStop(1,"rgba(115, 165, 240, 0)"),m.fillStyle=Z,m.beginPath(),m.arc(0,0,O,0,Math.PI*2),m.fill(),m.restore(),m.beginPath();for(let j=0;j<A.length;j++){let ae=A[j];ae.isBranch||(m.moveTo(ae.x1,ae.y1),m.lineTo(ae.x2,ae.y2))}m.strokeStyle=`rgba(130, 186, 255, ${(s*.12).toFixed(3)})`,m.lineWidth=15,m.stroke(),m.strokeStyle=`rgba(154, 204, 255, ${(s*.24).toFixed(3)})`,m.lineWidth=8,m.stroke(),m.strokeStyle=`rgba(204, 232, 255, ${(s*.46).toFixed(3)})`,m.lineWidth=3.4,m.stroke(),m.beginPath();for(let j=0;j<A.length;j++){let ae=A[j];ae.isBranch&&(m.moveTo(ae.x1,ae.y1),m.lineTo(ae.x2,ae.y2))}m.strokeStyle=`rgba(164, 208, 255, ${(s*.2).toFixed(3)})`,m.lineWidth=2.6,m.stroke();for(let j=0;j<A.length;j++){let ae=A[j],w=s*ae.alpha;m.strokeStyle=ae.isBranch?`rgba(212, 232, 255, ${(w*.78).toFixed(3)})`:`rgba(248, 252, 255, ${w.toFixed(3)})`,m.lineWidth=ae.width,m.beginPath(),m.moveTo(ae.x1,ae.y1),m.lineTo(ae.x2,ae.y2),m.stroke()}m.restore()}let[E,k,L]=F.particleRgb,W=Y.current,T=Se.current,B=h.current?ge.current:[];m.lineCap="round";let te=!1;m.beginPath();for(let A=0;A<W.length;A++){let s=W[A],x=hn(s,C,me,q,ve,be,B,p.cardColliderMode);if(x&&T.length<75)if(x.isIce){let M=Math.sin(x.hitX*12.9898+me*78.233+A)*43758.5453,O=M-Math.floor(M),Z=O<.5?-1:1,j=24+(A*19+Math.floor(O*97))%72,ae=68+(A*23+Math.floor(O*113))%95;T.push({x:x.hitX+Z*1.5,y:x.hitY-1,vx:Z*j+p.rainSlant*.14,vy:-ae,radius:1+O*.65,life:0,maxLife:.28+O*.16,isIce:!0})}else for(let M=0;M<2;M++){let O=M===0?-1:1;T.push({x:x.hitX,y:x.hitY-.5,vx:O*(22+A*5%36)+p.rainSlant*.08,vy:-(32+A*7%38),radius:.85,life:0,maxLife:.22,isIce:!1})}if(s.kind==="rain"&&s.layer<.48){let M=s.length*(.85+q*.22),O=s.vx/Math.max(1,s.vy)*M;m.moveTo(s.x-O,s.y-M),m.lineTo(s.x,s.y),te=!0}}if(te){let A=Math.min(.28,(.16+q*.06)*(1+re*.45));m.strokeStyle=`rgba(${E}, ${k}, ${L}, ${A.toFixed(3)})`,m.lineWidth=Math.max(.65,p.rainWidth*.72),m.stroke()}for(let A=0;A<W.length;A++){let s=W[A];if(s.kind==="rain"){if(s.layer<.48)continue;let x=s.length*(1+q*.28),M=s.vx/Math.max(1,s.vy)*x,O=s.x-M,Z=s.y-x,j=Math.min(.66,s.alpha*(.9+q*.25)*(1+re*.45)),ae=m.createLinearGradient(O,Z,s.x,s.y);ae.addColorStop(0,`rgba(${E}, ${k}, ${L}, 0)`),ae.addColorStop(.55,`rgba(${E}, ${k}, ${L}, ${(j*.42).toFixed(3)})`),ae.addColorStop(1,`rgba(${E}, ${k}, ${L}, ${j.toFixed(3)})`),m.strokeStyle=ae,m.lineWidth=s.size,m.beginPath(),m.moveTo(O,Z),m.lineTo(s.x,s.y),m.stroke()}else if(s.kind==="snow"){let x=s.size*(1+q*.12),M=Math.min(.92,s.alpha*(.9+q*.18)),O=m.createRadialGradient(s.x,s.y,0,s.x,s.y,x*1.45);O.addColorStop(0,`rgba(${E}, ${k}, ${L}, ${M.toFixed(3)})`),O.addColorStop(.55,`rgba(${E}, ${k}, ${L}, ${(M*.55).toFixed(3)})`),O.addColorStop(1,`rgba(${E}, ${k}, ${L}, 0)`),m.fillStyle=O,m.beginPath(),m.arc(s.x,s.y,x*1.45,0,Math.PI*2),m.fill()}else if(s.kind==="hail"){let x=Math.hypot(s.vx,s.vy)||1,M=s.vx/x,O=s.vy/x,Z=s.length*(1+q*.22),j=s.x-M*Z,ae=s.y-O*Z,w=Math.min(.86,s.alpha*(.98+q*.18)*(1+re*.38)),V=m.createLinearGradient(j,ae,s.x,s.y);if(V.addColorStop(0,"rgba(190, 218, 236, 0)"),V.addColorStop(.65,`rgba(206, 228, 244, ${(w*.28).toFixed(3)})`),V.addColorStop(1,`rgba(226, 242, 252, ${(w*.54).toFixed(3)})`),m.strokeStyle=V,m.lineWidth=Math.max(.75,s.size*.88),m.beginPath(),m.moveTo(j,ae),m.lineTo(s.x,s.y),m.stroke(),s.layer>.34){let Q=Math.atan2(O,M),X=s.size*(1.72+s.layer*.68),U=s.size*(.74+s.phase%.28);m.save(),m.translate(s.x,s.y),m.rotate(Q);let se=m.createLinearGradient(-X,-U,X*.6,U);se.addColorStop(0,`rgba(236, 247, 255, ${(w*.82).toFixed(3)})`),se.addColorStop(.55,`rgba(198, 222, 240, ${(w*.68).toFixed(3)})`),se.addColorStop(1,`rgba(136, 168, 194, ${(w*.48).toFixed(3)})`),m.fillStyle=se,m.beginPath(),m.ellipse(0,0,X,U,0,0,Math.PI*2),m.fill(),s.layer>.54&&(m.fillStyle=`rgba(255, 255, 255, ${Math.min(.95,w*.98).toFixed(3)})`,m.beginPath(),m.ellipse(X*.16,-U*.2,X*.38,U*.35,0,0,Math.PI*2),m.fill()),m.restore()}}else if(s.kind==="sleet"){let x=s.vx/Math.max(1,s.vy)*s.length;m.strokeStyle=`rgba(222, 242, 255, ${s.alpha.toFixed(3)})`,m.lineWidth=s.size*.72,m.beginPath(),m.moveTo(s.x-x,s.y-s.length),m.lineTo(s.x,s.y),m.stroke(),m.fillStyle=`rgba(244, 252, 255, ${(s.alpha*.95).toFixed(3)})`,m.beginPath(),m.arc(s.x,s.y,s.size*.52,0,Math.PI*2),m.fill()}else if(s.kind==="frost"){let x=.35+.65*Math.pow(.5+.5*Math.sin(me*2.6+s.phase),2),M=s.alpha*x*(1+q*.4),O=m.createRadialGradient(s.x,s.y,0,s.x,s.y,s.size*2.1);O.addColorStop(0,`rgba(240, 250, 255, ${Math.min(.95,M).toFixed(3)})`),O.addColorStop(.45,`rgba(186, 230, 253, ${(M*.45).toFixed(3)})`),O.addColorStop(1,"rgba(186, 230, 253, 0)"),m.fillStyle=O,m.beginPath(),m.arc(s.x,s.y,s.size*2.1,0,Math.PI*2),m.fill()}else if(s.kind==="wind"){let x=p.rainSlant>0?Math.min(.38,p.rainSlant/Math.max(380,p.rainSpeed)):.06,M=s.length*x,O=s.x-s.length,Z=s.y-M,j=(O+s.x)*.5,ae=(Z+s.y)*.5+Math.sin(me*1.6+s.phase)*10,w=Math.min(.062,s.alpha*.3*(.85+q*.45)),V=m.createLinearGradient(O,Z,s.x,s.y);V.addColorStop(0,`rgba(${E}, ${k}, ${L}, 0)`),V.addColorStop(.5,`rgba(${E}, ${k}, ${L}, ${w.toFixed(3)})`),V.addColorStop(1,`rgba(${E}, ${k}, ${L}, 0)`),m.strokeStyle=V,m.lineWidth=10+s.layer*16,m.beginPath(),m.moveTo(O,Z),m.quadraticCurveTo(j,ae,s.x,s.y),m.stroke()}}for(let A=T.length-1;A>=0;A--){let s=T[A];if(s.life+=C,s.life>=s.maxLife){T.splice(A,1);continue}s.x+=s.vx*C,s.y+=s.vy*C,s.vy+=(s.isIce?520:320)*C;let x=1-s.life/s.maxLife;if(s.isIce){let M=s.radius*(.55+x*.45),O=Math.atan2(s.vy,s.vx);m.save(),m.translate(s.x,s.y),m.rotate(O),m.fillStyle=`rgba(222, 240, 254, ${(x*.74).toFixed(3)})`,m.beginPath(),m.ellipse(0,0,M*1.45,M*.78,0,0,Math.PI*2),m.fill(),m.restore()}else m.fillStyle=`rgba(${E}, ${k}, ${L}, ${(x*.5).toFixed(3)})`,m.beginPath(),m.arc(s.x,s.y,s.radius*(.65+x*.35),0,Math.PI*2),m.fill()}if(p.cardColliderMode==="ice-glaze"&&B.length>0)for(let A=0;A<B.length;A++){let s=B[A],x=m.createLinearGradient(s.left,s.top,s.right,s.top);x.addColorStop(0,"rgba(186, 230, 253, 0)"),x.addColorStop(.25,"rgba(224, 242, 254, 0.45)"),x.addColorStop(.5,"rgba(255, 255, 255, 0.65)"),x.addColorStop(.75,"rgba(186, 230, 253, 0.42)"),x.addColorStop(1,"rgba(186, 230, 253, 0)"),m.strokeStyle=x,m.lineWidth=2.2,m.beginPath(),m.moveTo(s.left+12,s.top+.5),m.lineTo(s.right-12,s.top+.5),m.stroke()}ye?ie=window.setTimeout(()=>{K=window.requestAnimationFrame(pe)},46):K=window.requestAnimationFrame(pe)};return K=window.requestAnimationFrame(pe),()=>{I=!0,window.removeEventListener("resize",ee),window.removeEventListener("scroll",D),window.cancelAnimationFrame(K),window.clearTimeout(ie)}},[d]);let Fe=ct(e).palettes[t].fallbackGradient;return we.createElement("div",{className:"fixed inset-0 z-0 overflow-hidden pointer-events-none",style:{background:Fe},"aria-hidden":"true"},we.createElement("canvas",{ref:g,className:"absolute inset-0 w-full h-full block"}),we.createElement("canvas",{ref:$,className:"absolute inset-0 w-full h-full block"}))}window.__WEATHERFX_VIEWPORT__={width:window.innerWidth,height:window.innerHeight};function vi(e){if(Fo(e))return Mo;switch(e){case"clear":return Nt;case"cloudy":return Kt;case"fog":return Jt;case"haze":return oo;case"smoky":return ao;case"breezy":return uo;case"windy":return go;case"drizzle":return bo;case"heavy-rain":return vo;case"dust":return qt;default:return It}}function Si(e,t){let{mode:o,timeOfDay:i="day",intensity:r="moderate",solarHour:f=14}=t;switch(e){case Nt:return{solarHour:f,manualEffectTrigger:0,onGpuDetected:t.onGpuDetected};case It:return{timeOfDay:i,intensity:r,uiVisible:!1,manualStrikeTrigger:0,onStrike:t.onStrike,onGpuDetected:t.onGpuDetected};case Mo:return{mode:o,timeOfDay:i,intensity:r,uiVisible:!1,manualTrigger:0,onLightningStrike:t.onStrike,onGpuDetected:t.onGpuDetected};case Kt:return{timeOfDay:i,intensity:r,manualBreakTrigger:0,onGpuDetected:t.onGpuDetected};case Jt:return{timeOfDay:i,intensity:r,manualRollTrigger:0,onGpuDetected:t.onGpuDetected};case oo:return{timeOfDay:i,intensity:r,manualPulseTrigger:0,onGpuDetected:t.onGpuDetected};case ao:return{timeOfDay:i,intensity:r,manualPlumeTrigger:0,onGpuDetected:t.onGpuDetected};case uo:return{timeOfDay:i,intensity:r,manualGustTrigger:0,onGpuDetected:t.onGpuDetected};case go:return{timeOfDay:i,intensity:r,manualBurstTrigger:0,onGpuDetected:t.onGpuDetected};case bo:return{timeOfDay:i,intensity:r,uiVisible:!1,manualShowerTrigger:0,onGpuDetected:t.onGpuDetected};case vo:return{timeOfDay:i,intensity:r,uiVisible:!1,manualSquallTrigger:0,onGpuDetected:t.onGpuDetected};case qt:return{timeOfDay:i,intensity:r,uiVisible:!1,manualGustTrigger:0,onGpuDetected:t.onGpuDetected};default:return{timeOfDay:i,intensity:r,uiVisible:!1,manualTrigger:0,onGpuDetected:t.onGpuDetected}}}function Fi(e,t){let o=vi(t.mode),i=Si(o,t);e.classList.add("weatherfx-host");let r=0,f=0,d=()=>{let N=e.getBoundingClientRect(),b=Math.max(1,Math.round(N.width)),h=Math.max(1,Math.round(N.height));window.__WEATHERFX_VIEWPORT__.width=b,window.__WEATHERFX_VIEWPORT__.height=h,r&&(b!==r||h!==f)&&window.dispatchEvent(new Event("resize")),r=b,f=h};d();let g=null;typeof ResizeObserver<"u"&&(g=new ResizeObserver(d),g.observe(e));let $=()=>d();window.addEventListener("resize",$);let H=Ft(o,i);return e.appendChild(H.node),{destroy(){H.destroy(),g&&g.disconnect(),window.removeEventListener("resize",$)},setTimeOfDay(N){H.destroy();let b=Ft(o,{...i,timeOfDay:N});i.timeOfDay=N,e.appendChild(b.node),Object.assign(H,b)},setIntensity(N){H.destroy();let b=Ft(o,{...i,intensity:N});i.intensity=N,e.appendChild(b.node),Object.assign(H,b)}}}function Mi(e,t){let o=(t%24+24)%24;return e?o>=5&&o<8||o>=17&&o<20?"dusk":"day":o>=5&&o<8?"dusk":"night"}return Sn(Ci);})();
