document.documentElement.classList.add('js');
/* ===== VIDEOS: one link per project. Options (no YouTube needed):
   1) your own file next to index.html, for example '1-1':'videos/no-way-through.mp4'  (most reliable)
   2) a clip uploaded in a GitHub README: 'https://github.com/user-attachments/assets/xxxxxxxx-xxxx-...'
   3) any direct .mp4/.webm link. YouTube and Vimeo links also work. Use '' to show the "no video yet" screen.
   Sample: "Caminandes 3: Llamigos" by Blender Foundation (CC BY), a 2m30 open animated short. Replace it with your own. */
const SAMPLE='https://video.blender.org/object-storage/web_videos/23f3ef79-15dc-44c5-aa45-cf92e78a4509-1080.mp4';
const VIDEOS={'1-1':'https://github.com/user-attachments/assets/766ed148-daea-4ab1-aea5-722cc001da0e','1-2':'https://github.com/user-attachments/assets/133553b6-1379-47ee-aef0-b55839abe6e5','2-1':'https://github.com/user-attachments/assets/1608485b-e9b8-4a26-8b28-e9a0f30674eb','2-2':'https://github.com/user-attachments/assets/a530b2a5-56f2-4079-bfa8-89ff61d6a030','3-1':'https://github.com/user-attachments/assets/236f0d4c-feec-4838-b088-566901076d95','3-2':'https://github.com/user-attachments/assets/5d198633-7316-41f9-b9c8-fda752088204'};
/* ===== GAMES: one link per project to the playable web build. The PLAY button opens it in a new tab.
   Leave '' and the PLAY button stays hidden until you add the link. */
const GAMES={'1-1':'https://play.unity.com/en/games/409114fc-7864-45a2-ad18-00efb89324c8/rust-rebellion','1-2':'https://play.unity.com/en/games/b2ad3296-baa4-4b27-8a6f-92d12f49bad3/no-way-through','2-1':'https://play.unity.com/en/games/6e5138c7-9b6e-42d0-bc14-94dcec48539c/trigger-protocol','2-2':'https://play.unity.com/en/games/7b98acf2-4e15-457a-87af-425b918c074b/dynasty-dash','3-1':'','3-2':''};
const pl=(w,t,c)=>GAMES[w]?`<a class="btn primary" href="${GAMES[w]}" target="_blank" rel="noopener noreferrer" aria-label="Play ${t}" style="--bc:${c};color:${c}">PLAY ></a>`:'';
/* ===== GITHUB: one repo link per project (the GITHUB button on each card). Use '' to hide a button. */
const REPOS={'1-1':'https://github.com/Abhishek-Singh-Rajawat-7/Rust-Rebellion','1-2':'https://github.com/Abhishek-Singh-Rajawat-7/No-Way-Through','2-1':'https://github.com/Abhishek-Singh-Rajawat-7/Trigger-Protocol','2-2':'https://github.com/Abhishek-Singh-Rajawat-7/Dynasty-Dash','3-1':'https://github.com/Abhishek-Singh-Rajawat-7/Starfire-Assault','3-2':'https://github.com/Abhishek-Singh-Rajawat-7/Precision-Pilot'};
const gh=(w,t)=>REPOS[w]?`<a class="btn gh" href="${REPOS[w]}" target="_blank" rel="noopener noreferrer" aria-label="${t} on GitHub" style="--bc:var(--fg);color:var(--fg)">GITHUB</a>`:'';
/* ===== FEEDBACK: sent by email through FormSubmit (free, no account needed).
   First time only: send one test feedback, then click the activation link FormSubmit emails to FEEDBACK_EMAIL (check spam).
   After that, feedback arrives in your inbox. If sending ever fails, visitors get Gmail / mail app buttons instead.
   Optional: after activation FormSubmit gives you a random address. Use it in the endpoint below to hide your email. */
