// shared.js - shared template parts
const CSS = `
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" crossorigin="anonymous" />
<style>
:root{--red:#C8102E;--red-dark:#A50E26;--red-light:#e8132f;--white:#fff;--g50:#f9fafb;--g100:#f3f4f6;--g200:#e5e7eb;--g500:#6b7280;--g600:#4b5563;--g700:#374151;--g900:#111827;--sh:0 4px 20px rgba(0,0,0,.08);--sh-lg:0 20px 60px rgba(0,0,0,.15);}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{font-family:'Inter',sans-serif;color:var(--g700);background:#fff;line-height:1.6;}
a{text-decoration:none;color:inherit;}
img{max-width:100%;height:auto;display:block;}
ul{list-style:none;}
.container{max-width:1200px;margin:0 auto;padding:0 24px;}
/* HEADER */
.top-promo{background:var(--red);color:#fff;font-size:.8rem;font-weight:600;padding:7px 0;text-align:center;letter-spacing:.3px;}
.top-promo a{color:#ffcdd2;text-decoration:underline;}
header{background:#fff;box-shadow:0 2px 16px rgba(0,0,0,.09);position:sticky;top:0;z-index:1000;}
.header-inner{display:flex;align-items:center;justify-content:space-between;padding:0 32px;max-width:1400px;margin:0 auto;height:72px;gap:24px;}
.logo-wrap{display:flex;align-items:center;gap:14px;flex-shrink:0;}
.logo-shield{width:52px;height:52px;background:linear-gradient(135deg,var(--red-dark),var(--red));border-radius:14px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(200,16,46,.35);position:relative;overflow:hidden;}
.logo-shield::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.15),transparent);}
.logo-shield i{color:#fff;font-size:1.4rem;z-index:1;}
.logo-info{line-height:1.2;}
.logo-info strong{display:block;font-family:'Montserrat',sans-serif;font-weight:800;font-size:1.05rem;color:var(--g900);}
.logo-info span{font-size:.72rem;color:var(--g500);display:block;}
.logo-badge{display:inline-block;background:#fee2e8;color:var(--red);font-size:.6rem;font-weight:800;padding:2px 7px;border-radius:4px;text-transform:uppercase;letter-spacing:.3px;margin-top:3px;}
nav ul{display:flex;gap:4px;align-items:center;}
nav a{font-weight:600;font-size:.82rem;color:var(--g700);padding:8px 12px;border-radius:8px;transition:all .2s;white-space:nowrap;}
nav a:hover{color:var(--red);background:var(--g50);}
nav a.active{color:var(--red);}
.nav-cta{background:var(--red)!important;color:#fff!important;padding:10px 20px!important;border-radius:50px!important;font-size:.82rem!important;}
.nav-cta:hover{background:var(--red-dark)!important;color:#fff!important;}
.hamburger{display:none;background:none;border:none;cursor:pointer;padding:8px;}
/* BTN */
.btn{display:inline-flex;align-items:center;gap:8px;padding:14px 32px;border-radius:50px;font-weight:700;font-size:.9rem;cursor:pointer;transition:all .2s;border:none;font-family:'Montserrat',sans-serif;letter-spacing:.2px;}
.btn-white{background:#fff;color:var(--red);}
.btn-white:hover{transform:translateY(-2px);box-shadow:0 8px 25px rgba(0,0,0,.15);}
.btn-outline{background:transparent;color:#fff;border:2px solid rgba(255,255,255,.5);}
.btn-outline:hover{background:rgba(255,255,255,.1);border-color:#fff;}
.btn-red{background:var(--red);color:#fff;}
.btn-red:hover{background:var(--red-dark);transform:translateY(-2px);}
.btn-ghost{background:transparent;color:var(--red);border:2px solid var(--red);}
.btn-ghost:hover{background:var(--red);color:#fff;}
/* TAGS / BADGES */
.tag{display:inline-block;font-size:.72rem;font-weight:700;padding:4px 12px;border-radius:50px;text-transform:uppercase;letter-spacing:.4px;margin-bottom:12px;}
.tag-red{background:#fee2e8;color:var(--red);}
.tag-white{background:rgba(255,255,255,.2);color:#fff;border:1px solid rgba(255,255,255,.3);}
.section-hd{text-align:center;margin-bottom:56px;}
.section-title{font-family:'Montserrat',sans-serif;font-size:clamp(1.7rem,3vw,2.6rem);font-weight:800;color:var(--g900);line-height:1.2;margin-bottom:12px;}
.section-sub{font-size:1rem;color:var(--g600);max-width:540px;margin:0 auto;}
/* CARDS */
.card{background:#fff;border:1px solid var(--g200);border-radius:20px;padding:32px;box-shadow:var(--sh);transition:all .3s;}
.card:hover{transform:translateY(-6px);box-shadow:var(--sh-lg);border-color:#fee2e8;}
.icon-box{width:52px;height:52px;background:linear-gradient(135deg,var(--red),var(--red-light));border-radius:14px;display:flex;align-items:center;justify-content:center;margin-bottom:18px;}
.icon-box i{color:#fff;font-size:1.2rem;}
/* FOOTER */
footer{background:var(--g900);color:rgba(255,255,255,.65);padding:64px 0 24px;}
.footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:48px;margin-bottom:48px;}
.footer-logo strong{color:#fff;font-family:'Montserrat',sans-serif;font-weight:800;}
.footer-logo span{color:rgba(255,255,255,.45);font-size:.72rem;}
.footer-badge{display:inline-block;background:rgba(200,16,46,.25);color:#ffb3be;font-size:.65rem;font-weight:800;padding:3px 8px;border-radius:4px;text-transform:uppercase;margin-top:6px;}
.footer-desc{margin-top:14px;font-size:.85rem;line-height:1.7;max-width:300px;}
.footer-col h4{font-family:'Montserrat',sans-serif;font-weight:700;font-size:.78rem;color:#fff;text-transform:uppercase;letter-spacing:.5px;margin-bottom:16px;}
.footer-col li{margin-bottom:9px;}
.footer-col a{font-size:.85rem;color:rgba(255,255,255,.55);transition:color .2s;}
.footer-col a:hover{color:#fff;}
.footer-contact-item{display:flex;align-items:flex-start;gap:10px;font-size:.85rem;margin-bottom:12px;}
.footer-contact-item i{color:var(--red);margin-top:3px;width:14px;}
.footer-bottom{border-top:1px solid rgba(255,255,255,.08);padding-top:20px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;font-size:.78rem;color:rgba(255,255,255,.35);}
/* WHATSAPP */
.wa-float{position:fixed;bottom:28px;right:28px;width:58px;height:58px;background:#25D366;color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.5rem;box-shadow:0 8px 24px rgba(37,211,102,.45);z-index:999;transition:transform .2s;}
.wa-float:hover{transform:scale(1.1);}
/* HERO */
.hero{position:relative;min-height:88vh;display:flex;align-items:center;background:linear-gradient(135deg,#1a0005 0%,#6b0018 45%,var(--red) 100%);overflow:hidden;}
.hero-bg{position:absolute;inset:0;background-size:cover;background-position:center right;opacity:.2;}
.hero-content{position:relative;z-index:2;padding:80px 32px;max-width:1200px;margin:0 auto;width:100%;}
.hero-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);color:#fff;padding:6px 16px;border-radius:50px;font-size:.8rem;font-weight:600;margin-bottom:22px;backdrop-filter:blur(10px);}
.hero h1{font-family:'Montserrat',sans-serif;font-size:clamp(2.4rem,5vw,4.2rem);font-weight:900;color:#fff;line-height:1.05;margin-bottom:22px;max-width:680px;}
.hero h1 em{color:#ffb3be;font-style:normal;}
.hero p{font-size:1.15rem;color:rgba(255,255,255,.82);max-width:500px;margin-bottom:36px;}
.hero-actions{display:flex;gap:14px;flex-wrap:wrap;}
.hero-stats{display:flex;gap:36px;margin-top:56px;padding-top:36px;border-top:1px solid rgba(255,255,255,.12);flex-wrap:wrap;}
.stat-item{color:#fff;}
.stat-num{font-family:'Montserrat',sans-serif;font-size:1.9rem;font-weight:900;display:block;}
.stat-label{font-size:.8rem;opacity:.65;}
/* SECTIONS */
section{padding:96px 0;}
.bg-light{background:var(--g50);}
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;}
.grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:40px;}
.grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;}
/* PAGE HERO (inner pages) */
.page-hero{background:linear-gradient(135deg,#1a0005,var(--red-dark) 60%,var(--red));padding:72px 0;text-align:center;}
.page-hero h1{font-family:'Montserrat',sans-serif;font-size:clamp(1.8rem,4vw,3rem);font-weight:900;color:#fff;margin-bottom:14px;}
.page-hero p{color:rgba(255,255,255,.82);font-size:1.1rem;max-width:580px;margin:0 auto;}
/* ARTICLE */
.article-grid{display:grid;grid-template-columns:2fr 1fr;gap:56px;}
.article-content h2{font-family:'Montserrat',sans-serif;font-size:1.4rem;font-weight:800;color:var(--g900);margin:36px 0 14px;}
.article-content h2:first-child{margin-top:0;}
.article-content p{color:var(--g600);margin-bottom:18px;line-height:1.8;}
.article-content ul,.article-content ol{margin:0 0 18px 20px;}
.article-content li{color:var(--g600);margin-bottom:8px;line-height:1.7;}
.article-content img{border-radius:16px;margin:28px 0;width:100%;}
.sidebar-card{background:var(--g50);border-radius:18px;padding:28px;margin-bottom:20px;}
.sidebar-card h3{font-family:'Montserrat',sans-serif;font-weight:800;font-size:1rem;color:var(--g900);margin-bottom:12px;}
.sidebar-card p{font-size:.88rem;color:var(--g600);margin-bottom:16px;}
/* FORMS */
.form-card{background:#fff;padding:40px;border-radius:24px;box-shadow:var(--sh-lg);}
.form-card h3{font-family:'Montserrat',sans-serif;font-weight:800;font-size:1.2rem;color:var(--g900);margin-bottom:22px;}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.fg{margin-bottom:14px;}
.fg label{display:block;font-size:.82rem;font-weight:600;color:var(--g700);margin-bottom:5px;}
.fg input,.fg select,.fg textarea{width:100%;padding:11px 15px;border:1.5px solid var(--g200);border-radius:10px;font-size:.88rem;font-family:'Inter',sans-serif;color:var(--g900);outline:none;transition:border-color .2s;background:#fff;}
.fg input:focus,.fg select:focus,.fg textarea:focus{border-color:var(--red);box-shadow:0 0 0 3px rgba(200,16,46,.07);}
.fg textarea{resize:none;height:88px;}
.btn-submit{width:100%;padding:15px;background:var(--red);color:#fff;border:none;border-radius:50px;font-family:'Montserrat',sans-serif;font-weight:800;font-size:.95rem;cursor:pointer;transition:all .2s;margin-top:6px;}
.btn-submit:hover{background:var(--red-dark);transform:translateY(-2px);}
/* RESPONSIVE */
@media(max-width:1024px){.grid-4{grid-template-columns:repeat(2,1fr);}.footer-grid{grid-template-columns:1fr 1fr;}}
@media(max-width:768px){nav{display:none;}.hamburger{display:block;}.grid-3{grid-template-columns:1fr;}.grid-2{grid-template-columns:1fr;}.article-grid{grid-template-columns:1fr;}.footer-grid{grid-template-columns:1fr;}.form-row{grid-template-columns:1fr;}.hero-stats{gap:20px;}.header-inner{padding:0 20px;}}
</style>`;

