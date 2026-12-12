const strings = Object.fromEntries(`Estúdio de escrita|Writing studio|執筆スタジオ
Início|Home|ホーム
Meus roteiros|My scripts|マイ原稿
Guia rápido|Quick guide|使い方
Tema|Theme|テーマ
Idioma|Language|言語
✷ HQ|✷ Comics|✷ マンガ
◐ Noir|◐ Noir|◐ ノワール
♜ Gótico|♜ Gothic|♜ ゴシック
✦ ESTÚDIO DE CRIAÇÃO|✦ CREATIVE STUDIO|✦ 創作スタジオ
Seu primeiro|Your first|はじめての
roteiro|script|脚本は
começa aqui!|starts here!|ここから！
Da ideia à última cena, vamos escrever juntos, passo a passo.|From the first idea to the final scene, let’s write together, step by step.|アイデアから最後のシーンまで、一歩ずつ一緒に書きましょう。
O que você quer criar?|What would you like to create?|何を書きたいですか？
← Meus roteiros|← My scripts|← マイ原稿
Armazenamento indisponível|Storage unavailable|保存できません
✓ Salvo neste navegador|✓ Saved in this browser|✓ このブラウザに保存しました
Salvamento automático ao escrever|Autosaves as you type|入力すると自動保存されます
Sem espaço para salvar. Baixe uma cópia na revisão.|Storage full. Download a copy in Review.|空き容量がありません。確認画面でダウンロードしてください。
Sem título|Untitled|無題
Excluir este roteiro deste navegador?|Delete this script from this browser?|このブラウザからこの原稿を削除しますか？
Não foi possível atualizar o armazenamento.|Could not update browser storage.|保存データを更新できませんでした。
Preencher esta parte →|Write this section →|この部分を書く →
← Voltar|← Back|← 戻る
Imprimir / PDF|Print / PDF|印刷・PDF
Baixar TXT ↓|Download TXT ↓|TXTで保存 ↓
Título provisório|Working title|仮タイトル
Minha primeira ideia|My first idea|最初のアイデア
Exemplo — |Example — |例　 
Entre direto na ação. Experimente começar com uma pergunta ou uma surpresa.|Jump into the action. Try opening with a question or a surprise.|すぐに本題に入りましょう。問いかけや意外な出来事から始めてみてください。
Separe cada momento em um parágrafo. Mostre o que muda de um para o outro.|Give each moment its own paragraph. Show what changes between them.|場面ごとに段落を分け、何が変わったかを描きましょう。
Retome a ideia inicial e mostre o que mudou.|Return to the opening idea and show what changed.|最初のアイデアに立ち返り、何が変わったかを示しましょう。
Escreva aqui, do seu jeito…|Write here in your own words…|自分の言葉で書いてみましょう…
Revisar roteiro →|Review script →|原稿を確認 →
Continuar →|Continue →|続ける →
+ Novo roteiro|+ New script|＋ 新規作成
Os roteiros ficam neste navegador. Baixe uma cópia antes de limpar os dados.|Scripts are stored in this browser. Download a copy before clearing your browsing data.|原稿はこのブラウザに保存されます。閲覧データを消去する前に原稿をダウンロードしてください。
partes|sections|項目
Excluir|Delete|削除
Seu primeiro roteiro pode começar com uma frase.|Your first script can start with a single sentence.|最初の一文から始めましょう。
Escolha um formato e escreva uma ideia para vê-la aqui.|Choose a format and write down an idea to see it here.|形式を選んでアイデアを書くと、ここに表示されます。
Escolher formato →|Choose a format →|形式を選ぶ →
1. Escolha o formato|1. Choose a format|1. 形式を選ぶ
Use Livro para uma narrativa, YouTube para vídeos, Filme ou série para cenas e Formato livre para outros projetos.|Choose Book for stories, YouTube for videos, Film or series for scenes, or Freeform for other projects.|物語には「本」、動画には「YouTube」、シーンの執筆には「映画・ドラマ」、その他の作品には「自由形式」を選びます。
2. Resuma em uma frase|2. Sum it up in one sentence|2. 一文にまとめる
Experimente completar “Alguém quer ___, mas ___”. Para um vídeo, tente “Depois de assistir, você vai conseguir ___”.|Try completing “Someone wants ___, but ___.” For a video, try “After watching, you’ll be able to ___.”|「主人公は___したい。でも___」を埋めてみましょう。動画なら「これを見ると___できるようになります」と考えてみてください。
3. Monte a sequência|3. Plan the sequence|3. 流れを組み立てる
Apresente uma pergunta no início, explore as dificuldades no meio e entregue uma resposta no fim. Use as abas para escrever na ordem que preferir.|Open with a question, explore the obstacles in the middle and answer it at the end. Use the tabs to write in any order.|冒頭で問いを投げかけ、中盤で課題を掘り下げ、最後に答えを示します。タブを使えば好きな順番で書けます。
4. Leia em voz alta|4. Read aloud|4. 声に出して読む
Na revisão, corte repetições e confira se o final cumpre a promessa do início. Baixe o texto ou escolha Salvar como PDF na impressão.|Remove repetition and check that the ending delivers on the opening promise. Download the text or select Save as PDF when printing.|重複を削り、冒頭で示したことに結末で応えているか確認します。テキストをダウンロードするか、印刷画面で「PDFに保存」を選びます。
Começar →|Get started →|始める →`.split('\n').map(line=>{const row=line.split('|');return [row[0],row]}))
const languages=['pt-BR','en','ja']
let lang=0
try{lang=Math.max(0,languages.indexOf(localStorage.language))}catch{}
const t=s=>strings[s]?.[lang]??s
const translated=[
null,
[
['Book','Build characters and shape your story.','Who is the main character and what do they want?','A mapmaker wants to find the island where she was born.','What disrupts everyday life?','What blocks the main character’s path? What choice do they face?','How does that choice change their life?'],
['YouTube','Plan videos that hold attention.','Who is the video for and what will they learn?','Teach beginners to take photos with a phone.','What line or image will grab attention in the first few seconds?','What steps will you show? Include narration and visuals.','How will you recap the lesson and invite viewers to take action?'],
['Film or series','Write scenes, dialogue and twists.','Who needs to do what, and what’s at stake?','A pilot must land before the city goes dark.','Where and when does the scene start? What do we see and hear?','What conflict arises? Write the action and dialogue.','What image ends the scene or opens the next episode?'],
['Freeform','Shape a podcast, play or any other idea.','What’s the format, audience and central idea?','A podcast where neighbors share memories of their neighborhood.','How will you introduce the subject?','In what order will the key moments unfold?','What feeling or message should linger?']
],[
['本','登場人物を描き、物語を組み立てましょう。','主人公は誰で、何を望んでいますか？','地図職人が自分の生まれた島を探している。','何が日常を変えますか？','何が主人公の行く手を阻み、どんな選択を迫りますか？','その選択で主人公の人生はどう変わりますか？'],
['YouTube','視聴者を引き込む動画を企画しましょう。','誰に向けた動画で、何を学べますか？','初心者にスマホでの写真の撮り方を教える。','最初の数秒で、どんな言葉や映像で興味を引きますか？','どんな手順を見せますか？ナレーションと映像を書きましょう。','要点をどうまとめ、視聴者にどんな行動を呼びかけますか？'],
['映画・ドラマ','シーンやセリフ、意外な展開を描きましょう。','誰が何をする必要があり、何が懸かっていますか？','街が停電する前にパイロットは着陸しなければならない。','いつ、どこで始まりますか？何が見え、何が聞こえますか？','どんな対立が起こりますか？動作とセリフを書きましょう。','どんな映像で場面を終えますか？次回にどうつなげますか？'],
['自由形式','ポッドキャストや舞台などのアイデアを形にしましょう。','形式、対象となる人、中心となるテーマは何ですか？','住民が街の思い出を語るポッドキャスト。','どのように話題を紹介しますか？','大切な場面をどの順番で見せますか？','どんな感情やメッセージを残したいですか？']
]]
const picker=document.querySelector('#language')
const header=document.querySelector('header')
const items=[...header.querySelectorAll('nav a,.themes button')].map(el=>[el,el.textContent])
function localize(){
 document.documentElement.lang=picker.value=languages[lang]
 document.title='Be Author • '+t('Estúdio de escrita')
 const options=[['Português','Inglês','Japonês'],['Portuguese','English','Japanese'],['ポルトガル語','英語','日本語']][lang]
 Array.from(picker.options).forEach((opt,i)=>opt.textContent=options[i])
 picker.setAttribute('aria-label',t('Idioma'))
 header.querySelector('.themes').setAttribute('aria-label',t('Tema'))
 items.forEach(([el,key])=>el.textContent=t(key))
 labels=[['Ideia','Início','Meio','Fim','Revisão'],['Idea','Opening','Middle','Ending','Review'],['構想','冒頭','中盤','結末','確認']][lang]
 formats=lang?translated[lang].map(([name,desc,...rest],i)=>[name,desc,original[i][2],...rest]):original
}
picker.onchange=()=>{
 if(!languages.includes(picker.value))return
 lang=languages.indexOf(picker.value)
 try{localStorage.language=picker.value}catch{}
 localize()
 render()
}
