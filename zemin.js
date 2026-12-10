/* Hasta Eğitim Asistanı — sitenin tamamının canlı arka planı.
   Hazır görüntü ya da video değildir: tarayıcı her kareyi bu koddan çizer (WebGL).
   Sitenin renkleri (gece, teal, nane, altın) ipek gibi akar; kadranın çevresinden saat
   halkaları dalgalanır. Desen bu siteye özel tohumla (TOHUM) üretilir; başka yerde yoktur.
   - Sitenin tamamında kadran bölümündeki gibi koyu ve canlıdır (site koyu temayla açılır).
     Açık tema seçilirse kadranın altı krem renkli, sakin bir akışa döner.
   - Bilgisayarı yormaz: düşük çözünürlükte çizip büyütür, en çok 30 kare/sn; sekme arka plandaysa durur.
   - "Hareketi azalt" açıksa tek, sabit bir kare çizer. WebGL yoksa sitenin düz zemini kalır. */
(() => {
  const cv = document.createElement("canvas");
  cv.className = "zemin";
  cv.setAttribute("aria-hidden", "true");
  document.body.prepend(cv);
  const gl = cv.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: "low-power" });
  if (!gl) { cv.remove(); return; }

  const TOHUM = "19.27, 7.41"; // bu siteye özel desen
  const vs = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  const fs = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform vec2 k;uniform float kd;uniform float hb;uniform float sy;uniform float sp;uniform float acl;
