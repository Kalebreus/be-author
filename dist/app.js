const main=document.querySelector('main'), themes=['hq','noir','gotico'],buttons=[...document.querySelectorAll('.themes button')]
function theme(i){document.body.className=themes[i];buttons.forEach((b,j)=>{b.className=i===j?'on':'';b.setAttribute('aria-pressed',i===j)});try{localStorage.visual=i}catch{}}
buttons.forEach((b,i)=>b.onclick=()=>theme(i))
let db={}
try{db=JSON.parse(localStorage.roteiros||'{}');theme(+localStorage.visual||0)}catch{theme(0)}
for(const draft of Object.values(db))draft.source??=current()
try{if(Object.keys(db).length)localStorage.roteiros=JSON.stringify(db)}catch{}
let formats,labels
const original=[
['Livro','Desenvolva personagens e construa sua história.','#9bd6ff','Quem é o protagonista e o que ele deseja?','Uma cartógrafa quer encontrar a ilha onde nasceu.','Que acontecimento quebra a rotina?','O que impede o protagonista de avançar? Que escolha ele enfrenta?','Como a escolha muda a vida dele?'],
['YouTube','Planeje vídeos que prendem a atenção.','#ff9b89','Para quem é o vídeo e o que a pessoa vai aprender?','Ensinar iniciantes a fotografar com o celular.','Qual frase ou imagem vai prender a atenção nos primeiros segundos?','Quais passos você vai mostrar? Inclua falas e imagens.','Como vai resumir o aprendizado e convidar o público a agir?'],
['Filme ou série','Crie cenas, diálogos e reviravoltas.','#bda4fa','Quem precisa fazer o quê e o que está em jogo?','Uma piloto precisa pousar antes que a cidade apague.','Onde e quando começa a cena? O que vemos e ouvimos?','Qual conflito aparece? Escreva ações e falas.','Qual imagem encerra a cena ou abre o próximo episódio?'],
['Formato livre','Dê forma a um podcast, peça ou outra ideia.','#90dfb5','Qual é o formato, o público e a ideia central?','Um podcast de memórias do bairro contado por moradores.','Como você vai apresentar o assunto?','Em que ordem entram os principais momentos?','Que sensação ou mensagem deve ficar?']]
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
localize()
let id,p,step,ok=true
function save(){
 db[id]=p;p.time=Date.now()
 try{localStorage.roteiros=JSON.stringify(db);ok=true}catch{ok=false}
 const status=document.querySelector('#status')
 if(status)status.textContent=ok?t('✓ Salvo neste navegador'):t('Sem espaço para salvar. Baixe uma cópia na revisão.')
}
function openStep(n){location.hash='editar/'+id+'/'+n}
function change(field,v){editField(field==='title'?0:step+1,v);save()}
function download(){
 const draft=version(p)
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([[draft.title||t('Sem título'),formats[p.type][0],...draft.answers.map((s,i)=>labels[i]+'\n'+s)].join('\n\n')],{type:'text/plain;charset=utf-8'}))
 a.download=(draft.title||t('Sem título'))+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function removeDraft(key){
 const dialog=document.createElement('dialog')
 dialog.className='box'
 dialog.innerHTML=`<form method="dialog"><p>${t('Excluir este roteiro deste navegador?')}</p><div class="row"><button value="cancel" autofocus>${tr('Cancelar','Cancel','キャンセル')}</button><button value="delete" class="cta">${t('Excluir')}</button></div></form>`
 document.body.append(dialog)
 dialog.onclose=()=>{
 dialog.remove()
 if(dialog.returnValue!=='delete')return
 delete db[key];try{localStorage.roteiros=JSON.stringify(db)}catch{alert(t('Não foi possível atualizar o armazenamento.'))}render()
 }
 dialog.showModal()
}
function editor(){
 const draft=version(p)
 const f=formats[p.type]
 labels=[...track(p.type),labels[4]]
 return `<section class="box edit"><div class="row"><a href="#meus">${t('← Meus roteiros')}</a><small id="status">${!ok?t('Armazenamento indisponível'):db[id]?t('✓ Salvo neste navegador'):t('Salvamento automático ao escrever')}</small></div>
 <h2>${f[0]} · ${labels[step]}</h2>
 <div class="steps">${labels.map((l,i)=>`<button class="${step===i?'current':''}" onclick="openStep(${i})">${l}</button>`).join('')}</div>
 ${step===4?`<article><h2>${esc(draft.title||t('Sem título'))}</h2>${draft.answers.map((v,i)=>`<h3>${labels[i]}</h3><p>${esc(v)||'<button onclick="openStep('+i+')"> '+t('Preencher esta parte →')+'</button>'}</p>`).join('')}</article><div class="row tools"><button onclick="openStep(3)">${t('← Voltar')}</button><button onclick="print()">${t('Imprimir / PDF')}</button><button class="cta" onclick="download()">${t('Baixar TXT ↓')}</button></div>`:`
 ${step===0?`<label>${t('Título provisório')}<input placeholder="${t('Minha primeira ideia')}" value="${esc(draft.title)}" oninput="change('title',this.value)"></label>`:''}
 <label for="answer">${f[step===0?3:step+4]}</label>
 <p class="hint">${t("Exemplo — ")}${sample(p.type)[step]}</p>
 <textarea id="answer" placeholder="${t('Escreva aqui, do seu jeito…')}" oninput="change('answer',this.value)">${esc(draft.answers[step])}</textarea>
 <div class="row"><button onclick="step?openStep(step-1):location.hash='inicio'">${t('← Voltar')}</button><button class="cta" onclick="save();openStep(step+1)">${step===3?t('Revisar roteiro →'):t('Continuar →')}</button></div>`}
 </section>`
}
function library(){
 return `<div class="row"><h2>${t('Meus roteiros')}</h2><a class="cta" href="#inicio">${t('+ Novo roteiro')}</a></div><p>${t('Os roteiros ficam neste navegador. Baixe uma cópia antes de limpar os dados.')}</p>`+
 (Object.entries(db).sort((a,b)=>b[1].time-a[1].time).map(([k,v])=>`<section class="box edit row"><div><h3>${esc(version(v).title||t('Sem título'))}</h3><p>${formats[v.type][0]} · ${version(v).answers.filter(x=>x.trim()).length}/4 ${t("partes")} · ${new Date(v.time).toLocaleDateString(languages[lang])}</p></div><button onclick="removeDraft('${k}')">${t('Excluir')}</button><a class="cta" href="#editar/${k}/${v.step}">${t('Continuar →')}</a></section>`).join('')||`<section class="box edit"><h3>${t('Seu primeiro roteiro pode começar com uma frase.')}</h3><p>${t('Escolha um formato e escreva uma ideia para vê-la aqui.')}</p><a href="#inicio">${t('Escolher formato →')}</a></section>`)
}
function render(quiet=false){
 let [page,key,n]=location.hash.slice(1).split('/')
 if(page==='novo'&&/^[0-3]$/.test(key)){
 id=String(Date.now());p={source:current(),title:'',type:+key,answers:['','','',''],step:0};step=0
 history.replaceState(null,'','#editar/'+id+'/0');page='editar';key=id;n='0'
 }
 let html
 if(page==='editar'&&/^\d+$/.test(key)&&(db[key]||key===id)){
 id=key;p=db[key]||p;step=/^[0-4]$/.test(n)?+n:0;p.step=step;if(db[id]&&quiet!==true)save();html=editor()
 }else if(page==='meus')html=library()
 else if(page==="formato"&&/^[0-3]$/.test(key))html=segment(+key)
 else if(page==='guia')html=`<section class="box edit"><h2>${t('Guia rápido')}</h2><h3>${t('1. Escolha o formato')}</h3><p>${t('Use Livro para uma narrativa, YouTube para vídeos, Filme ou série para cenas e Formato livre para outros projetos.')}</p><h3>${t('2. Resuma em uma frase')}</h3><p>${t('Experimente completar “Alguém quer ___, mas ___”. Para um vídeo, tente “Depois de assistir, você vai conseguir ___”.')}</p><h3>${t('3. Monte a sequência')}</h3><p>${t('Apresente uma pergunta no início, explore as dificuldades no meio e entregue uma resposta no fim. Use as abas para escrever na ordem que preferir.')}</p><h3>${t('4. Leia em voz alta')}</h3><p>${t('Na revisão, corte repetições e confira se o final cumpre a promessa do início. Baixe o texto ou escolha Salvar como PDF na impressão.')}</p><a class="cta" href="#inicio">${t('Começar →')}</a></section>`
 else{page='inicio';html=home()}
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+page))
 main.innerHTML=html;main.style.animation='none';void main.offsetWidth;main.style.animation='';if(quiet!==true)window.scrollTo(0,0);refreshDrafts()
}
window.onhashchange=render;render()
