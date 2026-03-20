// build2.js – remaining pages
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

// ─── PESSOA FÍSICA ──────────────────────────────────────────
const pfBody = `
<section class="page-hero">
  <div class="container">
    <span class="tag tag-white"><i class="fa-solid fa-user" style="margin-right:5px"></i>Para Você</span>
    <h1>Planos Bradesco Saúde<br/>para Pessoa Física</h1>
    <p>Coletivo por adesão com valores diferenciados para quem não tem plano pela empresa.</p>
  </div>
</section>
<section>
  <div class="container">
    <div class="section-hd" style="margin-bottom:40px;">
      <span class="tag tag-red">Coletivo por Adesão</span>
      <h2 class="section-title">Como funciona o plano individual?</h2>
      <p class="section-sub">O coletivo por adesão permite que pessoas físicas tenham acesso aos planos Bradesco através de associações e sindicatos.</p>
    </div>
    <div class="grid-3">
      <div class="card" style="text-align:center;"><div class="icon-box" style="margin:0 auto 16px;"><i class="fa-solid fa-user-group"></i></div><h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:1rem;color:var(--g900);margin-bottom:8px;">Através de Entidades</h3><p style="font-size:.88rem;color:var(--g600);">Acesso por meio de associações de classe, sindicatos e entidades profissionais.</p></div>
      <div class="card" style="text-align:center;"><div class="icon-box" style="margin:0 auto 16px;"><i class="fa-solid fa-money-bill-wave"></i></div><h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:1rem;color:var(--g900);margin-bottom:8px;">Valores Diferenciados</h3><p style="font-size:.88rem;color:var(--g600);">Mensalidades mais acessíveis do que os planos individuais tradicionais.</p></div>
      <div class="card" style="text-align:center;"><div class="icon-box" style="margin:0 auto 16px;"><i class="fa-solid fa-people-group"></i></div><h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:1rem;color:var(--g900);margin-bottom:8px;">Família no Plano</h3><p style="font-size:.88rem;color:var(--g600);">Inclua cônjuge, filhos e dependentes legais no mesmo plano.</p></div>
    </div>
    <div style="text-align:center;margin-top:48px;background:var(--g50);padding:48px;border-radius:24px;">
      <i class="fa-solid fa-headset" style="font-size:3rem;color:var(--red);margin-bottom:16px;display:block;"></i>
      <h3 style="font-family:Montserrat,sans-serif;font-weight:800;font-size:1.4rem;color:var(--g900);margin-bottom:14px;">Fale com um especialista</h3>
      <p style="color:var(--g600);max-width:500px;margin:0 auto 28px;">Para verificar disponibilidade e condições para pessoa física na sua região, entre em contato com nossa equipe.</p>
      <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;">
        <a href="/cotacao.html" class="btn btn-red"><i class="fa-solid fa-file-contract"></i> Solicitar Cotação</a>
        <a href="https://wa.me/5511942658996" target="_blank" class="btn btn-ghost"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
      </div>
    </div>
  </div>
</section>`;

fs.writeFileSync('pessoa-fisica.html', PAGE(
  'Planos Bradesco Saúde Pessoa Física | Pereira e Ventura',
  'Planos de saúde Bradesco por adesão para pessoa física. Valores diferenciados via associações e sindicatos.',
  'pf', pfBody
));
console.log('✅ pessoa-fisica.html');

