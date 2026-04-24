import React, { useRef, useEffect, useState } from 'react';

const FLUID_VERT = `
  attribute vec2 position;
  varying vec2 v_uv;
  void main() {
    v_uv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FLUID_FRAG = `
  precision highp float;
  uniform sampler2D uFluidPrev;
  uniform vec4 iMouse;
  uniform vec2 uResolution;
  uniform float uTime;
  varying vec2 v_uv;

  vec3 SAMPLE(vec2 uv) {
    return texture2D(uFluidPrev, uv).xyz;
  }

  float LINE_DISTANCE(vec2 pos, vec2 lp0, vec2 lp1) {
    vec2 B = pos - lp1;
    vec2 A = lp0 - lp1;
    float t = dot(B, A) / dot(A, A);
    return length(B - A * t);
  }

  void main() {
    vec2 texel = 1.0 / uResolution;
    vec2 uv = v_uv;

    vec3 s = SAMPLE(v_uv);
    vec2 vel = s.xy;
    float ink = s.z;

    vec3 sL = SAMPLE(v_uv + vec2(-texel.x, 0.0));
    vec3 sR = SAMPLE(v_uv + vec2( texel.x, 0.0));
    vec3 sU = SAMPLE(v_uv + vec2(0.0,  texel.y));
    vec3 sD = SAMPLE(v_uv + vec2(0.0, -texel.y));

    vec2 diffVel = vec2(0.0);
    float diffInk = 0.0;
    diffVel += sL.xy + sR.xy + sU.xy + sD.xy - 4.0 * vel;
    diffInk += (sL.z + sR.z + sU.z + sD.z - 4.0 * ink);

    float decay = 1.0 + 0.001 * (sin(uTime * 0.4 + uv.x * 3.0) * 0.5 + 0.5);

    vec2 advectUV = v_uv - vel * texel * 1.5;
    vec3 advected = SAMPLE(advectUV);
    vel = mix(vel, advected.xy, 0.05);
    ink = mix(ink, advected.z, 0.05);

    vel += diffVel * 0.15;
    ink += diffInk * 0.12;

    vel /= decay;
    ink /= decay;

    vec2 mousePos = iMouse.xy / uResolution;
    vec2 mousePrev = iMouse.zw / uResolution;
    vec2 motionVec = mousePos - mousePrev;

    float motionLen = length(motionVec);
    if (motionLen > 6.0) {
      motionVec = motionVec / motionLen * 6.0;
    }

    if (length(motionVec) > 0.01) {
      vec2 q = v_uv - mousePos;
      float dist = LINE_DISTANCE(v_uv, mousePos, mousePrev);
      float falloff = exp(-dist * dist * 900.0);
      float t = clamp(length(q) / length(motionVec), 0.0, 1.0);
      float parallel = falloff * t;
      float inkAmt = 0.18 * falloff;
      vel += motionVec * falloff * 18.0 + motionVec * parallel * 6.0;
      ink += inkAmt;
    }

    float nL = -sL.y;
    float nR =  sR.y;
    float nU =  sU.x;
    float nD = -sD.x;
    float curl = (nL + nR + nU + nD) * 0.25;
    vec2 confine = vec2(nU - nD, nL - nR) * curl * 0.12;
    vel += confine;

    vel = clamp(vel, vec2(-0.8), vec2(0.8));
    ink = clamp(ink, -1.0, 1.0);

    gl_FragColor = vec4(vel, ink, 1.0);
  }
