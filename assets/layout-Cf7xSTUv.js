import{Bn as e,Q as t,R as n,_n as r,gt as i,h as a,tt as o,zn as s}from"./shared.glsl-IfMC1Lca.js";import{i as c}from"./solid-bsXpodXS.js";import{a as l}from"./world-BjA0nPk1.js";var u=[[[0,0,1.06,2.06],[0,.87,.9,.16],[0,.49,.9,.48],[0,.1,.9,.2],[0,-.15,.9,.2],[0,-.4,.9,.2],[0,-.63,.9,.14],[0,-.88,.9,.16]],[[0,0,1.62,2.06],[0,.87,1.46,.16],[0,.42,1.46,.6],[-.38,-.14,.7,.4],[.38,-.14,.7,.4],[-.38,-.6,.7,.4],[.38,-.5,.7,.2],[.38,-.72,.7,.16]],[[0,0,2.62,1.62],[0,.65,2.46,.16],[-.42,.2,1.62,.6],[-.97,-.44,.52,.52],[-.42,-.44,.52,.52],[.13,-.44,.52,.52],[.84,.32,.78,.36],[.84,-.03,.78,.18]]],d=[`#10141b`,`#3a4558`,`#ff6a4d`,`#6f9bff`,`#58c7a8`,`#ffc35c`,`#3a4558`,`#cfe2ff`],f=4.6,p=d.length;function m(){let m=Array.from({length:p},()=>new e),h={uBoxes:{value:m},uColors:{value:d.map(e=>new a(e))},uPointer:{value:new s}},g=new r({uniforms:h,transparent:!0,side:2,vertexShader:`
      varying vec2 vSpot;
      varying float vHeight;
      void main() {
        vSpot = position.xy;
        vec4 world = modelMatrix * vec4(position, 1.0);
        vHeight = world.y;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      uniform vec4 uBoxes[${p}];
      uniform vec3 uColors[${p}];
      uniform vec3 uPointer;
      varying vec2 vSpot;
      varying float vHeight;
      float roundBox(vec2 p, vec2 size, float corner) {
        vec2 d = abs(p) - size * 0.5 + corner;
        return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - corner;
      }
      void main() {
        float soft = fwidth(vSpot.x);
        float body = roundBox(vSpot - uBoxes[0].xy, uBoxes[0].zw + 0.09, 0.12);
        if (body > soft) discard;
        vec3 color = vec3(0.2, 0.23, 0.29) * (1.0 - smoothstep(0.0, 0.03, -body)) + 0.03;
        for (int i = 0; i < ${p}; i++) {
          float d = roundBox(vSpot - uBoxes[i].xy, uBoxes[i].zw, i == 0 ? 0.08 : 0.04);
          float inside = smoothstep(soft, -soft, d);
          vec3 fill = uColors[i] * 0.72;
          // Two lines of "text" and a light top edge make a coloured box read as a card.
          if (i > 1 && i < 6) {
            vec2 q = (vSpot - uBoxes[i].xy) / uBoxes[i].zw;
            float line = step(abs(q.y + 0.18), 0.05) * step(-0.38, q.x) * step(q.x, 0.24) + step(abs(q.y + 0.34), 0.05) * step(-0.38, q.x) * step(q.x, 0.02);
            fill = mix(fill, fill * 0.45, line);
            fill *= 1.0 + 0.35 * smoothstep(0.1, 0.5, q.y);
          }
          color = mix(color, fill, inside);
        }
        // The finger or mouse that is about to press.
        float touch = length(vSpot - uPointer.xy);
        color += vec3(0.75, 0.85, 1.0) * smoothstep(0.045, 0.035, touch) * 0.8;
        color += vec3(0.6, 0.75, 1.0) * smoothstep(0.02, 0.0, abs(touch - uPointer.z * 0.32)) * (1.0 - uPointer.z) * step(0.01, uPointer.z);
        if (vHeight < 0.0) color *= 0.2 * smoothstep(-1.7, 0.0, vHeight);
        gl_FragColor = vec4(color, 1.0);
      }
    `}),_=new i(2.8,2.24),v=new o(_,g);v.position.y=1.42;let y=new o(_,g);y.position.y=-1.42,y.scale.y=-1;let b=new n;b.position.z=-5,b.add(v,y);let x=new n;return x.add(...l(`#7fa3e0`,.13),b),{root:x,stepBack:2,update:e=>{let n=e/f,r=Math.floor(n)%u.length,i=(r+1)%u.length,a=n%1;m.forEach((e,n)=>{let o=c(a,.6+n*.018,.84+n*.022),[s,l]=[u[r][n],u[i][n]];e.set(...[0,1,2,3].map(e=>t.lerp(s[e],l[e],o)))});let o=m[2+Math.floor(n)%4],s=c(a,.08,.3);h.uPointer.value.set(t.lerp(.35,o.x,s),t.lerp(-.7,o.y,s),t.clamp((a-.32)*6,0,1)),b.rotation.y=Math.sin(e*.4)*.22}}}export{m as createLayout};