// ─── DIFERENCIAIS ──────────────────────────────────────────
const difBody = `
<section class="page-hero">
  <div class="container">
    <span class="tag tag-white"><i class="fa-solid fa-trophy" style="margin-right:5px"></i>Diferenciais</span>
    <h1>Por que escolher a<br/>Bradesco Saúde?</h1>
    <p>Benefícios exclusivos disponíveis para todos os beneficiários, independente do plano contratado.</p>
  </div>
</section>
<section>
  <div class="container">
    <div class="grid-3">
      ${[
        ['fa-video','Telemedicina 24h','Consulte médicos pelo aplicativo Bradesco Saúde a qualquer hora do dia ou da noite, sem sair de casa.'],
        ['fa-user-doctor','Programa Meu Doutor','Médicos cuidadosamente selecionados com agendamento online, menor tempo de espera e atendimento humanizado.'],
        ['fa-brain','Psicologia Online','Acesso facilitado a psicólogos credenciados pelos canais digitais da Bradesco Saúde, com comodidade e sigilo.'],
        ['fa-mobile-screen','App Bradesco Saúde','Carteirinha digital, agendamento de consultas, autorizações e muito mais pelo smartphone.'],
        ['fa-dumbbell','Clube+Saúde','Descontos exclusivos em academias e atividades físicas para estimular hábitos saudáveis.'],
        ['fa-pills','Farmácias Conveniadas','Desconto em medicamentos em toda a rede de farmácias parceiras do grupo Bradesco.'],
        ['fa-globe','Seguro Viagem','Disponível nos planos Nacional Plus e Premium, com cobertura médica em viagens internacionais.'],
        ['fa-stethoscope','Concierge Bradesco','Atendimento VIP para planos premium com agendamento exclusivo e suporte 24h.'],
        ['fa-baby','Pré-Natal','Programa completo de acompanhamento da gestação com suporte especializado para mãe e bebê.'],
      ].map(([icon,name,desc])=>`
      <div class="card">
        <div class="icon-box" style="margin-bottom:16px;"><i class="fa-solid ${icon}"></i></div>
        <h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:1rem;color:var(--g900);margin-bottom:8px;">${name}</h3>
        <p style="font-size:.88rem;color:var(--g600);line-height:1.6;">${desc}</p>
      </div>`).join('')}
    </div>
  </div>
</section>
<section class="bg-light" style="text-align:center;">
  <div class="container" style="max-width:700px;">
    <span class="tag tag-red">Pronto para começar?</span>
    <h2 style="font-family:Montserrat,sans-serif;font-size:clamp(1.7rem,3vw,2.4rem);font-weight:800;color:var(--g900);margin-bottom:14px;">Acesse todos esses diferenciais</h2>
    <p style="color:var(--g600);margin-bottom:32px;">Solicite sua cotação agora e descubra o plano ideal para sua empresa ou família.</p>
    <a href="/cotacao.html" class="btn btn-red"><i class="fa-solid fa-file-contract"></i> Solicitar Cotação Gratuita</a>
  </div>
</section>`;

fs.writeFileSync('diferenciais.html', PAGE(
  'Diferenciais Bradesco Saúde | Pereira e Ventura',
  'Conheça todos os benefícios e diferenciais exclusivos dos planos Bradesco Saúde: telemedicina, psicologia online, Meu Doutor e mais.',
  'diff', difBody
));
console.log('✅ diferenciais.html');

// ─── COMO CONTRATAR ──────────────────────────────────────────
const howBody = `
<section class="page-hero">
  <div class="container">
    <span class="tag tag-white"><i class="fa-solid fa-clipboard-list" style="margin-right:5px"></i>Processo Simples</span>
    <h1>Como Contratar<br/>Bradesco Saúde Empresarial?</h1>
    <p>Do contato até a ativação do plano, nossa equipe cuida de tudo por você.</p>
  </div>
</section>
<section>
  <div class="container">
    <div style="max-width:800px;margin:0 auto;">
      ${[
        ['fa-comments','1. Entre em Contato','Preencha o formulário de cotação ou nos chame pelo WhatsApp. Informe o número de colaboradores, cidade e o plano atual (se houver).'],
        ['fa-file-lines','2. Receba a Proposta Personalizada','Em até 24h você recebe um comparativo com os melhores planos Bradesco disponíveis para o perfil da sua empresa, com valores detalhados.'],
        ['fa-magnifying-glass','3. Análise e Escolha','Nossa equipe explica cada opção, responde todas as dúvidas e ajuda você a escolher o plano com melhor custo-benefício.'],
        ['fa-pen-to-square','4. Assinatura Digital','Toda a documentação é resolvida online. Sem precisar sair do escritório. Processo 100% digital e seguro.'],
        ['fa-id-card','5. Plano Ativado!','Seus colaboradores recebem as carteirinhas digitais e já podem usar a rede credenciada. Acompanhamos todo o processo.'],
      ].map(([icon,title,desc],i)=>`
      <div style="display:flex;gap:24px;margin-bottom:32px;align-items:flex-start;">
        <div style="width:56px;height:56px;background:linear-gradient(135deg,var(--red-dark),var(--red));border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 6px 20px rgba(200,16,46,.3);">
          <i class="fa-solid ${icon}" style="color:#fff;font-size:1.2rem;"></i>
        </div>
        <div class="card" style="flex:1;">
          <h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:1.05rem;color:var(--g900);margin-bottom:8px;">${title}</h3>
          <p style="font-size:.9rem;color:var(--g600);line-height:1.7;">${desc}</p>
        </div>
      </div>`).join('')}
    </div>
  </div>
</section>
<section class="bg-light">
  <div class="container">
    <div class="section-hd">
      <span class="tag tag-red">Documentação</span>
      <h2 class="section-title">Documentos Necessários</h2>
    </div>
    <div class="grid-3">
      <div class="card" style="text-align:center;"><div class="icon-box" style="margin:0 auto 14px;"><i class="fa-solid fa-building"></i></div><h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:.95rem;color:var(--g900);margin-bottom:8px;">CNPJ Ativo</h3><p style="font-size:.85rem;color:var(--g600);">Cartão CNPJ da empresa ou MEI.</p></div>
      <div class="card" style="text-align:center;"><div class="icon-box" style="margin:0 auto 14px;"><i class="fa-solid fa-users"></i></div><h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:.95rem;color:var(--g900);margin-bottom:8px;">Lista de Beneficiários</h3><p style="font-size:.85rem;color:var(--g600);">Nome, data de nascimento e CPF de cada colaborador.</p></div>
      <div class="card" style="text-align:center;"><div class="icon-box" style="margin:0 auto 14px;"><i class="fa-solid fa-id-card"></i></div><h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:.95rem;color:var(--g900);margin-bottom:8px;">Dados do Responsável</h3><p style="font-size:.85rem;color:var(--g600);">CPF, RG e dados de contato do responsável pela empresa.</p></div>
    </div>
    <div style="text-align:center;margin-top:40px;">
      <a href="/cotacao.html" class="btn btn-red"><i class="fa-solid fa-file-contract"></i> Iniciar Contratação</a>
    </div>
  </div>
</section>`;

