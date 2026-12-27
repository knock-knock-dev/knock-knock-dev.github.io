import{Bn as e,R as t,_n as n,gt as r,h as i,i as a,r as o,t as s,tt as c}from"./shared.glsl-IfMC1Lca.js";import{c as l}from"./world-BjA0nPk1.js";var u=[{text:`Hello`,color:`#ffb347`,x:-.05,y:2.02,width:1.75},{text:`Привіт`,color:`#4fa8ff`,x:.2,y:1.48,width:1.7},{text:`Привет`,color:`#ff5f8f`,x:-.12,y:.94,width:1.55},{text:`Hallo`,color:`#a48bff`,x:.12,y:.42,width:1.35}],d=-5.4,f=.62;function p(){let p=u.map(({x:t,y:n})=>new e(t,n,0,0)),h=new c(new r(16,8),new n({uniforms:{uLights:{value:p},uColors:{value:u.map(({color:e})=>new i(e))}},vertexShader:a,fragmentShader:`
        uniform vec4 uLights[${u.length}];
        uniform vec3 uColors[${u.length}];
        varying vec3 vWorld;
        ${s}
        void main() {
          vec2 p = vWorld.xy * vec2(3.4, 9.5);
          float row = floor(p.y);
          p.x += mod(row, 2.0) * 0.5;
          vec2 edge = min(fract(p), 1.0 - fract(p)) * vec2(1.0, 0.36);
          float brick = smoothstep(0.012, 0.05, min(edge.x, edge.y));
          float tone = (0.55 + 0.45 * hash(vec2(floor(p.x), row))) * mix(0.35, 1.0, brick);
          tone *= 0.88 + 0.12 * hash(floor(vWorld.xy * 90.0));
          vec3 light = vec3(0.02, 0.022, 0.03);
          for (int i = 0; i < ${u.length}; i++) {
            vec2 d = (vWorld.xy - uLights[i].xy) * vec2(0.8, 1.5);
            light += uColors[i] * uLights[i].z * 0.36 * exp(-dot(d, d) * 1.5);
          }
          gl_FragColor = vec4(light * tone * vec3(1.0, 0.8, 0.74), 1.0);
        }
      `}));h.position.set(0,2.6,d);let g=u.map(({text:e,color:t,x:i,y:a,width:s},u)=>{let d={uMap:{value:l(1024,372,n=>m(n,e,t))},uPower:{value:1},uReach:{value:1}},h=new c(new r(s,f),new n({uniforms:d,transparent:!0,depthWrite:!1,blending:2,vertexShader:o,fragmentShader:`uniform sampler2D uMap; uniform float uPower, uReach; varying vec2 vUv; void main() { float on = 1.0 - smoothstep(uReach - 0.01, uReach + 0.01, vUv.x); gl_FragColor = vec4(texture2D(uMap, vUv).rgb * (0.05 + uPower * on * 1.7), 1.0); }`}));return h.position.set(i,a,-5.28),{mesh:h,uniforms:d,light:p[u]}}),_=new t;return _.add(h,...g.map(({mesh:e})=>e)),{root:_,update:e=>{g.forEach(({uniforms:t,light:n},r)=>{let i=.25+r*.35,a=e>i&&!(e<i+.5&&Math.sin(e*60)>.2)?.95+.05*Math.sin(e*31+r):0;if(r===u.length-1){let n=e%9;t.uReach.value=n<5?.12+Math.floor(n)*.175:1,n>5&&n<8&&Math.sin(n*23)*Math.sin(n*9.7)>.25&&(t.uReach.value=.79),a*=.85}t.uPower.value=a,n.z=a*t.uReach.value})}}}function m(e,t,n){let{width:r,height:i}=e.canvas;e.fillStyle=`#000`,e.fillRect(0,0,r,i),e.font=`600 220px "Archivo Variable", "Segoe UI", sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.shadowColor=n;for(let[a,o,s]of[[64,14,n],[24,11,n],[6,5,`#fff4ea`]])e.shadowBlur=a,e.lineWidth=o,e.strokeStyle=s,e.strokeText(t,r/2,i/2+10,r*.86)}export{p as createGreetings};