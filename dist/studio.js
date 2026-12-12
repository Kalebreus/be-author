const tr=(...v)=>v[lang]
const pics=['book','video','film','audio']
const line=(d)=>`<svg width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
const icons=['M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20','M3 5Q12 4 21 5Q24 12 21 19Q12 20 3 19Q0 12 3 5ZM10 9V15L15 12Z','M3 10H21V21H3ZM3 10L2 5 20 2 21 7Z M7 5L10 9M14 4L17 8','M9 5A3 3 0 0 1 15 5V12A3 3 0 0 1 9 12ZM5 11A7 7 0 0 0 19 11M12 18V22M8 22H16'].map(line)
const arrow=line('M5 19L19 5M6 5H19V18')
const track=i=>tr(
['Personagem|Incidente|Conflito|Desfecho','Público|Gancho|Demonstração|Convite','Premissa|Cena inicial|Confronto|Plano final','Conceito|Abertura|Blocos|Encerramento'],
['Character|Inciting event|Conflict|Resolution','Audience|Hook|Demo|Call to action','Premise|Opening scene|Conflict|Final shot','Concept|Intro|Segments|Closing'],
['主人公|きっかけ|葛藤|結末','視聴者|つかみ|実演|呼びかけ','設定|冒頭の場面|対立|ラストカット','企画|導入|構成|締め']
)[i].split('|')
const names=()=>tr(['Literatura','YouTube','Cinema e séries','Formato livre'],['Literature','YouTube','Film & TV','Freeform'],['小説・書籍','YouTube','映画・ドラマ','自由形式'])
function sample(i){
 const lines=tr([
 'Um mapa sem nome chega pelo correio com a letra da mãe desaparecida.|Para seguir a rota, ela precisa apagar do mapa o único caminho de volta.|Ela escolhe a ilha e desenha sua primeira carta de navegação de memória.',
 'Mostre duas fotos do mesmo objeto. “A diferença entre elas é só uma janela.”|Plano aberto da mesa. Desligue o flash, aproxime a caneca da janela e toque na tela para ajustar a luz.|Mostre o antes e o depois. “Teste hoje e me conte qual luz funcionou melhor.”',
 'INT. CABINE – NOITE. Uma fileira de luzes se apaga no horizonte.|TORRE — Arremeta! A piloto olha para o marcador de combustível. PILOTO — Não dá mais tempo.|Os pneus tocam a pista. Na janela, a última lâmpada se apaga.',
 'Som de um sino. “Quem aqui se lembra do último bonde?”|Primeiro, a cobradora relembra o trajeto. Depois, um estudante percorre a mesma rua a pé.|O sino volta, misturado ao ruído de um ônibus. “Que som você guardaria desta rua?”'
 ],[
 'An unsigned map arrives in her missing mother’s handwriting.|To follow the route she must erase the only way home.|She chooses the island and draws her first chart from memory.',
 'Show two photos. “The only difference is a window.”|Wide shot of the table. Turn off the flash, move the mug to the window and tap to adjust the light.|Compare the shots. “Try it and tell me which light worked best.”',
 'INT. COCKPIT – NIGHT. Lights fade along the horizon.|TOWER — Go around! She checks the fuel gauge. PILOT — No time.|The wheels touch down. The last light goes out.',
 'A bell rings. “Who remembers the last tram?”|A conductor recalls her route. A student walks the same street today.|The bell blends into a bus engine. “Which sound would you keep?”'
 ],[
 '行方不明の母の筆跡で描かれた地図が届く。|島に行くには帰り道を地図から消さなければならない。|島を選び、記憶を頼りに海図を描く。',
 '写真を2枚見せる。「違いは窓だけです」|机の全景。フラッシュを切り、カップを窓に近づけて明るさを調整する。|写真を比べる。「どちらの光が好きですか？」',
 '操縦席・夜。地平線の明かりが消えていく。|管制官「着陸復行！」燃料計を見る。操縦士「時間がない」|車輪が滑走路に触れ、最後の光が消える。',
 'ベルの音。「最後の路面電車を覚えていますか？」|車掌が道のりを振り返り、学生が今の街を歩く。|ベルがバスの音に重なる。「残したい音は何ですか？」'
 ])[i].split('|')
 return [formats[i][4],...lines]
}
function home(){
 const last=Object.keys(db).sort((a,b)=>db[b].time-db[a].time)[0]
 return `<section class="hero"><div class="eyebrow">${tr('Estúdio de roteiros','Script studio','脚本スタジオ')}</div>
 <h1>${tr('Sua história','Your story','あなたの物語は')}<br><em>${tr('começa aqui.','starts here.','ここから。')}</em></h1>
 <p>${tr('Transforme uma ideia em roteiro com orientação em cada etapa da escrita.','Turn an idea into a script with guidance at every step of the writing process.','アイデアを脚本に。一歩ずつ、執筆をサポートします。')}</p>
 <div class="actions"><button class="cta" onclick="document.querySelector('#formats').scrollIntoView({block:'start'});document.querySelector('.card').focus({preventScroll:true})">${tr('Criar roteiro','Create script','原稿を作成')} <b>→</b></button><a href="#guia">${line('M9 7L17 12 9 17ZM22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12')}${tr('Como funciona','How it works','使い方')}</a></div></section>
 <div class="row" id="formats"><h2>${tr('Escolha seu formato','Choose your format','形式を選ぶ')}</h2><a href="#meus">${t('Meus roteiros')} →</a></div>
 <div class="grid">${names().map((name,i)=>`<a class="card" href="#formato/${i}"><div class="photo" style="background-image:url(${pics[i]}.jpg)"><span>${icons[i]}</span></div><div class="copy"><div class="row"><h3>${name}</h3>${arrow}</div><p>${formats[i][1]}</p></div></a>`).join('')}</div>
 ${last?`<a class="recent row" href="#editar/${last}/${db[last].step}"><strong>${esc(version(db[last]).title||t('Sem título'))}</strong>${t('Continuar →')}</a>`:''}`
}
function segment(i){
 return `<section class="edit box"><a href="#inicio">← ${t('Início')}</a><div class="cover" style="background-image:linear-gradient(90deg,#08090bf5,transparent),url(${pics[i]}.jpg)">${icons[i]}<h2>${names()[i]}</h2></div><div class="row"><h3>${tr('Exemplo de roteiro','Sample script','原稿の例')}</h3><a class="cta" href="#novo/${i}">${t('Começar →')}</a></div>${sample(i).map((s,k)=>`<div class="beat"><strong>0${k+1} · ${track(i)[k]}</strong><p>${s}</p></div>`).join('')}<a class="cta" href="#novo/${i}">${t('Começar →')}</a></section>`
}
