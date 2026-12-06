const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

{
const nav=document.getElementById('nav');
const onScroll=()=>nav.classList.toggle('solid',scrollY>40);
addEventListener('scroll',onScroll,{passive:true});onScroll();

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

document.querySelectorAll('.band,.hero,.phero').forEach(sec=>{const sp=document.createElement('div');sp.className='spot';sp.setAttribute('aria-hidden','true');sec.prepend(sp);
  sec.addEventListener('pointermove',e=>{const r=sec.getBoundingClientRect();sp.style.setProperty('--mx',(e.clientX-r.left)+'px');sp.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true})});
const T=document.getElementById('tst');
if(T){const sl=[...T.querySelectorAll('.ts')],tb=[...T.querySelectorAll('.tn')];let i=0,timer=null;const DUR=8000;
  const show=n=>{i=(n+sl.length)%sl.length;sl.forEach((s,k)=>{s.classList.toggle('on',k===i);s.setAttribute('aria-hidden',k!==i)});
    tb.forEach((b,k)=>{b.setAttribute('aria-pressed','false');b.querySelector('.bar').style.transition='none'});void T.offsetWidth;
    tb[i].querySelector('.bar').style.transition='';tb[i].setAttribute('aria-pressed','true')};
  const play=()=>{clearInterval(timer);if(!reduce)timer=setInterval(()=>show(i+1),DUR)};
  T.style.setProperty('--dur',DUR+'ms');
  tb.forEach((b,k)=>b.addEventListener('click',()=>{show(k);play()}));
  T.addEventListener('pointerenter',()=>{clearInterval(timer);T.classList.add('paused')});
  T.addEventListener('pointerleave',()=>{T.classList.remove('paused');show(i);play()});
  if(reduce)T.classList.add('paused');show(0);play()}

const tp=document.getElementById('tp');
if(tp){const L=tp.getTotalLength();tp.style.strokeDasharray=L;tp.style.strokeDashoffset=reduce?0:L;
  const box=tp.closest('.thread');
  const drawThread=()=>{const r=box.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height*.9)));tp.style.strokeDashoffset=L*(1-p)};
  if(!reduce){addEventListener('scroll',drawThread,{passive:true});drawThread()}}

document.querySelectorAll('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px')}));

let starCol='217,225,230';
{const m=getComputedStyle(document.documentElement).getPropertyValue('--dk2').trim().match(/^#(..)(..)(..)$/);if(m)starCol=[m[1],m[2],m[3]].map(h=>parseInt(h,16)).join(',')}
const cv=document.getElementById('spark');
if(cv&&!reduce){const ctx=cv.getContext('2d');let W,H,pts=[],fixed=[];
  const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
    fixed=Array.from({length:Math.round(W*H/2600)},()=>({x:Math.random()*W,y:Math.random()*H*.85,r:Math.random()*.8+.15,a:Math.random()*.5+.15}));pts=Array.from({length:Math.round(W*H/16000)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.3+.3,s:Math.random()*.15+.03,t:Math.random()*6.28,v:Math.random()*.02+.006}))};
  const ro=new ResizeObserver(size);ro.observe(cv);
  let run=true;new IntersectionObserver(([e])=>{run=e.isIntersecting}).observe(cv);
  const tick=()=>{if(run){ctx.clearRect(0,0,W,H);for(const f of fixed){ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,6.283);ctx.fillStyle=`rgba(245,238,228,${f.a})`;ctx.fill()}for(const p of pts){p.t+=p.v;p.y-=p.s;if(p.y<-4){p.y=H+4;p.x=Math.random()*W}
    const a=.25+.6*Math.abs(Math.sin(p.t));ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fillStyle=`rgba(${starCol},${a})`;ctx.fill()}}
    requestAnimationFrame(tick)};tick()}
}

{
const F=document.getElementById('f');
if(F){const CAL='https://calendly.com/hello-hannahverdant-call/discovery-call',E=document.getElementById('calendly-embed'),FB=document.getElementById('fallback');let loaded=false;
  const open=a=>{if(loaded){E.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});return}loaded=true;E.classList.add('open');FB.hidden=false;
    const s=document.createElement('script');s.src='https://assets.calendly.com/assets/external/widget.js';s.async=true;
    s.onload=()=>{if(!window.Calendly)return;let u=CAL+'?hide_gdpr_banner=1';if(a)u+=Object.keys(a).map(k=>'&'+k+'='+encodeURIComponent(a[k])).join('');
      window.Calendly.initInlineWidget({url:u,parentElement:E,prefill:{customAnswers:a||{}}});E.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})};
    s.onerror=()=>{FB.hidden=false};document.body.appendChild(s)};
  F.addEventListener('submit',e=>{e.preventDefault();if(!F.reportValidity())return;
    open({a1:F.q1.value,a2:F.q2.value.slice(0,200),a3:F.q3.value,a4:[...F.querySelectorAll('input[name="help"]:checked')].map(c=>c.value).join('; '),a5:F.q5.value.slice(0,800)})});
  document.getElementById('skip').addEventListener('click',e=>{e.preventDefault();open(null)});
}}

// Live Instagram tiles. Same Behold feed as the current live site; if it is empty or unreachable the brand tiles stay.
(function(){
  var grid = document.getElementById('instaGrid'); if (!grid) return;
  var BEHOLD_FEED_URL = "https://feeds.behold.so/DGjcBh60k5lCHwBLkwDP";
  fetch(BEHOLD_FEED_URL).then(function(r){return r.json()}).then(function(data){
    var posts = (data.posts || []).slice(0, 4), tiles = grid.querySelectorAll('.insta-tile');
    posts.forEach(function(post, i){
      var tile = tiles[i]; if (!tile) return;
      var hosted = post.sizes && post.sizes.medium && post.sizes.medium.mediaUrl;
      var src = hosted || (post.mediaType === 'VIDEO' ? post.thumbnailUrl : post.mediaUrl) || '';
      if (!src) return;
      var img = document.createElement('img');
      img.src = src; img.alt = ((post.prunedCaption || post.caption || 'Instagram post') + '').slice(0, 120); img.loading = 'lazy';
      if (post.permalink) tile.href = post.permalink;
      tile.classList.add('has-photo'); tile.appendChild(img);
    });
  }).catch(function(){});
})();
