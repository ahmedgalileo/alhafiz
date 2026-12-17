window.Sound=(()=>{
 const native=window.webkit?.messageHandlers?.hafiz
 const sources=['Husary_128kbps','Husary_Muallim_128kbps','Minshawy_Murattal_128kbps','Minshawy_Teacher_128kbps','Abdul_Basit_Murattal_64kbps']
 const player=new Audio(),packs={},banks={}
 let listening=false,reader=0,seq=0,voice='',recorder,stream,speech,timeout,fetcher,blobURL,recordTimer
 const state=(m,rec=false,busy=false)=>audioState(m,rec,busy,!!voice)
 const tell=m=>window.storyMessage?.(m)
 const post=cmd=>native?.postMessage({cmd,seq})
 function release(){
  clearTimeout(recordTimer)
  if(recorder?.state==='recording')recorder.stop()
  stream?.getTracks().forEach(t=>t.stop());recorder=null;stream=null
 }
 function stop(){
  ++seq;listening=false;clearTimeout(timeout);fetcher?.abort();speech?.abort();speech=null
  player.onended=player.onerror=null;player.pause();player.removeAttribute('src')
  if(blobURL)URL.revokeObjectURL(blobURL);blobURL=null
  release();post('cancel')
 }
 function forget(){if(voice.startsWith('blob:'))URL.revokeObjectURL(voice);voice=''}
 function unlock(){
  if(native||player.readyState)return
  player.src='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA=='
  player.play().catch(()=>{})
 }
 function packed(name,id){
  if(!packs[name])packs[name]=new Promise((ok,fail)=>{
   const script=document.createElement('script');script.src=name+'.js'
   script.onload=()=>{script.remove();ok()};script.onerror=()=>{delete packs[name];script.remove();fail()}
   document.head.append(script)
  })
  return packs[name].then(()=>{if(!banks[id])throw Error();return 'data:audio/mpeg;base64,'+banks[id]})
 }
 const bundled=(id)=>!reader&&(+id.slice(0,3)===1||+id.slice(0,3)>=78)
 async function source(id,token,download){
  if(id==='voice')return voice
  if(bundled(id))return packed('audio'+({"001001": 0, "001002": 0, "001003": 0, "001004": 0, "001005": 0, "001006": 0, "001007": 0, "078001": 0, "078002": 0, "078003": 0, "078004": 0, "078005": 0, "078006": 0, "078007": 0, "078008": 0, "078009": 0, "078010": 0, "078011": 0, "078012": 0, "078013": 0, "078014": 0, "078015": 0, "078016": 0, "078017": 0, "078018": 0, "078019": 0, "078020": 0, "078021": 0, "078022": 0, "078023": 0, "078024": 0, "078025": 0, "078026": 0, "078027": 0, "078028": 0, "078029": 0, "078030": 0, "078031": 0, "078032": 0, "078033": 0, "078034": 0, "078035": 0, "078036": 0, "078037": 0, "078038": 0, "078039": 0, "078040": 0, "079001": 0, "079002": 0, "079003": 0, "079004": 0, "079005": 0, "079006": 0, "079007": 0, "079008": 0, "079009": 0, "079010": 0, "079011": 0, "079012": 0, "079013": 0, "079014": 0, "079015": 0, "079016": 0, "079017": 0, "079018": 0, "079019": 0, "079020": 0, "079021": 0, "079022": 0, "079023": 0, "079024": 1, "079025": 1, "079026": 1, "079027": 1, "079028": 1, "079029": 1, "079030": 1, "079031": 1, "079032": 1, "079033": 1, "079034": 1, "079035": 1, "079036": 1, "079037": 1, "079038": 1, "079039": 1, "079040": 1, "079041": 1, "079042": 1, "079043": 1, "079044": 1, "079045": 1, "079046": 1, "080001": 1, "080002": 1, "080003": 1, "080004": 1, "080005": 1, "080006": 1, "080007": 1, "080008": 1, "080009": 1, "080010": 1, "080011": 1, "080012": 1, "080013": 1, "080014": 1, "080015": 1, "080016": 1, "080017": 1, "080018": 1, "080019": 1, "080020": 1, "080021": 1, "080022": 1, "080023": 1, "080024": 1, "080025": 1, "080026": 1, "080027": 1, "080028": 1, "080029": 1, "080030": 1, "080031": 1, "080032": 1, "080033": 1, "080034": 1, "080035": 1, "080036": 1, "080037": 1, "080038": 1, "080039": 1, "080040": 1, "080041": 1, "080042": 1, "081001": 1, "081002": 1, "081003": 1, "081004": 1, "081005": 1, "081006": 1, "081007": 1, "081008": 1, "081009": 1, "081010": 1, "081011": 1, "081012": 1, "081013": 1, "081014": 1, "081015": 1, "081016": 1, "081017": 1, "081018": 1, "081019": 1, "081020": 1, "081021": 1, "081022": 1, "081023": 1, "081024": 1, "081025": 1, "081026": 1, "081027": 1, "081028": 2, "081029": 2, "082001": 2, "082002": 2, "082003": 2, "082004": 2, "082005": 2, "082006": 2, "082007": 2, "082008": 2, "082009": 2, "082010": 2, "082011": 2, "082012": 2, "082013": 2, "082014": 2, "082015": 2, "082016": 2, "082017": 2, "082018": 2, "082019": 2, "083001": 2, "083002": 2, "083003": 2, "083004": 2, "083005": 2, "083006": 2, "083007": 2, "083008": 2, "083009": 2, "083010": 2, "083011": 2, "083012": 2, "083013": 2, "083014": 2, "083015": 2, "083016": 2, "083017": 2, "083018": 2, "083019": 2, "083020": 2, "083021": 2, "083022": 2, "083023": 2, "083024": 2, "083025": 2, "083026": 2, "083027": 2, "083028": 2, "083029": 2, "083030": 2, "083031": 2, "083032": 2, "083033": 2, "083034": 2, "083035": 2, "083036": 2, "084001": 2, "084002": 2, "084003": 2, "084004": 2, "084005": 2, "084006": 2, "084007": 2, "084008": 2, "084009": 2, "084010": 3, "084011": 3, "084012": 3, "084013": 3, "084014": 3, "084015": 3, "084016": 3, "084017": 3, "084018": 3, "084019": 3, "084020": 3, "084021": 3, "084022": 3, "084023": 3, "084024": 3, "084025": 3, "085001": 3, "085002": 3, "085003": 3, "085004": 3, "085005": 3, "085006": 3, "085007": 3, "085008": 3, "085009": 3, "085010": 3, "085011": 3, "085012": 3, "085013": 3, "085014": 3, "085015": 3, "085016": 3, "085017": 3, "085018": 3, "085019": 3, "085020": 3, "085021": 3, "085022": 3, "086001": 3, "086002": 3, "086003": 3, "086004": 3, "086005": 3, "086006": 3, "086007": 3, "086008": 3, "086009": 3, "086010": 3, "086011": 3, "086012": 3, "086013": 3, "086014": 3, "086015": 3, "086016": 3, "086017": 3, "087001": 3, "087002": 3, "087003": 3, "087004": 3, "087005": 3, "087006": 3, "087007": 3, "087008": 3, "087009": 3, "087010": 3, "087011": 3, "087012": 3, "087013": 3, "087014": 3, "087015": 3, "087016": 3, "087017": 3, "087018": 3, "087019": 3, "088001": 3, "088002": 3, "088003": 3, "088004": 3, "088005": 4, "088006": 4, "088007": 4, "088008": 4, "088009": 4, "088010": 4, "088011": 4, "088012": 4, "088013": 4, "088014": 4, "088015": 4, "088016": 4, "088017": 4, "088018": 4, "088019": 4, "088020": 4, "088021": 4, "088022": 4, "088023": 4, "088024": 4, "088025": 4, "088026": 4, "089001": 4, "089002": 4, "089003": 4, "089004": 4, "089005": 4, "089006": 4, "089007": 4, "089008": 4, "089009": 4, "089010": 4, "089011": 4, "089012": 4, "089013": 4, "089014": 4, "089015": 4, "089016": 4, "089017": 4, "089018": 4, "089019": 4, "089020": 4, "089021": 4, "089022": 4, "089023": 4, "089024": 4, "089025": 4, "089026": 4, "089027": 4, "089028": 4, "089029": 4, "089030": 4, "090001": 4, "090002": 4, "090003": 4, "090004": 4, "090005": 4, "090006": 4, "090007": 4, "090008": 4, "090009": 4, "090010": 4, "090011": 4, "090012": 4, "090013": 4, "090014": 4, "090015": 4, "090016": 4, "090017": 4, "090018": 4, "090019": 4, "090020": 4, "091001": 4, "091002": 4, "091003": 5, "091004": 5, "091005": 5, "091006": 5, "091007": 5, "091008": 5, "091009": 5, "091010": 5, "091011": 5, "091012": 5, "091013": 5, "091014": 5, "091015": 5, "092001": 5, "092002": 5, "092003": 5, "092004": 5, "092005": 5, "092006": 5, "092007": 5, "092008": 5, "092009": 5, "092010": 5, "092011": 5, "092012": 5, "092013": 5, "092014": 5, "092015": 5, "092016": 5, "092017": 5, "092018": 5, "092019": 5, "092020": 5, "092021": 5, "093001": 5, "093002": 5, "093003": 5, "093004": 5, "093005": 5, "093006": 5, "093007": 5, "093008": 5, "093009": 5, "093010": 5, "093011": 5, "094001": 5, "094002": 5, "094003": 5, "094004": 5, "094005": 5, "094006": 5, "094007": 5, "094008": 5, "095001": 5, "095002": 5, "095003": 5, "095004": 5, "095005": 5, "095006": 5, "095007": 5, "095008": 5, "096001": 5, "096002": 5, "096003": 5, "096004": 5, "096005": 5, "096006": 5, "096007": 5, "096008": 5, "096009": 5, "096010": 5, "096011": 5, "096012": 5, "096013": 5, "096014": 5, "096015": 5, "096016": 5, "096017": 5, "096018": 5, "096019": 5, "097001": 5, "097002": 5, "097003": 5, "097004": 5, "097005": 5, "098001": 6, "098002": 6, "098003": 6, "098004": 6, "098005": 6, "098006": 6, "098007": 6, "098008": 6, "099001": 6, "099002": 6, "099003": 6, "099004": 6, "099005": 6, "099006": 6, "099007": 6, "099008": 6, "100001": 6, "100002": 6, "100003": 6, "100004": 6, "100005": 6, "100006": 6, "100007": 6, "100008": 6, "100009": 6, "100010": 6, "100011": 6, "101001": 6, "101002": 6, "101003": 6, "101004": 6, "101005": 6, "101006": 6, "101007": 6, "101008": 6, "101009": 6, "101010": 6, "101011": 6, "102001": 6, "102002": 6, "102003": 6, "102004": 6, "102005": 6, "102006": 6, "102007": 6, "102008": 6, "103001": 6, "103002": 6, "103003": 6, "104001": 6, "104002": 6, "104003": 6, "104004": 6, "104005": 6, "104006": 6, "104007": 6, "104008": 6, "104009": 6, "105001": 6, "105002": 6, "105003": 6, "105004": 6, "105005": 6, "106001": 6, "106002": 6, "106003": 6, "106004": 6, "107001": 6, "107002": 6, "107003": 7, "107004": 7, "107005": 7, "107006": 7, "107007": 7, "108001": 7, "108002": 7, "108003": 7, "109001": 7, "109002": 7, "109003": 7, "109004": 7, "109005": 7, "109006": 7, "110001": 7, "110002": 7, "110003": 7, "111001": 7, "111002": 7, "111003": 7, "111004": 7, "111005": 7, "112001": 7, "112002": 7, "112003": 7, "112004": 7, "113001": 7, "113002": 7, "113003": 7, "113004": 7, "113005": 7, "114001": 7, "114002": 7, "114003": 7, "114004": 7, "114005": 7, "114006": 7})[id],id)
  const url='https://everyayah.com/data/'+sources[reader]+'/'+id+'.mp3'
  if(native){
   const data=await window.webkit.messageHandlers.helper.postMessage(url)
   return 'data:audio/mpeg;base64,'+data
  }
  if(!window.caches){if(download)throw Error();return url}
  try{
   const cache=await caches.open('hafiz-readers-1')
   let res=await cache.match(url)
   if(token!==seq)throw Error()
   if(!res){
    fetcher=new AbortController()
    res=await fetch(url,{signal:fetcher.signal})
    if(!res.ok||res.headers.get('Content-Type')?.includes('text/'))throw Error()
    if(token!==seq)throw Error()
    await cache.put(url,res.clone()).catch(e=>{if(download)throw e})
   }
   if(download)return
   const blob=await res.blob()
   if(token===seq)return blobURL=URL.createObjectURL(blob)
  }catch(e){if(download||token!==seq)throw e;return url}
 }
 function play(src,times,t,done,fail){
  if(t!==seq)return
  if(!src)return fail()
  player.onerror=()=>{if(t===seq)fail()}
  const begin=()=>player.play().catch(()=>{if(t===seq)fail()})
  player.onended=()=>{if(seq!==t)return;if(--times>0){player.currentTime=0;begin()}else done()}
  player.src=src;begin()
 }
 async function narrate(ids){
  stop();const t=seq
  if(!ids){tell('');return}
  unlock()
  const list=ids.split(',')
  const fail=()=>{if(t===seq){tell('تعذّر تشغيل الصوت. أعد المحاولة بعد الاتصال بالإنترنت.');if(!document.getElementById('voiceInfo')&&ids!=='praise')alert('تعذّر تشغيل الصوت')}}
  async function next(){
   if(t!==seq)return
   if(!list.length){tell('');return}
   const id=list.shift()
   try{tell('جارٍ تشغيل الصوت…');play(await packed('stories0',id),1,t,next,fail)}catch{fail()}
  }
  next()
 }
 async function mic(){
  if(native){if(document.querySelector('#mic.live'))post('finish');else{stop();forget();post('mic')}return}
  if(recorder?.state==='recording'){recorder.stop();return}
  stop();forget();const t=seq
  try{
   const input=await navigator.mediaDevices.getUserMedia({audio:true})
   if(t!==seq){input.getTracks().forEach(x=>x.stop());return}
   stream=input;let chunks=[]
   let r=recorder=new MediaRecorder(input)
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onstop=()=>{input.getTracks().forEach(x=>x.stop());if(seq!==t)return
    release();if(chunks.length)voice=URL.createObjectURL(new Blob(chunks,{type:r.mimeType||chunks[0].type}))
    state(voice?'التسجيل جاهز':'تعذّر التسجيل')}
   r.onerror=()=>{if(t===seq){stop();state('تعذّر التسجيل')}}
   r.start();state('جارٍ التسجيل…',true);recordTimer=setTimeout(()=>{if(t===seq&&r.state==='recording')r.stop()},120000)
  }catch{release();if(t===seq)state('افتح الصفحة في Safari واسمح باستخدام الميكروفون')}
 }
 function recognize(online){
  if(!(online?k.online:k.compare))return
  stop();const t=seq
  if(native){post(online?'online':'local');return}
  const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition
  if(!Recognition||!online)return state('المقارنة غير متاحة هنا. استخدم تسجيل التسميع.')
  try{
   speech=new Recognition();speech.lang='ar-EG'
   speech.onstart=()=>{if(t===seq)state('اقرأ الآية الآن',false,true)}
   const fail=()=>{if(t===seq){stop();state('تعذّر تمييز الكلام. جرّب تسجيل التسميع.')}}
   speech.onresult=e=>{if(t===seq){const result=e.results[0][0].transcript;stop();state('');compareText(result)}}
   speech.onerror=fail;speech.onend=fail
   speech.start();timeout=setTimeout(fail,60000)
  }catch{state('تعذّر بدء المقارنة')}
 }
 async function action(id,times=1){
  if(id==='reset'){stop();forget();return}
  if(id==='stop'&&listening&&native){listening=false;post('finish');return}
  if(id==='stop'){stop();state('');return}
  if(id==='print'){if(native)post('print');else window.print();return}
  if(id==='praise')return narrate('praise')
  if(id==='mic')return mic()
  if(id==='compare'||id==='systemCompare')return recognize(id==='systemCompare')
  if(id!=='voice'&&!/^\d{6}$/.test(id))return
  stop();const t=seq,download=times===0
  if(!download)unlock()
  state(download?'جارٍ تنزيل الآية '+n(+id.slice(3)):'جارٍ تشغيل الصوت…',false,true)
  const fail=()=>{if(t===seq)state(download?'تعذّر التنزيل. تحقق من الاتصال ومساحة التخزين.':'تعذّر التشغيل. تأكد من الاتصال ثم اضغط للاستماع مجددًا.')}
  try{
   const src=await source(id,t,download)
   if(t!==seq)return
   if(download){state('تم التنزيل');return}
   play(src,times,t,()=>state('انتهى التشغيل'),fail)
  }catch{fail()}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();if(document.getElementById('mic')){batch=null;pairMode=false;state('')}}})
 return {local:!!native,action,narrate,reader:i=>{reader=i},load:obj=>Object.assign(banks,obj),
 result(t,type,value){if(t!==seq)return
 listening=type==='listening'
 if(type==='voice'){voice='data:audio/mp4;base64,'+value;state('التسجيل جاهز')}
 else if(type==='text'){state('');compareText(value)}
 else state(value,type==='recording',type==='listening')}}
})()
if(window.isSecureContext&&location.protocol!=='file:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw-ios.js').catch(()=>{})