const HEAD_META = (title, desc) => `<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>${title}</title>
<meta name="description" content="${desc}"/>
<link rel="icon" href="/images/favicon.svg"/>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800;900&family=Inter:wght@400;500;600&display=swap" rel="stylesheet"/>
${CSS}`;

const NAV_LINKS = (active='') => `
<li><a href="/index.html" class="${active==='home'?'active':''}">Home</a></li>
<li><a href="/planos-empresariais.html" class="${active==='planes'?'active':''}">Planos Empresariais</a></li>
<li><a href="/pessoa-fisica.html" class="${active==='pf'?'active':''}">Pessoa Física</a></li>
<li><a href="/rede.html" class="${active==='rede'?'active':''}">Rede Credenciada</a></li>
<li><a href="/diferenciais.html" class="${active==='diff'?'active':''}">Diferenciais</a></li>
<li><a href="/como-contratar.html" class="${active==='how'?'active':''}">Como Contratar</a></li>
<li><a href="/faq.html" class="${active==='faq'?'active':''}">FAQ</a></li>
<li><a href="/cotacao.html" class="nav-cta">Cotação Online</a></li>`;

const HEADER = (active='') => `
<div class="top-promo">🚨 Promoção Bradesco Efetivo Plus | Condições Especiais para Empresas &nbsp;·&nbsp; <a href="https://wa.me/5511942658996">(11) 94265-8996</a></div>
<header>
  <div class="header-inner">
    <a href="/index.html" class="logo-wrap">
      <div class="logo-shield"><i class="fa-solid fa-shield-heart"></i></div>
      <div class="logo-info">
        <strong>Pereira e Ventura</strong>
        <span>Bradesco Saúde</span>
        <span class="logo-badge"><i class="fa-solid fa-certificate" style="margin-right:3px"></i>Representante Autorizada</span>
      </div>
    </a>
    <nav><ul>${NAV_LINKS(active)}</ul></nav>
    <button class="hamburger" onclick="document.querySelector('nav').classList.toggle('open')" aria-label="Menu">
      <i class="fa-solid fa-bars" style="font-size:1.3rem;color:var(--g700)"></i>
    </button>
  </div>
</header>
<style>@media(max-width:768px){nav.open{display:block!important;position:fixed;top:72px;left:0;right:0;background:#fff;padding:20px;border-top:1px solid var(--g200);box-shadow:var(--sh-lg);}nav.open ul{flex-direction:column;gap:4px;}}</style>`;

