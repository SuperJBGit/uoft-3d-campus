import{Q as e,ei as t,un as n,wr as r,xn as i}from"./campusSidewalks.data-DGd4U0AO.js";import{x as a}from"./roads-C5etiZQP.js";var o=24,s=24,c=2,l=580;function u(e,t){return e>(t+.5)*o-1&&e<(t+1.5)*o+1?t:Math.floor(e/o-.5)}function d(d,f){let p=d.userData.paintGroundTile,m=Array.from({length:4},()=>{let n=document.createElement(`canvas`);n.width=n.height=l;let i=new e(n);return i.colorSpace=r,i.anisotropy=8,{ctx:n.getContext(`2d`),texture:i,cell:new t(-1e4,-1e4)}}),h=new Set;for(let e of d.children){let t=e;t.geometry instanceof i&&t.material.map&&h.add(t.material.map)}let g=new t(-1e4,-1e4),_=`
    varying vec2 vDetailGround;
    uniform vec2 detailWindow, detailCells[4];
    ${m.map((e,t)=>`uniform sampler2D detailTile${t};`).join(`
`)}
    vec4 groundTexel(sampler2D map, vec2 uv) {
      vec2 local = vDetailGround - detailWindow;
      vec2 margin = min(local, vec2(48.0) - local);
      vec2 scale = vec2(${s}.0, -${s}.0) / ${l}.0;
      vec2 dx = dFdx(vDetailGround) * scale, dy = dFdy(vDetailGround) * scale;
      vec2 baseDx = dFdx(uv), baseDy = dFdy(uv);
      float weight = smoothstep(0.0, 2.0, min(margin.x, margin.y));
      if (weight <= 0.0) return textureGrad(map, uv, baseDx, baseDy);
      vec2 cell = floor(vDetailGround / ${o}.0);
      vec2 coord = ((vDetailGround - cell * ${o}.0) * ${s}.0 + ${c}.0) / ${l}.0;
      coord.y = 1.0 - coord.y;
      ${m.map((e,t)=>`
    if (all(equal(cell, detailCells[${t}]))) {
      vec4 detail = textureGrad(detailTile${t}, coord, dx, dy);
      if (weight >= 1.0) return detail;
      return mix(textureGrad(map, uv, baseDx, baseDy), detail, weight);
    }`).join(`
`)}
      return textureGrad(map, uv, baseDx, baseDy);
    }
  `,v=new Set;for(let e of[d,f])e.traverse(e=>{let t=e.material;t instanceof n&&t.map&&h.has(t.map)&&v.add(t)});for(let e of v){let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+`:near-ground-v1`,e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.detailWindow={value:g},n.uniforms.detailCells={value:m.map(e=>e.cell)},m.forEach((e,t)=>{n.uniforms[`detailTile`+t]={value:e.texture}}),n.vertexShader=`varying vec2 vDetailGround;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vDetailGround = (modelMatrix * vec4(position, 1.0)).xz;`);let i=a.map_fragment.replace(`texture2D( map, vMapUv )`,`groundTexel(map, vMapUv)`);n.fragmentShader=_+n.fragmentShader.replace(`#include <map_fragment>`,i)}}let y=-1e4,b=-1e4,x=!0;return(e,t=!1)=>{if(e.y>80){g.set(-1e4,-1e4);return}let n=u(e.x,y),r=u(e.z,b),i=Math.abs(n-y)>=2||Math.abs(r-b)>=2;if((n!==y||r!==b)&&(y=n,b=r,x=!0),g.set(y*o,b*o),!x)return;let a=!1;for(let e=b;e<=b+1;e++)for(let n=y;n<=y+1;n++){let r=m[(n&1)+2*(e&1)];if(r.cell.x!==n||r.cell.y!==e){if(a&&!t&&!i)return;p(r.ctx,n*o-c/s,e*o-c/s,l/s,l/s,s),r.cell.set(n,e),r.texture.needsUpdate=!0,a=!0}}x=!1}}export{d as t};