(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var U='c';function wc(Tc,Vk){if(Vk<4.8||Tc>10)return Tc;var v=Math.pow(Vk,0.16);return 13.12+0.6215*Tc-11.37*v+0.3965*Tc*v;}
function ch(){var t=+$('ch-t').value,w=+$('ch-w').value,Tc=U==='c'?t:(t-32)*5/9,Vk=U==='c'?w:w*1.609,f=wc(Tc,Vk),out=U==='c'?f:f*9/5+32;
 $('ch-tv').textContent=t+(U==='c'?' °C':' °F');$('ch-wv').textContent=w+(U==='c'?' km/h':' mph');$('ch-v').textContent=Math.round(out)+'°'+(U==='c'?'C':'F');
 var r,x,col;if(f>-10){r='Low risk';x='A windbreaker over a light fleece is usually enough. Keep a hat handy.';col='#0F766E';}else if(f>-28){r='Take care';x='Wear a windproof shell over a warm mid layer, plus hat and gloves. Cover exposed skin.';col='#F4C430';}else if(f>-40){r='High risk';x='Exposed skin can freeze in 10 to 30 minutes. Insulated layers under a windproof shell, full face cover.';col='#E07A1F';}else{r='Very high risk';x='Exposed skin can freeze within minutes. Limit time outside.';col='#C0392B';}
 $('ch-r').textContent=r;$('ch-x').textContent=x;var h=Math.max(10,Math.min(160,(f+45)/55*160));$('ch-m').setAttribute('y',185-h);$('ch-m').setAttribute('height',h);$('ch-m').setAttribute('fill',col);$('ch-b').setAttribute('fill',col);}
if($('ch-t')){['ch-t','ch-w'].forEach(function(i){$(i).addEventListener('input',ch);});[].slice.call(document.querySelectorAll('#ch-u button')).forEach(function(b){b.addEventListener('click',function(){if(U===b.dataset.u)return;var t=+$('ch-t').value,w=+$('ch-w').value;U=b.dataset.u;
 [].slice.call(document.querySelectorAll('#ch-u button')).forEach(function(x){x.classList.toggle('on',x===b);});
 if(U==='f'){$('ch-t').min=-22;$('ch-t').max=50;$('ch-t').value=Math.round(t*9/5+32);$('ch-w').min=3;$('ch-w').max=50;$('ch-w').value=Math.round(w/1.609);}else{$('ch-t').min=-30;$('ch-t').max=10;$('ch-t').value=Math.round((t-32)*5/9);$('ch-w').min=5;$('ch-w').max=80;$('ch-w').value=Math.round(w*1.609);}ch();});});ch();}
var B=[['Calm','0 to 1 km/h','Smoke rises straight up.','No wind layer needed.'],['Light air','1 to 5 km/h','Smoke drifts; leaves still.','No wind layer needed.'],['Light breeze','6 to 11 km/h','Wind felt on the face; leaves rustle.','A thin shirt layer is fine.'],['Gentle breeze','12 to 19 km/h','Leaves and small twigs move; light flags extend.','A windbreaker takes the edge off on cool days.'],
['Moderate breeze','20 to 28 km/h','Dust and loose paper lift; small branches move.','Windbreaker weather. Add a mid layer when it is cool.'],['Fresh breeze','29 to 38 km/h','Small trees sway.','A windbreaker with a hood is ideal.'],['Strong breeze','39 to 49 km/h','Large branches move; umbrellas are hard to use.','Windproof shell, hood up, a hat underneath.'],
['Near gale','50 to 61 km/h','Whole trees move; walking into the wind is tiring.','Windproof shell over warm layers. Avoid exposed ridges.'],['Gale','62 to 74 km/h','Twigs break off; walking is difficult.','Stay low and sheltered. Consider postponing.'],['Strong gale','75 to 88 km/h','Slight damage to buildings.','Postpone outdoor walks.'],
['Storm','89 to 102 km/h','Trees uprooted; considerable damage.','Stay indoors.'],['Violent storm','103 to 117 km/h','Widespread damage.','Stay indoors.'],['Hurricane force','118 km/h and above','Severe and extensive damage.','Stay indoors and follow official advice.']];
function bf(){var n=+$('bf-r').value,b=B[n];$('bf-n').textContent=n;$('bf-t').textContent=b[0];$('bf-s').textContent=b[1];$('bf-l').textContent=b[2];$('bf-a').textContent=b[3];
 $('bf-tr').style.transform='rotate('+Math.min(n*2.4,26)+'deg)';$('bf-fl').style.transform='rotate('+Math.max(0,80-n*12)+'deg)';
 var l='',k=Math.min(n,8);for(var i=0;i<k;i++){l+='<path d="M'+(130+i*14%60)+' '+(40+i*18)+'h'+(20+n*3)+'" style="animation-delay:-'+(i*0.2)+'s;animation-duration:'+(2.2-n*0.12)+'s"/>';}$('bf-ln').innerHTML=l;}
if($('bf-r')){$('bf-r').addEventListener('input',bf);bf();}
})();
