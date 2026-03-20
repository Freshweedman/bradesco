// build-blog.js – generates blog sub-pages
const fs = require('fs');
const { HEAD_META, HEADER, FOOTER } = require('./shared');

const PAGE = (title, desc, body) => `<!doctype html>
<html lang="pt-BR">
<head>${HEAD_META(title, desc)}</head>
<body>
${HEADER('')}
${body}
${FOOTER}
</body>
</html>`;

const BLOG_SIDEBAR = (current) => {
  const links = [
    ['bradesco-saude-efetivo-plus','Bradesco Efetivo Plus: Conheça o Novo Plano'],
    ['o-que-e-plano-de-saude-empresarial','O Que é Plano de Saúde Empresarial?'],
    ['como-contratar-bradesco-saude-empresarial','Como Contratar Bradesco Saúde?'],
  ].filter(([slug]) => slug !== current);
  return `
  <div style="background:var(--g50);border-radius:18px;padding:28px;margin-bottom:20px;">
    <h3 style="font-family:Montserrat,sans-serif;font-weight:800;font-size:1rem;color:var(--g900);margin-bottom:12px;"><i class="fa-solid fa-file-contract" style="color:var(--red);margin-right:8px"></i>Solicite sua Cotação</h3>
    <p style="font-size:.88rem;color:var(--g600);margin-bottom:16px;">Nossa equipe responde em até 24h com a melhor proposta para sua empresa.</p>
    <a href="/cotacao.html" class="btn btn-red" style="width:100%;justify-content:center;font-size:.85rem;padding:12px 20px;"><i class="fa-solid fa-file-contract"></i> Cotação Grátis</a>
  </div>
  <div style="background:var(--g50);border-radius:18px;padding:28px;margin-bottom:20px;">
    <h3 style="font-family:Montserrat,sans-serif;font-weight:800;font-size:1rem;color:var(--g900);margin-bottom:12px;"><i class="fa-brands fa-whatsapp" style="color:var(--red);margin-right:8px"></i>Fale Conosco</h3>
    <p style="font-size:.88rem;color:var(--g600);margin-bottom:16px;">Tire suas dúvidas com nossos especialistas pelo WhatsApp.</p>
    <a href="https://wa.me/5511942658996" target="_blank" class="btn btn-ghost" style="width:100%;justify-content:center;font-size:.85rem;padding:12px 20px;"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
  </div>
  <div style="background:var(--g50);border-radius:18px;padding:28px;">
    <h3 style="font-family:Montserrat,sans-serif;font-weight:800;font-size:1rem;color:var(--g900);margin-bottom:14px;"><i class="fa-solid fa-newspaper" style="color:var(--red);margin-right:8px"></i>Mais Artigos</h3>
    <ul style="list-style:none;">${links.map(([slug,title])=>`<li style="margin-bottom:12px;"><a href="/blog/${slug}.html" style="color:var(--red);font-weight:600;font-size:.88rem;display:flex;align-items:flex-start;gap:6px;"><i class="fa-solid fa-chevron-right" style="font-size:.65rem;margin-top:4px;flex-shrink:0;"></i>${title}</a></li>`).join('')}</ul>
  </div>`;
};

const ARTICLE = (slug, tag, tagClass, h1, intro, img, imgAlt, bodyHtml) => `
<section class="page-hero">
  <div class="container">
    <span class="tag ${tagClass}"><i class="fa-solid fa-tag" style="margin-right:5px"></i>${tag}</span>
    <h1>${h1}</h1>
    <p>${intro}</p>
  </div>
</section>
<section>
  <div class="container">
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:56px;align-items:flex-start;">
      <div>
        <img src="${img}" alt="${imgAlt}" style="border-radius:16px;margin-bottom:32px;width:100%;aspect-ratio:16/9;object-fit:cover;" loading="lazy"/>
        ${bodyHtml}
        <div style="margin-top:32px;">
          <a href="/cotacao.html" class="btn btn-red"><i class="fa-solid fa-file-contract"></i> Solicitar Cotação Gratuita</a>
        </div>
      </div>
      <div>${BLOG_SIDEBAR(slug)}</div>
    </div>
  </div>
</section>`;

