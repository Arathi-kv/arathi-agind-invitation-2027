/* Our Love Story: the couple walks in (smooth, timed) when the section is on screen, and again if you come back to it.
   While they walk, the phone auto-scroll waits (window._walking). Kept at the top and wrapped in try/catch. */
(function(){try{
  var sec=document.getElementById('couple');if(!sec)return;
  var stage=sec.querySelector('.stage'),hs=document.getElementById('hs'),c2=document.getElementById('cap2');
  if(!stage)return;                               /* the image walk is replaced by the video */
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function hearts(on){if(hs)hs.classList.toggle('on',on);if(c2)c2.classList.toggle('on',on)}
  if(still){stage.classList.add('arrived');hearts(true);return}
  var state='idle',timer=0;
  stage.classList.add('pre');
  function reset(){state='idle';clearTimeout(timer);window._walking=false;stage.classList.remove('walk','arrived');stage.classList.add('pre');hearts(false)}
  function start(){state='walking';window._walking=true;void stage.offsetWidth;stage.classList.add('walk');
    timer=setTimeout(function(){state='done';stage.classList.add('arrived');hearts(true);setTimeout(function(){window._walking=false},800)},3100)}
  function check(){var r=sec.getBoundingClientRect(),h=innerHeight||document.documentElement.clientHeight;
    if(state==='idle'&&r.top<h*.25&&r.bottom>h*.5)start();
    else if(state==='done'&&(r.bottom<-40||r.top>h+40))reset()}
  addEventListener('scroll',check,{passive:true});addEventListener('resize',check);addEventListener('load',check);check();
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

/* Auto scroll (phones): starts gently after the envelope opens, any touch/scroll stops it,
   and the round ▼ button (bottom left) starts or pauses it. Change SPEED to make it faster or slower. */
(function(){try{
  var SPEED=75,SLOW=75;                                   /* pixels per second (slower while the couple walks) */
  var gate=document.getElementById('gate');if(!gate)return;
  var mob=window.matchMedia&&matchMedia('(max-width:820px)').matches;if(!mob)return;
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var btn=document.createElement('button');btn.type='button';btn.className='autos';btn.hidden=true;
  btn.setAttribute('aria-pressed','false');btn.setAttribute('aria-label','Start auto scroll');btn.textContent='\u25BC';document.body.appendChild(btn);
  var run=false,raf=0,last=0,y=0,timer=0;
  function maxY(){return document.documentElement.scrollHeight-innerHeight}
  function speed(){var c=document.getElementById('couple');if(c){var r=c.getBoundingClientRect();if(r.top<innerHeight*.5&&r.bottom>innerHeight*.2)return SLOW}return SPEED}
  function go(v){try{window.scrollTo({top:v,behavior:'instant'})}catch(e){window.scrollTo(0,v)}}
  function step(t){if(!run)return;if(Math.abs(window.scrollY-y)>8){stop();return}
    if(window._walking){last=t;raf=requestAnimationFrame(step);return}   /* wait while the couple walks */   /* something else moved the page: stop */
    var dt=Math.min(50,t-last)/1000;last=t;y+=speed()*dt;
    if(y>=maxY()-1){go(maxY());stop();return}go(y);raf=requestAnimationFrame(step)}
  function start(){if(run)return;clearTimeout(timer);timer=0;y=window.scrollY;run=true;last=performance.now();
    btn.classList.add('on');btn.setAttribute('aria-pressed','true');btn.setAttribute('aria-label','Pause auto scroll');btn.textContent='\u275A\u275A';raf=requestAnimationFrame(step)}
  function stop(){run=false;cancelAnimationFrame(raf);btn.classList.remove('on');btn.setAttribute('aria-pressed','false');btn.setAttribute('aria-label','Start auto scroll');btn.textContent='\u25BC'}
  btn.addEventListener('click',function(){run?stop():start()});
  ['touchstart','wheel','keydown','mousedown'].forEach(function(ev){addEventListener(ev,function(e){
    if(e.target&&e.target.closest&&e.target.closest('.mus,.autos'))return;
    if(timer){clearTimeout(timer);timer=0}if(run)stop()},{passive:true})});
  gate.addEventListener('click',function(){btn.hidden=false;if(!still)timer=setTimeout(start,4800)},{once:true});
}catch(e){}})();

/* Our Love Story video: plays (muted) when it is on screen, tap to play/pause, speaker button for sound.
   Phone auto-scroll waits while it plays; background music pauses while the video has sound. */
(function(){try{
  var v=document.getElementById('lsvid'),play=document.getElementById('lsplay'),snd=document.getElementById('lssound'),box=document.getElementById('lsv');
  if(!v)return;
  var userPaused=false,cap=0,musicWasOn=false,music=document.getElementById('music');
  var released=false,lastT=0;
  function hold(on){if(released&&on)return;window._walking=on;clearTimeout(cap);if(on)cap=setTimeout(function(){window._walking=false},30000)}
  v.addEventListener('timeupdate',function(){if(v.currentTime+.4<lastT){released=true;hold(false)}lastT=v.currentTime});   /* looped once: let auto-scroll continue */
  function musicOff(){if(music&&music.getAttribute('aria-pressed')==='true'){musicWasOn=true;music.click()}}
  function musicBack(){if(musicWasOn&&music&&music.getAttribute('aria-pressed')!=='true'){music.click()}musicWasOn=false}
  function sync(){var playing=!v.paused&&!v.ended;box.classList.toggle('playing',playing);play.setAttribute('aria-label',playing?'Pause video':'Play video');
    play.firstChild.textContent=v.ended?'\u21BA':'\u25B6';snd.hidden=!playing&&v.paused&&!v.currentTime;hold(playing)}
  v.addEventListener('play',sync);v.addEventListener('pause',function(){sync();musicBack()});v.addEventListener('ended',function(){sync();musicBack()});
  function toggle(){if(v.paused||v.ended){userPaused=false;if(v.ended)v.currentTime=0;var p=v.play();if(p&&p.catch)p.catch(function(){})}else{userPaused=true;v.pause()}}
  play.addEventListener('click',function(e){e.stopPropagation();toggle()});v.addEventListener('click',toggle);
  snd.addEventListener('click',function(){v.muted=!v.muted;snd.textContent=v.muted?'\uD83D\uDD07':'\uD83D\uDD0A';snd.setAttribute('aria-pressed',String(!v.muted));
    snd.setAttribute('aria-label',v.muted?'Turn sound on':'Turn sound off');if(!v.muted&&!v.paused)musicOff();else musicBack()});
  v.addEventListener('volumechange',function(){if(v.muted)musicBack()});
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){var e=es[0];
      if(e.intersectionRatio>=.6&&!userPaused&&v.paused&&!v.ended){var p=v.play();if(p&&p.catch)p.catch(function(){})}
      else if(e.intersectionRatio<.15&&!v.paused){v.pause()}
    },{threshold:[0,.15,.6]}).observe(box)}
  v.addEventListener('error',function(){box.classList.add('novideo')},true);
}catch(e){}})();
