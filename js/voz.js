/* ============================================================
   VOZ — narração com áudios neurais pré-gravados (voz/*.mp3)
   e voz do aparelho como reserva
   ============================================================ */
const VOZ = {falas:null, arq:null, pronta:false, audio:null, fila:[], seq:0, tocando:false, sint:null, sintLista:[], sintSel:''};
const BEBE_V = {f:{ele:'ela',Ele:'Ela',o:'a',nene:'nenenzinha',Nene:'Nenenzinha',dele:'dela'},m:{ele:'ele',Ele:'Ele',o:'o',nene:'nenenzinho',Nene:'Nenenzinho',dele:'dele'}};
const MED_V = {a:{dr:'doutora',Dr:'Doutora',odr:'a'},o:{dr:'doutor',Dr:'Doutor',odr:'o'}};
const SILENCIO='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

function slugNome(s){return s.normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'').toLowerCase()}

async function iniciarVoz(){
  try{
    const r=await fetch('falas.json',{cache:'no-cache'});VOZ.falas=(await r.json()).falas;
  }catch(e){VOZ.falas=(window.FALAS_EMBUTIDAS&&window.FALAS_EMBUTIDAS.falas)||{}}
  try{
    const r=await fetch('voz/manifest.json',{cache:'no-cache'});
    if(r.ok){VOZ.arq=(await r.json()).arquivos;VOZ.pronta=true}
  }catch(e){}
  carregaVozesAparelho();
  return VOZ.pronta;
}
/* destrava o áudio no iPhone: precisa tocar algo dentro de um toque */
function destravarAudio(){
  if(VOZ.audio)return;
  VOZ.audio=new Audio();VOZ.audio.preload='auto';
  try{VOZ.audio.src=SILENCIO;VOZ.audio.play().catch(()=>{})}catch(e){}
}

/* uma "peça" de fala: F('sint_febre',{g:'f',d:'a'}) ou N('Lili') ou texto solto */
function F(id,ctx={},i){
  const lista=(VOZ.falas&&VOZ.falas[id])||[];
  if(!lista.length)return null;
  if(i===undefined)i=Math.floor(Math.random()*lista.length);
  const txt=lista[i]||lista[0];
  const usa=new Set((txt.match(/\{(\w+)\}/g)||[]).map(s=>s.slice(1,-1)));
  const usaG=['ele','Ele','o','nene','Nene','dele'].some(k=>usa.has(k)), usaD=['dr','Dr','odr'].some(k=>usa.has(k));
  const g=ctx.g==='m'?'m':'f', d=ctx.d==='o'?'o':'a';
  const vals=Object.assign({},usaG?BEBE_V[g]:{},usaD?MED_V[d]:{});
  const texto=txt.replace(/\{(\w+)\}/g,(_,k)=>vals[k]??'');
  const chave=`${id}.${i}`+(usaG?'.'+g:'')+(usaD?'.'+d:'');
  return {texto,chave};
}
function N(nome){return {texto:nome+'!',chave:'nome.'+slugNome(nome)}}

/* fala uma sequência de peças. op.educado = não interrompe fala em andamento */
function diga(pecas,op={}){
  if(!G.som)return;
  pecas=pecas.filter(Boolean);if(!pecas.length)return;
  if(op.educado&&(VOZ.tocando||(window.speechSynthesis&&speechSynthesis.speaking)))return;
  pararVoz();
  const meu=++VOZ.seq;
  const todasGravadas=VOZ.pronta&&pecas.every(p=>VOZ.arq[p.chave]);
  if(todasGravadas&&VOZ.audio){tocarSeq(pecas.map(p=>'voz/'+VOZ.arq[p.chave]),meu);return}
  falarAparelho(pecas.map(p=>p.texto).join(' '));
}
function tocarSeq(srcs,meu){
  if(meu!==VOZ.seq)return;
  if(!srcs.length){VOZ.tocando=false;return}
  const a=VOZ.audio;VOZ.tocando=true;
  a.onended=()=>setTimeout(()=>tocarSeq(srcs.slice(1),meu),90);
  a.onerror=()=>{VOZ.tocando=false};
  a.src=srcs[0];a.playbackRate=1;
  a.play().catch(()=>{VOZ.tocando=false});
}
function pararVoz(){
  VOZ.seq++;VOZ.tocando=false;
  if(VOZ.audio){try{VOZ.audio.onended=null;VOZ.audio.pause()}catch(e){}}
  try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}
}
/* pré-carrega áudios (ex.: falas de um nenê que acabou de chegar) */
const _pre=new Set();
function preCarregar(pecas){
  if(!VOZ.pronta)return;
  pecas.filter(Boolean).forEach(p=>{const f=VOZ.arq[p.chave];if(f&&!_pre.has(f)){_pre.add(f);const a=new Audio();a.preload='auto';a.src='voz/'+f}});
}