// ─── EFETIVO PLUS ────────────────────────────────────────────
const ep = ARTICLE(
  'bradesco-saude-efetivo-plus','Novidades','tag-white',
  'Bradesco Efetivo Plus:<br/>Conheça o Novo Plano',
  'Descubra todos os benefícios do Efetivo Plus, a nova categoria com preços promocionais.',
  '/images/blog-stock-efetivo-plus.png','Bradesco Efetivo Plus',
  `<h2>O que é o Bradesco Efetivo Plus?</h2>
  <p>O Bradesco Efetivo Plus é a mais recente categoria de planos lançados pela Bradesco Saúde, pensada para empresas que buscam o melhor equilíbrio entre custo e cobertura.</p>
  <p>Diferente dos planos tradicionais, o Efetivo Plus oferece acesso à rede credenciada nacional com mensalidades até 40% menores, sendo extremamente competitivo para PMEs.</p>
  <h2>Principais Benefícios</h2>
  <ul>
    <li><i class="fa-solid fa-circle-check" style="color:var(--red);margin-right:8px"></i><strong>Cobertura Completa:</strong> Hospitalar, ambulatorial e urgência/emergência 24h.</li>
    <li><i class="fa-solid fa-circle-check" style="color:var(--red);margin-right:8px"></i><strong>Rede Nacional:</strong> Mais de 30.000 credenciados em todo o Brasil.</li>
    <li><i class="fa-solid fa-circle-check" style="color:var(--red);margin-right:8px"></i><strong>Preço Competitivo:</strong> Economia de até 40% frente a planos tradicionais.</li>
    <li><i class="fa-solid fa-circle-check" style="color:var(--red);margin-right:8px"></i><strong>Planos a partir de 3 vidas:</strong> Ideal para microempresas.</li>
    <li><i class="fa-solid fa-circle-check" style="color:var(--red);margin-right:8px"></i><strong>Telemedicina:</strong> Consultas online 24h pelo app.</li>
    <li><i class="fa-solid fa-circle-check" style="color:var(--red);margin-right:8px"></i><strong>Psicologia Online:</strong> Atendimento psicológico digital.</li>
    <li><i class="fa-solid fa-circle-check" style="color:var(--red);margin-right:8px"></i><strong>Programa Meu Doutor:</strong> Rede de médicos selecionados.</li>
  </ul>
  <h2>Para quem é indicado?</h2>
  <p>O Efetivo Plus é ideal para empresas de 3 a 199 vidas que querem oferecer um benefício de saúde de qualidade sem comprometer o orçamento.</p>
  <h2>Como contratar?</h2>
  <p>A contratação é simples e rápida. Basta solicitar uma cotação e nossa equipe cuidará de todo o processo, da proposta à implantação.</p>`
);

fs.mkdirSync('blog', { recursive: true });
fs.writeFileSync('blog/bradesco-saude-efetivo-plus.html', PAGE(
  'Bradesco Efetivo Plus: Conheça o Novo Plano | Pereira e Ventura',
  'Conheça o Bradesco Efetivo Plus: nova categoria com preços promocionais e cobertura nacional.',
  ep
));
console.log('✅ blog/bradesco-saude-efetivo-plus.html');

// ─── O QUE É PLANO EMPRESARIAL ───────────────────────────────
const opq = ARTICLE(
  'o-que-e-plano-de-saude-empresarial','Guia','tag-white',
  'O Que é Plano de<br/>Saúde Empresarial?',
  'Aprenda tudo sobre planos de saúde coletivos e por que eles são mais vantajosos para sua empresa.',
  '/images/blog-stock-empresarial.png','Plano de Saúde Empresarial',
  `<h2>O que é um plano de saúde empresarial?</h2>
  <p>O plano de saúde empresarial, também chamado de plano coletivo por empresa, é contratado por uma pessoa jurídica para cobrir seus colaboradores e dependentes.</p>
  <p>Diferentemente do plano individual, o empresarial oferece condições mais vantajosas, pois o risco é distribuído entre todos os beneficiários.</p>
  <h2>Vantagens do plano empresarial</h2>
  <ul>
    <li><i class="fa-solid fa-circle-check" style="color:var(--red);margin-right:8px"></i><strong>Preço acessível:</strong> De 20% a 40% mais barato que planos individuais.</li>
    <li><i class="fa-solid fa-circle-check" style="color:var(--red);margin-right:8px"></i><strong>Cobertura ampliada:</strong> Sem carências em grupos acima de 30 vidas.</li>
    <li><i class="fa-solid fa-circle-check" style="color:var(--red);margin-right:8px"></i><strong>Benefício competitivo:</strong> Ajuda a atrair e reter talentos.</li>
    <li><i class="fa-solid fa-circle-check" style="color:var(--red);margin-right:8px"></i><strong>Dedutibilidade fiscal:</strong> O custo pode ser deduzido do IR da empresa.</li>
    <li><i class="fa-solid fa-circle-check" style="color:var(--red);margin-right:8px"></i><strong>Cobertura familiar:</strong> Inclua cônjuge e filhos.</li>
  </ul>
  <h2>Quem pode contratar?</h2>
  <p>Qualquer empresa com CNPJ ativo pode contratar. Na Bradesco Saúde, planos estão disponíveis a partir de 3 vidas.</p>
  <h2>Como funciona o pagamento?</h2>
  <p>O custo pode ser dividido entre empresa e colaborador, pago 100% pela empresa, ou oferecido como benefício flexível.</p>`
);

