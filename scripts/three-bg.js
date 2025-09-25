(() => {
  // Minimalistic animated background using WebGL (no external deps)
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const gl = canvas.getContext('webgl');
  if (!gl) { canvas.remove(); return; }

  const vert = `
  attribute vec2 a; void main(){ gl_Position = vec4(a,0.0,1.0); }
  `;
  const frag = `
  precision highp float; uniform vec2 r; uniform float t;
  float sdCircle(vec2 p, float s){ return length(p)-s; }
  void main(){
    vec2 uv = (gl_FragCoord.xy / r) * 2.0 - 1.0; uv.x *= r.x/r.y;
    float v=0.0;
    for(int i=0;i<6;i++){
      float fi=float(i);
      vec2 p = vec2(sin(t*0.2+fi)*0.6, cos(t*0.25+fi*1.7)*0.6);
      float d = sdCircle(uv - p, 0.35 + sin(t*0.4+fi)*0.05);
      v += smoothstep(0.0, 0.4, 0.4 - d);
    }
    vec3 base = mix(vec3(0.09,0.12,0.19), vec3(0.08,0.2,0.28), 0.5);
    vec3 glow = mix(vec3(0.43,0.83,1.0), vec3(0.66,0.55,0.98), 0.5) * v*0.28;
    gl_FragColor = vec4(base + glow, 1.0);
  }
  `;

  function compile(type, source){
    const s = gl.createShader(type);
    gl.shaderSource(s, source); gl.compileShader(s);
    if(!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); }
    return s;
  }
  const vs = compile(gl.VERTEX_SHADER, vert);
  const fs = compile(gl.FRAGMENT_SHADER, frag);
  const prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog); gl.useProgram(prog);

  const quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(prog, 'r');
  const uTime = gl.getUniformLocation(prog, 't');

  const resize = () => { const dpr = Math.min(2, window.devicePixelRatio||1); canvas.width = innerWidth*dpr; canvas.height = innerHeight*dpr; canvas.style.width = '100%'; canvas.style.height = '100%'; gl.viewport(0,0,canvas.width,canvas.height); gl.uniform2f(uRes, canvas.width, canvas.height); };
  window.addEventListener('resize', resize); resize();
  let start = performance.now();
  function frame() {
    const now = performance.now();
    gl.uniform1f(uTime, (now - start) * 0.001);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    requestAnimationFrame(frame);
  }
  frame();
})();


