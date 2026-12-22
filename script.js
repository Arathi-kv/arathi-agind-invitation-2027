/* Our Love Story: the couple walks in once, when the section comes into view.
   Kept at the very top and wrapped in try/catch so no other code can block it. */
(function(){try{
  var sec=document.getElementById('couple');if(!sec)return;
  var stage=sec.querySelector('.stage'),hs=document.getElementById('hs'),c2=document.getElementById('cap2'),started=false;
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function arrive(){stage.classList.add('arrived');if(hs)hs.classList.add('on');if(c2)c2.classList.add('on')}
  if(still){arrive();return}
  /* Browsers with native scroll animations: the walk follows the scroll (CSS does the moving);
     JS only shows the hearts and the caption once the couple has arrived. */
  if(window.CSS&&CSS.supports&&CSS.supports('animation-timeline','view()')){
    var on=false;
    function hearts(){var r=sec.getBoundingClientRect(),h=innerHeight,cover=(h-r.top)/(r.height+h),now=cover>=.42;
      if(now!==on){on=now;if(hs)hs.classList.toggle('on',on);if(c2)c2.classList.toggle('on',on)}}
    addEventListener('scroll',hearts,{passive:true});addEventListener('resize',hearts);hearts();return}
  stage.classList.add('pre');
  function start(){if(started)return;started=true;
    removeEventListener('scroll',check);removeEventListener('resize',check);removeEventListener('load',check);
    void stage.offsetWidth;setTimeout(function(){stage.classList.add('walk');setTimeout(arrive,3100)},250)}
  function check(){var r=sec.getBoundingClientRect(),h=innerHeight||document.documentElement.clientHeight;
    if(r.bottom<0){started=true;arrive();return}            /* scrolled past: show the finished scene */
    if(r.top<h*.12&&r.bottom>h*.5)start()}                  /* start only once the section fills the screen */
  addEventListener('scroll',check,{passive:true});addEventListener('resize',check);addEventListener('load',check);
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].intersectionRatio>=.9)start()},{threshold:[.9]});io.observe(sec)}
  check();
}catch(e){try{var s=document.getElementById('couple').querySelector('.stage');s.classList.remove('pre');s.classList.add('arrived')}catch(_){}}})();

document.documentElement.classList.add('js');
var opened=false;
function openCard(){
  if(opened)return;opened=true;
  var g=document.getElementById('gate'),en=document.getElementById('env');
  g.classList.add('go');en.classList.add('open');
  setTimeout(function(){en.classList.add('zoom');g.classList.add('gone')},2400);
  setTimeout(function(){document.getElementById('home').classList.add('on');reveal()},2800);
}
function reveal(){
  var els=document.querySelectorAll('.rv');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('on')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}})},{threshold:.1});
  els.forEach(function(e){io.observe(e)});
}
(function(){
  var sp=document.getElementById('sparks'),i,s;
  for(i=0;i<16;i++){s=document.createElement('i');var z=3+Math.random()*5;
    s.style.cssText='left:'+(Math.random()*100)+'%;width:'+z+'px;height:'+z+'px;animation-duration:'+(9+Math.random()*9)+'s;animation-delay:'+(-Math.random()*14)+'s';sp.appendChild(s)}
  var h='',c=0;
  for(i=0;i<5;i++){h+='<span></span>';c++}
  for(i=1;i<=31;i++){h+='<span'+(i===20?' class="w"':'')+'>'+i+'</span>'}
  document.getElementById('cal').innerHTML=h;
  var t=new Date('2027-01-20T10:15:00+05:30').getTime();
  function p(n,l){return String(n).padStart(l||2,'0')}
  function tick(){var x=Math.max(0,t-Date.now()),q=Math.floor(x/1000);
    document.getElementById('d').textContent=String(Math.floor(q/86400));
    document.getElementById('h').textContent=p(Math.floor(q%86400/3600));
    document.getElementById('m').textContent=p(Math.floor(q%3600/60));
    document.getElementById('s').textContent=p(q%60)}
  tick();setInterval(tick,1000);
  var u=location.href.split('#')[0];
  document.getElementById('wa').href='https://wa.me/?text='+encodeURIComponent('You are invited to the wedding of Arathi & Agind on 20 January 2027. '+u);
  document.getElementById('cp').onclick=function(){var b=this;try{navigator.clipboard.writeText(u).then(function(){b.textContent='Copied ✓'},function(){b.textContent='Copy failed'})}catch(e){b.textContent='Copy failed'}};
})();


;(function(){
var CFG={familyMessage:"[Family invitation message \u2013 to be added]",bride:"[Bride's family names]",groom:"[Groom's family names]"};
function $(s){return document.querySelector(s)}
[['#fmsg',CFG.familyMessage],['#bf',CFG.bride],['#gf',CFG.groom]].forEach(function(x){var e=$(x[0]);if(e)e.textContent=x[1]});

/* music: assets/audio/music.mp3 if present, else soft synthesized pad; starts only after a tap */
var a=new Audio('assets/audio/music.mp3'),file=true,ctx,nodes=[],gain,on=false,muted=false;a.loop=true;a.volume=.5;a.onerror=function(){file=false};
function synth(){ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();gain=ctx.createGain();gain.gain.value=.0001;gain.gain.exponentialRampToValueAtTime(.12,ctx.currentTime+3);gain.connect(ctx.destination);
[146.8,185,220,277.2,329.6].forEach(function(f,i){var o=ctx.createOscillator(),l=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;l.frequency.value=.1+i*.03;g.gain.value=1.5;l.connect(g);g.connect(o.frequency);o.connect(gain);o.start();l.start();nodes.push(o,l)})}
function start(){var p=file?a.play():null;if(p&&p.catch)p.catch(function(){file=false;synth()});else if(!file){if(ctx&&ctx.state==='suspended')ctx.resume();if(!nodes.length)synth();gain.gain.value=muted?0:.12}}
function stop(){a.pause();nodes.forEach(function(n){n.stop()});nodes=[];if(ctx)ctx.suspend()}
var mb=$('#music'),mu=$('#mute');
function set(v){on=v;mb.classList.toggle('on',v);mb.setAttribute('aria-pressed',v);mb.setAttribute('aria-label',v?'Pause music':'Play music');mu.hidden=!v;v?start():stop()}
mb.onclick=function(){set(!on)};
mu.onclick=function(){muted=!muted;a.muted=muted;if(gain)gain.gain.value=muted?0:.12;mu.innerHTML=muted?'&#128263;':'&#128266;';mu.setAttribute('aria-label',muted?'Unmute music':'Mute music')};
var gate=$('#gate');if(gate)gate.addEventListener('click',function(){if(!on)set(true)},{once:true});
})();