const FEEDBACK_EMAIL='abhishekrajawat498@gmail.com',FEEDBACK_ENDPOINT='https://formsubmit.co/ajax/'+FEEDBACK_EMAIL;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const sp=(m,p,c)=>`<svg class="${c||''}" viewBox="0 0 ${m[0].length} ${m.length}" shape-rendering="crispEdges" aria-hidden="true">`+m.map((r,y)=>[...r].map((ch,x)=>p[ch]?`<rect x="${x}" y="${y}" width="1" height="1" fill="${p[ch]}"/>`:'').join('')).join('')+'</svg>';
const COIN=["..yyyy..",".yYYYYy.","yYYyyYYy","yYYyyYYy","yYYyyYYy","yYYyyYYy",".yYYYYy.","..yyyy.."],CP={y:'#b88a00',Y:'#ffd400'},
HEART=[".rr.rr.","rrrrrrr","rrrrrrr",".rrrrr.","..rrr..","...r..."],HC={r:'#ff2d55'};
const sw=$('.hero-art');addEventListener('pointermove',e=>{sw.style.setProperty('--px',((e.clientX/innerWidth-.5)*22)+'px');sw.style.setProperty('--py',((e.clientY/innerHeight-.5)*12)+'px')});for(let i=0;i<14;i++){const s=document.createElement('i');s.className='spk';s.style.cssText=`left:${10+Math.random()*80}%;top:${20+Math.random()*70}%;animation-delay:${Math.random()*2.4}s;background:${['#2ee6ff','#ff3cac','#ffd400','#00ff88'][i%4]}`;sw.appendChild(s)}
$('#hearts').innerHTML=sp(HEART,HC).repeat(3);$('#coinic').innerHTML=sp(COIN,CP);
/* typing */
const full='UNITY GAME DEVELOPER & LIFELONG GAMER';let ti=0;(function t(){$('#type').textContent=full.slice(0,++ti);if(ti<full.length)setTimeout(t,55)})();
/* skills */
$('#skillgrid').innerHTML=[["GAME ENGINES","var(--a)",["Unity","GDevelop"]],["PROGRAMMING LANGUAGES","var(--b)",["C#","C++","JavaScript"]],["WEB TECHNOLOGIES","var(--d)",["HTML","CSS"]]].map(([t,c,s])=>`<div class="card skc rv" style="--h:${c}"><h3>${t}</h3><div class="chips">${s.map(x=>`<span>${x}</span>`).join('')}</div></div>`).join('');
const ph=(i,c)=>{let o='<svg viewBox="0 0 32 20" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true"><rect x="24" y="3" width="3" height="3" style="fill:#ffd400"/>';for(let x=0;x<32;x++){const h=Math.max(4,Math.round(9+4*Math.sin(x/3+i)+2.5*Math.sin(x/1.4+i*2)));o+=`<rect x="${x}" y="${20-h}" width="1" height="${h}" style="fill:${c};opacity:.6"/>`;if(x%5==i%5)o+=`<rect x="${x}" y="${2+(x*7+i)%6}" width="1" height="1" style="fill:#fff"/>`}return o+'<rect x="0" y="17" width="32" height="3" style="fill:#161620"/></svg>'};
/* quests */
$('#projectgrid').innerHTML=[
["1-1","Rust Rebellion","Battle hostile enemies with combo-based sword combat, dodge attacks, collect resources, and unlock new paths through challenging levels.",["Unity 6", "C#", "Cinemachine", "Unity NavMesh", "Unity Animator", "Finite State Machine", "Particle System", "TextMeshPro"],600,'var(--c)'],
["1-2","No Way Through","A first-person survival horror game featuring enemy AI, exploration, resource collection, and interactive mechanics built in Unity.",["Unity", "C#", "NavMesh", "Animator"],500,'var(--a)'],
["2-1","Trigger Protocol","A third-person shooter where players fight relentless robots, manage weapons and ammo, and survive to reach the target score.",["Unity", "C#", "NavMesh Agents", "ProBuilder", "Particle System", "Unity UI Canvas"],800,'var(--b)'],
["2-2","Dynasty Dash","Race through an endless path, switch lanes, dodge obstacles, collect coins, and chase a higher score.",["Unity", "C#", "Procedural Chunk Generation", "Object Pooling"],650,'var(--c)'],
["3-1","Starfire Assault","Pilot an agile starfighter through hostile space, battle escalating enemy waves, and master precision flight and laser combat.",["Unity", "C#", "Unity Particle System", "Timeline", "Animation Curves", "UI Canvas"],400,'var(--d)'],
["3-2","Precision Pilot","Pilot a rocket through challenging environments using precise thrust and rotation, navigating obstacles to reach each launch zone.",["Unity", "C#", "Rigidbody Physics", "Unity Particle System", "Unity Audio System"],700,'var(--a)']
].map(([w,t,d,g,x,c],i)=>`<article class="card id rv" style="--h:${c}"><div class="idb"><div class="info"><div class="fld"><small>PROJECT NAME</small><h3>${t}</h3></div><div class="fld"><small>DESCRIPTION</small><p>${d}</p></div><div class="fld loadout"><small>TECH LOADOUT</small><div class="tags">${g.map(s=>`<span>${s}</span>`).join('')}</div></div></div><div class="shotw"><div class="shot" data-src="images/project-${w}" data-alt="${t} project image">${ph(i,c)}</div><span class="cap">WORLD ${w}</span></div><div class="acts">${pl(w,t,c)}<button type="button" class="btn vid" data-w="${w}" data-t="${t}" data-c="${c}" aria-label="Watch ${t} video" style="--bc:${c};color:${c}">VIDEO</button>${gh(w,t)}</div></div></article>`).join('');
$$('.shot').forEach(s=>{const b=s.dataset.src;(function t(k){const im=new Image();im.alt=s.dataset.alt;im.onload=()=>s.querySelector('svg').replaceWith(im);im.onerror=()=>k<3&&t(k+1);im.src=b+['.jpg','.png','.jpeg','.webp'][k]})(0)});
/* HUD progress */
const xpb=$('#xpb');
const upd=()=>{const h=document.documentElement,p=Math.min(1,scrollY/Math.max(1,h.scrollHeight-innerHeight));xpb.style.width=(p*100)+'%'};
addEventListener('scroll',upd,{passive:true});upd();
/* reveal */
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12}):null;
$$('.rv').forEach((el,i)=>io?io.observe(el):el.classList.add('in'));
/* toast + coins */
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.remove('on');void t.offsetWidth;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1600)};
let n=0;$$('.coin').forEach(b=>{b.innerHTML=sp(COIN,CP);b.onclick=()=>{if(b.classList.contains('got'))return;b.classList.add('got');$('#cn').textContent=++n;if(n==5){toast('ALL COINS! 1 UP');$('#hearts').insertAdjacentHTML('beforeend',sp(HEART,HC))}else toast('+1 COIN')}});
/* video popup */
const vm=$('#vm'),vf=$('#vf'),vl=$('#vl');let lastBtn=null;
const embed=u=>{u=(u||'').trim();if(!u)return null;let m;
if(m=u.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:\S*?&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/))return{k:'f',s:`https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0&playsinline=1`};
if(m=u.match(/vimeo\.com\/(?:video\/)?(\d+)/))return{k:'f',s:`https://player.vimeo.com/video/${m[1]}?autoplay=1`};
if(/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(u)||/github\.com\/user-attachments\/assets\/|githubusercontent\.com\//i.test(u))return{k:'v',s:u};
return{k:'f',s:u}};
const openV=b=>{lastBtn=b;const w=b.dataset.w,u=VIDEOS[w],e=embed(u);
$('#vt').textContent='NOW PLAYING: '+b.dataset.t;$('.vbox').style.setProperty('--h',b.dataset.c);vf.replaceChildren();
if(!e)vf.innerHTML='<div class="vempty"><b>NO VIDEO YET</b><span>Add a link for world '+w+' in script.js (VIDEOS list).</span></div>';
else if(e.k=='v'){const v=document.createElement('video');v.controls=true;v.autoplay=true;v.playsInline=true;v.preload='metadata';v.onerror=()=>{vf.innerHTML='<div class="vempty"><b>CLIP COULD NOT PLAY HERE</b><span>This page or your browser blocked it, or the link is wrong (world '+w+').</span><a class="btn" href="'+u+'" target="_blank" rel="noopener noreferrer">OPEN CLIP ></a></div>'};v.src=e.s;vf.appendChild(v)}
else{const f=document.createElement('iframe');f.title=b.dataset.t+' video';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.src=e.s;vf.appendChild(f)}
vl.hidden=!u;if(u)vl.href=u;
vm.hidden=false;vm.classList.remove('on');void vm.offsetWidth;vm.classList.add('on');document.documentElement.classList.add('vo');$('#vx').focus()};
const closeV=()=>{if(vm.hidden)return;vm.hidden=true;vf.replaceChildren();document.documentElement.classList.remove('vo');lastBtn&&lastBtn.focus()};
document.addEventListener('click',e=>{const t=e.target,b=t.closest&&t.closest('.vid');if(b)openV(b);else if(t===vm||(t.closest&&t.closest('#vx')))closeV()});
addEventListener('keydown',e=>{if(vm.hidden)return;if(e.key==='Escape')closeV();else if(e.key==='Tab'&&!vm.contains(document.activeElement)){e.preventDefault();$('#vx').focus()}});
/* feedback form */
const STAR=[".... y....".replace(' ',''),"...yyy...","yyyyyyyyy",".yyyyyyy.","..yyyyy..",".yyyyyyy.",".yyy.yyy.",".yy...yy."];
let rate=0;const rb=$$('.rate button'),paint=v=>rb.forEach((b,i)=>{b.innerHTML=sp(STAR,{y:i<v?'#ffd400':'#34344a'});b.setAttribute('aria-checked',String(i+1===rate))});
paint(0);rb.forEach((b,i)=>{b.onclick=()=>{rate=i+1;paint(rate)};b.onmouseenter=()=>paint(i+1);b.onmouseleave=()=>paint(rate)});
$('#fb').addEventListener('submit',async e=>{e.preventDefault();const m=$('#fbm').value.trim(),n=$('#fbn').value.trim(),s=$('#fbs'),sb=$('#fb button[type=submit]');
if(!m){s.textContent='WRITE A MESSAGE FIRST';s.className='fbs bad';$('#fbm').focus();return}
const sub='Portfolio feedback from '+(n||'a visitor'),body='Rating: '+(rate?rate+'/5':'not given')+'\nName: '+(n||'anonymous')+'\n\n'+m;
sb.disabled=true;sb.textContent='SENDING...';s.className='fbs';s.textContent='';
try{const r=await fetch(FEEDBACK_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:n||'Anonymous',rating:rate?rate+'/5':'not given',message:m,_subject:sub,_template:'table',_captcha:'false'})});
const j=await r.json().catch(()=>({}));if(!r.ok||j.success==='false'||j.success===false)throw 0;
s.textContent='THANKS! FEEDBACK SENT';s.className='fbs ok';toast('+1 FEEDBACK');e.target.reset();rate=0;paint(0)}
catch(x){const q=encodeURIComponent;s.className='fbs bad';s.innerHTML='COULD NOT SEND. <a href="https://mail.google.com/mail/?view=cm&fs=1&to='+FEEDBACK_EMAIL+'&su='+q(sub)+'&body='+q(body)+'" target="_blank" rel="noopener noreferrer">OPEN GMAIL</a> OR <a href="mailto:'+FEEDBACK_EMAIL+'?subject='+q(sub)+'&body='+q(body)+'">MAIL APP</a>'}
sb.disabled=false;sb.textContent='SEND >'});
/* contact logos */
const ICONS={
mail:["oooooooooooo","oo........oo","o.oo....oo.o","o..oo..oo..o","o...oooo...o","o..........o","o..........o","o..........o","oooooooooooo"],
github:["oo........oo","ooo......ooo","oooooooooooo","oooooooooooo","oo.oooooo.oo","oooooooooooo","oooooooooooo",".oooooooooo.","..oooooooo..","..oo.oo.oo..",".oo..oo..oo.",".o...oo...o."],
linkedin:[".oooooooooo.","oooooooooooo","oooooooooooo","ooo.oooooooo","oooooooooooo","ooo.o....ooo","ooo.o.oo.ooo","ooo.o.oo.ooo","ooo.o.oo.ooo","ooo.o.oo.ooo","oooooooooooo",".oooooooooo."],
x:["oo........oo",".oo......oo.","..oo....oo..","...oo..oo...","....oooo....",".....oo.....",".....oo.....","....oooo....","...oo..oo...","..oo....oo..",".oo......oo.","oo........oo"]};
$$('.soc .ic').forEach(el=>{el.innerHTML=sp(ICONS[el.dataset.i],{o:'currentColor'})});
/* cursor + trail */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){document.documentElement.classList.add('fine');const cur=$('#cur'),cols=['#00ff88','#ff3cac','#2ee6ff','#ffd400'];let last=0;
addEventListener('mousemove',e=>{cur.style.transform=`translate(${e.clientX-7}px,${e.clientY-7}px)`;cur.classList.toggle('on',!!(e.target.closest&&e.target.closest('a,button,.card')));
const now=performance.now();if(now-last>45){last=now;const d=document.createElement('i');d.className='tr';d.style.left=Math.round(e.clientX/6)*6+'px';d.style.top=Math.round(e.clientY/6)*6+'px';d.style.background=cols[Math.random()*4|0];document.body.appendChild(d);setTimeout(()=>d.remove(),500)}})}
