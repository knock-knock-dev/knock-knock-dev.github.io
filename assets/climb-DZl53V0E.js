import{Q as e,R as t,_n as n,gt as r,i,nt as a,st as o,t as s,tt as c}from"./shared.glsl-IfMC1Lca.js";import{c as l,r as u}from"./world-e_aKbqNP.js";var d=.66,f=.95,p=11,m=34,h=[`....dddddd....`,`..ddggggggdd..`,`.dgglggggggggd`,`.dglgggggggggd`,`dggggggggggggd`,`dgggwkggwkgggd`,`dgggkkggkkgggd`,`dggggggggggggd`,`dgmggggggggmgd`,`.ddddddddddddd`],g={d:`#14532d`,g:`#4fd05a`,l:`#b6f7a8`,w:`#ffffff`,k:`#0b2412`,m:`#2f9e44`};function _(){let a=u(23),o=Array.from({length:64},(e,t)=>(t%2==0?-1:1)*(.12+a()*.46)),_=e=>o[(e%o.length+o.length)%o.length],x=function(){let e={uHeight:{value:0},uClimbed:{value:0}},t=new c(new r(34,20),new n({uniforms:e,vertexShader:i,fragmentShader:`
        uniform float uHeight, uClimbed;
        varying vec3 vWorld;
        ${s}
        void main() {
          // Everything snaps to big pixels, like the game.
          vec2 p = floor(vWorld.xy * 9.0) / 9.0;
          float up = clamp((p.y + 1.0) / 6.0, 0.0, 1.0);
          vec3 day = mix(vec3(0.2, 0.5, 0.86), vec3(0.045, 0.2, 0.6), floor(up * 6.0) / 6.0);
          vec3 night = mix(vec3(0.02, 0.016, 0.06), vec3(0.003, 0.004, 0.014), up);
          vec3 color = mix(day, night, smoothstep(0.25, 0.75, uHeight)) * 0.75;
          float isNight = smoothstep(0.4, 0.8, uHeight);
          vec2 star = floor(p * 9.0 + vec2(0.0, floor(uClimbed * 9.0)));
          color += step(0.988, hash(star)) * isNight * (0.35 + 0.4 * hash(star + 3.0));
          vec2 moon = p - vec2(1.7, 3.0 + (1.0 - isNight) * 4.0);
          float crater = step(length(moon - vec2(0.2, 0.25)), 0.22) + step(length(moon + vec2(0.35, 0.05)), 0.16);
          color = mix(color, vec3(0.5, 0.52, 0.56) - crater * 0.16, step(length(moon), 0.85) * isNight);
          // The mountains sink away with the first jumps.
          float ridge = 0.6 + abs(fract(p.x * 0.23) - 0.5) * 3.0 + abs(fract(p.x * 0.71 + 0.3) - 0.5) * 0.9 - uHeight * 14.0;
          color = mix(color, vec3(0.022, 0.09, 0.17), step(p.y, ridge));
          gl_FragColor = vec4(color, 1.0);
        }
      `}));return t.position.set(0,3,-12),{mesh:t,uniforms:e}}(),S=v(l(30,10,y),.84,.28),C=Array.from({length:p},()=>S.clone()),w=v(l(14,10,e=>function(e,t,n){t.forEach((t,r)=>[...t].forEach((t,i)=>{let a=n[t];a&&(e.fillStyle=a,e.fillRect(i,r,1,1))}))}(e,h,g)),.46,.33),T=v(l(34,12,b),1.5,.53),E=Array.from({length:7},(e,t)=>{let n=T.clone();return n.userData={x:(a()-.5)*7,z:-7-a()*2.5,y:t*1.3,speed:.5+a()*.4},n}),D=new t;return D.add(x.mesh,...C,w,...E),{root:D,update:t=>{let n=t/f,r=Math.floor(n),i=e.clamp((n-r-.24)/.76,0,1),a=e=>.92+(e-n)*d;C.forEach((e,t)=>{let n=r-4+t;e.position.set(_(n),a(n)-.14,-5)});let o=4*i*(1-i),s=i===0?-.16:o*.12;w.scale.set(1-s,1+s,1),w.position.set(e.lerp(_(r),_(r+1),i),e.lerp(a(r),a(r+1),i)+o*.42+.14*(1+s),-4.96);let c=.5-.5*Math.cos(t/m*Math.PI);x.uniforms.uHeight.value=c,x.uniforms.uClimbed.value=t*.12;for(let n of E){let{x:r,z:i,y:a,speed:o}=n.userData;n.position.set(r,5-(t*o+a)%9,i),n.material.opacity=e.clamp(1-c*1.7,0,1)*.8}}}}function v(e,t,n){return e.magFilter=e.minFilter=o,e.generateMipmaps=!1,new c(new r(t,n),new a({map:e,transparent:!0,color:`#d8d8d8`}))}function y(e){let t=u(9);for(let n=0;n<30;n++){let r=+(n===0||n===29),i=8+ +(t()>.5)-r*2,a=3+ +(t()>.55);for(let o=r;o<i;o++)e.fillStyle=o===r?`#7be07b`:o<a?`#2f9e58`:t()>.82?`#d08a5a`:o>6?`#6b3a22`:`#99542f`,e.fillRect(n,o,1,1)}}function b(e){e.fillStyle=`#d9ecff`;for(let[t,n,r,i]of[[3,6,28,5],[8,3,10,4],[16,1,9,6],[0,8,34,3]])e.fillRect(t,n,r,i)}export{_ as createClimb};