const FOOTER = `
<footer>
  <div class="container">
    <div class="footer-grid">
      <div>
        <div class="logo-wrap" style="margin-bottom:16px;">
          <div class="logo-shield" style="width:44px;height:44px;font-size:1.1rem;"><i class="fa-solid fa-shield-heart"></i></div>
          <div class="footer-logo">
            <strong>Pereira e Ventura</strong>
            <span>Bradesco Saúde</span>
            <div><span class="footer-badge"><i class="fa-solid fa-certificate" style="margin-right:3px"></i>Representante Autorizada</span></div>
          </div>
        </div>
        <p class="footer-desc">Somos uma corretora especializada em planos de saúde Bradesco, oferecendo as melhores soluções para empresas e pessoas físicas há mais de 10 anos no mercado.</p>
        <p style="font-size:.78rem;margin-top:12px;color:rgba(255,255,255,.3)"><i class="fa-regular fa-clock" style="margin-right:6px"></i>Seg - Sex: 8h às 18h</p>
      </div>
      <div class="footer-col">
        <h4>Links Rápidos</h4>
        <ul>
          <li><a href="/planos-empresariais.html">Planos Empresariais</a></li>
          <li><a href="/pessoa-fisica.html">Planos Pessoa Física</a></li>
          <li><a href="/rede.html">Rede Credenciada</a></li>
          <li><a href="/diferenciais.html">Diferenciais</a></li>
          <li><a href="/como-contratar.html">Como Contratar</a></li>
          <li><a href="/faq.html">Perguntas Frequentes</a></li>
          <li><a href="/cotacao.html">Cotação Online</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contato</h4>
        <div class="footer-contact-item"><i class="fa-brands fa-whatsapp"></i><div><a href="https://wa.me/5511942658996">(11) 94265-8996</a><br/><small>WhatsApp</small></div></div>
        <div class="footer-contact-item"><i class="fa-solid fa-envelope"></i><div><a href="mailto:comercial@pereiraeventura.com.br">comercial@pereiraeventura.com.br</a></div></div>
        <div class="footer-contact-item"><i class="fa-solid fa-location-dot"></i><div>Rio Grande do Sul, Brasil</div></div>
      </div>
      <div class="footer-col">
        <h4>Bradesco Saúde</h4>
        <ul>
          <li><a href="https://www.bradescosaude.com.br" target="_blank">Site Oficial <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:.65rem"></i></a></li>
          <li><a href="https://www.bradescosaude.com.br/site/rede/" target="_blank">Rede Credenciada</a></li>
          <li><a href="https://seguros.bradesco/saude/app" target="_blank">App Bradesco Saúde</a></li>
        </ul>
        <p style="font-size:.7rem;margin-top:16px;line-height:1.5;color:rgba(255,255,255,.25)">Bradesco Saúde S/A · CNPJ: 92.693.118/0001-60 · Reg. ANS</p>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Pereira e Ventura. Todos os direitos reservados.</span>
      <span>Este site é de propriedade de representante autorizada Bradesco Saúde. Informações de caráter informativo.</span>
    </div>
  </div>
</footer>
<a href="https://wa.me/5511942658996" target="_blank" class="wa-float" title="Fale no WhatsApp">
  <i class="fa-brands fa-whatsapp"></i>
</a>`;

