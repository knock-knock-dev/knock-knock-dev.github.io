import{n as e}from"./figure-D5-TGvYC.js";import{R as t,Rn as n,_n as r,gt as i,h as a,i as o,nt as s,s as c,t as l,tt as u,vn as d,xn as f,yn as p}from"./shared.glsl-IfMC1Lca.js";import{i as m,r as h}from"./solid-bsXpodXS.js";var g=.46,_=2.08,v=3.3,y=[`#ff4a36`,`#ffb066`,`#cfe2ff`,`#a48bff`,`#fff0d8`],b=20;function x(){let l=new t,x=new d([[-7,0],[-.46,0],[-.46,_],[g,_],[g,0],[7,0],[7,5],[-7,5]].map(([e,t])=>new n(e,t))),C=new p(x),w=new c(g*2-.01,2.06,.045).translate(g,_/2,0),T=y.slice(0,-1).map((e,n)=>{let s=-(n+1)*v,d={uNear:{value:new a(e).multiplyScalar(.8)},uFar:{value:new a(y[n+1]).multiplyScalar(.9)},uOpen:{value:0},uZ:{value:s}},p=new r({uniforms:d,side:2,vertexShader:o,fragmentShader:S}),m=new u(new i(14,v).rotateX(-Math.PI/2),p);m.position.set(0,0,s+v/2);let _=new u(C,p);_.position.z=s;let b=h(`#39424f`,.05),x=h(`#5a6270`,.05),T=new c(.1,2.18,.08),E=[-1,1].map(e=>{let t=new u(T,x);return t.position.set(e*.51,1.09,s+.03),t}),D=new u(new c(1.12,.1,.08),x);D.position.set(0,2.13,s+.03);let O=new t;O.position.set(-.46,0,s);let k=new u(new f(.035,16,12),h(`#d9a047`,.25));return k.position.set(g*2-.08,.95,.06),O.add(new u(w,b),k),l.add(m,_,...E,D,O),{leaf:O,uniforms:d}}),E=-(y.length-1)*v,D=new u(new i(9,6),new s({color:new a(y.at(-1)).multiplyScalar(.62)}));D.position.set(0,2.4,E-2.6);let O=new u(new p(e()),new s({color:`#060505`}));return O.position.set(0,.02,E-1.2),l.add(D,O),{root:l,update:e=>{let t=(e+1.2)%b;T.forEach(({leaf:e,uniforms:n},r)=>{let i=m(t,1.4+r*1.15,3.6+r*1.15)-m(t,14.6+(3-r)*.55,16.2+(3-r)*.55);e.rotation.y=.06+i*1.9,n.uOpen.value=i}),O.position.x=Math.sin(e*.5)*.02}}}var S=`
  uniform vec3 uNear, uFar;
  uniform float uOpen, uZ;
  varying vec3 vWorld;
  ${l}
  void main() {
    float ahead = vWorld.z - uZ;
    if (vWorld.y < 0.01) {
      vec2 board = vec2(floor(vWorld.x * 5.0), floor(vWorld.z * 0.8 + hash(vec2(floor(vWorld.x * 5.0), 2.0)) * 4.0));
      float side = abs(fract(vWorld.x * 5.0) - 0.5);
      float wood = (0.65 + 0.35 * hash(board)) * smoothstep(0.5, 0.47, side);
      float beam = smoothstep(0.08 + ahead * 0.12, 0.0, abs(vWorld.x) - ${g} - ahead * 0.14) * exp(-ahead * 0.35);
      vec3 color = uNear * 0.1 * exp(-abs(vWorld.x) * 0.7) + uFar * beam * (0.05 + uOpen * 0.62);
      gl_FragColor = vec4(color * wood, 1.0);
      return;
    }
    vec2 d = max(vec2(abs(vWorld.x) - ${g}, vWorld.y - ${_}), 0.0);
    float panel = smoothstep(0.02, 0.0, abs(vWorld.y - 0.93)) * 0.5;
    vec3 color = uNear * (0.055 + panel * 0.05) * exp(-abs(vWorld.x) * 0.45) * (1.3 - vWorld.y * 0.2);
    color += uFar * exp(-length(d) * 7.0) * uOpen * 0.16;
    gl_FragColor = vec4(color, 1.0);
  }
`;export{x as createDoors};