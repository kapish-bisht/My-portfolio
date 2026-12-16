import { useEffect, useRef } from "react";

const vertex = `attribute vec3 position; attribute float seed; uniform float uTime; uniform float uSplit; uniform vec2 uPointer; uniform float uReduced; uniform mat4 projectionMatrix; uniform mat4 modelViewMatrix; varying float vLight; varying float vHeat; void main(){ vec3 p=position; float t=uTime*.001; float breath=sin(t*.72+p.y*2.0+seed*2.0)*.009*(1.0-uReduced); p.z+=breath; float blink=max(0.0,1.0-abs(mod(t,6.8)-2.4)/.15)*(1.0-uReduced); float eye=exp(-pow((abs(p.x)-.205)/.105,2.0)); p.y=.105+(p.y-.105)*(1.0-blink*.72*eye); float band=floor((p.y+.85)/.24); float side=mod(band,2.0)*2.0-1.0; p.y+=(band-3.5)*uSplit*.06; p.x+=side*uSplit*.07; p.x+=uPointer.x*(.075+p.z*.025); p.y+=uPointer.y*.055; float turn=uPointer.x*.10+sin(t*.14)*.025*(1.0-uReduced); float x=p.x*cos(turn)-p.z*sin(turn); float z=p.x*sin(turn)+p.z*cos(turn); p.x=x; p.z=z; vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=clamp((.65+seed*.6)*220.0/-mv.z,.8,2.15); vLight=clamp(.36+p.z*.58+max(0.0,p.y)*.12,0.0,1.0); vHeat=clamp(.48+p.y*.34+p.x*.15+sin(t*.32+p.y*4.3+seed*3.0)*.16,0.0,1.0); }`;
const fragment = `precision highp float; varying float vLight; varying float vHeat; vec3 thermal(float t){ vec3 violet=vec3(.24,.12,.78); vec3 blue=vec3(.12,.35,1.0); vec3 pink=vec3(1.0,.10,.55); vec3 orange=vec3(1.0,.39,.12); vec3 lemon=vec3(1.0,.84,.38); vec3 c=mix(violet,blue,smoothstep(0.0,.24,t)); c=mix(c,pink,smoothstep(.22,.49,t)); c=mix(c,orange,smoothstep(.47,.73,t)); return mix(c,lemon,smoothstep(.75,1.0,t)); } void main(){ vec2 uv=gl_PointCoord-.5; float d=length(uv); if(d>.5) discard; float edge=1.0-smoothstep(.37,.5,d); vec3 color=thermal(vHeat); color=mix(color,vec3(1.0,.88,.86),pow(vLight,5.0)*.42); gl_FragColor=vec4(color,edge*(.55+.45*vLight)); }`;

function createHeadPoints(count: number) {
  const featureCount = Math.round(count * 0.09),
    total = count + featureCount;
  const coords = new Float32Array(total * 3);
  const seeds = new Float32Array(total);
  let i = 0;
  while (i < count) {
    const y = Math.random() * 2 - 1;
    const angle = Math.random() * Math.PI * 2;
    const ring = Math.sqrt(1 - y * y);
    let x = Math.cos(angle) * ring;
    const z = Math.sin(angle) * ring;
    // A front facing, tapered head with a jaw, brow, nose bridge, and chin.
    const taper = 0.76 + 0.24 * Math.max(0, y);
    x *= 0.59 * taper;
    const yy = y * 0.83 + 0.02;
    const front = z > 0;
    let zz = z * 0.47;
    if (front) {
      const eyeBand = Math.exp(
        -Math.pow((Math.abs(x) - 0.205) / 0.095, 2) -
          Math.pow((yy - 0.12) / 0.075, 2),
      );
      const sockets = Math.exp(
        -Math.pow((Math.abs(x) - 0.2) / 0.11, 2) -
          Math.pow((yy - 0.08) / 0.075, 2),
      );
      const nose =
        Math.exp(-Math.pow(x / 0.075, 2)) *
        Math.exp(-Math.pow((yy + 0.02) / 0.23, 2));
      const cheek = Math.exp(
        -Math.pow((Math.abs(x) - 0.34) / 0.11, 2) -
          Math.pow((yy + 0.1) / 0.13, 2),
      );
      const mouth = Math.exp(
        -Math.pow(x / 0.18, 2) - Math.pow((yy + 0.34) / 0.045, 2),
      );
      zz +=
        nose * 0.38 +
        cheek * 0.07 +
        mouth * 0.075 -
        sockets * 0.19 +
        eyeBand * 0.09;
    }
    coords[i * 3] = x;
    coords[i * 3 + 1] = yy;
    coords[i * 3 + 2] = zz;
    seeds[i] = Math.random();
    i++;
  }
  for (let f = 0; f < featureCount; f++) {
    const kind = Math.floor(Math.random() * 10),
      t = Math.random() * 2 - 1;
    let x = 0,
      y = 0,
      z = 0.49;
    if (kind < 5) {
      const side = kind % 2 === 0 ? -1 : 1;
      x = side * 0.205 + t * 0.052;
      y = 0.105 + (Math.random() - 0.5) * 0.022;
      z = 0.5;
    } // softly defined eye planes
    else if (kind < 7) {
      const side = kind === 5 ? -1 : 1;
      const offset = t * 0.095;
      x = side * 0.205 + offset;
      y = 0.18 - Math.abs(offset) * 0.19 + (Math.random() - 0.5) * 0.012;
      z = 0.47;
    } // brow ridges
    else if (kind < 9) {
      const side = Math.random() < 0.5 ? -1 : 1;
      x = side * (0.012 + Math.random() * 0.03);
      y = 0.09 - Math.random() * 0.27;
      z = 0.5 + Math.max(0, 1 - Math.abs(y) * 4) * 0.08;
    } // nose bridge
    else {
      x = t * 0.13;
      y = -0.32 + (1 - Math.pow(t, 2)) * 0.018 + (Math.random() - 0.5) * 0.008;
      z = 0.51;
    } // mouth
    const at = count + f;
    coords[at * 3] = x;
    coords[at * 3 + 1] = y;
    coords[at * 3 + 2] = z;
    seeds[at] = 0.55 + Math.random() * 0.45;
  }
  return { coords, seeds };
}

