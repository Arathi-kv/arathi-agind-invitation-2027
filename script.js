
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
(function(){
  var sec=document.getElementById('couple'),tk=false,hs=document.getElementById('hs');
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function F(id){var w=document.getElementById(id);return{w:w,sh:w.querySelector('.sh'),bd:w.querySelector('.bd'),lo:w.querySelector('.lo')}}
  var G=F('fg'),B=F('fb'),c2=document.getElementById('cap2');
  function cl(x){return Math.min(1,Math.max(0,x))}
  function pose(f,dir,x,ph,amp,sc){
    var s=Math.sin(ph),a=Math.abs(s),bob=a*13*amp;
    f.w.style.transform='translateX('+x+'px) scale('+sc+')';
    f.bd.style.transform='translateY('+(-bob)+'px) rotate('+(dir*2.5*amp+s*2*amp)+'deg)';
    f.lo.style.transform='skewX('+(-s*6*amp)+'deg) scaleY('+(1-a*.03*amp)+')';
    f.sh.style.transform='scaleX('+(1-a*.2*amp)+')';f.sh.style.opacity=(1-a*.4*amp).toFixed(2);
  }
  function upd(){tk=false;
    var r=sec.getBoundingClientRect(),tot=r.height-innerHeight,p=still?1:cl(-r.top/Math.max(1,tot*.85));
    var w=cl(p/.72),e=w<.5?2*w*w:1-Math.pow(-2*w+2,2)/2;e=.4*w+.6*e;
    var off=Math.max(innerWidth*.6,300),moving=w>0&&w<1&&!still;
    var ph=w*Math.PI*13,amp=moving?cl(Math.min(w*10,(1-w)*6,1)):0,sc=.8+.2*e;
    pose(B,1,-(1-e)*off,ph,amp,sc);pose(G,-1,(1-e)*off,ph+Math.PI*.6,amp,sc);
    hs.classList.toggle('on',p>=.8);c2.classList.toggle('on',p>=.88)}
  function rq(){if(!tk){tk=true;requestAnimationFrame(upd)}}
  addEventListener('scroll',rq,{passive:true});addEventListener('resize',rq);upd();
})();

;(function(){
var CFG={familyMessage:"[Family invitation message \u2013 to be added]",bride:"[Bride's family names]",groom:"[Groom's family names]"};
function $(s){return document.querySelector(s)}
$('#fmsg').textContent=CFG.familyMessage;$('#bf').textContent=CFG.bride;$('#gf').textContent=CFG.groom;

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
