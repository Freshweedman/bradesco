// build-site.js – generates all static HTML pages
const fs = require('fs');
const { HEAD_META, HEADER, FOOTER, FORM_HTML, FORM_SCRIPT } = require('./shared');

const PAGE = (title, desc, active, body) => `<!doctype html>
<html lang="pt-BR">
<head>${HEAD_META(title, desc)}</head>
<body>
${HEADER(active)}
${body}
${FOOTER}
</body>
</html>`;

// ─── INDEX ──────────────────────────────────────────────────
const indexBody = `
<section class="hero">
  <div class="hero-bg" style="background-image:url('/images/hero-family-health.png')"></div>
  <div class="hero-content">
    <div class="hero-badge"><i class="fa-solid fa-certificate"></i> Representante Autorizada Bradesco Saúde</div>
    <h1>Plano de Saúde<br/>Bradesco para<br/><em>sua empresa</em></h1>
    <p>Líder no mercado de saúde suplementar. Planos empresariais e por adesão com a melhor rede credenciada do Brasil.</p>
    <div class="hero-actions">
      <a href="/cotacao.html" class="btn btn-white"><i class="fa-solid fa-file-lines"></i> Solicitar Cotação</a>
      <a href="/planos-empresariais.html" class="btn btn-outline"><i class="fa-solid fa-list-check"></i> Conhecer Planos</a>
    </div>
    <div class="hero-stats">
      <div class="stat-item"><span class="stat-num">Desde 1984</span><span class="stat-label">No mercado de saúde</span></div>
      <div class="stat-item"><span class="stat-num">4M+</span><span class="stat-label">Beneficiários</span></div>
      <div class="stat-item"><span class="stat-num">30K+</span><span class="stat-label">Prestadores credenciados</span></div>
      <div class="stat-item"><span class="stat-num">24h</span><span class="stat-label">Telemedicina</span></div>
    </div>
  </div>
</section>

<!-- EFETIVO PLUS DESTAQUE -->
<section style="background:linear-gradient(135deg,var(--red-dark),var(--red));padding:96px 0;overflow:hidden;position:relative;">
  <div style="position:absolute;top:-80px;right:-80px;width:400px;height:400px;background:rgba(255,255,255,.04);border-radius:50%;"></div>
  <div class="container">
    <div class="grid-2" style="align-items:center;gap:60px;">
      <div>
        <span class="tag tag-white"><i class="fa-solid fa-star" style="margin-right:5px"></i>Destaque</span>
        <h2 style="font-family:Montserrat,sans-serif;font-size:clamp(2rem,4vw,3rem);font-weight:900;color:#fff;line-height:1.1;margin-bottom:16px;">Bradesco Efetivo Plus</h2>
        <p style="color:rgba(255,255,255,.85);font-size:1.1rem;margin-bottom:28px;max-width:480px;">Nova categoria com preços promocionais e acesso a hospitais premium. Cobertura nacional, telemedicina 24h, psicologia online e muito mais.</p>
        <ul style="list-style:none;margin-bottom:32px;">
          <li style="display:flex;align-items:center;gap:10px;color:rgba(255,255,255,.9);margin-bottom:10px;"><i class="fa-solid fa-circle-check" style="color:#ffb3be"></i>Cobertura Nacional</li>
          <li style="display:flex;align-items:center;gap:10px;color:rgba(255,255,255,.9);margin-bottom:10px;"><i class="fa-solid fa-circle-check" style="color:#ffb3be"></i>Telemedicina 24h</li>
          <li style="display:flex;align-items:center;gap:10px;color:rgba(255,255,255,.9);margin-bottom:10px;"><i class="fa-solid fa-circle-check" style="color:#ffb3be"></i>Psicologia Online</li>
          <li style="display:flex;align-items:center;gap:10px;color:rgba(255,255,255,.9);margin-bottom:10px;"><i class="fa-solid fa-circle-check" style="color:#ffb3be"></i>Programa Meu Doutor</li>
        </ul>
        <a href="/cotacao.html" class="btn btn-white"><i class="fa-solid fa-tag"></i> Consulte Condições Especiais</a>
      </div>
      <div>
        <img src="/images/hospital-premium.png" alt="Bradesco Efetivo Plus" style="border-radius:20px;box-shadow:0 30px 80px rgba(0,0,0,.35);width:100%;" loading="lazy"/>
      </div>
    </div>
  </div>
</section>

<!-- SOBRE -->
<section>
  <div class="container">
    <div class="grid-2" style="align-items:center;gap:60px;">
      <div>
        <img src="/images/doctor-consultation.png" alt="Bradesco Saúde" style="border-radius:20px;box-shadow:var(--sh-lg);width:100%;" loading="lazy"/>
      </div>
      <div>
        <span class="tag tag-red">Sobre a Bradesco Saúde</span>
        <h2 style="font-family:Montserrat,sans-serif;font-size:clamp(1.7rem,3vw,2.4rem);font-weight:800;color:var(--g900);margin-bottom:16px;line-height:1.2;">Líder em Saúde Suplementar <em style="font-style:normal;color:var(--red)">desde 1984</em></h2>
        <p style="color:var(--g600);line-height:1.8;margin-bottom:16px;">A Bradesco Saúde atua no setor de saúde suplementar há mais de 40 anos, oferecendo planos feitos sob medida para as necessidades de cada negócio.</p>
        <p style="color:var(--g600);line-height:1.8;margin-bottom:28px;">Sinônimo de qualidade, credibilidade, solidez e segurança, a Bradesco Saúde está presente em todo o território nacional.</p>
        <div style="display:flex;gap:40px;flex-wrap:wrap;">
          <div><span style="font-family:Montserrat,sans-serif;font-size:2rem;font-weight:900;color:var(--red);display:block;">4M+</span><span style="font-size:.85rem;color:var(--g600);">Beneficiários</span></div>
          <div><span style="font-family:Montserrat,sans-serif;font-size:2rem;font-weight:900;color:var(--red);display:block;">40+</span><span style="font-size:.85rem;color:var(--g600);">Anos de Mercado</span></div>
          <div><span style="font-family:Montserrat,sans-serif;font-size:2rem;font-weight:900;color:var(--red);display:block;">30K+</span><span style="font-size:.85rem;color:var(--g600);">Credenciados</span></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- PLANOS -->
<section class="bg-light">
  <div class="container">
    <div class="section-hd">
      <span class="tag tag-red">Nossos Planos</span>
      <h2 class="section-title">Soluções para Empresas e Pessoas Físicas</h2>
      <p class="section-sub">Planos empresariais para grupos de 3 a 199 vidas e planos por adesão para pessoa física.</p>
    </div>
    <div class="grid-2">
      <div class="card">
        <img src="/images/business-team-health.png" alt="Planos Empresariais" style="border-radius:14px;height:200px;object-fit:cover;width:100%;margin-bottom:24px;" loading="lazy"/>
        <span class="tag tag-red">Planos Empresariais</span>
        <h3 style="font-family:Montserrat,sans-serif;font-weight:800;font-size:1.3rem;color:var(--g900);margin-bottom:10px;">SPG — 3 a 199 vidas</h3>
        <p style="color:var(--g600);margin-bottom:20px;">Planos para empresas com CNPJ ou MEI. Ideal para micro, pequenas e médias empresas que valorizam a qualidade de vida dos colaboradores.</p>
        <ul style="margin-bottom:24px;">
          <li style="display:flex;align-items:center;gap:8px;color:var(--g600);font-size:.88rem;margin-bottom:7px;"><i class="fa-solid fa-check" style="color:var(--red)"></i>Efetivo Plus, Efetivo, Flex, Ideal</li>
          <li style="display:flex;align-items:center;gap:8px;color:var(--g600);font-size:.88rem;margin-bottom:7px;"><i class="fa-solid fa-check" style="color:var(--red)"></i>Nacional, Nacional Plus, Premium</li>
          <li style="display:flex;align-items:center;gap:8px;color:var(--g600);font-size:.88rem;margin-bottom:7px;"><i class="fa-solid fa-check" style="color:var(--red)"></i>Opções regionais: Rio+, SP+, Goiás</li>
        </ul>
        <a href="/planos-empresariais.html" class="btn btn-red" style="font-size:.85rem;padding:12px 24px;"><i class="fa-solid fa-building"></i> Ver Planos Empresariais</a>
      </div>
      <div class="card">
        <img src="/images/hero-family-health.png" alt="Pessoa Física" style="border-radius:14px;height:200px;object-fit:cover;width:100%;margin-bottom:24px;" loading="lazy"/>
        <span class="tag tag-red">Pessoa Física</span>
        <h3 style="font-family:Montserrat,sans-serif;font-weight:800;font-size:1.3rem;color:var(--g900);margin-bottom:10px;">Coletivo por Adesão</h3>
        <p style="color:var(--g600);margin-bottom:20px;">Você é pessoa física e quer um plano Bradesco Saúde? Temos soluções via associações e sindicatos com valores diferenciados.</p>
        <ul style="margin-bottom:24px;">
          <li style="display:flex;align-items:center;gap:8px;color:var(--g600);font-size:.88rem;margin-bottom:7px;"><i class="fa-solid fa-check" style="color:var(--red)"></i>Planos individuais e familiares</li>
          <li style="display:flex;align-items:center;gap:8px;color:var(--g600);font-size:.88rem;margin-bottom:7px;"><i class="fa-solid fa-check" style="color:var(--red)"></i>Através de entidades de classe</li>
          <li style="display:flex;align-items:center;gap:8px;color:var(--g600);font-size:.88rem;margin-bottom:7px;"><i class="fa-solid fa-check" style="color:var(--red)"></i>Valores diferenciados</li>
        </ul>
        <a href="/pessoa-fisica.html" class="btn btn-ghost" style="font-size:.85rem;padding:12px 24px;"><i class="fa-solid fa-user"></i> Ver Planos Pessoa Física</a>
      </div>
    </div>
  </div>
</section>

<!-- DIFERENCIAIS -->
<section>
  <div class="container">
    <div class="section-hd">
      <span class="tag tag-red">Diferenciais</span>
      <h2 class="section-title">Por que escolher a Bradesco Saúde?</h2>
      <p class="section-sub">Benefícios exclusivos que fazem a diferença no seu dia a dia.</p>
    </div>
    <div class="grid-4">
      <div class="card" style="text-align:center;">
        <div class="icon-box" style="margin:0 auto 18px;"><i class="fa-solid fa-video"></i></div>
        <h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:.95rem;color:var(--g900);margin-bottom:8px;">Telemedicina 24h</h3>
        <p style="font-size:.85rem;color:var(--g600);">Atendimento médico por app a qualquer hora do dia ou da noite.</p>
      </div>
      <div class="card" style="text-align:center;">
        <div class="icon-box" style="margin:0 auto 18px;"><i class="fa-solid fa-user-doctor"></i></div>
        <h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:.95rem;color:var(--g900);margin-bottom:8px;">Programa Meu Doutor</h3>
        <p style="font-size:.85rem;color:var(--g600);">Médicos selecionados com agendamento online e menor tempo de espera.</p>
      </div>
      <div class="card" style="text-align:center;">
        <div class="icon-box" style="margin:0 auto 18px;"><i class="fa-solid fa-brain"></i></div>
        <h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:.95rem;color:var(--g900);margin-bottom:8px;">Psicologia Online</h3>
        <p style="font-size:.85rem;color:var(--g600);">Acesso facilitado a psicólogos pelos canais digitais da Bradesco.</p>
      </div>
      <div class="card" style="text-align:center;">
        <div class="icon-box" style="margin:0 auto 18px;"><i class="fa-solid fa-mobile-screen"></i></div>
        <h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:.95rem;color:var(--g900);margin-bottom:8px;">App Bradesco Saúde</h3>
        <p style="font-size:.85rem;color:var(--g600);">Carteirinha digital, agendamentos e autorizações na palma da mão.</p>
      </div>
    </div>
    <div style="text-align:center;margin-top:40px;"><a href="/diferenciais.html" class="btn btn-ghost"><i class="fa-solid fa-arrow-right"></i> Ver Todos os Diferenciais</a></div>
  </div>
</section>

<!-- REDE -->
<section class="bg-light">
  <div class="container">
    <div class="section-hd">
      <span class="tag tag-red">Rede Credenciada</span>
      <h2 class="section-title">Os Melhores Hospitais do Brasil</h2>
      <p class="section-sub">A Bradesco Saúde possui uma das maiores e mais qualificadas redes credenciadas do país.</p>
    </div>
    <div class="grid-2" style="align-items:start;">
      <div class="card">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
          <div class="icon-box" style="margin:0;width:42px;height:42px;border-radius:10px;"><i class="fa-solid fa-hospital" style="font-size:1rem;"></i></div>
          <h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:1.05rem;color:var(--g900);">Porto Alegre</h3>
        </div>
        <p style="color:var(--g600);font-size:.9rem;line-height:1.7;">Hospital Moinhos de Vento, Hospital Mãe de Deus, Hospital São Lucas da PUCRS, Santa Casa de Misericórdia, Instituto de Cardiologia e mais.</p>
      </div>
      <div class="card">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
          <div class="icon-box" style="margin:0;width:42px;height:42px;border-radius:10px;"><i class="fa-solid fa-map-pin" style="font-size:1rem;"></i></div>
          <h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:1.05rem;color:var(--g900);">Interior do RS</h3>
        </div>
        <p style="color:var(--g600);font-size:.9rem;line-height:1.7;">Hospital Pompeia (Caxias do Sul), Hospital São Vicente de Paulo (Passo Fundo), Hospital Regina (Novo Hamburgo) e dezenas de outros.</p>
      </div>
    </div>
    <div style="text-align:center;margin-top:36px;"><a href="/rede.html" class="btn btn-red"><i class="fa-solid fa-map-location-dot"></i> Ver Rede Completa</a></div>
  </div>
</section>

<!-- CTA / COTAÇÃO -->
<section style="background:linear-gradient(135deg,#1a0005,var(--red-dark) 60%,var(--red));padding:96px 0;">
  <div class="container">
    <div class="grid-2" style="align-items:start;gap:64px;">
      <div>
        <span class="tag tag-white"><i class="fa-solid fa-tag" style="margin-right:5px"></i>Cotação Gratuita</span>
        <h2 style="font-family:Montserrat,sans-serif;font-size:clamp(1.8rem,3vw,2.6rem);font-weight:900;color:#fff;margin-bottom:16px;line-height:1.2;">Solicite sua proposta agora</h2>
        <p style="color:rgba(255,255,255,.82);margin-bottom:32px;">Nossa equipe responde em até 24h com a melhor opção para sua empresa. Sem compromisso.</p>
        <div style="display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;align-items:center;gap:12px;color:#fff;font-size:.9rem;"><i class="fa-solid fa-circle-check" style="color:#ffb3be"></i><span>Sem custo e sem burocracia</span></div>
          <div style="display:flex;align-items:center;gap:12px;color:#fff;font-size:.9rem;"><i class="fa-solid fa-circle-check" style="color:#ffb3be"></i><span>Resposta garantida em 24h</span></div>
          <div style="display:flex;align-items:center;gap:12px;color:#fff;font-size:.9rem;"><i class="fa-solid fa-circle-check" style="color:#ffb3be"></i><span>Representante autorizada Bradesco</span></div>
          <div style="display:flex;align-items:center;gap:12px;color:#fff;font-size:.9rem;"><i class="fa-solid fa-circle-check" style="color:#ffb3be"></i><span>Atendimento pelo WhatsApp</span></div>
        </div>
        <div style="margin-top:32px;">
          <a href="https://wa.me/5511942658996" target="_blank" class="btn btn-white"><i class="fa-brands fa-whatsapp"></i> Fale agora no WhatsApp</a>
        </div>
      </div>
      <div>${FORM_HTML}</div>
    </div>
  </div>
</section>`;

