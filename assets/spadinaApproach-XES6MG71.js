import{i as e}from"./SegmentGrid-BpLE8bAR.js";import{An as t,Cn as n,In as r,Kn as i,Rt as a,Vn as o,Wr as s,Wt as c,Xt as l,bi as u,dt as d,ht as f,pt as p,wt as m,xi as h}from"./stopPaving-D-C1o1hd.js";import{_ as g,b as _,h as v,k as y,v as b}from"./mclennanCourtRail-Dd-niFVS.js";function x(t){let n=1292,r=document.createElement(`canvas`);r.width=780,r.height=1980;let i=r.getContext(`2d`);t.userData.paintGroundTile(i,358,n,65,165,12),i.save(),i.setTransform(12,0,0,12,-4296,-15504),e(i,t.userData.motorLanes??[],358,n,65,165),i.restore();let a=new f(r);a.colorSpace=s,a.anisotropy=8,a.name=`Spadina intermediate ground`;let o=new Set;for(let e of t.children){let t=e;if(!t.geometry?.isBufferGeometry||!t.material?.map||!t.geometry.parameters)continue;let r=t.geometry.parameters.width,i=t.geometry.parameters.height;t.position.x+r/2>358&&t.position.x-r/2<423&&t.position.z+i/2>n&&t.position.z-i/2<1457&&o.add(t.material.map)}let c={value:1};return t.userData.spadinaIntermediateStrength=c,{texture:a,maps:o,strength:c}}var S=`
  uniform sampler2D spadinaMap;
  uniform float spadinaStrength;
  vec4 spadinaBase(sampler2D base, vec2 uv, vec2 dx, vec2 dy) {
    vec2 metre=vDetailGround-vec2(358.,1292.);
    vec2 edge=min(metre,vec2(65.,165.)-metre);
    float blend=smoothstep(0.,2.,min(edge.x,edge.y))*spadinaStrength;
    if(blend<=0.)return textureGrad(base,uv,dx,dy);
    vec2 coord=vec2(metre.x/65.,1.-metre.y/165.);
    vec2 scale=vec2(1./65.,-1./165.);
    vec4 detail=textureGrad(spadinaMap,coord,dFdx(vDetailGround)*scale,dFdy(vDetailGround)*scale);
    if(blend>=1.)return detail;
    return mix(textureGrad(base,uv,dx,dy),detail,blend);
  }`,C=24,w=60,T=2,E=576,D=580;function O(e,t,n){return e>(t+.5)*n-1&&e<(t+1.5)*n+1?t:Math.floor(e/n-.5)}function k(){let e=document.createElement(`canvas`);e.width=e.height=D;let t=new f(e);return t.colorSpace=s,t.anisotropy=8,{used:0,ctx:e.getContext(`2d`,{willReadFrequently:!0}),texture:t,cell:new u(-1e4,-1e4)}}function A(e,t){let n=Array.from({length:4},k),r=new u(-1e4,-1e4),i=n.map(e=>e.cell.clone()),a=n.map(e=>({value:e.texture})),o=[...n,...Array.from({length:4},k)];return{size:e,ppm:E/e,prefix:t,pool:o,origin:r,cells:i,bindings:a,contains:(e,t,n,r)=>e>=n&&e<=n+1&&t>=r&&t<=r+1,west:-2e4,north:-2e4,aimX:-2e4,aimZ:-2e4,uploads:0}}function j(e,t,n,r){let{size:i,ppm:a,prefix:o}=e,s=e.bindings.map((e,t)=>`uniform sampler2D `+o+`Tile`+t+`;`).join(`
`),c=e.bindings.map((e,t)=>`
    if (all(equal(cell, ${o}Cells[${t}]))) {
      vec4 detail = textureGrad(${o}Tile${t}, coord, dx, dy);
      if (weight >= 1.0) return detail;
      return mix(${n}, detail, weight);
    }`).join(`
`);return`
    uniform vec2 ${o}Window, ${o}Cells[4];
    ${s}
    vec4 ${t}(sampler2D map, vec2 uv) {
      vec2 local = vDetailGround - ${o}Window;
      vec2 margin = min(local, vec2(${2*i}.0) - local);
      vec2 scale = vec2(${a.toFixed(1)}, -${a.toFixed(1)}) / ${D}.0;
      vec2 dx = dFdx(vDetailGround)*scale, dy = dFdy(vDetailGround)*scale;
      vec2 baseDx = dFdx(uv), baseDy = dFdy(uv);
      float weight = smoothstep(0.0, ${r}.0, min(margin.x,margin.y));
      if (weight <= 0.0) return ${n};
      vec2 cell = floor(vDetailGround / ${i}.0);
      vec2 coord = ((vDetailGround - cell * ${i}.0) * ${a.toFixed(1)} + ${T}.0) / ${D}.0;
      coord.y = 1.0 - coord.y;
      ${c}
      return ${n};
    }
  `}function M(e,n,r,i){let a=x(e),s=e.userData.paintGroundTile,c=A(C,`detail`),l=A(w,`middle`),u=[c,l],d=new Set;for(let t of e.children){let e=t;e.geometry instanceof o&&e.material.map&&d.add(e.material.map)}let f=new Set;for(let r of[e,n])r.traverse(e=>{let n=e.material;n instanceof t&&n.map&&d.has(n.map)&&f.add(n)});let p=`varying vec2 vDetailGround;
`+j(l,`middleTexel`,`textureGrad(map, uv, baseDx, baseDy)`,5),m=S.replaceAll(`textureGrad(base,uv,dx,dy)`,`middleTexel(base,uv)`);for(let e of f){let t=e.onBeforeCompile,n=e.customProgramCacheKey(),r=!!e.map&&a.maps.has(e.map);e.customProgramCacheKey=()=>n+`:near-ground-v2`+(r?`:spadina`:``),e.onBeforeCompile=(n,i)=>{t.call(e,n,i);for(let e of u)n.uniforms[e.prefix+`Window`]={value:e.origin},n.uniforms[e.prefix+`Cells`]={value:e.cells},e.bindings.forEach((t,r)=>{n.uniforms[e.prefix+`Tile`+r]=t});n.vertexShader=`varying vec2 vDetailGround;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vDetailGround = (modelMatrix * vec4(position, 1.0)).xz;`);let o=y.map_fragment.replace(`texture2D( map, vMapUv )`,`groundTexel(map, vMapUv)`);r&&(n.uniforms.spadinaMap={value:a.texture},n.uniforms.spadinaStrength=a.strength);let s=r?`spadinaBase(map, uv, baseDx, baseDy)`:`middleTexel(map, uv)`;n.fragmentShader=p+(r?m:``)+j(c,`groundTexel`,s,2)+n.fragmentShader.replace(`#include <map_fragment>`,o)}}let h=0,g=!1,_,v,b,E=e.userData.detailStats={background:0,fallback:0,get nearUploads(){return c.uploads},get middleUploads(){return l.uploads}};if(r&&i&&typeof Worker<`u`&&typeof OffscreenCanvas<`u`)try{_=new Worker(new URL(new URL(`groundPaint.worker-DpwG2N80.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),_.onerror=e=>{console.warn(`Road paint worker unavailable. Using idle painting.`,e.message),_?.terminate(),_=void 0,v=void 0},_.onmessage=({data:e})=>{v&&(b={...e,level:v}),v=void 0},_.postMessage({pixels:D,world:{...i,buildings:[],labels:[],cars:[],stations:[]}})}catch{_?.terminate(),_=void 0}function k(t,n){let{size:i,ppm:a,pool:o,contains:c,aimX:l,aimZ:u}=t,d=!1;for(let f=u;f<=u+1;f++)for(let p=l;p<=l+1;p++){if(o.some(e=>e.cell.x===p&&e.cell.y===f))continue;if(d&&!n)return!1;let m;for(let e of o)c(e.cell.x,e.cell.y,t.west,t.north)||c(e.cell.x,e.cell.y,l,u)||(!m||e.used<m.used)&&(m=e);if(!m)return!1;if(_&&!n&&!e.userData.idleOnly){if(v)return!1;if(!b||b.level!==t||b.x!==p||b.z!==f)return b=void 0,v=t,_.postMessage({x:p,z:f,size:i,border:T,ppm:a}),!1;m.ctx.resetTransform(),m.ctx.putImageData(b.image,0,0),b=void 0,E.background++}else s(m.ctx,p*i-T/a,f*i-T/a,D/a,D/a,a),n||E.fallback++;m.cell.set(p,f),m.used=++h,m.texture.needsUpdate=!0,r?.initTexture(m.texture),t.uploads++,d=!0}return!0}function M(e){e.west=e.aimX,e.north=e.aimZ;for(let t of e.pool)if(e.contains(t.cell.x,t.cell.y,e.west,e.north)){let n=(t.cell.x&1)+2*(t.cell.y&1);t.used=++h,e.cells[n].copy(t.cell),e.bindings[n].value=t.texture}e.origin.set(e.west*e.size,e.north*e.size)}let N=()=>u.find(e=>e.aimX!==e.west||e.aimZ!==e.north);function P(){if(g)return;g=!0;let e=()=>{g=!1;let e=N();e&&k(e,!1)&&M(e)};typeof requestIdleCallback==`function`?requestIdleCallback(e,{timeout:46}):setTimeout(e,0)}return(t,n=!1)=>{if(t.y>80){for(let e of u)e.origin.set(-1e4,-1e4);return}for(let e of u)e.aimX=O(t.x,e.west,e.size),e.aimZ=O(t.z,e.north,e.size),e.origin.set(e.west*e.size,e.north*e.size);let i=N();if(!i)return;let a=Math.abs(i.aimX-i.west)>=2||Math.abs(i.aimZ-i.north)>=2;if(!r||n||i===c&&a)for(let e of u){if(e===l&&r&&!n)break;k(e,!0)&&M(e)}else _&&!b&&!e.userData.idleOnly?!v&&k(i,!1)&&M(i):P()}}var N=1296.4,P=1405.5;function F(e,t){for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n];if(Math.min(r.z,i.z)<=t&&Math.max(r.z,i.z)>=t&&r.z!==i.z)return r.x+(t-r.z)*(i.x-r.x)/(i.z-r.z)}throw Error(`Missing Spadina track at `+t)}function I(e,r){let i=[],o=[],s=[];for(let t of e){let e=new Set([N,P]);for(let n of t)n.z>N&&n.z<P&&e.add(n.z);for(let t=Math.ceil(N);t<P;t+=2)e.add(t);let n=[...e].sort((e,t)=>e-t),a=0;n.forEach((e,c)=>{let l=F(t,e),u=n[Math.min(c+1,n.length-1)],d=n[Math.max(c-1,0)],f=F(t,u)-F(t,d),p=u-d,m=Math.hypot(f,p);c&&(a+=Math.hypot(l-F(t,n[c-1]),e-n[c-1]));let h=i.length/3;for(let t of[-1,1]){let n=1.48*t,s=l+n*p/m,c=e-n*f/m;i.push(s,r(s,c)+.008,c),o.push(n,a)}c&&s.push(h-2,h,h-1,h-1,h,h+1)})}let c=new p;c.setAttribute(`position`,new a(i,3)),c.setAttribute(`uv`,new a(o,2)),c.setIndex(s),c.computeVertexNormals();let l=new t({color:13747892,roughness:.9});l.onBeforeCompile=e=>{e.vertexShader=`varying vec2 railUV;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
railUV=uv;`),e.fragmentShader=`
      varying vec2 railUV;
      // Integrate the physical strip across one screen pixel, including at glancing angles.
      float band(float d,float width,float px){
        return clamp((width*.5+px*.5-abs(d))/px,0.,min(1.,width/px));
      }
    `+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      float px=max(fwidth(railUV.x),.0002), along=max(fwidth(railUV.y),.0002);
      float edge=abs(railUV.x)-.7475;
      float joint=abs(mod(railUV.y+1.6,3.2)-1.6);
      diffuseColor.rgb *= 1.0-.25*band(joint,.018,along);
      // Gauge faces are 1495 mm apart. The running surface is outside that gauge.
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.043,.036,.032),band(edge+.015,.078,px));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.27,.29,.29),band(edge-.041,.064,px));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.54,.53),band(edge-.017,.017,px));
    `)};let u=new n(c,l);return u.name=`Spadina embedded rail`,u.receiveShadow=!0,u}var L=[[382.1,1331,0],[382.1,1334.1,0],[382.1,1337.1,0],[382.1,1339.4,3.9],[382.1,1343.1,0],[382.1,1345.9,5.2],[382.1,1348.9,0],[382.1,1352,0],[382.1,1355.5,5],[382.1,1361.1,0],[382.1,1363.8,0],[389.3,1329,3.8],[389.6,1332.6,3.4],[389.6,1336.7,3.1],[389.7,1342,3.6],[389.7,1346.2,4.5],[389.7,1352.5,5.5],[389.7,1357.3,4.7],[389.7,1362.2,4.1],[389.7,1366,3.1]];function R(e,t,n,r,i){let a=(e+t)/2,o=(n+r)/2;return new d(t-e,i,r-n).translate(a,i/2,o)}function z(e,a,o,s){let u=new c;u.name=`Spadina College to Crescent`;let f=[`Spadina northbound`,`Spadina southbound`].map(t=>g(e,t).points);u.add(I(f,s));let p=[[R(381,383,1327,1365.2,.13),12958896],[R(389.1,391.25,1327,1397,.13),12958896]];for(let[e,t]of L)p.push([new d(1.02,.009,1.04).translate(e,.135,t),6512208]);let y=new r,x=L.filter(e=>e[2]>0&&!a.trees.some(t=>Math.hypot(t[0]-e[0],t[1]-e[1])<1.4));for(let e of[`Campus limbs 0`,`Campus leaf sprays 0`]){let t=o.getObjectByName(e);if(!t)continue;let n=t.geometry;if(e===`Campus limbs 0`){let e=[new m(.023,.082,5.8,6).translate(0,2.9,0)];for(let t=0;t<8;t++){let n=t*2.4,r=2.5-t*.18,a=new h(0,2.7+t*.32,0),o=new h(Math.cos(n)*r,4.6+t*.33,Math.sin(n)*r),s=o.clone().sub(a),c=a.clone().lerp(o,.5),l=new m(.012,.041,s.length(),4);l.applyQuaternion(new i().setFromUnitVectors(new h(0,1,0),s.normalize())),e.push(l.translate(c.x,c.y,c.z))}n=_(e)}let r=new l(n,t.material,x.length);x.forEach(([e,t,n],i)=>{y.position.set(e,.135,t),y.rotation.y=t*1.1,y.scale.set(n/11,n/8,n/11),y.updateMatrix(),r.setMatrixAt(i,y.matrix)}),r.name=`Spadina median `+e,r.castShadow=!0,r.receiveShadow=!0,r.customDepthMaterial=t.customDepthMaterial,u.add(r)}let S=new n(b(p),new t({vertexColors:!0,roughness:.92}));return S.receiveShadow=!0,S.name=`Spadina paving, pits and pole bases`,u.add(S),u.add(v(e,s)),u}export{M as n,z as t};