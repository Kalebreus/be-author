// Store edits independently for each language. Machine translations stay in memory.
const cache=new Map(), failures=new Set(), engines=new Map()
let generation=0
const current=()=>languages[lang]
function sourceOf(d){return d.source||current()}
function field(d,i){
 const base=i===0?d.title:d.answers[i-1]
 const source=d.origins?.[i]||sourceOf(d)
 if(source===current())return {text:base}
 const own=d.editions?.[current()]?.[i]
 if(own!==undefined)return {text:own}
 if(!base.trim())return {text:base}
 const pair=source.split('-')[0]+'>'+current().split('-')[0]
 const key=JSON.stringify([pair,base])
 if(cache.has(key))return {text:cache.get(key)}
 return {text:base,key,pair}
}
function version(d){
 const values=Array.from({length:5},(_,i)=>field(d,i).text)
 return {title:values[0],answers:values.slice(1)}
}
function editField(i,value){
 if(!(i===0?p.title:p.answers[i-1])&&!p.origins?.[i]){
   p.origins??={}
   p.origins[i]=current()
 }
 if((p.origins?.[i]||sourceOf(p))===current()){
   if(i===0)p.title=value
   else p.answers[i-1]=value
 }else{
   p.editions??={}
   p.editions[current()]??={}
   p.editions[current()][i]=value
 }
}
function engine(pair){
 if(!engines.has(pair)){
   const [sourceLanguage,targetLanguage]=pair.split('>')
   engines.set(pair,Translator.create({sourceLanguage,targetLanguage}).catch(e=>{engines.delete(pair);throw e}))
 }
 return engines.get(pair)
}
function retryDrafts(){failures.clear();refreshDrafts()}
async function refreshDrafts(){
 const token=++generation
 const notice=document.querySelector('#translation')
 if(!notice)return
 notice.hidden=true
 const page=location.hash.split('/')[0]
 const drafts=page==='#editar'?[p]:page==='#meus'?Object.values(db):['','#inicio'].includes(page)?Object.values(db).sort((a,b)=>b.time-a.time).slice(0,1):[]
 const pending=new Map()
 let translated=false
 for(const d of drafts){
   if(!d)continue
   for(let i=0;i<(page==='#editar'?5:1);i++){
     const item=field(d,i)
     if(item.text&&(d.origins?.[i]||sourceOf(d))!==current())translated=true
     if(item.key)pending.set(item.key,item)
   }
 }
 if(!translated)return
 notice.hidden=false
 if(!pending.size){
   notice.textContent=tr('Versão em português. As edições ficam separadas por idioma.','English version. Edits are saved separately for each language.','日本語版です。編集内容は言語ごとに保存されます。')
   return
 }
 const jobs=[...pending.values()].filter(x=>!failures.has(x.key))
 if(!globalThis.Translator||!jobs.length){
   notice.textContent=tr('Tradução local indisponível para parte do texto. O original continua visível.','Local translation is unavailable for some text. The original is shown.','一部の文章を端末で翻訳できないため、原文を表示しています。')
   if(globalThis.Translator)notice.innerHTML+=' <button onclick="retryDrafts()">'+tr('Tentar novamente','Retry','再試行')+'</button>'
   return
 }
 notice.textContent=tr('Traduzindo no dispositivo…','Translating on this device…','端末で翻訳中…')
 await Promise.all(jobs.map(async item=>{
   try{
     const api=await engine(item.pair)
     const lines=item.text.split(/(\n+)/)
     for(let n=0;n<lines.length;n+=2){
       if(!lines[n].trim())continue
       const result=await api.translate(lines[n])
       if(!result.trim())throw Error()
       lines[n]=result
     }
     cache.set(item.key,lines.join(''))
   }catch{failures.add(item.key)}
 }))
 if(token===generation){
   const active=document.activeElement
   if(active?.matches('textarea,input'))active.addEventListener('blur',()=>setTimeout(()=>{if(token===generation)render(true)},180),{once:true})
   else render(true)
 }
}