const FORM_SCRIPT = `<script>
function submitForm(e){
  e.preventDefault();
  const get = id => (document.getElementById(id)||{}).value||'';
  const name=get('name'),phone=get('phone'),email=get('email'),company=get('company'),size=get('size'),msg=get('message');
  const text='Olá! Quero uma cotação de plano de saúde Bradesco Empresarial.%0A%0A'+
    '*Nome:* '+name+'%0A*WhatsApp:* '+phone+'%0A'+
    (email?'*E-mail:* '+email+'%0A':'')+(company?'*Empresa:* '+company+'%0A':'')+
    '*Vidas:* '+size+'%0A'+(msg?'*Obs:* '+msg:'');
  window.open('https://wa.me/5511942658996?text='+text,'_blank');
}
</script>`;

const FORM_HTML = `
<div class="form-card">
  <h3><i class="fa-solid fa-file-contract" style="color:var(--red);margin-right:8px"></i>Preencha e receba sua cotação</h3>
  <form onsubmit="submitForm(event)">
    <div class="form-row">
      <div class="fg"><label>Seu Nome *</label><input id="name" type="text" placeholder="João Silva" required/></div>
      <div class="fg"><label>WhatsApp *</label><input id="phone" type="tel" placeholder="(11) 9 9999-9999" required/></div>
    </div>
    <div class="fg"><label>E-mail</label><input id="email" type="email" placeholder="joao@empresa.com.br"/></div>
    <div class="form-row">
      <div class="fg"><label>Empresa</label><input id="company" type="text" placeholder="Nome da empresa"/></div>
      <div class="fg"><label>Nº de Vidas *</label>
        <select id="size" required><option value="">Selecione</option><option>3 a 10</option><option>11 a 30</option><option>31 a 99</option><option>100+</option></select>
      </div>
    </div>
    <div class="fg"><label>Observações</label><textarea id="message" placeholder="Plano atual, necessidades..."></textarea></div>
    <button type="submit" class="btn-submit"><i class="fa-brands fa-whatsapp" style="margin-right:8px"></i>Solicitar Cotação Gratuita</button>
  </form>
</div>
${FORM_SCRIPT}`;

module.exports = { HEAD_META, HEADER, FOOTER, FORM_HTML, FORM_SCRIPT, NAV_LINKS };