fs.writeFileSync('blog/o-que-e-plano-de-saude-empresarial.html', PAGE(
  'O Que é Plano de Saúde Empresarial? | Pereira e Ventura',
  'Entenda o que é plano de saúde empresarial, suas vantagens e como contratar para sua empresa.',
  opq
));
console.log('✅ blog/o-que-e-plano-de-saude-empresarial.html');

// ─── COMO CONTRATAR ──────────────────────────────────────────
const como = ARTICLE(
  'como-contratar-bradesco-saude-empresarial','Tutorial','tag-white',
  'Como Contratar Bradesco<br/>Saúde Empresarial?',
  'Passo a passo completo para contratar o melhor plano Bradesco para sua empresa sem complicação.',
  '/images/blog-contratar-empresarial.png','Como Contratar Bradesco Saúde',
  `<h2>É difícil contratar um plano empresarial?</h2>
  <p>Não! Com o suporte da Pereira e Ventura, especialistas autorizados Bradesco, todo o processo é simples e sem burocracia.</p>
  <h2>Passo a passo para contratar</h2>
  <ol>
    <li style="margin-bottom:12px;"><i class="fa-solid fa-comments" style="color:var(--red);margin-right:8px"></i><strong>Solicite uma cotação:</strong> Preencha o formulário ou nos chame pelo WhatsApp com informações básicas da empresa.</li>
    <li style="margin-bottom:12px;"><i class="fa-solid fa-file-lines" style="color:var(--red);margin-right:8px"></i><strong>Receba a proposta:</strong> Em até 24h você recebe um comparativo com os melhores planos.</li>
    <li style="margin-bottom:12px;"><i class="fa-solid fa-magnifying-glass" style="color:var(--red);margin-right:8px"></i><strong>Escolha o plano ideal:</strong> Nossa equipe explica cada opção e tira todas as dúvidas.</li>
    <li style="margin-bottom:12px;"><i class="fa-solid fa-pen-to-square" style="color:var(--red);margin-right:8px"></i><strong>Assine digitalmente:</strong> Documentação 100% online.</li>
    <li style="margin-bottom:12px;"><i class="fa-solid fa-id-card" style="color:var(--red);margin-right:8px"></i><strong>Plano ativado!</strong> Colaboradores recebem as carteirinhas e já podem usar.</li>
  </ol>
  <h2>Documentos necessários</h2>
  <ul>
    <li><i class="fa-solid fa-check" style="color:var(--red);margin-right:8px"></i>CNPJ ativo da empresa</li>
    <li><i class="fa-solid fa-check" style="color:var(--red);margin-right:8px"></i>Lista de beneficiários (nome, CPF, data de nascimento)</li>
    <li><i class="fa-solid fa-check" style="color:var(--red);margin-right:8px"></i>Dados do responsável da empresa</li>
  </ul>`
);

fs.writeFileSync('blog/como-contratar-bradesco-saude-empresarial.html', PAGE(
  'Como Contratar Bradesco Saúde Empresarial | Pereira e Ventura',
  'Passo a passo para contratar o plano de saúde Bradesco para sua empresa. Simples, rápido e sem burocracia.',
  como
));
console.log('✅ blog/como-contratar-bradesco-saude-empresarial.html');

console.log('\n🎉 Blog pages done!');
