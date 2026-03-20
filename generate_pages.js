// generate_pages.js - Rebuilds all pages as pure static HTML (no React)
const fs = require('fs');

// Shared header/footer HTML
const nav = `
<header>
  <div class="top-bar">📞 Porto Alegre/RS · Atendimento: (51) 9 4265-8996 · WhatsApp disponível!</div>
  <div class="header-main">
    <div class="logo">
      <div class="logo-icon">PV</div>
      <div class="logo-text">
        <strong>Pereira e Ventura</strong>
        <span>Especialistas Bradesco Saúde</span>
      </div>
    </div>
    <nav>
      <ul>
        <li><a href="/index.html">Home</a></li>
        <li><a href="/bradesco-saude-empresarial.html">Planos</a></li>
        <li><a href="/bradesco-saude.html">Bradesco Saúde</a></li>
        <li><a href="/rede.html">Rede</a></li>
        <li><a href="/blog.html">Blog</a></li>
        <li><a href="/index.html#cotacao" class="nav-cta">Cotação Grátis</a></li>
      </ul>
    </nav>
  </div>
</header>`;

const footer = `
<footer>
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="logo">
          <div class="logo-icon">PV</div>
          <div class="logo-text">
            <strong>Pereira e Ventura</strong>
            <span>Especialistas Bradesco Saúde</span>
          </div>
        </div>
        <p>Somos corretores especializados em planos de saúde Bradesco para empresas em Porto Alegre e Rio Grande do Sul há mais de 15 anos.</p>
      </div>
      <div class="footer-col">
        <h4>Navegação</h4>
        <ul>
          <li><a href="/index.html">Home</a></li>
          <li><a href="/bradesco-saude-empresarial.html">Planos Empresariais</a></li>
          <li><a href="/bradesco-saude.html">Bradesco Saúde</a></li>
          <li><a href="/rede.html">Rede Credenciada</a></li>
          <li><a href="/blog.html">Blog</a></li>
          <li><a href="/index.html#cotacao">Cotação</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contato</h4>
        <ul>
          <li><a href="https://wa.me/5551942658996">WhatsApp: (51) 9 4265-8996</a></li>
          <li><a href="mailto:contato@pereiravelentura.com.br">contato@pereiravelentura.com.br</a></li>
          <li><a href="#">Porto Alegre, RS</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2024 Pereira e Ventura. Todos os direitos reservados.</span>
      <span>Corretora de Seguros · SUSEP Reg.</span>
    </div>
  </div>
</footer>
<a href="https://wa.me/5551942658996" target="_blank" class="whatsapp-float" title="Fale no WhatsApp">💬</a>`;

// Shared CSS (from index.html)
const sharedCSS = fs.readFileSync('index.html', 'utf8').match(/<style>([\s\S]*?)<\/style>/)[1];

