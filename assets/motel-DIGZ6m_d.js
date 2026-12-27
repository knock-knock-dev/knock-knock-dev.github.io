import{K as e,P as t,Q as n,R as r,V as i,_ as a,_n as o,c as s,gt as c,h as l,l as u,n as d,nt as f,r as p,s as m,tt as h,ut as g,yn as _}from"./shared.glsl-IfMC1Lca.js";import{n as v}from"./figure-D5-TGvYC.js";import{c as y,r as b}from"./world-e_aKbqNP.js";function x(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new u;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=S(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=S(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function S(e){let n,r,i,a=-1,o=0;for(let s=0;s<e.length;++s){let c=e[s];if(n===void 0&&(n=c.array.constructor),n!==c.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(r===void 0&&(r=c.itemSize),r!==c.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let l=c.isInterleavedBufferAttribute?t:c.gpuType;if(a===-1&&(a=l),a!==l)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;o+=c.count*r}let c=new n(o),l=new s(c,r,i),u=0;for(let t=0;t<e.length;++t){let n=e[t];if(n.isInterleavedBufferAttribute){let e=u/r;for(let t=0,i=n.count;t<i;t++)for(let i=0;i<r;i++){let r=n.getComponent(t,i);l.setComponent(t+e,i,r)}}else c.set(n.array,u);u+=n.count*r}return a!==void 0&&(l.gpuType=a),l}new Int32Array(new Float64Array(1).buffer);var C=-15,w=13,T=2.75,E={width:2.8,height:1,y:3.65},D=650,O=[{x:1.32,z:-14.5},{x:.95,z:-11.6},{x:.55,z:-8.2},null],k=9;function A(){let e=y(2048,434,F),t=y(1024,366,L),n={value:1},i={value:0},a=new h(new c(w,T),function(e,t){return new o({uniforms:{uMap:{value:e},uSign:t},vertexShader:j,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uSign;
      varying vec2 vUv;
      varying vec3 vWorld;
      void main() {
        vec3 color = texture2D(uMap, vUv).rgb;
        // The sign washes the upper wall in red.
        float wash = exp(-length(vec2(vWorld.x * 0.42, (vWorld.y - 3.1) * 0.95))) * uSign;
        gl_FragColor = vec4(color * 1.25 + vec3(0.42, 0.028, 0.018) * wash * (0.35 + color.r), 1.0);
      }
    `})}(e,n));a.position.set(0,T/2,C);let s=new h(new m(13.7,.2,2),new f({color:`#0c0607`}));s.position.set(0,2.83,-14.8);let l=new o({uniforms:{uMap:{value:t},uSign:n},transparent:!0,depthWrite:!1,blending:2,vertexShader:p,fragmentShader:`uniform sampler2D uMap; uniform float uSign; varying vec2 vUv; void main() { vec3 c = texture2D(uMap, vUv).rgb; gl_FragColor = vec4(c * (0.05 + uSign * 2.1), 1.0); }`}),u=new h(new c(E.width,E.height),l);u.position.set(0,E.y,-14.1);let g=new h(new _(v()),new f({color:`#030202`})),b=new r;return b.add(function(e){let t=new h(new c(110,44),new o({uniforms:{uSign:e},vertexShader:j,fragmentShader:`
        ${d}
        uniform float uSign;
        varying vec2 vUv;
        varying vec3 vWorld;
        void main() {
          float height = clamp(vWorld.y / 16.0, 0.0, 1.0);
          vec3 color = mix(vec3(0.021, 0.03, 0.043), vec3(0.0035, 0.006, 0.013), sqrt(height));
          color *= 0.75 + 0.5 * noise(vWorld.xy * vec2(0.12, 0.35));
          vec2 star = floor(vWorld.xy * 5.0);
          vec2 inside = fract(vWorld.xy * 5.0) - 0.5;
          color += step(0.985, hash(star)) * smoothstep(0.16, 0.0, length(inside)) * height * 0.5;
          color += vec3(0.035, 0.004, 0.003) * exp(-length(vec2(vWorld.x * 0.13, (vWorld.y - 4.0) * 0.22))) * uSign;
          gl_FragColor = vec4(color, 1.0);
        }
      `}));return t.position.set(0,14,-37),t}(n),M(),a,s,u,N(e,t,n,i),function(e,t){let n=new h(new c(40,3.4),new o({uniforms:{uSign:e,uTime:t},transparent:!0,depthWrite:!1,blending:2,vertexShader:j,fragmentShader:`
        ${d}
        uniform float uSign, uTime;
        varying vec2 vUv;
        varying vec3 vWorld;
        void main() {
          float cloud = noise(vWorld.xy * vec2(0.4, 1.1) + vec2(uTime * 0.09, 0.0)) * noise(vWorld.xy * vec2(1.1, 2.0) - vec2(uTime * 0.05, 0.0));
          float shape = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.3, vUv.y);
          vec3 color = vec3(0.016, 0.02, 0.027) + vec3(0.07, 0.007, 0.004) * uSign * exp(-abs(vWorld.x) * 0.3);
          gl_FragColor = vec4(color * cloud * shape * 1.7, 1.0);
        }
      `}));return n.position.set(0,1.2,-10.4),n.renderOrder=1,n}(n,i),g,P(i)),{root:b,update:e=>{i.value=e;let t=e%k,r=t<.22||t>.34&&t<.42,a=.93+.07*Math.sin(e*47)*Math.sin(e*3.1);n.value=e>1&&r?.02:a;let o=O[Math.floor(e/k)%O.length]??null;g.visible=o!==null,o&&g.position.set(o.x,0,o.z)}}}var j=`
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;function M(){let e=[new a(.5,.52,7).translate(0,.32,0),new a(.4,.46,7).translate(0,.56,0),new a(.28,.42,7).translate(0,.79,0)],t=x(e);for(let t of e)t.dispose();let r=new i(t,new f,170),o=b(5),s=new g,c=new l;for(let e=0;e<170;e++){let t=e<34,i=o()>.5?1:-1,a=t?-9-o()*8:-18-o()*15,l=4.5+o()*7;s.position.set(t?i*(7.6+o()*9):(o()-.5)*54,0,a),s.scale.set(l*(.3+o()*.14),l,l*.34),s.rotation.y=o()*6,s.updateMatrix(),r.setMatrixAt(e,s.matrix);let u=n.clamp((-a-9)/24,0,1);r.setColorAt(e,c.setRGB(.0035+u*.009,.005+u*.013,.006+u*.019))}return r.frustumCulled=!1,r}function N(e,t,n,r){let i=new h(new c(90,37).rotateX(-Math.PI/2),new o({uniforms:{uFront:{value:e},uLetters:{value:t},uSign:n,uTime:r},vertexShader:j,fragmentShader:`
        ${d}
        uniform sampler2D uFront, uLetters;
        uniform float uSign, uTime;
        varying vec2 vUv;
        varying vec3 vWorld;
        const float FRONT_Z = ${C.toFixed(1)};
        void main() {
          vec3 p = vWorld;
          vec3 view = normalize(p - cameraPosition);
          float puddle = smoothstep(0.4, 0.68, noise(p.xz * vec2(0.5, 0.8)) * 0.75 + noise(p.xz * 2.1) * 0.25);
          float rough = mix(0.05, 0.012, puddle);
          vec2 ripple = vec2(noise(p.xz * 9.0 + uTime * 1.4) - 0.5, noise(p.xz * vec2(17.0, 7.0) - uTime) - 0.5);
          vec3 bounce = normalize(vec3(view.x + ripple.x * rough, -view.y + ripple.y * rough * 2.2, view.z));
          vec3 mirrored = vec3(0.004, 0.006, 0.011);
          if (p.z > FRONT_Z) {
            float toFront = (FRONT_Z - p.z) / bounce.z;
            vec2 middle = p.xy + bounce.xy * toFront;
            // Rough ground stretches reflections towards the viewer, so several heights are mixed.
            float stretch = mix(0.11, 0.035, puddle) * toFront;
            float offset = hash(gl_FragCoord.xy);
            for (int i = 0; i < 6; i++) {
              vec2 q = middle + vec2(0.0, ((float(i) + offset) / 6.0 - 0.5) * stretch * 2.0);
              vec2 onFront = vec2(q.x / ${w.toFixed(1)} + 0.5, q.y / ${T.toFixed(2)});
              if (abs(onFront.x - 0.5) < 0.5 && onFront.y > 0.0 && onFront.y < 1.0) mirrored += texture2D(uFront, onFront).rgb * 0.2;
              vec2 onSign = vec2(q.x / ${E.width.toFixed(1)} + 0.5, (q.y - ${E.y.toFixed(2)}) / ${E.height.toFixed(2)} + 0.5);
              if (abs(onSign.x - 0.5) < 0.5 && abs(onSign.y - 0.5) < 0.5) mirrored += texture2D(uLetters, onSign).rgb * uSign * 0.3;
            }
          }
          float facing = pow(1.0 - max(-view.y, 0.0), 3.0);
          float grain = 0.6 + 0.4 * noise(p.xz * 26.0);
          vec3 color = vec3(0.0065, 0.0075, 0.01) * grain;
          color += vec3(0.06, 0.005, 0.003) * uSign * exp(-length((p.xz - vec2(0.0, FRONT_Z + 2.5)) * vec2(0.22, 0.2))) * grain;
          color += mirrored * facing * mix(0.3, 0.85, puddle);
          gl_FragColor = vec4(color, 1.0);
        }
      `}));return i.position.set(0,0,-18.7),i}function P(t){let n=new Float32Array(D*6),r=new Float32Array(D*2);for(let e=0;e<D;e++){let t=[(Math.random()-.5)*16,Math.random()*7,-1.8-Math.random()*12];n.set([...t,...t],e*6),r.set([0,1],e*2)}let i=new e(new u().setAttribute(`position`,new s(n,3)).setAttribute(`aEnd`,new s(r,1)),new o({uniforms:{uTime:t},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
        uniform float uTime;
        attribute float aEnd;
        varying float vFade;
        void main() {
          vec3 p = position;
          float speed = 7.0 + fract(position.x * 7.3) * 3.0;
          p.y = mod(p.y - uTime * speed, 7.0) + aEnd * 0.26;
          p.x += aEnd * 0.012;
          vFade = aEnd;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }
      `,fragmentShader:`varying float vFade; void main() { gl_FragColor = vec4(vec3(0.075, 0.085, 0.1) * (1.0 - vFade * 0.8), 1.0); }`}));return i.frustumCulled=!1,i.renderOrder=2,i}function F(e){let{width:t,height:n}=e.canvas,r=b(3);e.fillStyle=`#1b1011`,e.fillRect(0,0,t,n);for(let i=0;i<t;i+=26)e.fillStyle=`rgb(${24+r()*14} ${14+r()*6} ${14+r()*6})`,e.fillRect(i,0,24,n);e.fillStyle=`#0d0808`,e.fillRect(0,n-26,t,26);let i=t/6;for(let t=0;t<6;t++){let r=t*i,a=[!0,!1,!0,!0,!1,!0][t];I(e,r+34,118,168,158,a?1:.07);let o=t===3,s=r+228;if(e.fillStyle=`#070404`,e.fillRect(s-7,88,98,n-88),o){let t=e.createLinearGradient(0,95,0,n);t.addColorStop(0,`#ffb75e`),t.addColorStop(1,`#c4651f`),e.fillStyle=t}else e.fillStyle=`#2b1414`;e.fillRect(s,95,84,n-95),e.fillStyle=`#d9a25c`,e.font=`600 26px "Archivo Variable", sans-serif`,o||e.fillText(String(t+1),s+35,150)}for(let t=0;t<=6;t++)e.fillStyle=`#0a0606`,e.fillRect(t*i-6,0,12,n)}function I(e,t,n,r,i,a){e.fillStyle=`#080505`,e.fillRect(t-8,n-8,r+16,i+16),e.globalAlpha=a;let o=e.createRadialGradient(t+r/2,n+i*.55,8,t+r/2,n+i/2,r*.75);o.addColorStop(0,`#ffc06a`),o.addColorStop(1,`#9a4a16`),e.fillStyle=o,e.fillRect(t,n,r,i);for(let a=0;a<r;a+=12)e.fillStyle=`rgb(60 22 6 / ${.2+.25*Math.abs(Math.sin(a*.7))})`,e.fillRect(t+a,n,5,i);e.globalAlpha=1,e.fillStyle=`#080505`,e.fillRect(t+r/2-3,n,6,i)}function L(e){let{width:t,height:n}=e.canvas;e.fillStyle=`#000`,e.fillRect(0,0,t,n),e.font=`600 262px "Archivo Variable", sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`;for(let[r,i,a]of[[70,16,`#ff1a0a`],[28,12,`#ff2312`],[6,7,`#ff7a5c`]])e.shadowBlur=r,e.shadowColor=`#ff1a0a`,e.lineWidth=i,e.strokeStyle=a,e.strokeText(`MOTEL`,t/2,n/2+12,t*.86)}export{A as createMotel};