fs.writeFileSync('como-contratar.html', PAGE(
  'Como Contratar Bradesco Saúde | Pereira e Ventura',
  'Veja o passo a passo completo para contratar um plano de saúde Bradesco para sua empresa. Simples, rápido e sem burocracia.',
  'how', howBody
));
console.log('✅ como-contratar.html');

// ─── FAQ ────────────────────────────────────────────────────
const faqs = [
  ['Quem pode contratar um plano empresarial Bradesco?','Qualquer empresa com CNPJ ativo, incluindo MEI. Os planos estão disponíveis para grupos a partir de 3 vidas.'],
  ['Qual o prazo de carência after a contratação?','Para empresas com mais de 30 vidas, geralmente não há carência para doenças preexistentes. Para grupos menores, as carências variam por procedimento.'],
  ['Os dependentes podem ser incluídos?','Sim. Cônjuge e filhos podem ser incluídos como dependentes no mesmo plano.'],
  ['O plano cobre todo o Brasil?','Sim. Os planos nacionais cobrem consultas, exames e internações em toda a rede credenciada do Brasil.'],
  ['É possível contratar apenas cobertura hospitalar?','Sim. Os planos Nacional Plus e Nacional oferecem a opção de cobertura Hospitalar com Obstetrícia sem ambulatorial.'],
  ['Como funciona a telemedicina?','Todos os planos incluem telemedicina 24h pelo aplicativo Bradesco Saúde, sem custo adicional por consulta.'],
  ['O que é o Programa Meu Doutor?','É uma rede de médicos selecionados pela Bradesco com agendamento online, menor tempo de espera e melhor atendimento.'],
  ['Como é feito o pagamento do plano?','O boleto é emitido mensalmente para a empresa. O valor pode ser dividido entre empresa e colaborador conforme definido na contratação.'],
];

