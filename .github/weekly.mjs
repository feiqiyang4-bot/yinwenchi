// 每周生成一条示范案例。只取公开元数据，严格限制字段和链接，数据不进入 shell。
import fs from 'node:fs'
import {setTimeout as wait} from 'node:timers/promises'
const stamp=ms=>new Date(ms+28800000).toISOString().slice(0,10)
const now=Date.now(),today=stamp(now),since=stamp(now-45*86400000)
const site='https://feiqiyang4-bot.github.io/yinwenchi/'
const repo='https://github.com/feiqiyang4-bot/yinwenchi'
const previous=fs.existsSync('practice.md')?fs.readFileSync('practice.md','utf8'):''
const prior=(previous.match(/10\.1007\/s11192-\d{3}-\d{5}-[\da-z]/g)||[])
async function request(path){
 await wait(1150)
 const res=await fetch('https://api.crossref.org/'+path,{signal:AbortSignal.timeout(20000),redirect:'error',headers:{'User-Agent':'Yinwenchi-education/1.0 (https://github.com/feiqiyang4-bot/yinwenchi)'}})
 if(!res.ok)throw Error('crossref '+res.status)
 return (await res.json()).message
}
function read(item){
 const t=item.title?.[0]?.trim(),d=item.DOI?.toLowerCase(),date=item.published?.['date-parts']?.[0]?.map(v=>String(v).padStart(2,'0')).join('-')
 if(!/^10\.1007\/s11192-\d{3}-\d{5}-[\da-z]$/.test(d)||!t||!/^[\p{L}\p{N} ,.:;()’'“”?!\-–—]{18,164}$/u.test(t)||/retract|erratum|correction|withdraw|corrigendum|expression of concern|https?|www\./i.test(t))return
 if(!/^20\d\d-\d\d-\d\d$/.test(date)||date<since||date>today||prior.includes(d)||item['update-to']?.length||item['updated-by']?.length)return
 return {t,d,date}
}
async function update(){
 const path='journals/0138-9130/works?filter=type:journal-article,from-pub-date:'+since+',until-pub-date:'+today+'&select=title,DOI,published&rows=50&sort=published&order=desc'
 const list=(await request(path)).items.map(read).filter(Boolean)
 const selected=[]
 for(const {d,t} of list.slice(0,7)){
  if(selected.some(r=>r.d===d||r.t===t))continue
  const r=read(await request('works/'+d))
  if(r?.t===t)selected.push(r)
  if(selected.length===2)break
 }
 if(selected.length!==2)throw Error('没有两条符合条件的新题录')
 const [a,b]=selected
 const correct=Math.floor(now/604800000)%2===0
 const input=[a.t+'  '+(correct?a.d:b.d),b.t+'  '+(correct?b.d:a.d)]
 const fragment=encodeURIComponent(JSON.stringify([a.t,correct?a.d:b.d,b.t,correct?b.d:a.d]))
 const out=['# 本周引文练习 · '+today,'','**这两条 DOI 都能解析。它们跟各自的题名对得上吗？**','','选自 Scientometrics 近期公开题录。练习可能刻意调换两条 DOI，请勿直接用于引用。','','```text',...input,'```','','[用引文尺核对这两行]('+site+'#pair='+fragment+') · [核对指南]('+site+'guide.html)','','<details><summary>核完再看答案</summary>','',correct?'这周两条题名都与登记题名相符。':'这周两条 DOI 被调换了。请对照下方登记题名。','',...selected.map(r=>'- '+r.date+'　['+r.t+'](https://doi.org/'+r.d+')'),'','</details>','','登记日期与题名取自 [Crossref](https://www.crossref.org/)。同一出版物的在线与印刷时间可能不同。核对题录后还需回到原文确认研究内容。','','[免费下载组会工作纸和工具选用表]('+repo+'/releases/latest) · [查看往期](https://github.com/feiqiyang4-bot/yinwenchi/commits/main/practice.md)',''].join('\n')
 fs.writeFileSync('practice.md',out)
 console.log('Checked:',...selected.map(s=>s.d))
}
if(!previous.startsWith('# 本周引文练习 · '+today)){
 try{await update()}catch(e){console.error('保留上次可用练习',e.message);process.exitCode=1}
}
