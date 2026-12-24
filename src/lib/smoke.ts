/**
 * Lime smoke in flat layers, like cut paper. It pours out of one point until
 * it fills the screen, and goes back into it.
 */

const paint = `
precision highp float;
uniform vec2 size, from;
uniform float full, time;

float dot2(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float cloud(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(dot2(i), dot2(i + vec2(1, 0)), f.x), mix(dot2(i + vec2(0, 1)), dot2(i + vec2(1, 1)), f.x), f.y);
}
float smoke(vec2 p) { return cloud(p) * .6 + cloud(p * 2.1 + 7.) * .4; }

void main() {
  float unit = max(size.x, size.y), soft = 1.4 / unit;
  vec2 here = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y), way = (here - from) / unit;
  float far = length(way);
  vec2 q = here / unit * 3.2;
  vec2 bend = vec2(smoke(q + vec2(0, time * .5)), smoke(q + vec2(5.2, -time * .4)));
  float curl = smoke(q + bend * 2.4 - normalize(way + .0001) * time * .35);

  // How deep this point is inside the smoke. Its edge is dark, its heart is lime.
  float deep = full * 1.75 - far - (curl - .5) * .62 * smoothstep(0., .35, far);
  vec3 color = mix(vec3(.318, .451, .102), vec3(.51, .75, .15), smoothstep(-soft, soft, deep - .045));
  color = mix(color, vec3(.639, .902, .208), smoothstep(-soft, soft, deep - .11));
  color = mix(color, vec3(.6, .86, .17), smoothstep(-.006, .006, curl - .56) * step(.11, deep));
  float ink = smoothstep(-soft, soft, deep);
  gl_FragColor = vec4(color * ink, ink);
}`;

/** Undefined where the device cannot draw it well. The view is plain lime then. */
export const smoke = (canvas: HTMLCanvasElement) => {
  const gl = canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true });
  if (!gl) return;

  const program = gl.createProgram();
  for (const [type, code] of [
    [gl.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0, 1); }'],
    [gl.FRAGMENT_SHADER, paint],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  // One triangle that covers the screen.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const [size, from, full, time] = ['size', 'from', 'full', 'time'].map(uniform);

  let level = 0;
  let clock = 0;
  let speed = 0;
  let last = 0;
  let frame = 0;
  let move: { start: number; from: number; to: number; done: () => void } | undefined;

  const step = (now: number) => {
    // The curls never jump, however slow the phone. How far the smoke has come does follow the real time.
    clock += (Math.min(now - last, 100) / 1000) * speed;
    last = now;
    if (move) {
      const t = Math.min(1, (now - move.start) / (move.to ? 900 : 420));
      level = move.from + (move.to - move.from) * (move.to ? 1 - (1 - t) ** 3 : t);
      if (t === 1) {
        move.done();
        move = undefined;
      }
    } else {
      speed *= 0.97;
    }
    gl.uniform1f(full, level);
    gl.uniform1f(time, clock);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // Drifts to a stop, so a view that stays open costs nothing.
    frame = move || (level && speed > 0.02) ? requestAnimationFrame(step) : 0;
  };
  const go = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  };

  return {
    /** Fills the screen from a point (1), or goes back into it (0). */
    pour: (to: 0 | 1, x: number, y: number) =>
      new Promise<void>((done) => {
        const { clientWidth: w, clientHeight: h } = canvas;
        move?.done();
        move = undefined;
        if (!w) {
          // Already closed: only remember where the smoke is.
          level = to;
          return done();
        }
        const scale = Math.min(devicePixelRatio, 1.5, Math.sqrt(1.2e6 / (w * h)));
        canvas.width = w * scale;
        canvas.height = h * scale;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(size, canvas.width, canvas.height);
        gl.uniform2f(from, x * scale, y * scale);
        move = { start: performance.now(), from: level, to, done };
        speed = 1.2;
        go();
      }),
    /** A little life, for example with every letter typed. */
    stir: () => {
      speed = Math.max(speed, 0.5);
      go();
    },
  };
};
