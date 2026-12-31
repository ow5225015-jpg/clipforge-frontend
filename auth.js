/* Vortclip AI - Supabase Auth (Google + email) and language selector.
   Public frontend: the publishable key is safe to expose; never put a secret/service key here.
   English is the default language. The studio stays public - login is optional. */
(function () {
  'use strict';
  var SUPABASE_URL = 'https://qpsfgbdltzfilcqvhjly.supabase.co';
  var SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_yoLg49G1y4Mk1nq0WrFK9g_WSbnXC9x';
  var LANGS = [['en','English'],['es','Español'],['fr','Français'],['de','Deutsch'],['pt','Português'],['hi','हिन्दी'],['ur','اردو'],['ar','العربية']];
  var T = {
    es:{login:'Iniciar sesión',signup:'Registrarse',logout:'Cerrar sesión',welcome:'Bienvenido a Vortclip',google:'Continuar con Google',or:'o con correo electrónico',email:'Correo electrónico',password:'Contraseña',name:'Nombre (opcional)',create:'Crear cuenta',forgot:'¿Olvidaste tu contraseña?',noaccount:'¿No tienes cuenta? Regístrate',haveaccount:'¿Ya tienes cuenta? Inicia sesión',check:'Revisa tu correo para confirmar tu cuenta y luego inicia sesión.',reset:'Te enviamos un correo para restablecer tu contraseña.',signedin:'Sesión iniciada como',language:'Idioma',close:'Cerrar',newpass:'Nueva contraseña',update:'Actualizar contraseña',updated:'Contraseña actualizada.',wait:'Espera…',features:'Funciones',how:'Cómo funciona',faq:'Preguntas frecuentes',open:'Abrir estudio','Start creating':'Empezar a crear','Upload video':'Subir video','Download clip':'Descargar clip','About':'Acerca de','Privacy Policy':'Política de privacidad','Terms of Service':'Términos del servicio','Contact':'Contacto'},
    fr:{login:'Se connecter',signup:"S'inscrire",logout:'Se déconnecter',welcome:'Bienvenue sur Vortclip',google:'Continuer avec Google',or:'ou par e-mail',email:'E-mail',password:'Mot de passe',name:'Nom (facultatif)',create:'Créer un compte',forgot:'Mot de passe oublié ?',noaccount:"Pas de compte ? S'inscrire",haveaccount:'Déjà un compte ? Se connecter',check:'Vérifiez votre e-mail pour confirmer votre compte, puis connectez-vous.',reset:'Nous vous avons envoyé un e-mail de réinitialisation.',signedin:'Connecté en tant que',language:'Langue',close:'Fermer',newpass:'Nouveau mot de passe',update:'Mettre à jour',updated:'Mot de passe mis à jour.',wait:'Patientez…',features:'Fonctionnalités',how:'Comment ça marche',faq:'FAQ',open:'Ouvrir le studio','Start creating':'Commencer','Upload video':'Importer une vidéo','Download clip':'Télécharger le clip','About':'À propos','Privacy Policy':'Politique de confidentialité','Terms of Service':"Conditions d'utilisation",'Contact':'Contact'},
    de:{login:'Anmelden',signup:'Registrieren',logout:'Abmelden',welcome:'Willkommen bei Vortclip',google:'Mit Google fortfahren',or:'oder per E-Mail',email:'E-Mail',password:'Passwort',name:'Name (optional)',create:'Konto erstellen',forgot:'Passwort vergessen?',noaccount:'Kein Konto? Registrieren',haveaccount:'Schon ein Konto? Anmelden',check:'Bitte bestätige dein Konto per E-Mail und melde dich dann an.',reset:'Wir haben dir eine E-Mail zum Zurücksetzen gesendet.',signedin:'Angemeldet als',language:'Sprache',close:'Schließen',newpass:'Neues Passwort',update:'Passwort aktualisieren',updated:'Passwort aktualisiert.',wait:'Bitte warten…',features:'Funktionen',how:'So funktioniert es',faq:'Häufige Fragen',open:'Studio öffnen','Start creating':'Jetzt erstellen','Upload video':'Video hochladen','Download clip':'Clip herunterladen','About':'Über uns','Privacy Policy':'Datenschutz','Terms of Service':'Nutzungsbedingungen','Contact':'Kontakt'},
    pt:{login:'Entrar',signup:'Cadastrar-se',logout:'Sair',welcome:'Bem-vindo ao Vortclip',google:'Continuar com o Google',or:'ou com e-mail',email:'E-mail',password:'Senha',name:'Nome (opcional)',create:'Criar conta',forgot:'Esqueceu a senha?',noaccount:'Não tem conta? Cadastre-se',haveaccount:'Já tem conta? Entre',check:'Verifique seu e-mail para confirmar a conta e depois entre.',reset:'Enviamos um e-mail para redefinir sua senha.',signedin:'Conectado como',language:'Idioma',close:'Fechar',newpass:'Nova senha',update:'Atualizar senha',updated:'Senha atualizada.',wait:'Aguarde…',features:'Recursos',how:'Como funciona',faq:'Perguntas frequentes',open:'Abrir estúdio','Start creating':'Começar a criar','Upload video':'Enviar vídeo','Download clip':'Baixar clipe','About':'Sobre','Privacy Policy':'Política de privacidade','Terms of Service':'Termos de serviço','Contact':'Contato'},
    hi:{login:'लॉग इन करें',signup:'साइन अप करें',logout:'लॉग आउट',welcome:'Vortclip में आपका स्वागत है',google:'Google से जारी रखें',or:'या ईमेल से',email:'ईमेल',password:'पासवर्ड',name:'नाम (वैकल्पिक)',create:'खाता बनाएं',forgot:'पासवर्ड भूल गए?',noaccount:'खाता नहीं है? साइन अप करें',haveaccount:'खाता है? लॉग इन करें',check:'खाता पुष्टि के लिए ईमेल देखें, फिर लॉग इन करें।',reset:'पासवर्ड रीसेट ईमेल भेज दिया गया है।',signedin:'लॉग इन:',language:'भाषा',close:'बंद करें',newpass:'नया पासवर्ड',update:'पासवर्ड अपडेट करें',updated:'पासवर्ड अपडेट हो गया।',wait:'प्रतीक्षा करें…',features:'विशेषताएं',how:'यह कैसे काम करता है',faq:'सामान्य प्रश्न',open:'स्टूडियो खोलें','Start creating':'बनाना शुरू करें','Upload video':'वीडियो अपलोड करें','Download clip':'क्लिप डाउनलोड करें','About':'हमारे बारे में','Privacy Policy':'गोपनीयता नीति','Terms of Service':'सेवा की शर्तें','Contact':'संपर्क'},
    ur:{login:'لاگ ان کریں',signup:'سائن اپ کریں',logout:'لاگ آؤٹ',welcome:'Vortclip میں خوش آمدید',google:'Google سے جاری رکھیں',or:'یا ای میل سے',email:'ای میل',password:'پاس ورڈ',name:'نام (اختیاری)',create:'اکاؤنٹ بنائیں',forgot:'پاس ورڈ بھول گئے؟',noaccount:'اکاؤنٹ نہیں؟ سائن اپ کریں',haveaccount:'اکاؤنٹ ہے؟ لاگ ان کریں',check:'اکاؤنٹ کی تصدیق کے لیے ای میل دیکھیں، پھر لاگ ان کریں۔',reset:'پاس ورڈ ری سیٹ ای میل بھیج دی گئی ہے۔',signedin:'لاگ ان:',language:'زبان',close:'بند کریں',newpass:'نیا پاس ورڈ',update:'پاس ورڈ اپڈیٹ کریں',updated:'پاس ورڈ اپڈیٹ ہو گیا۔',wait:'انتظار کریں…',features:'خصوصیات',how:'یہ کیسے کام کرتا ہے',faq:'اکثر سوالات',open:'اسٹوڈیو کھولیں','Start creating':'بنانا شروع کریں','Upload video':'ویڈیو اپلوڈ کریں','Download clip':'کلپ ڈاؤن لوڈ کریں','About':'ہمارے بارے میں','Privacy Policy':'رازداری کی پالیسی','Terms of Service':'سروس کی شرائط','Contact':'رابطہ'},
    ar:{login:'تسجيل الدخول',signup:'إنشاء حساب',logout:'تسجيل الخروج',welcome:'مرحبًا بك في Vortclip',google:'المتابعة باستخدام Google',or:'أو بالبريد الإلكتروني',email:'البريد الإلكتروني',password:'كلمة المرور',name:'الاسم (اختياري)',create:'إنشاء الحساب',forgot:'هل نسيت كلمة المرور؟',noaccount:'ليس لديك حساب؟ سجّل',haveaccount:'لديك حساب؟ سجّل الدخول',check:'تحقق من بريدك لتأكيد الحساب ثم سجّل الدخول.',reset:'أرسلنا بريدًا لإعادة تعيين كلمة المرور.',signedin:'مسجّل الدخول باسم',language:'اللغة',close:'إغلاق',newpass:'كلمة مرور جديدة',update:'تحديث كلمة المرور',updated:'تم تحديث كلمة المرور.',wait:'انتظر…',features:'الميزات',how:'كيف يعمل',faq:'الأسئلة الشائعة',open:'فتح الاستوديو','Start creating':'ابدأ الإنشاء','Upload video':'رفع الفيديو','Download clip':'تنزيل المقطع','About':'حول','Privacy Policy':'سياسة الخصوصية','Terms of Service':'شروط الخدمة','Contact':'اتصل بنا'}
  };
  var PAGE={es:{'Turn one long video into':'Convierte un video largo en','ready-to-post':'clips cortos listos','short clips.':'para publicar.','Create my clips →':'Crear mis clips →','See how it works':'Ver cómo funciona','Create your clips':'Crea tus clips','Make clips — free':'Crear clips — gratis','How Vortclip AI works':'Cómo funciona Vortclip AI','Frequently asked questions':'Preguntas frecuentes','Terms of Use':'Términos de uso'},fr:{'Turn one long video into':'Transformez une longue vidéo en','ready-to-post':'clips courts prêts','short clips.':'à publier.','Create my clips →':'Créer mes clips →','See how it works':'Voir comment ça marche','Create your clips':'Créez vos clips','Make clips — free':'Créer des clips — gratuit','How Vortclip AI works':'Comment fonctionne Vortclip AI','Frequently asked questions':'Questions fréquentes','Terms of Use':"Conditions d'utilisation"},de:{'Turn one long video into':'Verwandle ein langes Video in','ready-to-post':'fertige Kurzclips','short clips.':'zum Posten.','Create my clips →':'Meine Clips erstellen →','See how it works':'So funktioniert es','Create your clips':'Erstelle deine Clips','Make clips — free':'Clips erstellen — kostenlos','How Vortclip AI works':'So funktioniert Vortclip AI','Frequently asked questions':'Häufige Fragen','Terms of Use':'Nutzungsbedingungen'},pt:{'Turn one long video into':'Transforme um vídeo longo em','ready-to-post':'clipes curtos prontos','short clips.':'para publicar.','Create my clips →':'Criar meus clipes →','See how it works':'Veja como funciona','Create your clips':'Crie seus clipes','Make clips — free':'Criar clipes — grátis','How Vortclip AI works':'Como funciona o Vortclip AI','Frequently asked questions':'Perguntas frequentes','Terms of Use':'Termos de uso'},hi:{'Turn one long video into':'एक लंबे वीडियो को बदलें','ready-to-post':'तैयार छोटे क्लिप में','short clips.':'पोस्ट करने के लिए।','Create my clips →':'मेरे क्लिप बनाएं →','See how it works':'देखें यह कैसे काम करता है','Create your clips':'अपने क्लिप बनाएं','Make clips — free':'क्लिप बनाएं — मुफ़्त','How Vortclip AI works':'Vortclip AI कैसे काम करता है','Frequently asked questions':'सामान्य प्रश्न','Terms of Use':'उपयोग की शर्तें'},ur:{'Turn one long video into':'ایک لمبی ویڈیو کو بدلیں','ready-to-post':'تیار مختصر کلپس میں','short clips.':'پوسٹ کرنے کے لیے۔','Create my clips →':'میرے کلپس بنائیں →','See how it works':'دیکھیں یہ کیسے کام کرتا ہے','Create your clips':'اپنے کلپس بنائیں','Make clips — free':'کلپس بنائیں — مفت','How Vortclip AI works':'Vortclip AI کیسے کام کرتا ہے','Frequently asked questions':'اکثر سوالات','Terms of Use':'استعمال کی شرائط'},ar:{'Turn one long video into':'حوّل فيديو طويلًا إلى','ready-to-post':'مقاطع قصيرة جاهزة','short clips.':'للنشر.','Create my clips →':'إنشاء مقاطعي →','See how it works':'شاهد كيف يعمل','Create your clips':'أنشئ مقاطعك','Make clips — free':'إنشاء مقاطع — مجانًا','How Vortclip AI works':'كيف يعمل Vortclip AI','Frequently asked questions':'الأسئلة الشائعة','Terms of Use':'شروط الاستخدام'}}; Object.keys(PAGE).forEach(function(k){Object.assign(T[k],PAGE[k]);}); var EN = {login:'Log in',signup:'Sign up',logout:'Log out',welcome:'Welcome to Vortclip',google:'Continue with Google',or:'or with email',email:'Email',password:'Password',name:'Name (optional)',create:'Create account',forgot:'Forgot password?',noaccount:"Don't have an account? Sign up",haveaccount:'Already have an account? Log in',check:'Check your email to confirm your account, then log in.',reset:'We sent you a password reset email.',signedin:'Signed in as',language:'Language',close:'Close',newpass:'New password',update:'Update password',updated:'Password updated.',wait:'Please wait…',features:'Features',how:'How it works',faq:'FAQ',open:'Open studio'};
  var lang = localStorage.getItem('vortclip-lang') || 'en';
  if (!LANGS.some(function(l){return l[0]===lang;})) lang = 'en';
  function t(k){ return (T[lang] && T[lang][k]) || EN[k] || k; }
  var originals = new WeakMap();
  function translatePage(){
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang==='ar'||lang==='ur') ? 'rtl' : 'ltr';
    var dict = T[lang] || {};
    var extra = {'Features':t('features'),'How it works':t('how'),'FAQ':t('faq'),'Open studio':t('open')};
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function(n){
      if (n.parentElement && n.parentElement.closest('#vortclip-auth,#vortclip-auth-btn,#vortclip-lang')) return;
      if (!originals.has(n)) originals.set(n, n.nodeValue);
      var orig = originals.get(n), key = orig.trim();
      var val = lang==='en' ? orig : (dict[key] || extra[key]);
      if (val) n.nodeValue = lang==='en' ? orig : orig.replace(key, val);
    });
  }
  var style = document.createElement('style');
  style.textContent = '#vortclip-controls{display:flex;gap:8px;align-items:center;margin-inline-start:12px}'
    + '#vortclip-lang{background:#17122b;color:#fff;border:1px solid #ffffff33;border-radius:999px;padding:8px 10px;font:inherit;font-size:14px;cursor:pointer}'
    + '#vortclip-auth-btn{background:linear-gradient(135deg,#7c3aed,#06b6d4);color:#fff;border:0;border-radius:999px;padding:9px 16px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;white-space:nowrap}'
    + '#vortclip-auth{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;background:rgba(5,3,18,.72);padding:16px}'
    + '#vortclip-auth.open{display:flex}.vortclip-card{max-height:90vh;overflow:auto;background:#14102a;color:#f5f3ff;width:min(400px,100%);border:1px solid #ffffff22;border-radius:20px;padding:28px;box-shadow:0 24px 80px #0009;position:relative;font-family:Inter,system-ui,sans-serif}'
    + '.vortclip-card h2{margin:0 0 18px;font-size:24px}.vortclip-card input{width:100%;box-sizing:border-box;margin:0 0 12px;padding:12px 14px;border-radius:12px;border:1px solid #ffffff2a;background:#0d0a1f;color:#fff;font:inherit}'
    + '.vortclip-btn{width:100%;padding:12px;border:0;border-radius:12px;background:linear-gradient(135deg,#7c3aed,#06b6d4);color:#fff;font:inherit;font-weight:700;cursor:pointer;margin:4px 0}'
    + '.vortclip-google{background:#fff;color:#1f1f1f}.vortclip-link{background:none;border:0;color:#a5b4fc;cursor:pointer;font:inherit;padding:6px 0}'
    + '.vortclip-msg{min-height:20px;font-size:14px;color:#fda4af}.vortclip-msg.ok{color:#6ee7b7}.vortclip-or{text-align:center;opacity:.7;margin:12px 0;font-size:13px}'
    + '.vortclip-x{position:absolute;top:10px;inset-inline-end:14px;background:none;border:0;color:#fff;font-size:22px;cursor:pointer}'
    + '@media(max-width:640px){#vortclip-controls{margin-inline-start:6px;gap:5px}#vortclip-lang{max-width:92px;padding:7px 6px}#vortclip-auth-btn{padding:8px 11px}}';
  document.head.appendChild(style);
  var controls = document.createElement('span'); controls.id = 'vortclip-controls';
  var select = document.createElement('select'); select.id = 'vortclip-lang';
  LANGS.forEach(function(l){ var o=document.createElement('option'); o.value=l[0]; o.textContent=l[1]; select.appendChild(o); });
  select.value = lang;
  var authBtn = document.createElement('button'); authBtn.id = 'vortclip-auth-btn'; authBtn.type = 'button';
  controls.appendChild(select); controls.appendChild(authBtn);
  var modal = document.createElement('div'); modal.id = 'vortclip-auth'; modal.setAttribute('role','dialog'); modal.setAttribute('aria-modal','true');
  document.body.appendChild(modal);
  var supabase = null, user = null, mode = 'login', session = null;function notifyAuth(){ try{ document.dispatchEvent(new CustomEvent('vortclip:auth',{detail:{user:user}})); }catch(e){} }
  function esc(s){ return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function renderBtn(){ authBtn.textContent = user ? (user.email || t('logout')) : t('login'); authBtn.title = user ? t('signedin')+' '+(user.email||'') : t('login'); select.setAttribute('aria-label', t('language')); }
  function msg(text, ok){ var m=document.getElementById('vortclip-msg'); if(m){ m.textContent=text||''; m.className='vortclip-msg'+(ok?' ok':''); } }
  function renderModal(){
    if (mode==='recovery') {
      modal.innerHTML = '<div class="vortclip-card"><button class="vortclip-x" aria-label="'+esc(t('close'))+'">&times;</button><h2>'+esc(t('newpass'))+'</h2><form id="vortclip-form"><input id="vortclip-password" type="password" required minlength="8" autocomplete="new-password" placeholder="'+esc(t('newpass'))+'"><p class="vortclip-msg" id="vortclip-msg"></p><button class="vortclip-btn">'+esc(t('update'))+'</button></form></div>';
    } else if (user) {
      modal.innerHTML = '<div class="vortclip-card"><button class="vortclip-x" aria-label="'+esc(t('close'))+'">&times;</button><h2>'+esc(t('welcome'))+'</h2><p>'+esc(t('signedin'))+' <strong>'+esc(user.email||'')+'</strong></p><p class="vortclip-msg" id="vortclip-msg"></p><button class="vortclip-btn" id="vortclip-logout">'+esc(t('logout'))+'</button></div>';
    } else {
      var signup = mode==='signup';
      modal.innerHTML = '<div class="vortclip-card"><button class="vortclip-x" aria-label="'+esc(t('close'))+'">&times;</button><h2>'+esc(signup?t('signup'):t('login'))+'</h2>'
        + '<button class="vortclip-btn vortclip-google" id="vortclip-google">G&nbsp;&nbsp;'+esc(t('google'))+'</button><button class="vortclip-btn" id="vortclip-github" style="background:#24292f">Continue with GitHub</button><div class="vortclip-or">'+esc(t('or'))+'</div>'
        + '<form id="vortclip-form">' + (signup?'<input id="vortclip-name" autocomplete="name" placeholder="'+esc(t('name'))+'">':'')
        + '<input id="vortclip-email" type="email" required autocomplete="email" placeholder="'+esc(t('email'))+'">'
        + '<input id="vortclip-password" type="password" required minlength="8" autocomplete="'+(signup?'new-password':'current-password')+'" placeholder="'+esc(t('password'))+'">'
        + '<p class="vortclip-msg" id="vortclip-msg"></p><button class="vortclip-btn">'+esc(signup?t('create'):t('login'))+'</button></form>'
        + (signup?'':'<button class="vortclip-link" id="vortclip-forgot">'+esc(t('forgot'))+'</button><br>')
        + '<button class="vortclip-link" id="vortclip-switch">'+esc(signup?t('haveaccount'):t('noaccount'))+'</button></div>';
    }
    modal.querySelector('.vortclip-x').onclick = closeModal;
    var form = document.getElementById('vortclip-form'); if (form) form.onsubmit = onSubmit;
    var g = document.getElementById('vortclip-google'); if (g) g.onclick = function(){ onOAuth('google'); }; var gh = document.getElementById('vortclip-github'); if (gh) gh.onclick = function(){ onOAuth('github'); };
    var sw = document.getElementById('vortclip-switch'); if (sw) sw.onclick = function(){ mode = mode==='signup'?'login':'signup'; renderModal(); };
    var fg = document.getElementById('vortclip-forgot'); if (fg) fg.onclick = onForgot;
    var lo = document.getElementById('vortclip-logout'); if (lo) lo.onclick = onLogout;
  }
  function openModal(){ renderModal(); modal.classList.add('open'); }
  function closeModal(){ modal.classList.remove('open'); if(mode==='recovery') mode='login'; }
  modal.addEventListener('click', function(e){ if(e.target===modal) closeModal(); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeModal(); });
  authBtn.onclick = openModal;
  select.onchange = function(){ lang = select.value; localStorage.setItem('vortclip-lang', lang); translatePage(); renderBtn(); if(modal.classList.contains('open')) renderModal(); };
  function ready(){ if(!supabase){ msg(t('wait')); return false; } return true; }
  function onOAuth(provider){ if(!ready())return; msg(t('wait'),true);
    supabase.auth.signInWithOAuth({provider:provider,options:{redirectTo:location.origin+location.pathname}})
      .then(function(r){ if(r.error) msg(r.error.message); }); }
  function onSubmit(e){ e.preventDefault(); if(!ready())return; msg(t('wait'),true);
    var password = document.getElementById('vortclip-password').value;
    if (mode==='recovery') { supabase.auth.updateUser({password:password}).then(function(r){ if(r.error)msg(r.error.message); else { msg(t('updated'),true); mode='login'; setTimeout(closeModal,1200); } }); return; }
    var email = document.getElementById('vortclip-email').value.trim();
    if (mode==='signup') {
      var nameEl = document.getElementById('vortclip-name');
      supabase.auth.signUp({email:email,password:password,options:{emailRedirectTo:location.origin+location.pathname,data:{full_name:nameEl?nameEl.value.trim():''}}})
        .then(function(r){ if(r.error)msg(r.error.message); else if(r.data.session){closeModal();} else msg(t('check'),true); });
    } else {
      supabase.auth.signInWithPassword({email:email,password:password})
        .then(function(r){ if(r.error)msg(r.error.message); else closeModal(); });
    } }
  function onForgot(){ if(!ready())return; var email=document.getElementById('vortclip-email').value.trim(); if(!email){msg(t('email'));return;} msg(t('wait'),true);
    supabase.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname})
      .then(function(r){ if(r.error)msg(r.error.message); else msg(t('reset'),true); }); }
  function onLogout(){ if(!ready())return; supabase.auth.signOut().then(function(){ user=null; renderBtn(); closeModal(); }); }
  function mount(){
    var nav = document.querySelector('nav');
    if (nav) nav.appendChild(controls); else { controls.style.cssText='position:fixed;top:12px;inset-inline-end:12px;z-index:9998'; document.body.appendChild(controls); }
    translatePage(); renderBtn();
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    s.onload = function(){
      supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
      supabase.auth.getSession().then(function(r){ user = r.data.session ? r.data.session.user : null; renderBtn(); notifyAuth(); });
      supabase.auth.onAuthStateChange(function(event, session){
        user = session ? session.user : null; renderBtn(); notifyAuth();
        if (event==='PASSWORD_RECOVERY'){ mode='recovery'; openModal(); }
      });
    };
    document.head.appendChild(s);
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  window.VortclipAuth={
    getUser:function(){return user;},
    openSignIn:function(){if(!user)openModal();},
    getAccessToken:function(){
      if(!supabase)return Promise.resolve(null);
      return supabase.auth.getSession().then(function(r){
        var sess=r&&r.data?r.data.session:null;
        session=sess;user=sess?sess.user:null;
        return sess?sess.access_token:null;
      });
    }
  };
})();