function makePage(title, description, content, extraCSS = '') {
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="icon" type="image/svg+xml" href="/images/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>${sharedCSS}${extraCSS}</style>
</head>
<body>
${nav}
${content}
${footer}
</body>
</html>`;
}

// ─── BLOG PAGE ───
const blogContent = `
<section style="padding:60px 0 100px; background:#f9fafb;">
  <div class="container">
    <div class="section-header" style="padding-top:40px">
      <div class="section-tag">Blog</div>
      <h1 class="section-title">Artigos sobre Planos de Saúde</h1>
      <p class="section-sub">Dicas e informações para você tomar a melhor decisão na hora de contratar um plano.</p>
    </div>
    <div class="blog-grid" style="margin-top:48px;">
      <div class="blog-card">
        <div class="blog-card-img">
          <img src="/images/blog-stock-efetivo-plus.png" alt="Bradesco Efetivo Plus" loading="lazy" />
        </div>
        <div class="blog-card-body">
          <span class="blog-tag">Novidades</span>
          <h2 style="font-family:Montserrat,sans-serif;font-size:1.1rem;font-weight:700;color:#111827;margin-bottom:10px;">Bradesco Efetivo Plus: Conheça o Novo Plano</h2>
          <p>Descubra todos os benefícios do Efetivo Plus, a nova categoria com preços promocionais.</p>
          <a href="/blog/bradesco-saude-efetivo-plus.html" class="blog-read-more">Ler Artigo →</a>
        </div>
      </div>
      <div class="blog-card">
        <div class="blog-card-img">
          <img src="/images/blog-stock-empresarial.png" alt="Plano de Saúde Empresarial" loading="lazy" />
        </div>
        <div class="blog-card-body">
          <span class="blog-tag">Guia</span>
          <h2 style="font-family:Montserrat,sans-serif;font-size:1.1rem;font-weight:700;color:#111827;margin-bottom:10px;">O Que é Plano de Saúde Empresarial?</h2>
          <p>Aprenda tudo sobre os planos coletivos e por que eles são mais vantajosos.</p>
          <a href="/blog/o-que-e-plano-de-saude-empresarial.html" class="blog-read-more">Ler Artigo →</a>
        </div>
      </div>
      <div class="blog-card">
        <div class="blog-card-img">
          <img src="/images/efetivo-plus-promo.jpg" alt="Como Contratar Bradesco Saúde" loading="lazy" />
        </div>
        <div class="blog-card-body">
          <span class="blog-tag">Tutorial</span>
          <h2 style="font-family:Montserrat,sans-serif;font-size:1.1rem;font-weight:700;color:#111827;margin-bottom:10px;">Como Contratar Bradesco Saúde Empresarial?</h2>
          <p>Passo a passo completo para contratar o melhor plano para sua empresa.</p>
          <a href="/blog/como-contratar-bradesco-saude-empresarial.html" class="blog-read-more">Ler Artigo →</a>
        </div>
      </div>
    </div>
  </div>
</section>`;

// ─── EMPRESARIAL PAGE ───
const empresarialContent = `
<section class="hero" style="min-height:55vh">
  <div class="hero-bg" style="background-image:url('/images/business-team-health.png')"></div>
  <div class="hero-content">
    <div class="hero-badge">🏢 Plano de Saúde Empresarial</div>
    <h1>Bradesco Saúde<br/><span>para sua Empresa</span></h1>
    <p>Planos para grupos de 3 a 199 vidas com condições especiais e suporte dedicado.</p>
    <div class="hero-actions">
      <a href="/index.html#cotacao" class="btn btn-white">Solicitar Cotação Grátis →</a>
    </div>
  </div>
</section>
<section class="features">
  <div class="container">
    <div class="section-header">
      <div class="section-tag">Por que escolher</div>
      <h2 class="section-title">Bradesco Saúde Empresarial</h2>
      <p class="section-sub">Uma das maiores redes de saúde do Brasil para proteger seus colaboradores.</p>
    </div>
    <div class="features-grid">
      <div class="feature-card"><div class="feature-icon">👥</div><h3>3 a 199 Vidas</h3><p>Planos para empresas de todos os portes, desde pequenos negócios até grandes corporações.</p></div>
      <div class="feature-card"><div class="feature-icon">🏥</div><h3>Hospitais Top</h3><p>Acesso aos melhores hospitais de Porto Alegre e de todo o Brasil.</p></div>
      <div class="feature-card"><div class="feature-icon">🦷</div><h3>Odontológico Incluso</h3><p>Adicione cobertura odontológica para sua equipe com condições especiais.</p></div>
      <div class="feature-card"><div class="feature-icon">💊</div><h3>Farmácias Conveniadas</h3><p>Desconto em medicamentos em toda a rede parceira Bradesco.</p></div>
      <div class="feature-card"><div class="feature-icon">📱</div><h3>App Bradesco Saúde</h3><p>Seus colaboradores gerenciam o plano e agendam consultas pelo aplicativo.</p></div>
      <div class="feature-card"><div class="feature-icon">💰</div><h3>Custo Competitivo</h3><p>Melhores preços do mercado com cobertura ampliada e rede credenciada.</p></div>
    </div>
    <div style="text-align:center;margin-top:48px;">
      <a href="/index.html#cotacao" class="btn btn-red">Solicitar Cotação Agora →</a>
    </div>
  </div>
</section>`;

// ─── BRADESCO SAUDE PAGE ───
const bradescosaudeContent = `
<section class="hero" style="min-height:55vh">
  <div class="hero-bg"></div>
  <div class="hero-content">
    <div class="hero-badge">🏆 Bradesco Saúde</div>
    <h1>Conheça a<br/><span>Bradesco Saúde</span></h1>
    <p>Uma das maiores operadoras de planos de saúde do Brasil com a rede mais ampla do país.</p>
    <div class="hero-actions">
      <a href="/index.html#cotacao" class="btn btn-white">Solicitar Cotação →</a>
    </div>
  </div>
</section>
<section class="features">
  <div class="container">
    <div class="section-header">
      <div class="section-tag">A Operadora</div>
      <h2 class="section-title">Por que Bradesco Saúde?</h2>
      <p class="section-sub">Mais de 60 anos de excelência em saúde no Brasil.</p>
    </div>
    <div class="features-grid">
      <div class="feature-card"><div class="feature-icon">🌎</div><h3>Presença Nacional</h3><p>Rede credenciada em todos os estados brasileiros com milhares de prestadores.</p></div>
      <div class="feature-card"><div class="feature-icon">⭐</div><h3>Top Qualidade ANS</h3><p>Classificação máxima de qualidade pela Agência Nacional de Saúde Suplementar.</p></div>
      <div class="feature-card"><div class="feature-icon">🔒</div><h3>Solidez Financeira</h3><p>Parte do Grupo Bradesco, uma das maiores instituições financeiras do Brasil.</p></div>
      <div class="feature-card"><div class="feature-icon">📋</div><h3>Cobertura Completa</h3><p>Cobertura de todas as especialidades médicas com procedimentos de alta complexidade.</p></div>
    </div>
  </div>
</section>`;

// ─── REDE PAGE ───
const redeContent = `
<section style="padding:80px 0; background:#f9fafb;">
  <div class="container">
    <div class="section-header" style="padding-top:40px">
      <div class="section-tag">Rede Credenciada</div>
      <h1 class="section-title">Encontre Prestadores<br/>na sua Região</h1>
      <p class="section-sub">Acesse a maior rede de saúde do Brasil diretamente pelo site da Bradesco Saúde.</p>
    </div>
    <div style="text-align:center;margin-top:48px;">
      <div class="feature-card" style="max-width:600px;margin:0 auto;padding:48px;">
        <div class="feature-icon" style="margin:0 auto 24px;">🔍</div>
        <h2 style="font-family:Montserrat,sans-serif;font-size:1.5rem;font-weight:800;color:#111827;margin-bottom:16px;">Buscar Rede Credenciada</h2>
        <p style="color:#4b5563;margin-bottom:32px;">Para consultar hospitais, clínicas e laboratórios na sua cidade, acesse o portal oficial da Bradesco Saúde.</p>
        <a href="https://www.bradescosaude.com.br/site/rede/" target="_blank" class="btn btn-red" style="display:inline-flex;">Acessar Portal Bradesco →</a>
      </div>
      <div class="features-grid" style="margin-top:64px;">
        <div class="feature-card"><div class="feature-icon">🏥</div><h3>+30.000 Prestadores</h3><p>Hospitais, clínicas, laboratórios e médicos em todo o Brasil.</p></div>
        <div class="feature-card"><div class="feature-icon">🦷</div><h3>Dentistas</h3><p>Rede odontológica ampla para cuidar do sorriso dos seus colaboradores.</p></div>
        <div class="feature-card"><div class="feature-icon">🔬</div><h3>Laboratórios</h3><p>Exames laboratoriais em laboratórios de referência nacional.</p></div>
      </div>
    </div>
  </div>
</section>`;

// ─── SOBRE PAGE ───
const sobreContent = `
<section style="padding:80px 0; background:#f9fafb;">
  <div class="container">
    <div style="padding-top:40px;max-width:760px;margin:0 auto;">
      <div class="section-tag">Sobre Nós</div>
      <h1 class="section-title" style="text-align:left;margin-top:12px;">Pereira e Ventura<br/>Especialistas em Bradesco Saúde</h1>
      <p style="font-size:1.1rem;color:#4b5563;line-height:1.8;margin-bottom:24px;">Há mais de 15 anos atuamos como corretores especializados em planos de saúde Bradesco, atendendo empresas de todos os portes em Porto Alegre e em todo o Rio Grande do Sul.</p>
      <p style="color:#4b5563;line-height:1.8;margin-bottom:24px;">Nossa missão é simplificar a jornada de contratação de planos de saúde, oferecendo assessoria gratuita, personalizada e transparente para cada empresa.</p>
      <div class="features-grid" style="margin-top:48px;">
        <div class="feature-card"><div class="feature-icon">🏆</div><h3>+15 Anos</h3><p>Experiência exclusiva no mercado de planos de saúde empresariais.</p></div>
        <div class="feature-card"><div class="feature-icon">🤝</div><h3>+500 Empresas</h3><p>Clientes satisfeitos em toda a região Sul do Brasil.</p></div>
        <div class="feature-card"><div class="feature-icon">❤️</div><h3>+5.000 Vidas</h3><p>Colaboradores protegidos pelos nossos planos Bradesco.</p></div>
      </div>
      <div style="text-align:center;margin-top:48px;">
        <a href="/index.html#cotacao" class="btn btn-red">Fale com Especialista →</a>
      </div>
    </div>
  </div>
</section>`;

// ─── COTACAO PAGE ───
const cotacaoContent = `
<section style="padding:80px 0; background:#f9fafb;">
  <div class="container">
    <div class="cta-inner" style="padding-top:40px;">
      <div class="cta-text">
        <div class="section-tag">Cotação Gratuita</div>
        <h1 class="section-title" style="text-align:left">Solicite seu<br/>Plano Agora</h1>
        <p>Nossa equipe responde em até 24h com a melhor opção para sua empresa.</p>
        <div class="trust-items">
          <div class="trust-item"><span>✓</span> Sem custo</div>
          <div class="trust-item"><span>✓</span> Sem burocracia</div>
          <div class="trust-item"><span>✓</span> Resposta em 24h</div>
          <div class="trust-item"><span>✓</span> Especialistas Oficiais</div>
        </div>
      </div>
      <div class="quote-form">
        <div class="form-card">
          <h3>📋 Preencha e receba sua cotação</h3>
          <form id="quoteForm" onsubmit="submitForm(event)">
            <div class="form-row">
              <div class="form-group"><label>Seu Nome *</label><input type="text" id="name" placeholder="João Silva" required /></div>
              <div class="form-group"><label>WhatsApp *</label><input type="tel" id="phone" placeholder="(51) 9 9999-9999" required /></div>
            </div>
            <div class="form-group"><label>E-mail</label><input type="email" id="email" placeholder="joao@empresa.com.br" /></div>
            <div class="form-row">
              <div class="form-group"><label>Empresa</label><input type="text" id="company" placeholder="Nome da empresa" /></div>
              <div class="form-group"><label>Nº de Vidas *</label><select id="size" required><option value="">Selecione</option><option>3 a 10</option><option>11 a 30</option><option>31 a 99</option><option>100+</option></select></div>
            </div>
            <div class="form-group"><label>Observações</label><textarea id="message" placeholder="Plano atual, necessidades..."></textarea></div>
            <button type="submit" class="btn-submit">🚀 Solicitar Cotação Gratuita</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</section>
<script>
function submitForm(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const email = document.getElementById('email').value;
  const company = document.getElementById('company').value;
  const size = document.getElementById('size').value;
  const message = document.getElementById('message').value;
  const text = 'Olá! Gostaria de uma cotação de plano de saúde Bradesco Empresarial.%0A%0A*Nome:* ' + name + '%0A*WhatsApp:* ' + phone + '%0A' + (email ? '*E-mail:* ' + email + '%0A' : '') + (company ? '*Empresa:* ' + company + '%0A' : '') + '*Número de Vidas:* ' + size + '%0A' + (message ? '*Obs:* ' + message : '');
  window.open('https://wa.me/5551942658996?text=' + text, '_blank');
}
</script>`;

// Generate all pages
const pages = [
  { file: 'blog.html', title: 'Blog | Artigos sobre Planos de Saúde - Pereira e Ventura', desc: 'Artigos e guias sobre planos de saúde Bradesco para empresas em Porto Alegre e RS.', content: blogContent },
  { file: 'bradesco-saude-empresarial.html', title: 'Bradesco Saúde Empresarial | Pereira e Ventura', desc: 'Planos de saúde Bradesco para empresas de 3 a 199 vidas. Solicite cotação.', content: empresarialContent },
  { file: 'bradesco-saude.html', title: 'Bradesco Saúde | Pereira e Ventura', desc: 'Conheça a Bradesco Saúde - uma das maiores operadoras do Brasil.', content: bradescosaudeContent },
  { file: 'rede.html', title: 'Rede Credenciada Bradesco Saúde | Pereira e Ventura', desc: 'Encontre hospitais, clínicas e laboratórios na rede credenciada Bradesco.', content: redeContent },
  { file: 'sobre.html', title: 'Sobre Nós | Pereira e Ventura - Especialistas Bradesco Saúde', desc: 'Conheça nossa história e por que somos referência em planos Bradesco no RS.', content: sobreContent },
  { file: 'cotacao.html', title: 'Cotação Gratuita | Pereira e Ventura Bradesco Saúde', desc: 'Solicite sua cotação de plano de saúde Bradesco empresarial sem compromisso.', content: cotacaoContent },
];

pages.forEach(({ file, title, desc, content }) => {
  fs.writeFileSync(file, makePage(title, desc, content));
  console.log(`✅ Generated: ${file}`);
});

console.log('\n🎉 All pages rebuilt as pure static HTML!');
