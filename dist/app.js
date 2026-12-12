const main=document.querySelector('main'), themes=['hq','noir','gotico'],buttons=[...document.querySelectorAll('.themes button')]
function theme(i){document.body.className=themes[i];buttons.forEach((b,j)=>{b.className=i===j?'on':'';b.setAttribute('aria-pressed',i===j)});try{localStorage.visual=i}catch{}}
buttons.forEach((b,i)=>b.onclick=()=>theme(i))
let db={}
try{db=JSON.parse(localStorage.roteiros||'{}');theme(+localStorage.visual||0)}catch{theme(0)}
const svg=(body,w=240,h=140)=>'<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'" stroke="#111" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="#fff">'+body+'</svg>'
const stars='<path d="M42 28l4 13 12 4-12 4-4 13-4-13-12-4 12-4zM195 83l4 13 13 4-13 4-4 13-4-13-12-4 12-4z"/><path d="M178 30l9-13m0 20 16-6M55 99l-15 8m20 1-7 12"/>'
const hero=svg(`<g stroke="none" fill="#111">${Array.from({length:45},(_,i)=>'<path transform="translate(285 164) rotate('+i*8+')" d="M'+(138+i%6*19)+' 0L470 -5V6Z"/>').join('')}</g>
<path stroke-width="5" d="M65 350Q56 302 105 294Q89 248 148 251Q137 209 194 215Q208 157 275 187Q313 126 373 172Q442 121 473 190Q536 157 551 221Q622 199 620 271V365Z"/>
<path fill="#111" d="M111 287L185 224 135 209 231 193 202 115 278 144 295 47 327 120 441 56 413 135 543 113 455 198 522 233 392 239 408 313 322 259 253 317 255 254Z"/>
<path fill="#fff" d="M147 266L251 190 233 145 297 169 306 97 328 148 410 93 388 168 494 137 423 201 465 217 368 221 383 278 321 238 277 281 285 232Z"/>
<g transform="translate(115 279) rotate(-31)" stroke-width="6">
<path fill="#ff8d96" d="M355 -36H414Q451 -36 451 0T414 36H355Z"/>
<path fill="#ffd29e" d="M0 0L100 -36H364V36H100Z"/>
<path fill="#111" d="M0 0L39 -14Q31 0 39 14Z"/>
<path fill="var(--red)" d="M100 -36H354V36H100Q123 22 101 12Q126 0 101 -12Q121 -24 100 -36Z"/>
<path fill="#111" opacity=".35" d="M108 13H350V34H108L115 24Z"/>
<path d="M108 -12H343M108 12H343M341 -38H382V38H341Z" fill="#ccc"/>
<path stroke-width="3" d="M350 -37V36M372 -37V36M386 15H430M70 15L88 9M77 -17L94 -21"/>
<path stroke="white" d="M132 -24H299M394 -23H418"/></g>
<g transform="translate(42 20) scale(1.5)">${stars}</g><g transform="translate(375 115)">${stars}</g>
<path fill="none" stroke-width="6" d="M115 279Q22 311 82 312T54 344"/> `,580,340)
const arts=[
'<g transform="rotate(-10 120 70)"><path fill="#296bc2" d="M54 32H185V119H134Q123 133 109 119H54Z"/><path d="M61 22Q96 14 120 35Q145 15 178 22V109Q142 102 120 118Q92 101 61 109Z"/><path fill="none" stroke-width="3" d="M120 35V117M73 41Q91 38 107 48M73 55Q91 52 107 62M73 69Q91 66 107 76M73 83L95 85M133 48Q145 38 166 41M133 62L166 55M133 76L166 69M133 90L153 85"/></g>',
'<g transform="rotate(8 120 70)"><rect x="60" y="35" width="126" height="87" rx="21" fill="#111"/><rect x="56" y="28" width="126" height="87" rx="21" fill="#ff4038"/><path d="M104 48L144 71 104 95Z"/><path stroke="white" d="M68 54Q68 40 83 40H95"/></g>',
'<g transform="rotate(-9 120 70)"><path fill="#222" d="M61 53H179V121H61Z"/><path d="M61 53L69 31 182 14 185 36 61 55V74H179V53Z"/><path stroke-width="10" d="M86 33L102 44M118 28L134 39M150 23L166 34M84 58L74 69M116 58L106 69M148 58L138 69"/><path stroke="white" stroke-width="3" d="M74 90H166M74 105H141"/></g>',
'<g transform="rotate(-9 120 70)"><path fill="#111" d="M69 31H175V121H69Z"/><path d="M64 23H169V115H64Z"/><path d="M79 15V33M101 15V33M123 15V33M145 15V33M80 53H128M80 69H112M80 85H98"/><path fill="#ffdb3e" d="M109 103L116 78 170 31 187 50 132 98Z"/><path d="M116 78L132 98M159 41L175 59"/></g>']
let formats,labels
const original=[
['Livro','Desenvolva personagens e construa sua história.','#9bd6ff','Quem é o protagonista e o que ele deseja?','Uma cartógrafa quer encontrar a ilha onde nasceu.','Que acontecimento quebra a rotina?','O que impede o protagonista de avançar? Que escolha ele enfrenta?','Como a escolha muda a vida dele?'],
['YouTube','Planeje vídeos que prendem a atenção.','#ff9b89','Para quem é o vídeo e o que a pessoa vai aprender?','Ensinar iniciantes a fotografar com o celular.','Qual frase ou imagem vai prender a atenção nos primeiros segundos?','Quais passos você vai mostrar? Inclua falas e imagens.','Como vai resumir o aprendizado e convidar o público a agir?'],
['Filme ou série','Crie cenas, diálogos e reviravoltas.','#bda4fa','Quem precisa fazer o quê e o que está em jogo?','Uma piloto precisa pousar antes que a cidade apague.','Onde e quando começa a cena? O que vemos e ouvimos?','Qual conflito aparece? Escreva ações e falas.','Qual imagem encerra a cena ou abre o próximo episódio?'],
['Formato livre','Dê forma a um podcast, peça ou outra ideia.','#90dfb5','Qual é o formato, o público e a ideia central?','Um podcast de memórias do bairro contado por moradores.','Como você vai apresentar o assunto?','Em que ordem entram os principais momentos?','Que sensação ou mensagem deve ficar?']]
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const home=()=>`<section class="hero box"><span class="tag">${t('✦ ESTÚDIO DE CRIAÇÃO')}</span><h1>${t('Seu primeiro')}<br>${t('roteiro')}<span style="color:var(--red);-webkit-text-stroke:2px black"> ${t('começa aqui!')}</span></h1><p>${t('Da ideia à última cena, vamos escrever juntos, passo a passo.')}</p>${hero}</section><h2>${t('O que você quer criar?')}</h2><div class="grid">${formats.map(([name,desc,bg],i)=>`<a class="box card" href="#novo/${i}"><div class="art" style="--bg:${bg}">${svg(stars+arts[i])}</div><div class="copy"><div class="row"><h3>${name}</h3><span class="arrow">→</span></div><p>${desc}</p></div></a>`).join('')}</div>`
localize()
let id,p,step,ok=true
function save(){
 db[id]=p;p.time=Date.now()
 try{localStorage.roteiros=JSON.stringify(db);ok=true}catch{ok=false}
 const status=document.querySelector('#status')
 if(status)status.textContent=ok?t('✓ Salvo neste navegador'):t('Sem espaço para salvar. Baixe uma cópia na revisão.')
}
function openStep(n){location.hash='editar/'+id+'/'+n}
function change(field,v){if(field==='title')p.title=v;else p.answers[step]=v;save()}
function download(){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([[p.title||t('Sem título'),formats[p.type][0],...p.answers.map((s,i)=>labels[i]+'\n'+s)].join('\n\n')],{type:'text/plain;charset=utf-8'}))
 a.download=(p.title||'Roteiro')+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function removeDraft(key){
 if(!confirm(t('Excluir este roteiro deste navegador?')))return
 delete db[key];try{localStorage.roteiros=JSON.stringify(db)}catch{alert(t('Não foi possível atualizar o armazenamento.'))}render()
}
function editor(){
 const f=formats[p.type]
 return `<section class="box edit"><div class="row"><a href="#meus">${t('← Meus roteiros')}</a><small id="status">${!ok?t('Armazenamento indisponível'):db[id]?t('✓ Salvo neste navegador'):t('Salvamento automático ao escrever')}</small></div>
 <h2>${f[0]} · ${labels[step]}</h2>
 <div class="steps">${labels.map((l,i)=>`<button class="${step===i?'current':''}" onclick="openStep(${i})">${l}</button>`).join('')}</div>
 ${step===4?`<article><h2>${esc(p.title||t('Sem título'))}</h2>${p.answers.map((v,i)=>`<h3>${labels[i]}</h3><p>${esc(v)||'<button onclick="openStep('+i+')"> '+t('Preencher esta parte →')+'</button>'}</p>`).join('')}</article><div class="row tools"><button onclick="openStep(3)">${t('← Voltar')}</button><button onclick="print()">${t('Imprimir / PDF')}</button><button class="cta" onclick="download()">${t('Baixar TXT ↓')}</button></div>`:`
 ${step===0?`<label>${t('Título provisório')}<input placeholder="${t('Minha primeira ideia')}" value="${esc(p.title)}" oninput="change('title',this.value)"></label>`:''}
 <label for="answer">${f[step===0?3:step+4]}</label>
 <p>${step===0?t('Exemplo — ')+f[4]:['',t('Entre direto na ação. Experimente começar com uma pergunta ou uma surpresa.'),t('Separe cada momento em um parágrafo. Mostre o que muda de um para o outro.'),t('Retome a ideia inicial e mostre o que mudou.')][step]}</p>
 <textarea id="answer" placeholder="${t('Escreva aqui, do seu jeito…')}" oninput="change('answer',this.value)">${esc(p.answers[step])}</textarea>
 <div class="row"><button onclick="step?openStep(step-1):location.hash='inicio'">${t('← Voltar')}</button><button class="cta" onclick="save();openStep(step+1)">${step===3?t('Revisar roteiro →'):t('Continuar →')}</button></div>`}
 </section>`
}
function library(){
 return `<div class="row"><h2>${t('Meus roteiros')}</h2><a class="cta" href="#inicio">${t('+ Novo roteiro')}</a></div><p>${t('Os roteiros ficam neste navegador. Baixe uma cópia antes de limpar os dados.')}</p>`+
 (Object.entries(db).sort((a,b)=>b[1].time-a[1].time).map(([k,v])=>`<section class="box edit row"><div><h3>${esc(v.title||t('Sem título'))}</h3><p>${formats[v.type][0]} · ${v.answers.filter(x=>x.trim()).length}/4 ${t("partes")} · ${new Date(v.time).toLocaleDateString(languages[lang])}</p></div><button onclick="removeDraft('${k}')">${t('Excluir')}</button><a class="cta" href="#editar/${k}/${v.step}">${t('Continuar →')}</a></section>`).join('')||`<section class="box edit"><h3>${t('Seu primeiro roteiro pode começar com uma frase.')}</h3><p>${t('Escolha um formato e escreva uma ideia para vê-la aqui.')}</p><a href="#inicio">${t('Escolher formato →')}</a></section>`)
}
function render(){
 let [page,key,n]=location.hash.slice(1).split('/')
 if(page==='novo'&&/^[0-3]$/.test(key)){
 id=String(Date.now());p={title:'',type:+key,answers:['','','',''],step:0};step=0
 history.replaceState(null,'','#editar/'+id+'/0');page='editar';key=id;n='0'
 }
 let html
 if(page==='editar'&&/^\d+$/.test(key)&&(db[key]||key===id)){
 id=key;p=db[key]||p;step=/^[0-4]$/.test(n)?+n:0;p.step=step;if(db[id])save();html=editor()
 }else if(page==='meus')html=library()
 else if(page==='guia')html=`<section class="box edit"><h2>${t('Guia rápido')}</h2><h3>${t('1. Escolha o formato')}</h3><p>${t('Use Livro para uma narrativa, YouTube para vídeos, Filme ou série para cenas e Formato livre para outros projetos.')}</p><h3>${t('2. Resuma em uma frase')}</h3><p>${t('Experimente completar “Alguém quer ___, mas ___”. Para um vídeo, tente “Depois de assistir, você vai conseguir ___”.')}</p><h3>${t('3. Monte a sequência')}</h3><p>${t('Apresente uma pergunta no início, explore as dificuldades no meio e entregue uma resposta no fim. Use as abas para escrever na ordem que preferir.')}</p><h3>${t('4. Leia em voz alta')}</h3><p>${t('Na revisão, corte repetições e confira se o final cumpre a promessa do início. Baixe o texto ou escolha Salvar como PDF na impressão.')}</p><a class="cta" href="#inicio">${t('Começar →')}</a></section>`
 else{page='inicio';html=home()}
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+page))
 main.innerHTML=html;main.style.animation='none';void main.offsetWidth;main.style.animation='';window.scrollTo(0,0)
}
window.onhashchange=render;render()