const faqBody = `
<section class="page-hero">
  <div class="container">
    <span class="tag tag-white"><i class="fa-solid fa-circle-question" style="margin-right:5px"></i>Dúvidas Frequentes</span>
    <h1>Perguntas Frequentes</h1>
    <p>Respondemos as principais dúvidas sobre planos de saúde Bradesco para empresas.</p>
  </div>
</section>
<section>
  <div class="container" style="max-width:800px;">
    ${faqs.map(([q,a],i)=>`
    <div class="card" style="margin-bottom:16px;">
      <button onclick="this.parentElement.classList.toggle('open')" style="width:100%;text-align:left;background:none;border:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;">
        <h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:1rem;color:var(--g900);">${q}</h3>
        <i class="fa-solid fa-chevron-down" style="color:var(--red);font-size:.85rem;flex-shrink:0;transition:transform .2s;"></i>
      </button>
      <div style="overflow:hidden;max-height:0;transition:max-height .3s;" class="faq-answer">
        <p style="color:var(--g600);font-size:.9rem;line-height:1.7;margin-top:14px;border-top:1px solid var(--g200);padding-top:14px;">${a}</p>
      </div>
    </div>`).join('')}
  </div>
</section>
<style>.card.open .fa-chevron-down{transform:rotate(180deg)}.card.open .faq-answer{max-height:200px!important}</style>
<section class="bg-light" style="text-align:center;">
  <div class="container" style="max-width:640px;">
    <i class="fa-solid fa-headset" style="font-size:3rem;color:var(--red);margin-bottom:16px;display:block;"></i>
    <h2 style="font-family:Montserrat,sans-serif;font-size:1.8rem;font-weight:800;color:var(--g900);margin-bottom:12px;">Não encontrou sua resposta?</h2>
    <p style="color:var(--g600);margin-bottom:32px;">Fale com nossa equipe pelo WhatsApp e tire todas as suas dúvidas em tempo real.</p>
    <a href="https://wa.me/5511942658996" target="_blank" class="btn btn-red"><i class="fa-brands fa-whatsapp"></i> Falar no WhatsApp</a>
  </div>
</section>`;

fs.writeFileSync('faq.html', PAGE(
  'Perguntas Frequentes sobre Bradesco Saúde | Pereira e Ventura',
  'Respondemos as principais dúvidas sobre contratação, cobertura e benefícios dos planos Bradesco Saúde para empresas.',
  'faq', faqBody
));
console.log('✅ faq.html');

// ─── COTAÇÃO ────────────────────────────────────────────────
const cotBody = `
<section class="page-hero">
  <div class="container">
    <span class="tag tag-white"><i class="fa-solid fa-file-contract" style="margin-right:5px"></i>Sem Compromisso</span>
    <h1>Cotação Online<br/>Bradesco Saúde</h1>
    <p>Preencha o formulário e receba uma proposta personalizada em até 24h.</p>
  </div>
</section>
<section>
  <div class="container">
    <div style="display:grid;grid-template-columns:1fr 1.3fr;gap:64px;align-items:flex-start;">
      <div>
        <span class="tag tag-red">Por que pedir uma cotação?</span>
        <h2 style="font-family:Montserrat,sans-serif;font-size:1.8rem;font-weight:800;color:var(--g900);margin-bottom:16px;">Atendimento 100%<br/>personalizado</h2>
        <p style="color:var(--g600);margin-bottom:24px;">Nossa equipe analisa o perfil da sua empresa e apresenta as melhores opções de planos Bradesco com condições especiais.</p>
        <div style="display:flex;flex-direction:column;gap:16px;margin-bottom:36px;">
          ${[
            ['fa-clock','Resposta em até 24h','Proposta personalizada enviada rapidamente.'],
            ['fa-shield-halved','Sem Compromisso','Você não é obrigado a contratar.'],
            ['fa-certificate','Representante Oficial','Somos autorizados pela Bradesco Saúde.'],
            ['fa-headset','Suporte Completo','Acompanhamento do início ao fim.'],
          ].map(([icon,title,sub])=>`
          <div style="display:flex;align-items:flex-start;gap:14px;">
            <div style="width:40px;height:40px;background:#fee2e8;border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <i class="fa-solid ${icon}" style="color:var(--red);font-size:.9rem;"></i>
            </div>
            <div><p style="font-weight:600;font-size:.9rem;color:var(--g900);">${title}</p><p style="font-size:.82rem;color:var(--g600);">${sub}</p></div>
          </div>`).join('')}
        </div>
        <div style="padding:20px;background:var(--g50);border-radius:14px;">
          <p style="font-size:.85rem;font-weight:600;color:var(--g700);margin-bottom:10px;"><i class="fa-solid fa-phone" style="color:var(--red);margin-right:8px"></i>Prefere ligar?</p>
          <p style="font-size:1rem;font-weight:700;color:var(--red);">(11) 94265-8996</p>
          <p style="font-size:.8rem;color:var(--g500);">Seg–Sex, 8h às 18h</p>
        </div>
      </div>
      <div>${FORM_HTML}</div>
    </div>
  </div>
</section>`;