// ─── WRITE INDEX ─────────────────────────────────────────────
fs.writeFileSync('index.html', PAGE(
  'Pereira e Ventura | Representante Autorizada Bradesco Saúde',
  'Representante autorizada Bradesco Saúde. Planos empresariais e por adesão para empresas de 3 a 199 vidas em Porto Alegre e RS.',
  'home', indexBody
));
console.log('✅ index.html');

// ─── PLANOS EMPRESARIAIS ──────────────────────────────────────
const PLAN_CARD = (name, desc, acom, reimb, abr, benefits, highlight=false) => `
<div class="card" style="${highlight?'border-color:var(--red);border-width:2px;':''}">
  ${highlight?'<span class="tag tag-red" style="margin-bottom:14px;"><i class="fa-solid fa-star" style="margin-right:4px"></i>Mais Vendido</span>':''}
  <h3 style="font-family:Montserrat,sans-serif;font-weight:800;font-size:1.1rem;color:var(--g900);margin-bottom:6px;">${name}</h3>
  <p style="font-size:.85rem;color:var(--g600);margin-bottom:18px;">${desc}</p>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:18px;">
    <div style="text-align:center;background:var(--g50);padding:10px 6px;border-radius:10px;"><div style="font-size:.65rem;color:var(--g500);font-weight:600;text-transform:uppercase;margin-bottom:3px;">Acomodação</div><div style="font-size:.8rem;font-weight:700;color:var(--g900);">${acom}</div></div>
    <div style="text-align:center;background:var(--g50);padding:10px 6px;border-radius:10px;"><div style="font-size:.65rem;color:var(--g500);font-weight:600;text-transform:uppercase;margin-bottom:3px;">Reembolso</div><div style="font-size:.8rem;font-weight:700;color:var(--g900);">${reimb}</div></div>
    <div style="text-align:center;background:var(--g50);padding:10px 6px;border-radius:10px;"><div style="font-size:.65rem;color:var(--g500);font-weight:600;text-transform:uppercase;margin-bottom:3px;">Abrangência</div><div style="font-size:.8rem;font-weight:700;color:var(--g900);">${abr}</div></div>
  </div>
  <p style="font-size:.78rem;font-weight:700;color:var(--g700);margin-bottom:10px;">Principais benefícios:</p>
  <ul style="margin-bottom:22px;">${benefits.map(b=>`<li style="display:flex;align-items:center;gap:8px;color:var(--g600);font-size:.85rem;margin-bottom:7px;"><i class="fa-solid fa-check" style="color:var(--red);font-size:.7rem"></i>${b}</li>`).join('')}</ul>
  <a href="/cotacao.html" class="btn ${highlight?'btn-red':'btn-ghost'}" style="font-size:.82rem;padding:11px 22px;width:100%;justify-content:center;"><i class="fa-solid fa-file-contract"></i> Solicitar Cotação</a>
</div>`;

