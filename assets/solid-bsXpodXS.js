import{Q as e,_n as t,gt as n,h as r,i,s as a,tt as o,zn as s}from"./shared.glsl-IfMC1Lca.js";var c=new s(-1.7,3.9,-2.4);function l(e,n=0){return new t({uniforms:{uColor:{value:new r(e)},uGlow:{value:n},uLamp:{value:c}},vertexShader:`
      varying vec3 vWorld, vSide, vTint;
      void main() {
        mat4 place = modelMatrix;
        vTint = vec3(1.0);
        #ifdef USE_INSTANCING
          place = modelMatrix * instanceMatrix;
        #endif
        #ifdef USE_INSTANCING_COLOR
          vTint = instanceColor;
        #endif
        vec4 world = place * vec4(position, 1.0);
        vWorld = world.xyz;
        vSide = mat3(place) * normal;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      uniform vec3 uColor, uLamp;
      uniform float uGlow;
      varying vec3 vWorld, vSide, vTint;
      void main() {
        vec3 side = normalize(vSide);
        vec3 toLamp = uLamp - vWorld;
        float light = max(dot(side, normalize(toLamp)), 0.0) * 9.0 / (4.0 + dot(toLamp, toLamp) * 0.55);
        light += 0.07 + 0.07 * max(side.z, 0.0) + 0.05 * max(side.x, 0.0);
        float haze = exp(-max(-vWorld.z - 6.0, 0.0) * 0.14);
        gl_FragColor = vec4(uColor * vTint * (light + uGlow) * haze, 1.0);
      }
    `})}function u(e,t,n,r,i=0,s=0,c=0){let l=new o(new a(t,n,r),e);return l.position.set(i,s,c),l}function d(e,a=-5){let s=new o(new n(40,17).rotateX(-Math.PI/2),new t({uniforms:{uColor:{value:new r(e)},uZ:{value:a}},vertexShader:i,fragmentShader:`
        uniform vec3 uColor;
        uniform float uZ;
        varying vec3 vWorld;
        void main() {
          vec2 p = (vWorld.xz - vec2(0.0, uZ)) * vec2(0.42, 0.6);
          gl_FragColor = vec4(uColor * (0.006 + 0.13 * exp(-dot(p, p))), 1.0);
        }
      `}));return s.position.set(0,0,-8.7),s}function f(t,n,r){return e.smootherstep(t,n,r)}export{f as i,d as n,l as r,u as t};