export default function ParticleBust() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", {
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!canvas) return;
    if (!gl) {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const points = createHeadPoints(7000);
      const resizeFallback = () => {
        const rect = canvas.getBoundingClientRect(),
          dpr = Math.min(devicePixelRatio || 1, 1.25);
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, rect.width, rect.height);
        const scale = Math.min(rect.width * 0.8, rect.height * 0.9),
          cx = rect.width * 0.5,
          cy = rect.height * 0.49;
        for (let i = 0; i < points.seeds.length; i++) {
          const x = points.coords[i * 3],
            y = points.coords[i * 3 + 1],
            z = points.coords[i * 3 + 2];
          const perspective = 1 + z * 0.18,
            px = cx + x * scale * perspective,
            py = cy - y * scale * perspective;
          const alpha = 0.23 + points.seeds[i] * 0.62;
          const hue = 258 + Math.sin(x * 7 + y * 4 + z * 3) * 112;
          ctx.fillStyle = `hsla(${hue}, 92%, ${z > 0.2 ? 62 : 54}%, ${alpha})`;
          const size = 0.7 + points.seeds[i] * 1.05;
          ctx.fillRect(px, py, size, size);
        }
        const glow = ctx.createRadialGradient(cx, cy, 2, cx, cy, scale * 0.67);
        glow.addColorStop(0, "rgba(255,31,180,.12)");
        glow.addColorStop(1, "rgba(255,31,180,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, rect.width, rect.height);
      };
      resizeFallback();
      addEventListener("resize", resizeFallback);
      return () => removeEventListener("resize", resizeFallback);
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = matchMedia("(max-width: 760px)").matches;
    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.warn(
          "Particle bust shader compile failed:",
          gl.getShaderInfoLog(shader),
        );
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };
    const vs = compile(gl.VERTEX_SHADER, vertex),
      fs = compile(gl.FRAGMENT_SHADER, fragment);
    if (!vs || !fs) return;
    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn(
        "Particle bust program link failed:",
        gl.getProgramInfoLog(program),
      );
      return;
    }
    gl.useProgram(program);
    const { coords, seeds } = createHeadPoints(mobile ? 5500 : 11500);
    const buffers: WebGLBuffer[] = [];
    const bind = (name: string, data: Float32Array, size: number) => {
      const buffer = gl.createBuffer()!;
      buffers.push(buffer);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      return buffer;
    };
    bind("position", coords, 3);
    bind("seed", seeds, 1);
    const timeLoc = gl.getUniformLocation(program, "uTime"),
      splitLoc = gl.getUniformLocation(program, "uSplit"),
      pointerLoc = gl.getUniformLocation(program, "uPointer"),
      reducedLoc = gl.getUniformLocation(program, "uReduced");
    gl.uniform1f(reducedLoc, reduced ? 1 : 0);
    let raf = 0,
      inView = true,
      visible = true,
      pointerX = 0,
      pointerY = 0,
      splitAmount = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect(),
        dpr = Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.65);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const aspect = rect.width / Math.max(rect.height, 1);
      gl.clearColor(0, 0, 0, 0);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniformMatrix4fv(
        gl.getUniformLocation(program, "projectionMatrix"),
        false,
        new Float32Array([
          1 / Math.max(aspect, 0.72),
          0,
          0,
          0,
          0,
          1,
          0,
          0,
          0,
          0,
          0.1,
          0,
          0,
          0,
          0.5,
          1,
        ]),
      );
      gl.uniformMatrix4fv(
        gl.getUniformLocation(program, "modelViewMatrix"),
        false,
        new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -2.9, 1]),
      );
    };
    const draw = (time: number) => {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(timeLoc, time);
      gl.uniform1f(splitLoc, splitAmount);
      gl.uniform2f(pointerLoc, pointerX, pointerY);
      gl.drawArrays(gl.POINTS, 0, seeds.length);
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    };
    const pointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointerY = (1 - (e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const leave = () => {
      pointerX = 0;
      pointerY = 0;
    };
    const updateSplit = (event: Event) => {
      if (event instanceof CustomEvent && typeof event.detail === "number") {
        splitAmount = Math.max(0, Math.min(1, event.detail));
      }
    };
    const schedule = () => {
      visible = inView && document.visibilityState === "visible";
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    });
    observer.observe(canvas);
    resize();
    raf = requestAnimationFrame(draw);
    addEventListener("resize", resize);
    document.addEventListener("visibilitychange", schedule);
    canvas.addEventListener("pointermove", pointer);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("head-split", updateSplit);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", schedule);
      canvas.removeEventListener("pointermove", pointer);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("head-split", updateSplit);
      buffers.forEach((buffer) => gl.deleteBuffer(buffer));
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      className="particle-bust"
      aria-label="Procedural thermal-color particle sculpture of a human face"
      role="img"
    />
  );
}
