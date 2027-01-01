/* 🎭 그림 인형 엔진: 책 그림(픽셀 그대로)을 층으로 겹쳐 카메라 · 몸짓 · 눈 깜빡임을 줘요. 모든 값은 시간 t 로만 계산해서 몇 번을 만들어도 같아요
 * layer = { tex, lid?, a(t)=1, move(t)={px,py,x,y,rot,s}, bones:[…], eyes:[[x,y,rx,ry]…], blink(t)=0..1, depth=0, glow? }
 * bone  = { a:[x,y], b:[x,y], r:[안쪽,바깥], p:[축 x,y], rot(t), x(t), y(t), s(t) } — 부모 먼저. 안쪽은 다 움직이고 바깥으로 갈수록 그대로예요 */
(() => {
const VS = `#version 300 es
in vec2 v; out vec2 uv; void main(){ uv = v; gl_Position = vec4(v.x*2.-1., 1.-v.y*2., 0., 1.); }`;
const FS = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D T, L; uniform vec4 cam; uniform vec4 mv, mv2; uniform float alpha, blink, time, wind, hasLid, bead; uniform vec3 lash;
uniform int nb, ne; uniform vec4 ba[10], br[10], bm[10]; uniform vec4 ey[4]; uniform vec4 glow; uniform float glowA;
const vec2 S = vec2(1280., 960.);
vec2 rot(vec2 p, float a){ float c=cos(a), s=sin(a); return vec2(c*p.x-s*p.y, s*p.x+c*p.y); }
float seg(vec2 p, vec2 a, vec2 b){ vec2 d=b-a; float h=clamp(dot(p-a,d)/max(dot(d,d),1e-4),0.,1.); return length(p-a-d*h); }
/* 크게 키워도 부드러운 보간(Catmull-Rom) */
vec4 cubic(sampler2D t, vec2 p){ vec2 c=floor(p-.5)+.5, f=p-c; vec2 w0=f*(-.5+f*(1.-.5*f)), w1=1.+f*f*(-2.5+1.5*f), w2=f*(.5+f*(2.-1.5*f)), w3=f*f*(-.5+.5*f);
  vec2 w12=w1+w2, t0=(c-1.)/S, t3=(c+2.)/S, t12=(c+w2/w12)/S;
  vec4 r = texture(t,vec2(t12.x,t0.y))*w12.x*w0.y + texture(t,vec2(t0.x,t12.y))*w0.x*w12.y + texture(t,t12)*w12.x*w12.y + texture(t,vec2(t3.x,t12.y))*w3.x*w12.y + texture(t,vec2(t12.x,t3.y))*w12.x*w3.y;
  return r/(w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y); }
void main(){
  vec2 p = cam.xy + rot((uv-.5)*vec2(cam.z, cam.z*.5625), cam.w);
  vec2 w = p; p = rot(p - mv.xy - mv.zw, -mv2.x)/mv2.y + mv.xy;             // 층 전체
  for(int i=0;i<nb;i++){ float k = 1.-smoothstep(br[i].x, br[i].y, seg(p, ba[i].xy, ba[i].zw)); if(k>0.){ vec2 c=br[i].zw; p = mix(p, c + rot(p-c-bm[i].yz, -bm[i].x)/bm[i].w, k); } }
  if(wind>0.){ float k=smoothstep(300.,60.,p.y)*wind; p += k*vec2(sin(time*1.3+p.x*.011+p.y*.017)*2.6+sin(time*2.9+p.x*.05)*.8, cos(time*1.1+p.x*.014)*1.6); }
  if(p.x<0.||p.y<0.||p.x>S.x||p.y>S.y){ if(alpha<0.||hasLid<-.5) discard; }
  vec4 c = clamp(cubic(T, p), 0., 1.);
  if(hasLid>.5 && blink>.01) for(int i=0;i<ne;i++){ vec2 u=(p-ey[i].xy)/ey[i].zw; float q=dot(u,u); if(q<1.){
    float s=sqrt(1.-u.x*u.x); if(bead>.5){ /* 인형의 단추 눈: 위아래에서 함께 감겨 ⌒ 모양으로 웃어요 */ float m=.25-.55*(1.-u.x*u.x), h=(1.-blink)*1.05*s, e=1.2/ey[i].w, d=abs(u.y-mix(0.,m,blink)); float k=smoothstep(h-e,h+e,d)*smoothstep(1.,.86,q); c.rgb=mix(c.rgb,texture(L,p/S).rgb*c.a,k*step(.01,blink)); float ln=smoothstep(1.7,.5,abs(u.y-m)*ey[i].w)*smoothstep(.9,.6,abs(u.x))*smoothstep(.55,.9,blink); c.rgb=mix(c.rgb,lash*c.a,ln*.9); continue; } float y=mix(-1., .42, blink)*s, e=1./ey[i].w; float in_=smoothstep(1.,.86,q);
    c.rgb = mix(c.rgb, texture(L,p/S).rgb*c.a, smoothstep(y+e,y-e,u.y)*in_);
    float ln=smoothstep(2.,.6,abs(u.y-y)*ey[i].w/(1.+ey[i].w*.03))*smoothstep(.97,.7,abs(u.x)); c.rgb=mix(c.rgb, lash*c.a, ln*.88*smoothstep(.02,.3,blink)); } }
  if(glowA>0.){ float g=exp(-dot((w-glow.xy)/glow.z,(w-glow.xy)/glow.z)); c.rgb += vec3(1.,.82,.42)*g*glowA*c.a; }
  o = c*alpha;
}`;
const f = (v, t, d = 0) => v === undefined ? d : typeof v === "function" ? v(t) : v;
window.Puppet = class {
  constructor(cv) {
    const g = this.g = cv.getContext("webgl2", { preserveDrawingBuffer: true, premultipliedAlpha: true, antialias: false, alpha: false });
    const sh = (k, s) => { const x = g.createShader(k); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(x)); return x; };
    const P = this.P = g.createProgram(); g.attachShader(P, sh(g.VERTEX_SHADER, VS)); g.attachShader(P, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(P); g.useProgram(P);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0,0,1,0,0,1,1,1]), g.STATIC_DRAW); const a = g.getAttribLocation(P, "v"); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    this.U = new Proxy({}, { get: (o, k) => o[k] ?? (o[k] = g.getUniformLocation(P, k)) }); this.tx = {}; g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.viewport(0, 0, cv.width, cv.height);
  }
  async load(names) {
    const g = this.g; await Promise.all(names.map(async (n) => { const im = new Image(); im.src = "media/" + n + ".png"; await im.decode(); const t = this.tx[n] = g.createTexture();
      g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im);
      for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); }));
  }
  /** 장면 하나를 그려요. a: 장면 전체의 진하기(겹쳐 넘기기) */
  draw(sc, t, a = 1) {
    const g = this.g, U = this.U, [cx, cy, cw, cr = 0] = sc.cam(t), R = sc.rest || [640, 480];
    for (const l of sc.layers) {
      const al = f(l.a, t, 1) * a; if (al <= .003) continue;
      const m = l.move ? l.move(t) : {}, d = l.depth || 0;
      g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, this.tx[l.tex]); g.uniform1i(U.T, 0); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, this.tx[l.lid || l.tex]); g.uniform1i(U.L, 1);
      g.uniform4f(U.cam, cx, cy, cw, cr); g.uniform4f(U.mv, m.px ?? 640, m.py ?? 480, (m.x || 0) - (cx - R[0]) * d, (m.y || 0) - (cy - R[1]) * d); g.uniform4f(U.mv2, m.rot || 0, m.s || 1, 0, 0);
      g.uniform1f(U.alpha, al); g.uniform1f(U.time, t); g.uniform1f(U.wind, l.wind || 0); g.uniform1f(U.hasLid, l.lid ? 1 : 0); g.uniform1f(U.bead, l.bead ? 1 : 0); g.uniform1f(U.blink, f(l.blink, t)); g.uniform3fv(U.lash, l.lash || [.16, .09, .06]);
      const bs = l.bones || []; g.uniform1i(U.nb, bs.length);
      if (bs.length) { g.uniform4fv(U.ba, bs.flatMap((b) => [...b.a, ...(b.b || b.a)])); g.uniform4fv(U.br, bs.flatMap((b) => [...b.r, ...b.p])); g.uniform4fv(U.bm, bs.flatMap((b) => [f(b.rot, t), f(b.x, t), f(b.y, t), f(b.s, t, 1)])); }
      const es = l.eyes || []; g.uniform1i(U.ne, es.length); if (es.length) g.uniform4fv(U.ey, es.flat());
      const q = l.glow; g.uniform1f(U.glowA, q ? q.a(t) : 0); if (q) g.uniform4f(U.glow, q.x, q.y, q.r, 0);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    }
    this.cam = [cx, cy, cw, cr];
  }
  /** 그림 좌표 → 화면 좌표 */
  at(x, y) { const [cx, cy, cw] = this.cam, k = 1920 / cw; return [(x - cx) * k + 960, (y - cy) * k + 540, k]; }
};
/* 시간 도우미 */
const E = window.E = { io: (x) => x < .5 ? 4*x*x*x : 1-Math.pow(-2*x+2,3)/2, sine: (x) => .5-Math.cos(Math.PI*x)/2, out: (x) => 1-Math.pow(1-x,3), in: (x) => x*x*x, back: (x) => 1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2), lin: (x) => x };
/** kf([[시각, 값(수 또는 배열), 다가오는 모양]…]) → (t) => 값 */
window.kf = (ks) => (t) => { let i = 0; while (i < ks.length - 1 && t >= ks[i+1][0]) i++; if (t <= ks[0][0]) return ks[0][1]; if (i === ks.length - 1) return ks[i][1];
  const [a, v] = ks[i], [b, w, e = "sine"] = ks[i+1], p = E[e]((t - a) / (b - a)); return Array.isArray(v) ? v.map((x, j) => x + (w[j] - x) * p) : v + (w - v) * p; };
/** 눈 깜빡임: 시각 목록. 감기 0.07초 · 뜨기 0.13초 */
window.blinks = (ts, hold = .03) => (t) => { let b = 0; for (const s of ts) { const d = t - s; if (d > 0 && d < .2 + hold) b = Math.max(b, d < .07 ? E.sine(d/.07) : d < .07 + hold ? 1 : 1 - E.sine((d-.07-hold)/.13)); } return b; };
window.wob = (amp, per, ph = 0) => (t) => amp * Math.sin((t / per + ph) * 2 * Math.PI);
window.hash = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
})();