/* ---------- reserva: voz do aparelho ---------- */
function notaVoz(v){
  const nm=(v.name||'').toLowerCase(),lg=(v.lang||'').toLowerCase().replace('_','-');
  let n;if(lg.startsWith('pt-br'))n=50;else if(lg.startsWith('pt'))n=20;else return -1;
  if(/natural|neural|online|premium|enhanced|aprimorad|melhorad/.test(nm))n+=45;
  if(/google/.test(nm))n+=25;
  if(/luciana|francisca|thalita|vit[oó]ria|camila|fernanda|leila|maria|helo[ií]sa|yara/.test(nm))n+=15;
  if(/compact|eloquence|bad news|bells|bubbles|zarvox|whisper|jester|organ|trinoids|cellos|boing|albert|fred|junior|ralph|kathy|superstar|wobble/.test(nm))n-=80;
  return n;
}
function carregaVozesAparelho(){
  if(!('speechSynthesis' in window))return;
  const f=()=>{try{VOZ.sintLista=speechSynthesis.getVoices().map(v=>({v,n:notaVoz(v)})).filter(x=>x.n>-1).sort((a,b)=>b.n-a.n).map(x=>x.v);VOZ.sint=VOZ.sintLista[0]||null}catch(e){}};
  f();setTimeout(f,700);try{speechSynthesis.addEventListener('voiceschanged',f)}catch(e){}
}
function falarAparelho(t){
  if(!('speechSynthesis' in window))return;
  try{
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(t.replace(/…/g,','));
    u.lang=VOZ.sint?VOZ.sint.lang:'pt-BR';if(VOZ.sint)u.voice=VOZ.sint;
    u.rate=.98;u.pitch=1.03;
    setTimeout(()=>speechSynthesis.speak(u),60);
  }catch(e){}
}

/* ---------- sons sintetizados ---------- */
let AC=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume().catch(()=>{});return AC}
function tom(f,d,tipo='sine',v=.2,q=0,f2=null){
  const c=ac();if(!c||!G.som)return;
  const t=c.currentTime+q,o=c.createOscillator(),g=c.createGain();
  o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.05);
}
const som={
  acerto(){tom(660,.15,'triangle',.22);tom(880,.15,'triangle',.22,.12);tom(1320,.35,'triangle',.22,.24)},
  erro(){tom(320,.18,'triangle',.2,0,240);tom(230,.28,'triangle',.2,.18,170);try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}},
  campainha(){tom(988,.45,'sine',.2);tom(784,.7,'sine',.2,.38)},
  sirene(){for(let i=0;i<3;i++){tom(700,.3,'triangle',.1,i*.6,1000);tom(1000,.3,'triangle',.1,i*.6+.3,700)}},
  choro(){tom(520,.45,'sawtooth',.04,0,430);tom(560,.6,'sawtooth',.04,.5,410)},
  risada(){for(let i=0;i<6;i++)tom(880+(i%2)*220,.09,'sine',.14,i*.1,1150)},
  pop(){tom(420,.08,'sine',.22,0,900)},
  clique(){tom(700,.05,'sine',.15,0,500)},
  batida(){tom(95,.12,'sine',.45);tom(80,.14,'sine',.45,.16)},
  estrela(){[784,988,1175,1568].forEach((f,i)=>tom(f,.2,'triangle',.16,i*.1))},
  mamar(){for(let i=0;i<5;i++)tom(220,.12,'sine',.12,i*.22,180)},
  bolhas(){for(let i=0;i<8;i++)tom(600+Math.random()*600,.06,'sine',.1,i*.12,350)},
  ninar(){const N={C:523,D:587,E:659,F:698,G:784,A:880};'C C G G A A G - F F E E D D C'.split(' ').forEach((n,i)=>{if(n!=='-')tom(N[n],.5,'sine',.1,i*.45)})}
};
