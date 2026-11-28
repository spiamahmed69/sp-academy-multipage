/* SP Academy static site — small vanilla JS only: menu, search/filter, countdown, demo cart, FAQ, demo quiz, AI-helper FAQ matcher. No backend. */
function toggleMenu(){var n=document.getElementById('mainnav');if(n)n.classList.toggle('open');}
var menuBtn=document.getElementById('menuBtn');if(menuBtn)menuBtn.addEventListener('click',toggleMenu);
// Course search / filter / sort (courses list page)
function filterCourses(){
  var q=(document.getElementById('q')||{value:''}).value.toLowerCase();
  var cat=(document.getElementById('cat')||{value:'all'}).value;
  var sort=(document.getElementById('sort')||{value:'pop'}).value;
  var cards=Array.from(document.querySelectorAll('.course-card'));
  cards.forEach(function(c){
    var ok=(cat==='all'||c.dataset.cat===cat) && (!q || c.dataset.search.indexOf(q)>-1);
    c.style.display=ok?'':'none';
  });
  var grid=document.getElementById('courseGrid');
  if(grid && sort==='price'){
    var vis=cards.filter(function(c){return c.style.display!=='none';});
    vis.sort(function(a,b){return (+a.dataset.price)-(+b.dataset.price);});
    vis.forEach(function(c){grid.appendChild(c);});
  }
  var n=cards.filter(function(c){return c.style.display!=='none';}).length;
  var cnt=document.getElementById('courseCount'); if(cnt)cnt.textContent=n+'টি কোর্স দেখানো হচ্ছে';
}
// Live-class countdown — sample schedule: next sample slot is the next Saturday 19:00 Dhaka time, clearly labelled sample.
function tickCountdown(){
  var el=document.getElementById('countdown'); if(!el)return;
  var now=new Date(); var d=new Date(now);
  var add=(6-now.getDay()+7)%7; d.setDate(now.getDate()+add); d.setHours(19,0,0,0);
  if(d<=now)d.setDate(d.getDate()+7);
  var diff=d-now, h=Math.floor(diff/3600000), m=Math.floor(diff%3600000/60000), s=Math.floor(diff%60000/1000);
  el.textContent='পরবর্তী নমুনা লাইভ ক্লাস শুরু হতে বাকি: '+h+' ঘণ্টা '+m+' মিনিট '+s+' সেকেন্ড (শনিবার সন্ধ্যা ৭টা — নমুনা সময়সূচি)';
}
setInterval(tickCountdown,1000); tickCountdown();
// Demo cart in localStorage
function cart(){try{return JSON.parse(localStorage.getItem('spacademy_cart')||'[]');}catch(e){return[];}}
function saveCart(c){localStorage.setItem('spacademy_cart',JSON.stringify(c)); renderCart();}
function addToCart(name,price){
  var c=cart(); if(c.some(function(i){return i.name===name;})){alert('এই কোর্সটি ইতিমধ্যে কার্টে আছে (ডেমো)।');return;}
  c.push({name:name,price:price}); saveCart(c); alert('কার্টে যোগ হয়েছে (ডেমো) — '+name);
}
function removeFromCart(name){saveCart(cart().filter(function(i){return i.name!==name;}));}
function renderCart(){
  var el=document.getElementById('cartItems'); if(!el)return;
  var c=cart();
  if(!c.length){el.innerHTML='<div class="notice blue">কার্ট খালি। কোনো কোর্স বা বই এখনো যোগ করা হয়নি।</div>';}
  else{
    var total=c.reduce(function(s,i){return s+i.price;},0);
    el.innerHTML='<table class="table"><tr><th>আইটেম</th><th>দাম</th><th></th></tr>'+c.map(function(i){return '<tr><td>'+i.name+'</td><td>৳'+i.price+'</td><td><button class="btn" onclick="removeFromCart(\''+i.name.replace(/'/g,'')+'\')">সরান</button></td></tr>';}).join('')+'</table><p><strong>মোট: ৳'+total+'</strong></p><p><button class="btn orange" onclick="alert(\'ডেমো চেকআউট — কোনো আসল পেমেন্ট নেওয়া হয়নি, কোনো অর্ডার তৈরি হয়নি।\')">চেকআউট (ডেমো)</button></p>';
  }
  var n=document.getElementById('cartCount'); if(n)n.textContent=cart().length;
}
renderCart();
// FAQ accordion
document.querySelectorAll('.faq-item').forEach(function(f){f.addEventListener('click',function(){f.classList.toggle('open');});});
// Demo MCQ quiz (exams page)
var QUIZ=[
 {q:'পানির রাসায়নিক সংকেত কোনটি?',o:['CO2','H2O','O2','NaCl'],a:1,ex:'H2O — দুটি হাইড্রোজেন ও একটি অক্সিজেন পরমাণু।'},
 {q:'বাংলাদেশের জাতীয় ফল কোনটি?',o:['আম','কাঁঠাল','লিচু','কলা'],a:1,ex:'কাঁঠাল বাংলাদেশের জাতীয় ফল।'},
 {q:'১০ + ১৫ × ২ = কত?',o:['৫০','৪০','৩৫','৩০'],a:1,ex:'আগে গুণ: ১৫×২=৩০, তারপর ১০+৩০=৪০।'},
 {q:'ইংরেজিতে "বই" শব্দের অর্থ কী?',o:['Pen','Book','Table','Chair'],a:1,ex:'Book মানে বই।'},
 {q:'কোনটি মৌলিক সংখ্যা?',o:['৪','৬','৭','৯'],a:2,ex:'৭ কে শুধু ১ ও ৭ দিয়ে ভাগ করা যায়।'}
];
function renderQuiz(){
  var el=document.getElementById('quiz'); if(!el)return;
  el.innerHTML=QUIZ.map(function(q,i){
    return '<div class="card"><h3>'+(i+1)+'. '+q.q+'</h3>'+q.o.map(function(o,j){return '<label style="display:block;padding:6px 0"><input type="radio" name="q'+i+'" value="'+j+'"> '+o+'</label>';}).join('')+'</div>';
  }).join('')+'<p><button class="btn orange" onclick="submitQuiz()">ফলাফল দেখুন (ডেমো)</button></p><div id="quizResult"></div>';
}
function submitQuiz(){
  var score=0, html='<h3>ফলাফল (ডেমো)</h3>';
  QUIZ.forEach(function(q,i){
    var sel=document.querySelector('input[name="q'+i+'"]:checked');
    var ok=sel && +sel.value===q.a; if(ok)score++;
    html+='<p>'+(i+1)+'. '+(ok?'✅ সঠিক':'❌ ভুল — সঠিক উত্তর: '+q.o[q.a])+' — '+q.ex+'</p>';
  });
  html='<p><strong>স্কোর: '+score+' / '+QUIZ.length+'</strong> — এটি শুধু ডেমো অনুশীলন, কোনো আসল পরীক্ষার ফল নয়।</p>'+html;
  document.getElementById('quizResult').innerHTML=html;
}
renderQuiz();
// AI helper — simple keyword FAQ matcher, NOT a real AI
function askAI(){
  var inp=document.getElementById('aiInput'); if(!inp)return;
  var q=inp.value.trim().toLowerCase(); var log=document.getElementById('aiLog');
  if(!q)return;
  log.innerHTML+='<p><strong>আপনি:</strong> '+inp.value+'</p>';
  var ans;
  if(q.indexOf('দাম')>-1||q.indexOf('টাকা')>-1||q.indexOf('ফি')>-1) ans='কোর্সের দাম প্রতিটি কোর্স পেজে লেখা আছে (নমুনা দাম — ভর্তির আগে যাচাই করে নিন)। পেমেন্ট সম্পর্কে জানতে /refund/ ও /contact/ পেজ দেখুন।';
  else if(q.indexOf('ভর্তি')>-1||q.indexOf('কিন')>-1) ans='ভর্তি হতে কোর্স পেজ থেকে কার্টে যোগ করুন। এই স্ট্যাটিক সাইটে ভর্তি ডেমো মাত্র — কোনো আসল পেমেন্ট নেওয়া হয় না।';
  else if(q.indexOf('লাইভ')>-1) ans='লাইভ ক্লাসের নমুনা সময়সূচি /live-classes/ পেজে আছে। আসল সময়সূচি ঘোষণা হলে সেখানে আপডেট করা হবে।';
  else if(q.indexOf('পরীক্ষা')>-1||q.indexOf('mcq')>-1) ans='পরীক্ষাগুলো MCQ ধরনের। /exams/ পেজে ৫ প্রশ্নের ডেমো কুইজ দিয়ে অনুশীলন করতে পারেন।';
  else if(q.indexOf('বই')>-1) ans='বইয়ের তালিকা /books/ পেজে আছে — ৬টি নমুনা বই।';
  else if(q.indexOf('ফ্রি')>-1) ans='/free-courses/ পেজে ফ্রি কোর্সের তালিকা আছে।';
  else ans='আমি একটি সাধারণ সহায়ক — প্রশ্নের উত্তর কোর্স তালিকা ও FAQ থেকে খুঁজে দিই, আমি আসল AI নই। কোর্স, দাম, ভর্তি, লাইভ ক্লাস, পরীক্ষা বা বই সম্পর্কে জিজ্ঞাসা করুন, অথবা /faq/ পেজ দেখুন।';
  log.innerHTML+='<p><strong>SP সহায়ক:</strong> '+ans+'</p>';
  inp.value='';
}