`;

const DISPLAY_VERT = `
  attribute vec2 position;
  varying vec2 v_uv;
  void main() {
    v_uv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const DISPLAY_FRAG = `
  precision highp float;
  uniform sampler2D uFluid;
  uniform vec2 uResolution;
  uniform float uTime;
  varying vec2 v_uv;

  mat2 rot(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  vec3 prismDark(vec2 uv, float t) {
    vec3 c = vec3(0.0);
    float a = atan(uv.y, uv.x);
    float r = length(uv);
    float wave = sin(a * 3.0 + t * 0.3) * cos(a * 2.0 - t * 0.2);
    c.r += 0.22 * (1.0 + sin(r * 12.0 - t * 0.6 + wave * 2.5));
    c.g += 0.18 * (1.0 + sin(r * 10.0 + t * 0.4 + wave * 2.0 + 1.0));
    c.b += 0.25 * (1.0 + sin(r * 14.0 - t * 0.5 + wave * 3.0 + 2.5));
    float dim = smoothstep(0.0, 1.2, r);
    float darkMix = 0.55 + 0.2 * sin(t * 0.15 + wave * 0.8);
    c *= 1.0 - dim * darkMix;
    c += vec3(0.02, 0.02, 0.04);
    return c;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
    vec3 fluid = texture2D(uFluid, v_uv).xyz;
    vec2 vel = fluid.xy;
    float ink = fluid.z * 0.12;
    vec2 uv = (v_uv - 0.5) * aspect + vel * (0.019 + ink * 0.009);
    uv = rot(uTime * 0.06) * uv * (1.0 + sin(uTime * 0.2) * 0.08);
    uv.y += sin(uTime * 0.12) * 0.06;
    vec3 col = prismDark(uv, uTime);
    col += vec3(0.35, 0.25, 0.12) * max(ink, 0.0) * 0.6;
    float vig = 1.0 - dot(v_uv - 0.5, v_uv - 0.5) * 1.8;
    col *= clamp(vig, 0.0, 1.0);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(gl, src, type) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.error('Shader compile error:', gl.getShaderInfoLog(s));
    return null;
  }
  return s;
}

function createProgram(gl, vs, fs) {
  const p = gl.createProgram();
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.error('Program link error:', gl.getProgramInfoLog(p));
    gl.deleteProgram(p);
    return null;
  }
  return p;
}

function createFBO(gl, w, h) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { fbo, tex };
}

export default function FluidBackground() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, px: 0, py: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: false });
    if (!gl) return;

    const dpr = Math.min(window.devicePixelRatio, 1.5);
    let W, H;

    function resize() {
      W = Math.floor(canvas.clientWidth * dpr);
      H = Math.floor(canvas.clientHeight * dpr);
      canvas.width = W;
      canvas.height = H;
    }
    resize();

    const fluidVS = compileShader(gl, FLUID_VERT, gl.VERTEX_SHADER);
    const fluidFS = compileShader(gl, FLUID_FRAG, gl.FRAGMENT_SHADER);
    const displayVS = compileShader(gl, DISPLAY_VERT, gl.VERTEX_SHADER);
    const displayFS = compileShader(gl, DISPLAY_FRAG, gl.FRAGMENT_SHADER);

    const fluidProg = createProgram(gl, fluidVS, fluidFS);
    const displayProg = createProgram(gl, displayVS, displayFS);

    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPosFluidLoc = gl.getAttribLocation(fluidProg, 'position');
    const aPosDispLoc = gl.getAttribLocation(displayProg, 'position');

    let fboA, fboB;

    function initFBOs() {
      if (W <= 0 || H <= 0) return;
      if (fboA) {
        gl.deleteTexture(fboA.tex);
        gl.deleteFramebuffer(fboA.fbo);
      }
      if (fboB) {
        gl.deleteTexture(fboB.tex);
        gl.deleteFramebuffer(fboB.fbo);
      }
      fboA = createFBO(gl, W, H);
      fboB = createFBO(gl, W, H);
    }
    initFBOs();

    let startTime = performance.now();
    let frame = 0;

    function render() {
      if (!fboA || !fboB || W <= 0 || H <= 0) {
        rafRef.current = requestAnimationFrame(render);
        return;
      }
      const t = (performance.now() - startTime) * 0.001;
      const m = mouseRef.current;

      // Fluid pass
      gl.bindFramebuffer(gl.FRAMEBUFFER, fboB.fbo);
      gl.viewport(0, 0, W, H);
      gl.useProgram(fluidProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fboA.tex);
      gl.uniform1i(uFluidPrevLoc, 0);
      gl.uniform4f(uMouseLoc, m.x * dpr, (canvas.clientHeight - m.y) * dpr, m.px * dpr, (canvas.clientHeight - m.py) * dpr);
      gl.uniform2f(uResFluidLoc, W, H);
      gl.uniform1f(uTimeFluidLoc, t);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(aPosFluidLoc);
      gl.vertexAttribPointer(aPosFluidLoc, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // Swap
      const tmp = fboA; fboA = fboB; fboB = tmp;

      // Display pass
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, W, H);
      gl.useProgram(displayProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fboA.tex);
      gl.uniform1i(uFluidDispLoc, 0);
      gl.uniform2f(uResDispLoc, W, H);
      gl.uniform1f(uTimeDispLoc, t);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(aPosDispLoc);
      gl.vertexAttribPointer(aPosDispLoc, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // Update prev mouse
      m.px = m.x;
      m.py = m.y;

      frame++;
      rafRef.current = requestAnimationFrame(render);
    }

    rafRef.current = requestAnimationFrame(render);

    const handleResize = () => {
      resize();
      initFBOs();
    };
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
