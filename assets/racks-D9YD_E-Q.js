import{R as e,_n as t,s as n,t as r,tt as i}from"./shared.glsl-IfMC1Lca.js";var a=1.15,o=2.75,s=17;function c(){let c={uTime:{value:0}},l=new i(new n(a*2,o,s),new t({uniforms:c,side:1,vertexShader:"varying vec3 vSpot; void main() { vSpot = position + vec3(0.0, ${H}, -${D}); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }".replace("${H}",(o/2).toFixed(3)).replace("${D}",(s/2).toFixed(3)),fragmentShader:`
        uniform float uTime;
        varying vec3 vSpot;
        const float WIDE = ${a.toFixed(2)};
        const float TALL = ${o.toFixed(2)};
        ${r}

        /** The front of the racks, seen from the aisle. along is the depth, up the height. */
        vec3 rack(float along, float up, float side) {
          float cabinet = floor(along / 0.8);
          float inCabinet = fract(along / 0.8);
          float door = smoothstep(0.0, 0.03, inCabinet) * smoothstep(1.0, 0.97, inCabinet);
          float unit = floor(up / 0.105);
          vec2 inUnit = vec2(inCabinet, fract(up / 0.105));
          float seam = smoothstep(0.0, 0.12, inUnit.y);
          vec2 name = vec2(cabinet + side * 50.0, unit);
          float isMachine = step(0.12, hash(name)) * step(0.15, up) * step(up, 2.45);
          vec3 color = vec3(0.011, 0.012, 0.018) * (0.5 + seam) * door;
          color += vec3(0.02, 0.022, 0.034) * isMachine * seam * door * (0.6 + 0.4 * hash(name + 9.0));

          // Small lamps on the right of every machine.
          vec2 lamp = vec2(inCabinet * 28.0, inUnit.y);
          vec2 inLamp = vec2(fract(lamp.x) - 0.5, (lamp.y - 0.55) * 1.7);
          float isLamp = step(20.0, lamp.x) * step(lamp.x, 26.0) * smoothstep(0.34, 0.2, length(inLamp));
          float kind = hash(name + floor(lamp.x) * 7.0);
          float blink = step(0.45, hash(vec2(kind * 91.0, floor(uTime * (2.0 + kind * 7.0)))));
          vec3 lampColor = kind < 0.6 ? vec3(0.25, 0.95, 0.6) : kind < 0.9 ? vec3(0.5, 0.42, 1.0) : vec3(1.0, 0.55, 0.15);
          color += lampColor * isLamp * isMachine * (0.25 + blink * 1.5);

          // A wave of work, passed from machine to machine into the depth.
          float wave = fract(along * 0.075 - uTime * 0.16 + side * 0.5 + unit * 0.012);
          float busy = exp(-pow((wave - 0.5) * 9.0, 2.0));
          float strip = step(0.05, inCabinet) * step(inCabinet, 0.62) * smoothstep(0.1, 0.0, abs(inUnit.y - 0.55));
          color += vec3(0.42, 0.3, 1.0) * strip * isMachine * step(0.55, hash(name + 3.0)) * (0.05 + busy * 1.25);
          return color;
        }

        void main() {
          vec3 p = vSpot;
          float along = -p.z;
          vec3 color;
          if (abs(p.x) > WIDE - 0.002) {
            color = rack(along, p.y, step(0.0, p.x));
          } else if (p.y < 0.002) {
            // The polished floor mirrors both rows.
            vec3 view = normalize(p - vec3(cameraPosition.x, cameraPosition.y, cameraPosition.z));
            float side = view.x < 0.0 ? -1.0 : 1.0;
            float reach = (side * WIDE - p.x) / (abs(view.x) < 0.0001 ? 0.0001 * side : view.x);
            float up = -view.y * reach;
            float far = along - view.z * reach;
            vec3 mirrored = up < TALL && far < ${s.toFixed(1)} ? rack(far, up, step(0.0, side)) : vec3(0.0);
            vec2 tile = abs(fract(vec2(p.x / 0.575, along / 0.6)) - 0.5);
            color = mirrored * 0.36 + vec3(0.012, 0.011, 0.022) * (1.0 - 0.6 * step(0.485, max(tile.x, tile.y)));
          } else if (p.y > TALL - 0.002) {
            float tube = smoothstep(0.1, 0.06, abs(p.x)) * step(0.18, fract(along / 1.6));
            color = vec3(0.008) + vec3(0.62, 0.56, 1.0) * tube * 0.85;
          } else {
            vec2 q = vec2(p.x, p.y - 1.35);
            color = vec3(0.5, 0.4, 1.0) * (0.12 + 0.9 * exp(-dot(q, q) * 2.2)) * (0.85 + 0.15 * sin(uTime * 2.0));
          }
          color *= exp(-max(along - 2.0, 0.0) * 0.075);
          color += vec3(0.05, 0.035, 0.11) * smoothstep(3.0, 17.0, along) * 0.7;
          gl_FragColor = vec4(color, 1.0);
        }
      `}));l.position.set(0,o/2,-8.75);let u=new e;return u.add(l),{root:u,update:e=>{c.uTime.value=e}}}export{c as createRacks};