let reviewKey=null
function day(){
 const t=new Date()
 return Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/86400000
}
const goal=c=>c.goal||(c.age<6?1:c.age<10?3:5)
const todayCount=c=>Object.values(c.d).filter(x=>x.start===day()).length
const due=c=>Object.values(c.d).filter(x=>(x.next||0)<=day()).length
function reviews(){
 reviewKey=null
 const rows=Object.entries(k.d).sort((a,b)=>(a[1].next||0)-(b[1].next||0)).map(([key,item])=>{
 const [s,v]=key.split('-').map(Number)
 const days=(item.next||0)-day()
 return `<button class="wide" onclick="reviewKey='${key}';lesson()">${q[s].name} · الآية ${n(v+1)}　<small>${days<=0?'حان وقت المراجعة':days===1?'غدًا':'بعد '+n(days)+' يوم'}</small></button>`
 })
 show('<h2>مراجعة المحفوظ</h2><p>مطلوب اليوم · '+n(due(k))+'</p>'+(rows.join('')||'بعد ما تحفظ أول آية هتظهر هنا.')+'<button class="green wide" onclick="home()">العودة للحفظ</button>')
}
function rate(ok){
 if(!k.log)k.log={};k.log[day()]=(k.log[day()]||0)+1;const old=k.d[reviewKey],level=ok?Math.min(4,(old.level||0)+((old.next||0)<=day()?1:0)):0
 k.d[reviewKey]={start:old.start,level,next:day()+[1,3,7,14,30][level]}
 save();reviews()
}
function gate(){
 show(`<article><h2>ركن ولي الأمر</h2><p>${db.pin?'أدخل الرقم السري':'اختر رقمًا سريًا من ٤ أرقام'}</p><input aria-label="الرقم السري" type="password" id="codeInput" inputmode="numeric" maxlength="4"><p id="feedback"></p><button class="green wide" onclick="unlock()">${db.pin?'دخول':'حفظ ودخول'}</button><small>القفل محلي على المتصفح. احتفظ بالرقم لأنه لا توجد استعادة عبر الإنترنت.</small></article>`)
}
async function unlock(){
 const code=codeInput.value.replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632)
 if(!/^\d{4}$/.test(code)){feedback.textContent='اكتب أربعة أرقام';return}
 const field=codeInput
 const hash=window.webkit?.messageHandlers?.helper?await window.webkit.messageHandlers.helper.postMessage("pin:"+code):Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(code)))).join('-')
 if(!field.isConnected)return
 if(db.pin&&hash!==db.pin){feedback.textContent='الرقم غير صحيح';return}
 db.pin=hash;save()
 show('<h2>متابعة الأبناء</h2><p id="familyError"></p><small>الأرقام حسب ما سجّله كل طفل بنفسه</small>'+db.kids.map((c,i)=>`<article>${avatar(c)}<h2 class="child"></h2>${fields(c,i)}<p>المحفوظ · ${n(Object.keys(c.d).length)} من ٦٢٣٦</p><p>آيات جديدة اليوم · ${n(todayCount(c))}</p><p>للمراجعة اليوم · ${n(due(c))}</p><p>ديني الجميل · ${n(Object.keys(c.deen||{}).length)} من ٣٢</p>${report(c)}<p ${Sound.local?'':'hidden'}><label><input type="checkbox" class="compare" ${c.compare?'checked':''}> مقارنة محلية تجريبية (حسب دعم الجهاز)</label></p><div class="notice"><label><input type="checkbox" class="online" ${c.online===true?'checked':''}> أوافق على المقارنة عبر الإنترنت لهذا الطفل</label><p><small>عند ضغط زر المقارنة عبر الإنترنت، قد ترسل خدمة التعرّف الافتراضية في الهاتف صوت القراءة الجديدة إلى مزوّدها لمعالجته وفق سياسة الخصوصية لديه. التسجيل العادي لا يُرفع. يمكنك إلغاء الموافقة هنا في أي وقت.</small></p></div><p><label><input class="voice" type="checkbox" ${c.voice!==false?'checked':''}> تشجيع صوتي للصغار</label></p><label>هدف اليوم بالآيات <input type="number" min="1" max="50" required value="${goal(c)}" class="target"></label></article>`).join('')+'<button class="green wide" onclick="commitGoals()">حفظ وإغلاق</button>')
 document.querySelectorAll('.child').forEach((el,i)=>el.textContent=db.kids[i].name)
 document.querySelectorAll('.editName').forEach((el,i)=>el.value=db.kids[i].name)
}
function avatar(c){
 return c.photo&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(c.photo)?'<img class="face" alt="" src="'+c.photo+'">':'<span class="face fallback" aria-hidden="true"></span>'
}
function fields(c,i){
 return `<details class="editor"><summary>تعديل البيانات والصورة</summary>
 <div class="preview">${avatar(c)}</div>
 <label class="pick">اختيار صورة<input type="file" accept="image/*" onchange="readPic(this)"></label>
 <button class="reframe" ${c.photo?'':'hidden'} onclick="cropImage(this.closest('.editor'),this.closest('.editor').querySelector('.preview img').src)">ضبط الصورة</button>
 <button onclick="removePic(this)">إزالة الصورة</button>
 <small class="hint">تُحفظ الصورة على هذا الجهاز فقط.</small>
 <label>الاسم<input class="editName wide" maxlength="32" required></label>
 <label>العمر<input class="editAge wide" type="number" min="3" max="15" required value="${c.age}"></label>
 <button class="wide green" onclick="commitGoals()">حفظ التعديلات</button>
 <button class="danger wide" onclick="this.nextElementSibling.hidden=false;this.hidden=true">حذف بيانات الطفل</button>
 <div hidden class="ask"><p>حذف بيانات هذا الطفل وصورته وكل تقدّمه ونجومه نهائيًا؟ لن تتمكن من استرجاعها.</p>
 <button onclick="this.parentNode.hidden=true;this.parentNode.previousElementSibling.hidden=false">إلغاء</button>
 <button class="danger" onclick="deleteKid(${i})">تأكيد الحذف النهائي</button></div></details>`
}
function removePic(btn){
 const el=btn.closest('.editor')
 el.querySelector('[type=file]').value=''
 el.querySelector('.preview').innerHTML=avatar({});el.querySelector('.reframe').hidden=true
 el.querySelector('.hint').textContent='اضغط زر الحفظ أدناه لإزالة الصورة.'
}
async function readPic(input){
 const file=input.files[0]
 if(!file)return
 input.value=''
 const url=URL.createObjectURL(file)
 try{await cropImage(input.closest('.editor'),url)}finally{URL.revokeObjectURL(url)}
}
async function cropImage(el,src){
 const hint=el.querySelector('.hint'),preview=el.querySelector('.preview')
 const im=new Image()
 hint.textContent='جارٍ تجهيز الصورة…'
 try{im.src=src;await im.decode()}catch{hint.textContent='تعذر فتح الصورة. جرّب صورة أخرى.';return}
 if(!el.isConnected||root.querySelector('.cropLayer'))return
 const layer=document.createElement('div')
 layer.className='cropLayer'
 layer.setAttribute('role','dialog')
 layer.setAttribute('aria-modal','true')
 layer.setAttribute('aria-label','ضبط صورة الطفل')
 layer.innerHTML=`<div class="cropPanel"><h2>اضبط صورة الشهادة</h2>
 <small>اسحب الصورة لتوسيط الوجه، وكبّر بإصبعين أو بالشريط.</small>
 <div class="lens"><canvas width="640" height="640" aria-label="معاينة القص"></canvas></div>
 <section class="scaler" dir="ltr"><button aria-label="تصغير">−</button><input type="range" min="1" max="5" step=".01" value="1" aria-label="التكبير"><button aria-label="تكبير">+</button></section>
 <section><button>تدوير ↻</button><button>ضبط من جديد</button></section>
 <button class="wide green">اعتماد القص</button><button class="wide">إلغاء</button></div>`
 root.append(layer)
 const canvas=layer.querySelector('canvas'),ctx=canvas.getContext('2d'),range=layer.querySelector('input')
 const [minus,plus,rotate,reset,apply,cancel]=layer.querySelectorAll('button')
 let x=0,y=0,zoom=1,turn=0
 const points=new Map(),size=canvas.width,w=im.naturalWidth,h=im.naturalHeight
 const clamp=(v,min,max)=>Math.max(min,Math.min(v,max))
 function draw(){
 const scale=size/Math.min(w,h)*zoom
 const mx=Math.max(0,((turn%2?h:w)*scale-size)/2),my=Math.max(0,((turn%2?w:h)*scale-size)/2)
 x=clamp(x,-mx,mx);y=clamp(y,-my,my)
 ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size)
 ctx.save();ctx.translate(size/2+x,size/2+y);ctx.rotate(turn*Math.PI/2);ctx.scale(scale,scale)
 ctx.imageSmoothingQuality='high';ctx.drawImage(im,-w/2,-h/2);ctx.restore()
 range.value=zoom;minus.disabled=zoom<=1;plus.disabled=zoom>=5
 }
 function change(z,a=0,b=0,dx=0,dy=0){
 let next=clamp(z,1,5)
 x=a+(x-a)*next/zoom+dx;y=b+(y-b)*next/zoom+dy;zoom=next;draw()
 }
 function geometry(){
 let [a,b=a]=points.values()
 return [(a.x+b.x)/2,(a.y+b.y)/2,Math.hypot(a.x-b.x,a.y-b.y)]
 }
 canvas.onpointerdown=e=>{
 if(points.size>=2)return
 canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,{x:e.clientX,y:e.clientY})
 }
 canvas.onpointermove=e=>{
 if(!points.has(e.pointerId))return
 const [a,b,d]=geometry(),box=canvas.getBoundingClientRect(),factor=size/box.width
 points.set(e.pointerId,{x:e.clientX,y:e.clientY})
 const [c,f,g]=geometry()
 change(d>2?zoom*g/d:zoom,(a-box.left)*factor-size/2,(b-box.top)*factor-size/2,(c-a)*factor,(f-b)*factor)
 }
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>points.delete(e.pointerId)
 range.oninput=()=>change(+range.value)
 minus.onclick=()=>change(zoom-.25);plus.onclick=()=>change(zoom+.25)
 rotate.onclick=()=>{turn=(turn+1)%4;[x,y]=[-y,x];draw()}
 reset.onclick=()=>{turn=x=y=0;zoom=1;draw()}
 cancel.onclick=()=>{layer.remove();hint.textContent='لم تتغيّر الصورة.'}
 apply.onclick=()=>{
 preview.innerHTML=avatar({photo:canvas.toDataURL('image/jpeg',.88)})
 el.querySelector('.reframe').hidden=false
 layer.remove();hint.textContent='اضغط «حفظ التعديلات» لتظهر الصورة في الشهادة.'
 }
 draw()
}
function persistFamily(data){
 try{localStorage.hafiz=JSON.stringify(data)}
 catch{document.getElementById('familyError').textContent='تعذر الحفظ. تأكد من وجود مساحة كافية.';scrollTo(0,0);return}
 db=data;k=db.kids[db.i];reviewKey=null;home()
}
function deleteKid(i){
 const children=db.kids.filter((_,j)=>j!==i)
 let active=db.i===i?0:db.i>i?db.i-1:db.i
 if(!children.length)children.push({name:'بَطَلُنَا',age:7,s:0,v:0,d:{}})
 persistFamily({...db,i:active,kids:children})
}
function commitGoals(){
 let children=[]
 for(const [i,el] of [...document.querySelectorAll('.editor')].entries()){
 let parent=el.closest('article'),name=el.querySelector('.editName'),age=el.querySelector('.editAge'),target=parent.querySelector('.target')
 name.value=name.value.trim()
 if(!name.checkValidity()||!age.checkValidity()){el.open=true;(!name.checkValidity()?name:age).reportValidity();return}
 if(!target.reportValidity())return
 let pic=el.querySelector('.preview img')
 children.push({...db.kids[i],name:name.value,age:+age.value,photo:pic?pic.src:'',goal:+target.value,online:parent.querySelector('.online').checked,compare:parent.querySelector('.compare').checked,voice:parent.querySelector('.voice').checked})
 }
 persistFamily({...db,kids:children})
}

home()
