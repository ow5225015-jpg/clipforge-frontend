/* Clipora AI — original premium redesign layer (2026). Enhances, never replaces, the studio. */
(function(){
if(window.__cliporaRedesign)return;window.__cliporaRedesign=1;
var css=`
:root{--cp-lime:#c6ff4a;--cp-violet:#8b5cff;--cp-cyan:#38e8ff;--cp-ink:#070812}
html{scroll-behavior:smooth}body{background:radial-gradient(900px 500px at 85% -5%,rgba(139,92,255,.28),transparent 60%),radial-gradient(800px 480px at -10% 22%,rgba(56,232,255,.16),transparent 60%),#070812!important;overflow-x:hidden}
body::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.5;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:54px 54px;mask-image:linear-gradient(#000 55%,transparent)}
header,main,footer,section{position:relative;z-index:1}
h1{letter-spacing:-.04em!important}h1 .grad,h1 em{background:linear-gradient(92deg,#fff,#c6ff4a 45%,#38e8ff);-webkit-background-clip:text;background-clip:text;color:transparent!important;font-style:normal}
.btn-primary,a.btn-primary,button.btn-primary{background:linear-gradient(92deg,var(--cp-lime),#7dff9a)!important;color:#101400!important;box-shadow:0 12px 38px rgba(198,255,74,.28)!important;border:0!important;font-weight:900!important}
.cp-live{max-width:1180px;margin:18px auto 6px;padding:0 18px}.cp-live-in{display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:center;background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.12);border-radius:999px;padding:10px 16px;backdrop-filter:blur(14px);font-size:13px;color:#d8dcff}
.cp-dot{width:9px;height:9px;border-radius:50%;background:#c6ff4a;box-shadow:0 0 0 0 rgba(198,255,74,.7);animation:cpPulse 1.8s infinite}@keyframes cpPulse{70%{box-shadow:0 0 0 10px transparent}100%{box-shadow:0 0 0 0 transparent}}
.cp-show{max-width:1180px;margin:56px auto;padding:0 18px;display:grid;grid-template-columns:1.05fr .95fr;gap:34px;align-items:center}
.cp-kicker{color:var(--cp-lime);font-weight:900;letter-spacing:.18em;font-size:12px;text-transform:uppercase}.cp-show h2{font-size:clamp(34px,6vw,58px);line-height:.98;letter-spacing:-.04em;margin:12px 0;color:#fff}.cp-show p{color:#b9bde0;line-height:1.65;font-size:17px}
.cp-phone{width:min(330px,86vw);aspect-ratio:9/19;margin:auto;border-radius:44px;padding:12px;background:linear-gradient(160deg,#2a2d4d,#0b0c1d);border:1px solid rgba(255,255,255,.22);box-shadow:0 40px 100px rgba(0,0,0,.65),0 0 80px rgba(139,92,255,.25);transform:rotate(2deg);animation:cpFloat 6s ease-in-out infinite}@keyframes cpFloat{50%{transform:rotate(0) translateY(-12px)}}
.cp-screen{height:100%;border-radius:34px;overflow:hidden;position:relative;background:radial-gradient(420px 300px at 70% 8%,rgba(56,232,255,.55),transparent 60%),radial-gradient(420px 420px at 15% 85%,rgba(198,255,74,.4),transparent 60%),linear-gradient(180deg,#22104d,#070812 70%);padding:22px;color:#fff;display:flex;flex-direction:column}
.cp-badge{align-self:flex-start;background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.25);padding:6px 10px;border-radius:999px;font-size:11px;font-weight:800;letter-spacing:.12em}
.cp-face{font-size:76px;text-align:center;margin:34px 0 6px;filter:drop-shadow(0 18px 30px rgba(0,0,0,.5))}
.cp-cap{margin-top:auto;text-align:center;font-weight:950;font-size:30px;line-height:1.12;text-transform:uppercase;text-shadow:0 4px 0 #000}.cp-cap b{color:var(--cp-lime);background:#000;padding:0 7px;border-radius:8px}
.cp-wave{display:flex;gap:4px;align-items:center;justify-content:center;height:52px;margin:18px 0 6px}.cp-wave i{width:5px;border-radius:99px;background:linear-gradient(#38e8ff,#c6ff4a);animation:cpWave 1.1s ease-in-out infinite}@keyframes cpWave{50%{transform:scaleY(.35)}}
.cp-progress{height:5px;background:rgba(255,255,255,.22);border-radius:99px;overflow:hidden}.cp-progress i{display:block;height:100%;width:40%;background:var(--cp-lime);border-radius:99px;animation:cpProg 5s linear infinite}@keyframes cpProg{from{width:4%}to{width:100%}}
.cp-try{background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.13);border-radius:26px;padding:22px;backdrop-filter:blur(16px)}
.cp-try input{width:100%;box-sizing:border-box;background:#0b0c1d;border:1px solid rgba(255,255,255,.18);color:#fff;border-radius:14px;padding:14px;font-size:16px}
.cp-chips{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}.cp-chips button{cursor:pointer;border-radius:999px;padding:9px 13px;border:1px solid rgba(255,255,255,.2);background:#12132b;color:#fff;font-weight:800}.cp-chips button.on{background:var(--cp-lime);color:#101400;border-color:transparent}
.cp-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;max-width:1180px;margin:20px auto 60px;padding:0 18px}.cp-step{background:linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.12);border-radius:24px;padding:22px;color:#cfd3ff}.cp-step b{color:#fff;font-size:18px}.cp-num{font-size:34px;font-weight:950;color:var(--cp-lime)}
.cp-reveal{opacity:0;transform:translateY(26px);transition:.8s cubic-bezier(.2,.8,.2,1)}.cp-reveal.in{opacity:1;transform:none}
#creditsPill.owner{background:linear-gradient(92deg,#c6ff4a,#38e8ff)!important;color:#071018!important;font-weight:950!important}
@media(max-width:820px){.cp-show{grid-template-columns:1fr;margin-top:34px}.cp-steps{grid-template-columns:1fr}.cp-live-in{border-radius:22px;justify-content:flex-start}.cp-phone{order:-1}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.cp-reveal{opacity:1;transform:none}}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function ready(fn){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',fn):fn()}
ready(function(){
 if(!/^\/(index\.html)?$/.test(location.pathname))return;
 var live=document.createElement('div');live.className='cp-live';live.innerHTML='<div class="cp-live-in"><span class="cp-dot"></span><strong id="cpEngine">Checking the Clipora engine…</strong><span id="cpLatency"></span><span>Whisper captions</span><span>Face-aware reframing</span><span>9:16 · 1:1 · 16:9</span></div>';
 var studio=document.getElementById('studio');var anchor=studio||document.querySelector('main');
 if(studio&&studio.parentNode)studio.parentNode.insertBefore(live,studio);else if(anchor)anchor.prepend(live);
 var t0=performance.now();fetch('https://clipforge-backend-pqnx.onrender.com/health').then(function(r){return r.json()}).then(function(d){var e=document.getElementById('cpEngine');if(e)e.textContent=d&&d.ok?'Engine live — ready to clip':'Engine waking up — try again in a moment';var l=document.getElementById('cpLatency');if(l)l.textContent='· checked in '+Math.max(1,Math.round(performance.now()-t0))+' ms'}).catch(function(){var e=document.getElementById('cpEngine');if(e)e.textContent='Engine status unavailable right now'});
 var bars='';for(var i=0;i<28;i++)bars+='<i style="height:'+(14+((i*17)%36))+'px;animation-delay:'+(i*0.06)+'s"></i>';
 var show=document.createElement('section');show.className='cp-show cp-reveal';show.setAttribute('aria-label','Clipora caption preview');
 show.innerHTML='<div><div class="cp-kicker">See it before you post it</div><h2>Captions with a pulse.</h2><p>Type a line, pick a mood, and watch the preview react — the same energy Clipora bakes into your vertical clips, reaction layouts and gaming edits.</p><div class="cp-try"><label for="cpText" style="font-weight:900;color:#fff">Try your caption</label><input id="cpText" maxlength="64" value="This moment changes everything" autocomplete="off"><div class="cp-chips" role="group" aria-label="Caption style"><button type="button" class="on" data-c="#c6ff4a">Volt</button><button type="button" data-c="#38e8ff">Ice</button><button type="button" data-c="#ff5ca8">Pop</button><button type="button" data-c="#ffd84a">Gold</button></div><a href="#studio" class="btn-primary" style="display:inline-block;padding:13px 20px;border-radius:999px;text-decoration:none">Make my clip →</a></div></div><div class="cp-phone" aria-hidden="true"><div class="cp-screen"><span class="cp-badge">● CLIPORA PREVIEW</span><div class="cp-face">🎙️</div><div class="cp-cap" id="cpCap"></div><div class="cp-wave">'+bars+'</div><div class="cp-progress"><i></i></div></div></div>';
 if(studio&&studio.parentNode)studio.parentNode.insertBefore(show,studio);
 var steps=document.createElement('section');steps.className='cp-steps cp-reveal';steps.setAttribute('aria-label','How Clipora works');
 steps.innerHTML='<div class="cp-step"><div class="cp-num">01</div><b>Drop a link or file</b><p>YouTube, Twitch, Kick, X or an upload — paste it into the studio below.</p></div><div class="cp-step"><div class="cp-num">02</div><b>Clipora finds the moment</b><p>Speech, energy and faces guide the cut, captions and reframing.</p></div><div class="cp-step"><div class="cp-num">03</div><b>Post it everywhere</b><p>Download a ready-to-share MP4 for Shorts, Reels and TikTok.</p></div>';
 if(studio&&studio.parentNode)studio.parentNode.insertBefore(steps,studio);
 var cap=document.getElementById('cpCap'),inp=document.getElementById('cpText');
 function render(){var words=(inp.value||'Your caption here').trim().split(/\s+/);cap.textContent='';words.forEach(function(w,i){var s=document.createElement(i===words.length-1?'b':'span');s.textContent=w;cap.appendChild(s);cap.appendChild(document.createTextNode(' '))})}
 if(inp&&cap){inp.addEventListener('input',render);render()}
 show.querySelectorAll('.cp-chips button').forEach(function(b){b.addEventListener('click',function(){show.querySelectorAll('.cp-chips button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');document.documentElement.style.setProperty('--cp-lime',b.dataset.c)})});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.12});
 document.querySelectorAll('.cp-reveal').forEach(function(el){io.observe(el)});
});
})();

/* Ensure preview is visible even if reveal observer missed it. */
setTimeout(function(){document.querySelectorAll('.cp-reveal').forEach(function(el){el.classList.add('in')})},900);
