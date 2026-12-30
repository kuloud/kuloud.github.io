"use client";

import { useEffect, useRef } from "react";

// A warped torus sampled along fine spirals. Each vertex is generated on the GPU.
const vertex = `#version 300 es
uniform float time, scale;
uniform vec2 tilt;
out vec4 tint;
mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float hash(float n){return fract(sin(n)*43758.5453);}
void main(){
  float i=float(gl_VertexID);
  float u=6.2831853*floor(i/144.)/920.;
  float v=6.2831853*mod(i,144.)/144.+u*2.+time*.22;
  float noise=hash(i+3.);
  float stray=pow(noise,17.);
  float r=.278+.078*cos(3.*u+time*.41)+.025*sin(7.*v+3.*u)+.18*stray;
  float R=.626+.095*sin(3.*u+time*.32)+r*cos(v);
  vec3 p=vec3(R*cos(u),R*sin(u),r*sin(v)+.27*sin(2.*u+time*.38));
  p.yz=rotate(.69+tilt.y+.12*cos(time*.33))*p.yz;
  p.xz=rotate(-.24+tilt.x+.14*sin(time*.27))*p.xz;
  p.xy=rotate(.46+.09*sin(time*.4))*p.xy;
  p.xy*=1.+p.z*.12;
  gl_Position=vec4(p.xy,0.,1.);
  gl_PointSize=scale*(1.12+.55*p.z+.33*hash(i)+.55*stray);
  vec3 color=mix(vec3(.22,.39,1.),vec3(.69,.31,1.),smoothstep(-.65,.55,p.x+p.y*.55));
  color=mix(color,vec3(.27,.87,1.),smoothstep(.2,.82,p.x-p.y)*.87);
  tint=vec4(color,(.48+.38*p.z+.14*cos(v*9.+u*4.))*(1.-stray*.8));
}`;
const fragment = `#version 300 es
precision mediump float;
in vec4 tint;
out vec4 color;
void main(){
  color=vec4(tint.rgb,tint.a*(1.-smoothstep(.18,.5,length(gl_PointCoord-.5))));
}`;

export function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: false });
    if (!gl) return;
    const program = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE);
    const time = gl.getUniformLocation(program, "time"),
      tilt = gl.getUniformLocation(program, "tilt");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0,
      frame = 0,
      visible = false,
      last = 0,
      elapsed = 0;
    function move(e: PointerEvent) {
      targetX = (e.clientX / innerWidth - 0.5) * 0.55;
      targetY = (e.clientY / innerHeight - 0.5) * 0.48;
    }
    const draw = (now: number) => {
      if (!reduced.matches) {
        elapsed += Math.min(now - last, 50) * 0.001;
        x += (targetX - x) * 0.05;
        y += (targetY - y) * 0.05;
      }
      last = now;
      gl.uniform2f(tilt, x, y);
      gl.uniform1f(time, elapsed);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, 920 * 144);
      if (visible && !reduced.matches) frame = requestAnimationFrame(draw);
    };
    const refresh = () => {
      cancelAnimationFrame(frame);
      const size = Math.round(
        canvas.clientWidth * Math.min(devicePixelRatio, 2),
      );
      canvas.width = canvas.height = size;
      gl.viewport(0, 0, size, size);
      gl.uniform1f(gl.getUniformLocation(program, "scale"), size / 510);
      draw(performance.now());
      canvas.classList.add("ready");
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    const resize = new ResizeObserver(refresh);
    resize.observe(canvas);
    reduced.addEventListener("change", refresh);
    window.addEventListener("pointermove", move);
    return () => {
      observer.disconnect();
      resize.disconnect();
      reduced.removeEventListener("change", refresh);
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
      gl.deleteProgram(program);
    };
  }, []);
  return (
    <div className="sculpture" aria-hidden>
      <canvas ref={ref} />
    </div>
  );
}
