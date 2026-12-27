import{R as e,_n as t,c as n,gt as r,h as i,l as a,nt as o,tt as s,vt as c}from"./shared.glsl-IfMC1Lca.js";import{i as l}from"./solid-bsXpodXS.js";import{a as u,c as d,r as f}from"./world-e_aKbqNP.js";var p=5200,m=.92,h=1.8,g=17;function _(){let m=f(41),_=new Float32Array(p*3),y=new Float32Array(p*3),b=new Float32Array(p);for(let e=0;e<p;e++){let t=m()*Math.PI*2,n=.35+m()**.6*1.15;_.set([Math.cos(t)*n*1.05,1.4+Math.sin(t)*n*.85,(m()-.5)*1.8],e*3),y.set(v(m),e*3),b[e]=m()}let x={uTime:{value:0},uShape:{value:0},uLean:{value:0},uWide:{value:0},uShake:{value:0},uColor:{value:new i},uScale:{value:devicePixelRatio}},S=new c(new a().setAttribute(`position`,new n(_,3)).setAttribute(`aDoor`,new n(y,3)).setAttribute(`aSeed`,new n(b,1)),new t({uniforms:x,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
        uniform float uTime, uShape, uLean, uWide, uShake, uScale;
        attribute vec3 aDoor;
        attribute float aSeed;
        varying float vSeed;
        void main() {
          vec3 loose = position;
          float turn = uTime * (0.25 + aSeed * 0.3);
          loose.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * loose.xz;
          loose.y += sin(uTime * 0.9 + aSeed * 40.0) * 0.1;
          vec3 built = aDoor;
          built.x = built.x * (1.0 + uWide) + (built.y - 0.9) * uLean;
          built.y *= 1.0 - uWide * 0.42;
          built.x += sin(uTime * 55.0) * uShake * 0.05;
          float arrived = smoothstep(aSeed * 0.45, aSeed * 0.45 + 0.55, uShape);
          vec3 p = mix(loose, built, arrived);
          vSeed = aSeed;
          vec4 view = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = (7.0 + aSeed * 8.0) * uScale * 1.35 / -view.z;
          gl_Position = projectionMatrix * view;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        varying float vSeed;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          gl_FragColor = vec4(uColor * (0.35 + vSeed * 0.5) * smoothstep(0.5, 0.1, d), 1.0);
        }
      `}));S.position.z=-5,S.frustumCulled=!1;let C=[`✕`,`✕`,`✓`].map((e,t)=>{let n=t===2?`#7dff9a`:`#ff5a44`,i=new s(new r(.26,.26),new o({map:d(96,96,t=>{t.font=`700 76px "Segoe UI Symbol", "Archivo Variable", sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=n,t.fillText(e,48,52)}),transparent:!0,depthWrite:!1}));return i.position.set((t-1)*.36,2.06,-5),i}),w=new s(new r(.72,1.6800000000000002),new o({color:`#ffc98a`,transparent:!0,opacity:0,depthWrite:!1}));w.position.set(0,h/2,-5.02);let T=new e;T.add(...u(`#6f8fe0`,.12),w,S,...C);let[E,D,O]=[new i(`#8fb4ff`),new i(`#ff5a44`),new i(`#ffd08a`)];return{root:T,stepBack:1.6,update:e=>{let t=e%g,n=t<4.5?0:t<9?1:2,r=t-n*4.5,i=n===2,a=l(r,.3,2.1),o=i?l(r,6.6,7.9):l(r,3.3,4.4),s=l(r,2.3,2.55);x.uTime.value=e,x.uShape.value=a-o,x.uLean.value=n===0?.26:0,x.uWide.value=n===1?.62:0,x.uShake.value=i?0:s*(1-l(r,2.6,3.1)),x.uColor.value.copy(E).lerp(i?O:D,s*(1-o)),C.forEach((e,t)=>{let a=t<n||t===n&&r>2.3;e.material.opacity=a?1-(i?o:0):0,e.scale.setScalar(t===n?1+Math.exp(-Math.max(r-2.3,0)*7)*.9:1)}),w.material.opacity=i?s*(1-o)*.3:0}}}function v(e){let t=e(),n=(e()-.5)*.05;if(t<.05){let t=e()*Math.PI*2;return[.385+Math.cos(t)*.032,.76+Math.sin(t)*.04,.06]}let r=(t,r,i,a,o)=>{let s=e()*2*(i+a),c=(e()-.5)*o;if(s<i)return[t+s,r+c,n];if(s<i*2)return[t+s-i,r+a+c,n];let l=s-i*2;return l<a?[t+c,r+l,n]:[t+i+c,r+l-a,n]};if(t<.52)return r(-.46,0,m,h,.09);let i=e()>.5?.04:-.33;return t<.82?r(i,.86,.29,.76,.025):r(i,.16,.29,.5,.025)}export{_ as createDrafts};