const vec2 S=vec2(${TOHUM});
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i+S),h(i+S+vec2(1.,0.)),f.x),mix(h(i+S+vec2(0.,1.)),h(i+S+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 R=mat2(.8,.6,-.6,.8);
 for(int i=0;i<5;i++){v+=a*n(p);p=R*p*2.03+1.7;a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/r;
 vec2 p=(gl_FragCoord.xy-.5*r)/r.y;
 float T=t*.03;
 p+=m*.04;
 float L0=length(p-k); /* açılışta görüntü bu merkezden (logodan) yayılır */
 /* aşağı kaydırırken akış kadranın çevresinde girdap gibi döner */
 {vec2 dd=p-k;float an=sp*1.7*exp(-length(dd)*1.1);float cs=cos(an),sn=sin(an);p=k+mat2(cs,-sn,sn,cs)*dd;}
 vec2 q=vec2(fbm(p*1.5+vec2(0.,T)),fbm(p*1.5+vec2(5.2,-T)));
 vec2 w=vec2(fbm(p*1.25+2.1*q+vec2(1.7,9.2)+T*1.2),fbm(p*1.25+2.1*q+vec2(8.3,2.8)-T*.9));
 float f=fbm(p*1.1+2.3*w);
 float ipek=pow(.5+.5*sin((p.x*1.6+p.y*.8+f*3.6+T*1.8)*3.1416),3.);
 vec3 teal=vec3(.184,.620,.541),nane=vec3(.498,.839,.765),altin=vec3(.878,.698,.353);
 /* koyu (gece) hâli */
 vec3 gece=vec3(.047,.074,.112);
 /* dar (dikey) ekranda yazı tüm genişliği kaplar: renkler biraz daha canlı, sol kararma ve kenar gölgesi azalır */
 float por=smoothstep(1.,.65,r.x/r.y);
 vec3 kc=mix(gece,teal*mix(.50,.62,por),smoothstep(mix(.40,.34,por),.90,f)*mix(.85,.95,por));
 kc+=nane*.20*pow(clamp(w.x,0.,1.),4.)*ipek;
 kc+=altin*.24*smoothstep(.60,.95,w.y)*ipek;
 /* açık (krem) hâli: çok yumuşak renk akışı */
 vec3 krem=vec3(.965,.957,.937);
 vec3 ac=mix(krem,vec3(.835,.920,.895),smoothstep(.38,.90,f));
 ac=mix(ac,vec3(.980,.900,.780),smoothstep(.55,.95,w.y)*ipek*.85);
 ac+=nane*.08*pow(clamp(w.x,0.,1.),3.)*ipek;
 /* kadran bölümünün alt sınırının üstü koyu, altı açık (açık temada); koyu temada her yer koyu */
 float kdy=max(kd,smoothstep(sy-6.,sy+6.,gl_FragCoord.y));
 vec3 c=mix(ac,kc,kdy);
 /* kadranın çevresinden yayılan saat halkaları (yalnızca kadran görünürken) */
 vec2 d=p-k;float L=length(d)/(1.+sp*1.6); /* kaydırınca halkalar dışa açılır */
 float dal=fract(L*4.2-t*.06);
 float halka=smoothstep(.06,0.,abs(dal-.5)-.44)*smoothstep(1.25,.25,L)*smoothstep(.16,.30,L);
 float cizgi=smoothstep(.985,1.,cos(atan(d.y,d.x)*24.))*step(L,.68)*smoothstep(.20,.30,L);
 c+=(mix(teal,nane,.5)*halka*.075*(1.+sp*1.8+(1.-acl)*1.6)+nane*cizgi*.035)*max(max(hb,sp*.6),1.-acl);
 /* açılış: karanlıkta logonun çevresinde bir ışık halkası büyür, renkli akış onun içinden açılır */
 float R=acl*2.3;
 c=mix(gece*.55,c,mix(1.,smoothstep(R,R-.38,L0),kdy));
 c+=mix(nane,altin,.35)*exp(-pow((L0-R)*13.,2.))*.42*(1.-acl*acl)*kdy;
 /* kadran bölümünde metin tarafı (sol) koyu kalsın; kenarlar hafif kararır */
 c*=mix(1.,mix(.55,1.,smoothstep(.05,.75,uv.x)),hb*kdy*(1.-por));
 c*=1.-.35*(1.-por*.55)*kdy*pow(length(uv-.5)*1.15,2.);
 c+=(h(gl_FragCoord.xy+fract(t)*91.)-.5)*mix(.010,.022,kdy); /* ince film greni */
 gl_FragColor=vec4(c,1.);
}`;
  const sh = (tip, kod) => { const s = gl.createShader(tip); gl.shaderSource(s, kod); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  let pr;
  try {
    pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
  } catch (e) { console.warn("zemin:", e); cv.remove(); return; }
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ["r", "t", "m", "k", "kd", "hb", "sy", "sp", "acl"].forEach((x) => { U[x] = gl.getUniformLocation(pr, x); });

  const OLCEK = 0.45; // düşük çözünürlük: yumuşak görüntü, az işlem
  const hero = document.querySelector(".hero"), dial = document.getElementById("dial");
  const boyut = () => {
    const w = Math.max(1, Math.round(innerWidth * OLCEK)), h = Math.max(1, Math.round(innerHeight * OLCEK));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    gl.uniform2f(U.r, w, h);
  };
  addEventListener("resize", boyut); boyut();

  // tema: açık mı koyu mu (site, sistem ayarını izliyor)
  const koyuMu = () => { const th = document.documentElement.dataset.theme; return th ? th === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; };
  let koyu = koyuMu();
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { koyu = koyuMu(); });
  new MutationObserver(() => { koyu = koyuMu(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  let mx = 0, my = 0, hx = 0, hy = 0;
  if (matchMedia("(hover: hover)").matches) addEventListener("pointermove", (e) => { hx = e.clientX / innerWidth - .5; hy = .5 - e.clientY / innerHeight; }, { passive: true });

  const H = document.documentElement;
  const acBas = H.classList.contains("intro") ? performance.now() : -1e9; // açılış animasyonu var mı
  let kxY = null, kyY = null, logoMu = false, gecis = 0;
  const t0 = performance.now() - 40000; // ilk kare de dolgun görünsün
  let kdY = 1, hbY = 1, spY = 0;
  const ciz = (sim, aninda) => {
    // kadran bölümünün ekranda ne kadar göründüğü (0..1) ve kadranın merkezi
    let hbH = 0, kx = 0, ky = 0, sinir = -9999, spH = 0;
    if (hero) {
      const hr = hero.getBoundingClientRect();
      sinir = (innerHeight - hr.bottom) * (cv.height / innerHeight); // bölüm sınırı, çizim koordinatında (alttan)
      hbH = Math.max(0, Math.min(1, hr.bottom / (innerHeight * .75)));
      spH = Math.max(0, Math.min(1, -hr.top / (hr.height * .9))); // kadran bölümünden ne kadar aşağı inildi
      // açılış sürerken merkez logodur; açılış bitince halkalar logodan kadrana süzülür
      const lg = H.classList.contains("intro") && document.querySelector("#acilis:not(.cik) .ac-logo");
      const hd = lg || dial;
      if (hd) { const dr = hd.getBoundingClientRect(); kx = (dr.left + dr.width / 2 - innerWidth / 2) / innerHeight; ky = (innerHeight / 2 - (dr.top + dr.height / 2)) / innerHeight; }
      if (logoMu && !lg) gecis = performance.now();
      logoMu = !!lg;
    }
    const kdH = koyu ? 1 : 0;
    const y = aninda ? 1 : .08;
    kdY += (kdH - kdY) * y; hbY += (hbH - hbY) * y;
    gl.uniform1f(U.sy, sinir); spY += (spH - spY) * (aninda ? 1 : .1); gl.uniform1f(U.sp, spY);
    mx += (hx - mx) * .04; my += (hy - my) * .04;
    gl.uniform1f(U.t, (sim - t0) / 1000); gl.uniform2f(U.m, mx, my);
    // açılış bitince merkez logodan kadrana yumuşakça kayar (1,8 sn); sonra kadranı anında izler
    const yum = performance.now() - gecis < 1800 ? .06 : 1;
    if (kxY === null || aninda) { kxY = kx; kyY = ky; } else { kxY += (kx - kxY) * yum; kyY += (ky - kyY) * yum; }
    gl.uniform2f(U.k, kxY, kyY);
    const ap = Math.max(0, Math.min(1, (performance.now() - acBas - 350) / 2300));
    gl.uniform1f(U.acl, ap * ap * (3 - 2 * ap));
    gl.uniform1f(U.kd, kdY); gl.uniform1f(U.hb, hbY);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  document.documentElement.classList.add("zemin-var");

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    // hareket yok: yalnızca kaydırınca (renk geçişi için) tek kare yeniden çizilir
    let bekle = false;
    addEventListener("scroll", () => { if (!bekle) { bekle = true; requestAnimationFrame(() => { bekle = false; ciz(t0 + 40000, true); }); } }, { passive: true });
    ciz(t0 + 40000, true); return;
  }
  let son = 0, id = 0;
  const dongu = (sim) => { id = 0; if (document.hidden) return; if (sim - son >= 33) { son = sim; ciz(sim); } id = requestAnimationFrame(dongu); };
  const basla = () => { if (!id && !document.hidden) id = requestAnimationFrame(dongu); };
  document.addEventListener("visibilitychange", basla);
  cv.addEventListener("webglcontextlost", (e) => { e.preventDefault(); cancelAnimationFrame(id); id = 0; cv.remove(); document.documentElement.classList.remove("zemin-var"); });
  ciz(performance.now(), true); basla();
})();