const planosBody = `
<section class="page-hero">
  <div class="container">
    <span class="tag tag-white"><i class="fa-solid fa-building" style="margin-right:5px"></i>Para Empresas</span>
    <h1>Planos Bradesco Saúde para Empresas</h1>
    <p>Soluções completas para empresas de 3 a 199 colaboradores. Planos com CNPJ ou MEI, com cobertura nacional e rede credenciada de excelência.</p>
    <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;margin-top:24px;">
      <span style="background:rgba(255,255,255,.15);color:#fff;padding:8px 18px;border-radius:50px;font-size:.82rem;font-weight:600;"><i class="fa-solid fa-users" style="margin-right:6px"></i>SPG 3 a 199 vidas</span>
      <span style="background:rgba(255,255,255,.15);color:#fff;padding:8px 18px;border-radius:50px;font-size:.82rem;font-weight:600;"><i class="fa-solid fa-id-card" style="margin-right:6px"></i>CNPJ ou MEI</span>
      <span style="background:rgba(255,255,255,.15);color:#fff;padding:8px 18px;border-radius:50px;font-size:.82rem;font-weight:600;"><i class="fa-solid fa-earth-americas" style="margin-right:6px"></i>Cobertura Nacional</span>
    </div>
  </div>
</section>

<!-- EFETIVO PLUS DESTAQUE -->
<section style="background:linear-gradient(135deg,var(--red-dark),var(--red));padding:80px 0;">
  <div class="container">
    <div class="grid-2" style="align-items:center;gap:48px;">
      <div>
        <span class="tag tag-white"><i class="fa-solid fa-star" style="margin-right:5px"></i>Destaque</span>
        <h2 style="font-family:Montserrat,sans-serif;font-size:clamp(1.8rem,3vw,2.6rem);font-weight:900;color:#fff;margin-bottom:14px;line-height:1.1;">Bradesco Efetivo Plus</h2>
        <p style="color:rgba(255,255,255,.85);font-size:1rem;margin-bottom:24px;max-width:480px;">A nova categoria de planos Bradesco Saúde com preços promocionais e possibilidade de atendimento em hospitais premium. Ideal para empresas que buscam o melhor custo-benefício.</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:28px;">
          ${['Cobertura nacional completa','Telemedicina 24 horas','Psicologia online','Programa Meu Doutor','Clínicas Meu Doutor Novamed','Clube+Saúde com descontos'].map(b=>`<div style="display:flex;align-items:center;gap:8px;color:rgba(255,255,255,.9);font-size:.85rem;"><i class="fa-solid fa-circle-check" style="color:#ffb3be"></i>${b}</div>`).join('')}
        </div>
        <a href="/cotacao.html" class="btn btn-white"><i class="fa-solid fa-tag"></i> Solicitar Cotação Efetivo Plus</a>
      </div>
      <div>
        <img src="/images/hospital-premium.png" alt="Bradesco Efetivo Plus" style="border-radius:18px;box-shadow:0 20px 60px rgba(0,0,0,.3);width:100%;" loading="lazy"/>
      </div>
    </div>
  </div>
</section>

<!-- TODOS OS PLANOS -->
<section>
  <div class="container">
    <div class="section-hd">
      <span class="tag tag-red">Todos os Planos</span>
      <h2 class="section-title">Escolha o Plano Ideal para sua Empresa</h2>
      <p class="section-sub">Compare os planos e encontre a melhor opção.</p>
    </div>
    <div class="grid-3">
      ${PLAN_CARD('Efetivo Plus','Nova categoria com preços promocionais e acesso a hospitais premium','Enf. e Quarto','Até 1x','Nacional',['Cobertura nacional completa','Telemedicina 24 horas','Psicologia online','Programa Meu Doutor'],true)}
      ${PLAN_CARD('Efetivo','Plano econômico com cobertura nacional e rede qualificada','Enf. e Quarto','Até 1x','Nacional',['Cobertura nacional','Telemedicina 24h','Rede credenciada ampla','App Bradesco Saúde'])}
      ${PLAN_CARD('Flex','Flexibilidade com opções de reembolso para atendimento fora da rede','Enf. e Quarto','Até 1x','Nacional',['Cobertura nacional','Reembolso específico','Telemedicina 24h','Rede credenciada ampla'])}
      ${PLAN_CARD('Ideal','Equilíbrio entre custo e benefício com rede de qualidade','Enf. e Quarto','Até 1x','Nacional',['Cobertura nacional','Rede credenciada premium','Telemedicina 24h','Programa Meu Doutor'])}
      ${PLAN_CARD('Nacional','Ampla cobertura com múltiplos de reembolso diferenciados','Enf. e Quarto','Até 3x','Nacional',['Cobertura nacional completa','Reembolso até 3x','Hospitais de referência','Telemedicina 24h'])}
      ${PLAN_CARD('Nacional Plus','Acesso aos melhores hospitais com alto padrão de reembolso','Quarto','Até 8x','Nacional',['Hospitais Einstein, Sírio-Libanês','Reembolso até 8x','Concierge Bradesco Saúde','Seguro Viagem incluído'])}
    </div>
    <div style="margin-top:28px;">
      <div class="card">
        <h3 style="font-family:Montserrat,sans-serif;font-weight:800;font-size:1.1rem;color:var(--g900);margin-bottom:6px;">Premium</h3>
        <p style="font-size:.85rem;color:var(--g600);margin-bottom:18px;">O mais completo plano Bradesco Saúde com máximo reembolso</p>
        <div style="display:flex;gap:24px;flex-wrap:wrap;margin-bottom:18px;">
          <span style="font-size:.85rem;color:var(--g600);"><strong style="color:var(--g900);">Acomodação:</strong> Quarto</span>
          <span style="font-size:.85rem;color:var(--g600);"><strong style="color:var(--g900);">Reembolso:</strong> Até 10x</span>
          <span style="font-size:.85rem;color:var(--g600);"><strong style="color:var(--g900);">Abrangência:</strong> Nacional</span>
        </div>
        <ul style="display:flex;flex-wrap:wrap;gap:16px;margin-bottom:22px;">
          ${['Rede referenciada exclusiva','Reembolso até 10x','Concierge Bradesco Saúde','Seguro Viagem incluído'].map(b=>`<li style="display:flex;align-items:center;gap:8px;color:var(--g600);font-size:.85rem;"><i class="fa-solid fa-check" style="color:var(--red)"></i>${b}</li>`).join('')}
        </ul>
        <a href="/cotacao.html" class="btn btn-ghost" style="font-size:.82rem;padding:11px 22px;"><i class="fa-solid fa-file-contract"></i> Solicitar Cotação</a>
      </div>
    </div>
  </div>
</section>

<!-- REGIONAIS -->
<section class="bg-light">
  <div class="container">
    <div class="section-hd">
      <span class="tag tag-red">Planos Regionais</span>
      <h2 class="section-title">Opções com Cobertura Regional</h2>
      <p class="section-sub">Valores mais acessíveis com rede qualificada na sua região.</p>
    </div>
    <div class="grid-3">
      ${[['Regional Goiás','Cobertura regional com rede qualificada em Goiás','GO'],['Rio+','Cobertura na região metropolitana do Rio de Janeiro','RJ'],['São Paulo+','Cobertura na região metropolitana de São Paulo','SP']].map(([name,desc,uf])=>`
      <div class="card" style="text-align:center;">
        <div class="icon-box" style="margin:0 auto 16px;"><i class="fa-solid fa-map-pin"></i></div>
        <span style="display:inline-block;background:var(--g100);color:var(--g700);font-size:.7rem;font-weight:800;padding:3px 10px;border-radius:50px;margin-bottom:10px;">Regional ${uf}</span>
        <h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:1rem;color:var(--g900);margin-bottom:8px;">${name}</h3>
        <p style="font-size:.85rem;color:var(--g600);margin-bottom:18px;">${desc}</p>
        <a href="/cotacao.html" class="btn btn-ghost" style="font-size:.82rem;padding:11px 22px;"><i class="fa-solid fa-file-contract"></i> Solicitar Cotação</a>
      </div>`).join('')}
    </div>
  </div>
</section>

<!-- ACOMODAÇÃO INFO -->
<section>
  <div class="container">
    <div class="section-hd">
      <span class="tag tag-red">Modalidades</span>
      <h2 class="section-title">Acomodação e Cobertura</h2>
    </div>
    <div class="grid-2" style="margin-bottom:48px;">
      <div class="card"><div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;"><div class="icon-box" style="margin:0;width:42px;height:42px;border-radius:10px;"><i class="fa-solid fa-bed" style="font-size:.9rem"></i></div><h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:1.05rem;color:var(--g900);">Enfermaria</h3></div><p style="color:var(--g600);font-size:.9rem;">Opção mais econômica, com acomodação em quarto coletivo durante internações.</p></div>
      <div class="card"><div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;"><div class="icon-box" style="margin:0;width:42px;height:42px;border-radius:10px;"><i class="fa-solid fa-door-closed" style="font-size:.9rem"></i></div><h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:1.05rem;color:var(--g900);">Quarto Individual</h3></div><p style="color:var(--g600);font-size:.9rem;">Mais conforto e privacidade, com acomodação em quarto privativo.</p></div>
    </div>
    <div class="grid-2">
      <div class="card"><div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;"><div class="icon-box" style="margin:0;width:42px;height:42px;border-radius:10px;"><i class="fa-solid fa-stethoscope" style="font-size:.9rem"></i></div><h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:1.05rem;color:var(--g900);">Cobertura Completa</h3></div><p style="color:var(--g600);font-size:.9rem;">Ambulatorial + Hospitalar com Obstetrícia. Consultas, exames, terapias, tratamentos e internações.</p></div>
      <div class="card"><div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;"><div class="icon-box" style="margin:0;width:42px;height:42px;border-radius:10px;"><i class="fa-solid fa-hospital" style="font-size:.9rem"></i></div><h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:1.05rem;color:var(--g900);">Hospitalar com Obstetrícia</h3></div><p style="color:var(--g600);font-size:.9rem;">Focado em internações clínicas ou cirúrgicas. Disponível para Nacional Plus e Nacional.</p></div>
    </div>
  </div>
</section>

<!-- CTA FINAL -->
<section style="background:var(--g50);text-align:center;padding:80px 0;">
  <div class="container" style="max-width:700px;">
    <span class="tag tag-red">Encontre o Plano Ideal</span>
    <h2 style="font-family:Montserrat,sans-serif;font-size:clamp(1.7rem,3vw,2.4rem);font-weight:800;color:var(--g900);margin-bottom:14px;">Nossa equipe está pronta para ajudar</h2>
    <p style="color:var(--g600);margin-bottom:32px;">Solicite uma cotação sem compromisso e receba a melhor proposta em até 24h.</p>
    <a href="/cotacao.html" class="btn btn-red"><i class="fa-solid fa-file-contract"></i> Solicitar Cotação Agora</a>
  </div>
</section>`;

fs.writeFileSync('planos-empresariais.html', PAGE(
  'Planos Empresariais Bradesco Saúde | Pereira e Ventura',
  'Todos os planos Bradesco Saúde para empresas de 3 a 199 vidas: Efetivo Plus, Efetivo, Flex, Ideal, Nacional, Nacional Plus e Premium.',
  'planes', planosBody
));
console.log('✅ planos-empresariais.html');

console.log('\n🏗️  Done! Other pages up next...');
