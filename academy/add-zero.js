/* Varied, automatically scored tasks for lessons 6-4 and 6-5. */
(function () {
'use strict';
const oldQuestions=questionsFor, oldRender=renderQuestion;
const ar=arabic;
const eq=(a,b,c)=>'<span class="zero-equation" dir="rtl"><span>'+a+'</span><span>+</span><span>'+b+'</span><span>=</span><span>'+c+'</span></span>';
const basket=(n,icon,label)=>'<div class="zero-basket"><small>'+label+'</small><div class="zero-basket-items" role="img" aria-label="'+ar(n)+' عناصر">'+(n?Array.from({length:n},()=>'<span aria-hidden="true">'+icon+'</span>').join(''):'<span class="zero-empty">فارغة</span>')+'</div></div>';
const pair=(a,b,icon)=>'<div class="zero-pair" dir="rtl">'+basket(a,icon,'المجموعة الأولى')+'<b>+</b>'+basket(b,icon,'المجموعة الثانية')+'</div>';
function typed(prompt,visual,expected,explain,kind='number'){
 return {prompt,visual,explain,sourceSkill:'addZero',zeroKind:kind,expected,choices:[{text:'صحيح',correct:true},{text:'غير صحيح',correct:false}]};
}
function makeZeroQuestions(attempt){
 const n=3+attempt%5, m=4+(attempt+2)%5, k=2+(attempt+3)%7, h=2+(attempt+1)%7, p=3+(attempt+4)%6, j=2+(attempt+5)%7;
 const proof=makeQuestion('استدلّ: لماذا لا يتغيّر العدد عند جمع الصفر إليه؟',eq(ar(p),'٠',ar(p)),[
  {text:'لأننا لم نضف أي عنصر',correct:true},
  {text:'لأن الصفر يزيد العدد واحدًا',correct:false},
  {text:'لأن الناتج يكون صفرًا دائمًا',correct:false}
 ],'الصفر يمثّل مجموعة خالية، لذلك يبقى العدد كما هو.',attempt);
 proof.sourceSkill='addZero';proof.zeroReason=true;
 return [
  typed('ألاحظ الصورة، ثم أكتب ناتج الجمع.',pair(n,0,'🌷')+eq(ar(n),'٠','؟'),[n],'عند جمع صفر إلى '+ar(n)+' يبقى الناتج '+ar(n)+'.'),
  typed('أكمل العدد الناقص.',eq(ar(m),'؟',ar(m)),[0],'نضيف صفرًا إلى '+ar(m)+' ليبقى الناتج '+ar(m)+'.'),
  typed('أمثّل جملة الجمع بالأرانب. أضع العدد المناسب في كل مجموعة.',eq('٠',ar(k),ar(k)),[0,k],'المجموعة الأولى خالية، وعدد الأرانب في المجموعة الثانية هو '+ar(k)+'؛ المجموع '+ar(k)+'.','model'),
  typed('أكتشف الخطأ: كتب بدر جملة الجمع الآتية. أكتب الناتج الصحيح.',eq('٠',ar(h),ar(h+1)),[h],'الناتج الصحيح '+ar(h)+'؛ لأن إضافة الصفر لا تغيّر العدد.'),
  proof,
  typed('أطبّق: في سلة لولو تفاحات عددها '+ar(j)+'، ولم تضف إليها أي تفاحة. أكتب جملة الجمع كاملة.',pair(j,0,'🍎'),[j,0,j],'كان العدد '+ar(j)+' ولم يُضف إليه شيء؛ فبقي '+ar(j)+'.','equation')
 ];
}

function makeSolveQuestions(attempt){
 const a=2+attempt%3,b=1+(attempt+1)%3,c=3+attempt%3,d=2+attempt%2,e=2+(attempt+2)%3,f=1+attempt%3;
 const t=(prompt,visual,expected,explain,kind='number')=>({...typed(prompt,visual,expected,explain,kind),sourceSkill:'addSolve'});
 const pick=(prompt,visual,options,explain)=>({...makeQuestion(prompt,visual,options,explain,attempt),sourceSkill:'addSolve'});
 return [
  pick('مع لولو تفاحات عددها '+ar(a)+'، وأعطاها بدر تفاحات أخرى عددها '+ar(b)+'. كيف نمثّل المسألة؟','<div style="font-size:52px">🧺</div>',[
   {text:'أضع '+ar(a)+'، ثم أضيف '+ar(b),correct:true},
   {text:'أضع '+ar(a)+' فقط',correct:false},
   {text:'أزيل '+ar(b)+' بدلًا من إضافتها',correct:false}
  ],'نمثل التفاحات التي كانت مع لولو، ثم نضيف التفاحات التي أعطاها بدر.'),
  t('في الحديقة أرانب عددها '+ar(c)+'، وجاءت أرانب أخرى عددها '+ar(d)+'. مثّل المسألة في المجموعتين، ثم تحقّق.', '<div style="font-size:48px">🌳 🐇 🌳</div>',[c,d],'نمثل '+ar(c)+' في المجموعة الأولى و'+ar(d)+' في الثانية؛ فيصبح عدد الأرانب '+ar(c+d)+'.','model'),
  t('على الطاولة مكعبات عددها '+ar(e)+'، ووضع بدر مكعبات أخرى عددها '+ar(f)+'. انظر إلى التمثيل واكتب عدد المكعبات جميعها.',pair(e,f,'🟦'),[e+f],'نعدّ المكعبات في المجموعتين، فنجد أن عددها '+ar(e+f)+'.'),
  t('في الحوض سمكات عددها '+ar(b)+'، ثم أضيفت إليه سمكات أخرى عددها '+ar(c)+'. اكتب جملة الجمع التي تمثّل المسألة.',pair(b,c,'🐟'),[b,c,b+c],'نبدأ بالعدد '+ar(b)+'، ثم نضيف '+ar(c)+'؛ فيصبح المجموع '+ar(b+c)+'.','equation'),
  pick('استدلّ: مع بدر أقلام عددها '+ar(a)+'، وأعطته لولو أقلامًا أخرى عددها '+ar(d)+'. أيّ تمثيل يُظهر القصة بالترتيب؟','<div style="font-size:45px">✏️</div>',[
   {text:ar(a)+' ثم '+ar(d),correct:true},
   {text:ar(a)+' ثم '+ar(d+1),correct:false},
   {text:ar(a+1)+' ثم '+ar(d),correct:false}
  ].map(o=>({...o,html:o.text.split(' ثم ').map((n,i)=>'<span style="display:inline-block;padding:5px;border:1px solid #aacfcf;border-radius:9px;margin:3px" aria-label="'+n+' أقلام">'+('✏️'.repeat(Number(n.replace(/[٠-٩]/g,x=>String(x.charCodeAt(0)-0x660)))))+'</span>').join('<span> + </span>')})),'التمثيل الصحيح يحتوي على '+ar(a)+' أولًا، ثم '+ar(d)+' أخرى.'),
  t('تحدّي التطبيق: في سلة لولو برتقالات عددها '+ar(c)+'، وأعطاها بدر برتقالات أخرى عددها '+ar(b)+'. مثّل المسألة بأشيائك، ثم اكتب عدد البرتقالات جميعها.', '<div style="font-size:52px">🧺 🍊</div>',[c+b],'نمثّل '+ar(c)+' ثم نضيف '+ar(b)+'؛ فيصبح عدد البرتقالات '+ar(c+b)+'.')
 ];
}
questionsFor=function(lesson,requested){
 if(!lesson.testType&&lesson.code==='6-5')return makeSolveQuestions(progress[lesson.code]?.attempts||0);
 if(!lesson.testType&&lesson.code==='6-4')return makeZeroQuestions(progress[lesson.code]?.attempts||0);
 return oldQuestions(lesson,requested);
};
function input(label,value,disabled){
 return '<input class="zero-answer-field" aria-label="'+label+'" inputmode="numeric" pattern="[0-9٠-٩۰-۹]+" maxlength="2" autocomplete="off" value="'+(value===undefined?'':ar(value))+'" placeholder="؟" '+(disabled?'disabled':'')+'>';
}
function modelGroup(i,num,done){
 return '<div class="zero-model-group" data-zero-group="'+i+'"><small>المجموعة '+(i===0?'الأولى':'الثانية')+'</small><div class="zero-model-items" role="img" aria-label="'+ar(num)+' أرانب">'+(num?'🐇'.repeat(num):'فارغة')+'</div><div class="zero-counter"><button type="button" data-zero-step="-1" aria-label="أزل أرنبًا" '+(done||num===0?'disabled':'')+'>−</button><output data-zero-count="'+num+'">'+ar(num)+'</output><button type="button" data-zero-step="1" aria-label="أضف أرنبًا" '+(done||num===10?'disabled':'')+'>+</button></div></div>';
}
function answerForm(s,q){
 const done=s.selected!==null,v=q.response||[];
 let fields=q.zeroKind==='equation'
  ?'<div class="zero-equation" dir="rtl">'+input('العدد الأول',v[0],done)+'<b>+</b>'+input('العدد الثاني',v[1],done)+'<b>=</b>'+input('ناتج الجمع',v[2],done)+'</div>'
  :q.zeroKind==='model'
   ?'<div class="zero-pair zero-model-pair" dir="rtl">'+modelGroup(0,v[0]||0,done)+'<b>+</b>'+modelGroup(1,v[1]||0,done)+'</div>'
   :input('إجابتي',v[0],done);
 return '<form class="zero-answer-form" data-zero-answer="1" novalidate>'+fields+(done?'':'<button class="primary zero-check" type="submit">تحقّق من إجابتي</button>')+'</form>';
}
renderQuestion=function(s,q){
 let html=oldRender(s,q);
 if(!['6-4','6-5'].includes(s.lesson.code))return html;
 html=html.replace('<h2>قصص الجمع</h2>',s.lesson.code==='6-5'?'<h2>مغامرة: أمثّل المسألة</h2>':'<h2>مغامرة الجمع إلى الصفر</h2>');
 if(!q.zeroKind)return html;
 return html.replace(/<div class="options" role="group" aria-label="خيارات الإجابة">[\s\S]*?<\/div>\s*(?=<div class="feedback|<div class="quiz-footer">)/,answerForm(s,q))
  .replace('اضغط على الإجابة الصحيحة','أكمل المهمة ثم تحقّق من إجابتك');
};
function numberValue(raw){
 const digits=String(raw).trim().replace(/[٠-٩]/g,x=>String(x.charCodeAt(0)-0x660)).replace(/[۰-۹]/g,x=>String(x.charCodeAt(0)-0x6f0));
 return /^\d{1,2}$/.test(digits)?Number(digits):null;
}
document.addEventListener('submit',event=>{
 const form=event.target.closest?.('[data-zero-answer]');
 if(!form)return;
 event.preventDefault();
 if(!session||!['6-4','6-5'].includes(session.lesson.code)||session.selected!==null)return;
 const q=session.questions[session.index];if(!q?.zeroKind)return;
 const fields=Array.from(form.querySelectorAll('.zero-answer-field'));
 const values=q.zeroKind==='model'?Array.from(form.querySelectorAll('[data-zero-count]'),el=>Number(el.dataset.zeroCount)):fields.map(el=>numberValue(el.value));
 if(values.length!==q.expected.length||values.some(x=>x===null)){showToast('أكمل جميع الأعداد أولًا');fields.find(el=>numberValue(el.value)===null)?.focus();return;}
 q.response=values;
 const good=values.every((v,i)=>v===q.expected[i]);
 answerQuestion(good?0:1);
});
document.addEventListener('click',event=>{
 const button=event.target.closest?.('[data-zero-step]');
 if(!button||!session||!['6-4','6-5'].includes(session.lesson.code)||session.selected!==null)return;
 const group=button.closest('[data-zero-group]'),out=group.querySelector('[data-zero-count]');
 const count=Math.max(0,Math.min(10,Number(out.dataset.zeroCount)+Number(button.dataset.zeroStep)));
 out.dataset.zeroCount=count;out.textContent=ar(count);
 const items=group.querySelector('.zero-model-items');items.textContent=count?'🐇'.repeat(count):'فارغة';
 items.setAttribute('aria-label',ar(count)+' أرانب');
 group.querySelector('[data-zero-step="-1"]').disabled=count===0;
 group.querySelector('[data-zero-step="1"]').disabled=count===10;
});
const style=document.createElement('style');
style.textContent=`
.zero-equation{display:inline-flex;direction:rtl;align-items:center;justify-content:center;gap:clamp(8px,3vw,20px);font-size:clamp(27px,7vw,40px);font-weight:900;color:#0b6472;white-space:nowrap;max-width:100%}
.zero-pair{display:flex;direction:rtl;align-items:center;justify-content:center;gap:8px;width:100%;max-width:600px;margin:0 auto 12px}
.zero-pair>b{font-size:27px;color:#0b6472}.zero-basket,.zero-model-group{flex:1;min-width:0;max-width:250px;background:#fff9e9;border:2px solid #e9cf8d;border-radius:16px;padding:10px 6px;text-align:center;color:#284c57}
.zero-basket small,.zero-model-group small{font-weight:800;display:block;font-size:14px;margin-bottom:6px}
.zero-basket-items,.zero-model-items{min-height:64px;display:flex;align-items:center;justify-content:center;align-content:center;flex-wrap:wrap;line-height:1.2;font-size:clamp(20px,5vw,30px);gap:2px;overflow-wrap:anywhere}
.zero-empty{font-size:16px;color:#72715e}.zero-model-items{font-size:24px;min-height:70px}
.zero-answer-form{display:grid;justify-items:center;gap:12px;margin:12px auto;max-width:100%;width:100%}
.zero-answer-field{border:2px solid #168779;border-radius:14px;background:#fff;text-align:center;color:#163d52;font-family:inherit;font-size:30px;font-weight:900;width:clamp(54px,17vw,80px);height:60px;min-width:0;padding:4px;box-sizing:border-box;direction:ltr}
.zero-answer-field:focus{outline:3px solid #e7c66b;outline-offset:2px}.zero-answer-field:disabled{background:#eef8f5;opacity:1}
.zero-answer-form .zero-check{min-height:48px;width:min(100%,320px);font-weight:900}
.zero-counter{display:grid;grid-template-columns:repeat(2,minmax(44px,1fr));direction:ltr;justify-items:center;align-items:center;gap:4px;margin-top:6px}
.zero-counter button{min-width:44px;height:44px;border-radius:12px;background:#fff;border:2px solid #12887b;color:#12695e;font-size:24px;font-weight:900}
.zero-counter button:disabled{opacity:.45}.zero-counter output{grid-row:1;grid-column:1/-1;min-width:24px;font-size:24px;font-weight:900}.zero-counter button{grid-row:2;width:100%;max-width:62px}
.zero-model-pair{margin:0}.playgame:has(.zero-answer-form) .visual-box{display:flex;flex-direction:column;gap:6px;align-items:center}
`;
document.head.appendChild(style);
})();