fs.writeFileSync('cotacao.html', PAGE(
  'Cotação Online Bradesco Saúde | Pereira e Ventura',
  'Solicite sua cotação de plano de saúde Bradesco empresarial. Resposta em até 24h, sem compromisso.',
  '', cotBody
));
console.log('✅ cotacao.html');

// ─── REDE ────────────────────────────────────────────────────
const redeBody = `
<section class="page-hero">
  <div class="container">
    <span class="tag tag-white"><i class="fa-solid fa-map-location-dot" style="margin-right:5px"></i>Rede Credenciada</span>
    <h1>Os Melhores Prestadores<br/>em todo o Brasil</h1>
    <p>A Bradesco Saúde possui uma das maiores e mais qualificadas redes credenciadas do país.</p>
  </div>
</section>
<section>
  <div class="container">
    <div class="grid-3" style="margin-bottom:64px;">
      ${[['fa-hospital','30.000+','Prestadores de saúde'],['fa-flask','5.000+','Laboratórios e clínicas'],['fa-location-dot','2.000','Municípios atendidos']].map(([icon,num,label])=>`
      <div class="card" style="text-align:center;"><div class="icon-box" style="margin:0 auto 14px;"><i class="fa-solid ${icon}"></i></div><div style="font-family:Montserrat,sans-serif;font-size:2rem;font-weight:900;color:var(--red);">${num}</div><p style="font-size:.88rem;color:var(--g600);">${label}</p></div>`).join('')}
    </div>
    <div class="section-hd">
      <span class="tag tag-red">Rio Grande do Sul</span>
      <h2 class="section-title">Principais Hospitais no RS</h2>
    </div>
    <div class="grid-2">
      <div class="card"><div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;"><div class="icon-box" style="margin:0;width:40px;height:40px;border-radius:10px;font-size:.9rem;"><i class="fa-solid fa-hospital"></i></div><h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:1rem;color:var(--g900);">Porto Alegre</h3></div><p style="color:var(--g600);font-size:.88rem;line-height:1.7;">Hospital Moinhos de Vento, Hospital Mãe de Deus, Hospital São Lucas da PUCRS, Santa Casa de Misericórdia, Instituto de Cardiologia, Hospital de Clínicas, HNSC, Hospital Cristo Redentor e mais.</p></div>
      <div class="card"><div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;"><div class="icon-box" style="margin:0;width:40px;height:40px;border-radius:10px;font-size:.9rem;"><i class="fa-solid fa-map-pin"></i></div><h3 style="font-family:Montserrat,sans-serif;font-weight:700;font-size:1rem;color:var(--g900);">Interior do RS</h3></div><p style="color:var(--g600);font-size:.88rem;line-height:1.7;">Hospital Pompeia (Caxias do Sul), Hospital São Vicente de Paulo (Passo Fundo), Hospital Regina (Novo Hamburgo), Hospital Tacchini (Bento Gonçalves), UNIVATES (Lajeado) e dezenas de outros.</p></div>
    </div>
    <div style="text-align:center;margin-top:48px;background:linear-gradient(135deg,var(--red-dark),var(--red));padding:48px;border-radius:24px;">
      <i class="fa-solid fa-magnifying-glass" style="font-size:2.5rem;color:#fff;margin-bottom:16px;display:block;"></i>
      <h3 style="font-family:Montserrat,sans-serif;font-weight:800;font-size:1.4rem;color:#fff;margin-bottom:12px;">Buscar Rede Credenciada</h3>
      <p style="color:rgba(255,255,255,.82);max-width:500px;margin:0 auto 24px;">Para consultar todos os prestadores disponíveis na sua cidade, acesse o portal oficial da Bradesco Saúde.</p>
      <a href="https://www.bradescosaude.com.br/site/rede/" target="_blank" class="btn btn-white"><i class="fa-solid fa-arrow-up-right-from-square"></i> Acessar Portal Bradesco</a>
    </div>
  </div>
</section>`;

fs.writeFileSync('rede.html', PAGE(
  'Rede Credenciada Bradesco Saúde | Pereira e Ventura',
  'Encontre hospitais, clínicas e laboratórios da rede credenciada Bradesco Saúde em Porto Alegre e todo o Brasil.',
  'rede', redeBody
));
console.log('✅ rede.html');

