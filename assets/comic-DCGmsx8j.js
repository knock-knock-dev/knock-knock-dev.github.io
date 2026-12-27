import{Bn as e,Q as t,R as n,_n as r,gt as i,tt as a}from"./shared.glsl-IfMC1Lca.js";import{a as o,l as s,n as c}from"./world-e_aKbqNP.js";var l=[.004,.004,.49,.996],u=[.51,.004,.996,.996],d=1.86,f=.71,p=6.5;async function m(m){let h=await s(m[1]??m[0]),g={uMap:{value:h},uJapanese:{value:new e(...l)},uEnglish:{value:new e(...u)},uLine:{value:0},uIsEnglish:{value:0}},_=new r({uniforms:g,side:2,vertexShader:`
      varying vec2 vUv;
      varying float vHeight;
      void main() {
        vUv = uv;
        vec4 world = modelMatrix * vec4(position, 1.0);
        vHeight = world.y;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform vec4 uJapanese, uEnglish;
      uniform float uLine, uIsEnglish;
      varying vec2 vUv;
      varying float vHeight;
      void main() {
        vec3 before = texture2D(uMap, mix(uJapanese.xy, uJapanese.zw, vUv)).rgb;
        vec3 after = texture2D(uMap, mix(uEnglish.xy, uEnglish.zw, vUv)).rgb;
        float distance = vUv.y - uLine;
        float passed = smoothstep(-0.002, 0.002, distance);
        vec3 page = mix(before, after, mix(1.0 - passed, passed, uIsEnglish));
        page *= vec3(1.0, 0.93, 0.82) * 0.66;
        page += vec3(1.0, 0.55, 0.18) * (exp(-abs(distance) * 220.0) * 2.4 + exp(-abs(distance) * 24.0) * 0.28);
        if (vHeight < 0.0) page *= 0.2 * smoothstep(-1.7, 0.0, vHeight);
        gl_FragColor = vec4(page, 1.0);
      }
    `}),v=new i(d,d/f),y=new a(v,_);y.position.set(0,1.47,-5);let b=new a(v,_);b.position.set(0,-1.47,-5),b.scale.y=-1;let x=[{x:-2.35,z:-7.6,turn:.5},{x:2.5,z:-8,turn:-.45},{x:-4.6,z:-10.5,turn:.6},{x:4.9,z:-11,turn:-.6},{x:.4,z:-12.5,turn:.06}].map(({x:e,z:t,turn:n},r)=>({turn:n,panel:c(h,{width:d,x:e,y:1.47,z:t,turn:n,crop:l,bright:.27-r*.035})})),S=new n;return S.add(...o(`#c98a4b`,.13),y,b,...x.map(({panel:e})=>e.root)),{root:S,update:e=>{let n=e/p;g.uIsEnglish.value=+(Math.floor(n)%2==0),g.uLine.value=1.06-t.smootherstep(n%1,.05,.5)*1.12,x.forEach(({panel:t,turn:n},r)=>{t.root.rotation.y=n+Math.sin(e*.3+r)*.07})}}}export{m as createComic};