// ─── SOBRE ──────────────────────────────────────────────────
const sobreBody = `
<section class="page-hero">
  <div class="container">
    <span class="tag tag-white"><i class="fa-solid fa-building" style="margin-right:5px"></i>Quem Somos</span>
    <h1>Pereira e Ventura<br/>Especialistas em Bradesco Saúde</h1>
    <p>Representante autorizada Bradesco Saúde com mais de 10 anos de experiência em saúde suplementar.</p>
  </div>
</section>
<section>
  <div class="container">
    <div class="grid-2" style="align-items:center;gap:60px;">
      <div>
        <span class="tag tag-red">Nossa Missão</span>
        <h2 style="font-family:Montserrat,sans-serif;font-size:clamp(1.7rem,3vw,2.4rem);font-weight:800;color:var(--g900);margin-bottom:16px;line-height:1.2;">Simplificamos a contratação de planos de saúde</h2>
        <p style="color:var(--g600);line-height:1.8;margin-bottom:16px;">Somos uma corretora especializada em planos de saúde Bradesco, com mais de 10 anos de atuação no mercado, atendendo empresas de todos os portes em todo o Brasil.</p>
        <p style="color:var(--g600);line-height:1.8;margin-bottom:28px;">Nossa missão é simplificar a jornada de contratação, oferecendo assessoria gratuita, personalizada e transparente para cada empresa.</p>
        <div style="display:flex;gap:32px;flex-wrap:wrap;margin-bottom:32px;">
          <div><span style="font-family:Montserrat,sans-serif;font-size:2rem;font-weight:900;color:var(--red);display:block;">10+</span><span style="font-size:.85rem;color:var(--g600);">Anos de Experiência</span></div>
          <div><span style="font-family:Montserrat,sans-serif;font-size:2rem;font-weight:900;color:var(--red);display:block;">500+</span><span style="font-size:.85rem;color:var(--g600);">Empresas Atendidas</span></div>
          <div><span style="font-family:Montserrat,sans-serif;font-size:2rem;font-weight:900;color:var(--red);display:block;">5.000+</span><span style="font-size:.85rem;color:var(--g600);">Vidas Protegidas</span></div>
        </div>
        <a href="/cotacao.html" class="btn btn-red"><i class="fa-solid fa-file-contract"></i> Solicitar Cotação</a>
      </div>
      <div class="card" style="padding:48px;background:var(--g50);">
        <h3 style="font-family:Montserrat,sans-serif;font-weight:800;font-size:1.2rem;color:var(--g900);margin-bottom:24px;">Entre em Contato</h3>
        <div style="display:flex;flex-direction:column;gap:18px;">
          <div style="display:flex;align-items:center;gap:14px;"><div class="icon-box" style="margin:0;width:40px;height:40px;border-radius:10px;"><i class="fa-brands fa-whatsapp" style="font-size:.9rem;"></i></div><div><p style="font-size:.78rem;color:var(--g500);margin-bottom:2px;">WhatsApp Comercial</p><a href="https://wa.me/5511942658996" style="font-weight:700;color:var(--g900);">(11) 94265-8996</a></div></div>
          <div style="display:flex;align-items:center;gap:14px;"><div class="icon-box" style="margin:0;width:40px;height:40px;border-radius:10px;"><i class="fa-solid fa-envelope" style="font-size:.9rem;"></i></div><div><p style="font-size:.78rem;color:var(--g500);margin-bottom:2px;">E-mail Comercial</p><a href="mailto:comercial@pereiraeventura.com.br" style="font-weight:700;color:var(--g900);font-size:.9rem;">comercial@pereiraeventura.com.br</a></div></div>
          <div style="display:flex;align-items:center;gap:14px;"><div class="icon-box" style="margin:0;width:40px;height:40px;border-radius:10px;"><i class="fa-solid fa-clock" style="font-size:.9rem;"></i></div><div><p style="font-size:.78rem;color:var(--g500);margin-bottom:2px;">Horário de Atendimento</p><p style="font-weight:700;color:var(--g900);">Seg–Sex, 8h às 18h</p></div></div>
        </div>
      </div>
    </div>
  </div>
</section>`;

fs.writeFileSync('sobre.html', PAGE(
  'Sobre Nós | Pereira e Ventura Representante Bradesco Saúde',
  'Conheça a Pereira e Ventura, representante autorizada Bradesco Saúde com mais de 10 anos de experiência.',
  '', sobreBody
));
console.log('✅ sobre.html');

console.log('\n🎉 All pages generated!');
