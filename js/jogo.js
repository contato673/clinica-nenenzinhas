/* ============================================================
   CLÍNICA DAS NENENZINHAS — jogo
   ============================================================ */
const $=s=>document.querySelector(s);
const rnd=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const store={get(k,d){try{const v=localStorage.getItem('clin2_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('clin2_'+k,JSON.stringify(v))}catch(e){}}};

/* ---------- dados ---------- */
const ORDEM=['febre','tosse','dodoi','barriga','nariz','pintinhas','frio','sol','olho','ouvido','dente','soluco'];
const SINT={
  febre:{nome:'Febre',rem:'gotas'},tosse:{nome:'Tosse',rem:'xarope'},dodoi:{nome:'Dodói',rem:'curativo'},barriga:{nome:'Dor de barriga',rem:'cha'},
  nariz:{nome:'Nariz escorrendo',rem:'soro'},pintinhas:{nome:'Pintinhas',rem:'pomada'},frio:{nome:'Friozinho',rem:'cobertor'},sol:{nome:'Queimou no sol',rem:'locao'},
  olho:{nome:'Olhinho irritado',rem:'colirio'},ouvido:{nome:'Dor de ouvido',rem:'gotaOuvido'},dente:{nome:'Dentinho',rem:'mordedor'},soluco:{nome:'Soluço',rem:'agua'}
};
const NEED={fome:{nome:'Fominha',rem:'mamadeira'},sono:{nome:'Soninho',rem:'ninar'},manha:{nome:'Quer colo',rem:'carinho'}};
const NOMES_F=['Lili','Bia','Nina','Malu','Duda','Lulu','Mel','Cacau','Juju','Babi','Lara','Isa','Tetê','Pituca','Zazá','Belinha','Clarinha','Sofi','Manu','Aninha','Alice','Helena'];
const NOMES_M=['Theo','Davi','Gugu','Pedrinho','Bento','Léo','Joca','Tito','Miguelzinho','Benjamin'];
const QTD=[3,4,4,5,6,7,8,9,10,11,12,12];
const FASES=QTD.map((q,i)=>({i,m:Math.floor(i/3),n:i%3+1,sints:ORDEM.slice(0,q),novos:i?ORDEM.slice(QTD[i-1],q):ORDEM.slice(0,q),
  bebes:Math.min(4+Math.floor(i/2),9),intervalo:Math.max(5,13-i*.7),decai:.7+i*.1,urgente:i>=2?.14+i*.01:0,gemeos:i>=4?.16:0,duplo:i>=7?.28:0,cuidados:.3+i*.02}));

/* ícones dos sintomas e necessidades */
const SI={
  febre:()=>`<rect x="26" y="6" width="12" height="38" rx="6" fill="#fff" stroke="${OL}" stroke-width="3.5"/><rect x="29.5" y="18" width="5" height="24" rx="2.5" fill="#ff4d4d"/><circle cx="32" cy="48" r="10" fill="#ff4d4d" stroke="${OL}" stroke-width="3.5"/>`,
  tosse:()=>bolhas([[18,40,9],[32,30,12],[48,20,13]],'#eef0fb',5),
  dodoi:()=>`<circle cx="32" cy="38" r="16" fill="#ff7a8a" stroke="${OL}" stroke-width="3.5"/><circle cx="32" cy="38" r="7" fill="#e04a62"/><path d="M14 16 l-4 -6 M32 12 v-8 M50 16 l4 -6" stroke="#ff5a6a" stroke-width="4" stroke-linecap="round"/>`,
  barriga:()=>`<circle cx="32" cy="34" r="22" fill="#c3f1d3" stroke="${OL}" stroke-width="3.5"/><path d="M32 34 m-9 0 a9 9 0 1 1 9 9 a5 5 0 1 1 -5 -5" stroke="#2f9e5c" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  nariz:()=>`<path d="M28 10 Q22 32 16 40 Q20 48 32 46 Q44 48 48 40 Q42 32 36 10Z" fill="#ffd9c4" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M40 46 q-5 8 0 12 q5 -4 0 -12z" fill="#8fd96a" stroke="${OL}" stroke-width="2"/>`,
  pintinhas:()=>`<circle cx="32" cy="32" r="24" fill="#ffe3cc" stroke="${OL}" stroke-width="3.5"/>${[[22,24],[40,20],[44,38],[24,42],[34,32]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#ff4f63"/>`).join('')}`,
  frio:()=>`<g stroke="#3f9be0" stroke-width="5" stroke-linecap="round"><path d="M32 6 V58 M9.5 19 L54.5 45 M9.5 45 L54.5 19"/></g><g stroke="#3f9be0" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M26 10 l6 6 6 -6 M26 54 l6 -6 6 6"/></g>`,
  sol:()=>ICONES.sol(),
  olho:()=>`<path d="M6 32 Q32 6 58 32 Q32 58 6 32Z" fill="#ffd0d0" stroke="${OL}" stroke-width="3.5"/><circle cx="32" cy="32" r="10" fill="#3f8fd6" stroke="${OL}" stroke-width="3"/><circle cx="32" cy="32" r="5" fill="#1d1220"/><path d="M14 26 l6 3 M50 26 l-6 3" stroke="#ff4d62" stroke-width="2.5" stroke-linecap="round"/>`,
  ouvido:()=>`<path d="M22 50 Q10 30 22 14 Q36 2 46 16 Q52 28 40 34 Q34 38 36 46 Q36 56 26 54Z" fill="#ff9a9a" stroke="${OL}" stroke-width="3.5"/><path d="M48 40 l8 -4 -3 8 8 -3" stroke="#ff4d6a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  dente:()=>`<path d="M14 14 Q32 4 50 14 Q56 32 46 54 Q40 58 37 46 Q32 38 27 46 Q24 58 18 54 Q8 32 14 14Z" fill="#fff" stroke="${OL}" stroke-width="3.5"/>`,
  soluco:()=>`<path d="M6 12 h52 v30 h-30 l-12 10 v-10 h-10z" fill="#fff" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><text x="32" y="34" font-size="17" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" fill="#a88bff">hic!</text>`,
  fome:()=>ICONES.mamadeira(),sono:()=>ICONES.lua(),manha:()=>ICONES.coracao(),
  pergunta:()=>ICONES.lupa(),curado:()=>ICONES.check(),tchau:()=>ICONES.coracao()
};
const sIC=k=>`<svg class="ic" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${(SI[k]||SI.pergunta)()}</svg>`;

/* ---------- estado ---------- */
const P={medico:store.get('medico',null),estrelas:store.get('estrelas',{}),album:store.get('album',{}),curados:store.get('curados',0)};
const G={som:store.get('som',true),fase:null,berco:[null,null,null,null],fila:[],gerados:0,curados:0,prox:1,proxMover:0,atual:null,
  rodando:false,ocupado:false,ultChoro:0,id:0,erros:0,choros:0,tela:'menu'};
function salvar(){store.set('medico',P.medico);store.set('estrelas',P.estrelas);store.set('album',P.album);store.set('curados',P.curados);store.set('som',G.som)}
const dr=()=>(P.medico&&P.medico.t)||'a';
const ctx=b=>({g:b?b.g:'f',d:dr()});
const titulo=()=>(P.medico?(P.medico.t==='o'?'Doutor':'Doutora')+(P.medico.nome?' '+P.medico.nome:''):'Doutora');

/* ---------- utilidades de tela ---------- */
function mostrar(id){$('#modal').classList.add('oculto');document.querySelectorAll('.tela').forEach(t=>t.classList.toggle('oculto',t.id!==id));G.tela=id}
let toastT=0;
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),2400)}
function modal(html,botoes){
  $('#mCartao').innerHTML=html+`<div class="conf">${botoes.map((b,i)=>`<button class="adesivo grande ${b.cor||'rosa'}" data-i="${i}">${b.ic?ICON(b.ic):''}${b.t}</button>`).join('')}</div>`;
  $('#modal').classList.remove('oculto');
  $('#mCartao').querySelectorAll('[data-i]').forEach(el=>el.onclick=()=>{som.clique();$('#modal').classList.add('oculto');const f=botoes[+el.dataset.i].f;f&&f()});
}
const centro=el=>{const r=el.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}};
function voar(de,html,alvoEl,cb,dur=850){
  const a=centro(de),bb=alvoEl.getBoundingClientRect(),x1=bb.left+bb.width/2,y1=bb.top+bb.height*.58;
  const d=document.createElement('div');d.className='voando';d.innerHTML=html;document.body.appendChild(d);
  const fim=()=>{d.remove();cb&&cb()};
  try{d.animate([{transform:`translate(${a.x}px,${a.y}px) scale(1)`},{transform:`translate(${(a.x+x1)/2}px,${Math.min(a.y,y1)-90}px) scale(1.4)`,offset:.5},{transform:`translate(${x1}px,${y1}px) rotate(-20deg) scale(1.2)`,offset:.85},{transform:`translate(${x1}px,${y1}px) scale(.2)`,opacity:0}],{duration:dur,easing:'ease-in-out'}).onfinish=fim}
  catch(e){setTimeout(fim,300)}
}
function anima(el,cls){el.classList.remove('pula','nao');void el.offsetWidth;el.classList.add(cls)}

/* ---------- partículas ---------- */
const FX={p:[],init(){this.c=$('#fx');this.x=this.c.getContext('2d');this.rs();addEventListener('resize',()=>this.rs())},
  rs(){this.d=window.devicePixelRatio||1;this.c.width=innerWidth*this.d;this.c.height=innerHeight*this.d},
  burst(x,y,tipo,n=18){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=rnd(100,360);
    this.p.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(tipo==='confete'?260:tipo==='coracao'?140:60),g:tipo==='bolha'?-260:tipo==='coracao'?-40:tipo==='brilho'?150:700,vida:rnd(.9,1.7),t:0,tipo,cor:pick(['#ff6fa5','#6cc4ff','#ffd24a','#6fd49a','#a88bff']),r:rnd(0,6),vr:rnd(-8,8),tam:rnd(14,26)})}},
  coracao(x,y,s,c){const k=this.x;k.beginPath();k.moveTo(x,y+s*.3);k.bezierCurveTo(x,y,x-s*.5,y,x-s*.5,y+s*.3);k.bezierCurveTo(x-s*.5,y+s*.6,x,y+s*.8,x,y+s);k.bezierCurveTo(x,y+s*.8,x+s*.5,y+s*.6,x+s*.5,y+s*.3);k.bezierCurveTo(x+s*.5,y,x,y,x,y+s*.3);k.fillStyle=c;k.fill();k.lineWidth=2.5;k.strokeStyle=OL;k.stroke()},
  estrela(x,y,s,c,r){const k=this.x;k.save();k.translate(x,y);k.rotate(r);k.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?s*.42:s;k.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}k.closePath();k.fillStyle=c;k.fill();k.lineWidth=2.5;k.strokeStyle=OL;k.stroke();k.restore()},
  up(dt){const x=this.x;if(!this.p.length&&!this.sujo)return;x.setTransform(this.d,0,0,this.d,0,0);x.clearRect(0,0,innerWidth,innerHeight);this.sujo=this.p.length>0;
    for(let i=this.p.length-1;i>=0;i--){const p=this.p[i];p.t+=dt;if(p.t>p.vida){this.p.splice(i,1);continue}
      p.vx*=.98;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;x.globalAlpha=Math.max(0,1-p.t/p.vida);
      if(p.tipo==='confete'){x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.cor;x.fillRect(-6,-3.5,12,7);x.restore()}
      else if(p.tipo==='bolha'){x.beginPath();x.arc(p.x,p.y,p.tam/2,0,7);x.fillStyle='#ffffff88';x.fill();x.lineWidth=2;x.strokeStyle='#5aaee8';x.stroke()}
      else if(p.tipo==='coracao')this.coracao(p.x,p.y,p.tam,'#ff7eb3');
      else this.estrela(p.x,p.y,p.tam/2,p.tipo==='brilho'?'#fff4a8':'#ffd24a',p.r*.2)}
    x.globalAlpha=1}};

/* ---------- nenê aleatório ---------- */
let ultNomes=[];
function nomeNovo(g){const l=(g==='f'?NOMES_F:NOMES_M).filter(n=>!ultNomes.includes(n));const n=pick(l.length?l:NOMES_F);ultNomes.push(n);if(ultNomes.length>8)ultNomes.shift();return n}
function aparencia(g){
  const estilos=g==='f'?ESTILOS_BEBE.map(e=>e.k):ESTILOS_BEBE.map(e=>e.k).filter(k=>k!=='chuquinhas'&&k!=='palmeirinha');
  const roupas=ROUPAS.map(r=>r.k).filter(k=>g==='f'||k!=='vestido');
  const acs=g==='f'?['nenhum','laco','chupeta','tiara','oculos','nenhum']:['nenhum','chupeta','touca','oculos','nenhum'];
  return {g,pele:Math.floor(Math.random()*PELES.length),estilo:pick(estilos),corCabelo:Math.random()<.85?Math.floor(Math.random()*6):Math.floor(Math.random()*CABELOS.length),
    olhos:Math.floor(Math.random()*OLHOS.length),roupa:pick(roupas),roupaCor:pick(ROUPA_CORES),acessorio:pick(acs),sardas:Math.random()<.25};
}

/* ============================================================
   MENU
   ============================================================ */
function renderMenu(){
  $('#mPredio').innerHTML=predioSVG();
  $('#mSom').innerHTML=ICON(G.som?'somOn':'somOff');
  $('#mJogar').innerHTML=ICON('mapa')+'Jogar';
  $('#mCasa').innerHTML=ICON('casa')+'Casinha';
  $('#mAlbum').innerHTML=ICON('album')+'Álbum';
  if(P.medico){$('#mRosto').innerHTML=medicoSVG(P.medico);$('#mDocNome').textContent=titulo();$('#mDocSub').textContent='Toque para mudar o visual'}
  else{$('#mRosto').innerHTML=ICON('pincel');$('#mDocNome').textContent='Crie seu médico';$('#mDocSub').textContent='Toque para montar'}
}
function irMenu(){G.rodando=false;pararVoz();mostrar('menu');renderMenu()}

/* ============================================================
   CRIADOR (médico e nenê)
   ============================================================ */
const CR={};
function catMedico(){return [
  {k:'t',n:'Quem sou',tipo:'txt',ops:[{v:'a',n:'Doutora'},{v:'o',n:'Doutor'}]},
  {k:'pele',n:'Pele',tipo:'cor',ops:PELES.map((c,i)=>({v:i,cor:c}))},
  {k:'estilo',n:'Cabelo',tipo:'mini',ops:ESTILOS_MED.map(e=>({v:e.k,n:e.n}))},
  {k:'corCabelo',n:'Cor do cabelo',tipo:'cor',ops:CABELOS.map((c,i)=>({v:i,cor:c.c,n:c.n}))},
  {k:'olhos',n:'Olhos',tipo:'cor',ops:OLHOS.map((c,i)=>({v:i,cor:c.c,n:c.n}))},
  {k:'jaleco',n:'Roupa',tipo:'cor',ops:JALECOS.map((c,i)=>({v:i,cor:c}))},
  {k:'acessorio',n:'Enfeite',tipo:'mini',ops:ACESS_MED.map(a=>({v:a.k,n:a.n}))},
  {k:'nome',n:'Nome',tipo:'nome'}
]}
function catBebe(nivel){return [
  {k:'g',n:'Menina ou menino',tipo:'txt',ops:[{v:'f',n:'Menina'},{v:'m',n:'Menino'}]},
  {k:'pele',n:'Pele',tipo:'cor',ops:PELES.map((c,i)=>({v:i,cor:c}))},
  {k:'estilo',n:'Cabelo',tipo:'mini',ops:ESTILOS_BEBE.map(e=>({v:e.k,n:e.n}))},
  {k:'corCabelo',n:'Cor do cabelo',tipo:'cor',ops:CABELOS.map((c,i)=>({v:i,cor:c.c,n:c.n}))},
  {k:'olhos',n:'Olhos',tipo:'cor',ops:OLHOS.map((c,i)=>({v:i,cor:c.c,n:c.n}))},
  {k:'roupa',n:'Roupa',tipo:'mini',ops:ROUPAS.map(r=>({v:r.k,n:r.n,nivel:r.nivel}))},
  {k:'roupaCor',n:'Cor da roupa',tipo:'cor',ops:ROUPA_CORES.map(c=>({v:c,cor:c}))},
  {k:'acessorio',n:'Enfeite',tipo:'mini',ops:ACESSORIOS.map(a=>({v:a.k,n:a.n,nivel:a.nivel}))},
  {k:'sardas',n:'Sardinhas',tipo:'mini',ops:[{v:false,n:'Sem'},{v:true,n:'Com'}]},
  {k:'nome',n:'Nome',tipo:'nomes'}
]}
function abrirCriador(cfg){
  Object.assign(CR,cfg);CR.obj=JSON.parse(JSON.stringify(cfg.obj));CR.aba=0;
  $('#crTitulo').textContent=cfg.titulo;$('#crOk').innerHTML=ICON('check')+cfg.okTxt;
  mostrar('criador');renderCriador();
}
function renderCriador(){
  const o=CR.obj,cat=CR.cats[CR.aba];
  $('#crPrev').innerHTML=`<div class="chao"></div>`+CR.desenha(o);
  $('#crAbas').innerHTML=CR.cats.map((c,i)=>`<button class="adesivo aba${i===CR.aba?' on':''}" data-i="${i}">${c.n}</button>`).join('');
  $('#crAbas').querySelectorAll('.aba').forEach(el=>el.onclick=()=>{som.clique();CR.aba=+el.dataset.i;renderCriador()});
  const box=$('#crOpcoes');$('#crNomeBox').classList.toggle('oculto',!(cat.tipo==='nome'||cat.tipo==='nomes'));
  if(cat.tipo==='nome'){box.innerHTML='';$('#crNome').value=o.nome||'';$('#crNome').placeholder='Seu nome (opcional)';return}
  let ops=cat.ops;
  if(cat.tipo==='nomes'){ops=(o.g==='m'?NOMES_M:NOMES_F).map(n=>({v:n,n}));$('#crNome').value=ops.some(x=>x.v===o.nome)?'':(o.nome||'');$('#crNome').placeholder='Ou escreva outro nome'}
  box.innerHTML=ops.map((op,i)=>{
    const on=JSON.stringify(o[cat.k==='nome'?'nome':cat.k])===JSON.stringify(op.v);
    const tr=op.nivel&&CR.nivel!==undefined&&op.nivel>CR.nivel;
    let dentro='';
    if(cat.tipo==='cor')dentro=`<div class="bola" style="background:${op.cor}"></div>`;
    else if(cat.tipo==='mini')dentro=CR.desenha(Object.assign({},o,{[cat.k]:op.v}),true)+`<span>${op.n}</span>`;
    else dentro=`<span>${op.n}</span>`;
    return `<button class="adesivo op${cat.tipo==='cor'?' cor':''}${cat.tipo==='txt'||cat.tipo==='nomes'?' txt':''}${on?' on':''}${tr?' tranca':''}" data-i="${i}" aria-label="${op.n||''}">${dentro}${tr?`<span class="nv">Nível ${op.nivel}</span><span class="cad">${ICON('cadeado')}</span>`:''}</button>`;
  }).join('');
  box.querySelectorAll('.op').forEach(el=>el.onclick=()=>{
    const op=ops[+el.dataset.i];
    if(op.nivel&&CR.nivel!==undefined&&op.nivel>CR.nivel){som.erro();diga([F('casa_trancado')]);return}
    som.pop();
    if(cat.tipo==='nomes'){o.nome=op.v;diga([N(op.v)])}
    else{o[cat.k]=op.v;if(cat.k==='g'&&!(o.g==='m'?NOMES_M:NOMES_F).includes(o.nome))o.nome=nomeNovo(o.g);
      if(Math.random()<.25)diga([F('casa_gostou')],{educado:true})}
    renderCriador();
  });
}
$('#crNome').addEventListener('input',e=>{CR.obj.nome=e.target.value.trim().slice(0,14)});
$('#crVoltar').onclick=()=>{som.clique();CR.voltar&&CR.voltar()};
$('#crOk').onclick=()=>{som.estrela();CR.aoOk(CR.obj)};
$('#crSorte').onclick=()=>{
  som.pop();const o=CR.obj;
  CR.cats.forEach(c=>{if(!c.ops||c.k==='g'||c.k==='t')return;const ok=c.ops.filter(op=>!(op.nivel&&CR.nivel!==undefined&&op.nivel>CR.nivel));o[c.k]=pick(ok).v});
  renderCriador();const c=centro($('#crPrev'));FX.burst(c.x,c.y,'brilho',12);
};

function criarMedico(depois){
  const base=P.medico||{t:'a',pele:1,estilo:'longo',corCabelo:0,olhos:0,jaleco:0,acessorio:'nenhum',nome:''};
  abrirCriador({titulo:'Seu médico',okTxt:'Pronto!',obj:base,cats:catMedico(),nivel:undefined,
    desenha:(o,mini)=>medicoSVG(o),
    aoOk:o=>{P.medico=o;salvar();diga([F('medico_pronto',{d:o.t})]);depois?depois():irMenu()},
    voltar:()=>irMenu()});
  diga([F('criar_medico')]);
}
$('#crSorte').innerHTML=ICON('trocar');$('#crVoltar').innerHTML=ICON('voltar');

/* ============================================================
   MAPA
   ============================================================ */
function faseLiberada(i){return i===0||(P.estrelas[i-1]||0)>0}
function totalEstrelas(){return Object.values(P.estrelas).reduce((a,b)=>a+b,0)}
function abrirMapa(){
  pararVoz();G.rodando=false;mostrar('mapa');
  $('#mpEstrelas').innerHTML=ICON('estrela')+totalEstrelas()+'/36';
  const pos=[[20,68],[50,34],[80,68]];
  $('#mpRolo').innerHTML=MUNDOS.map((m,mi)=>{
    const bloq=!faseLiberada(mi*3);
    let nos='';
    for(let n=0;n<3;n++){const i=mi*3+n,lib=faseLiberada(i),e=P.estrelas[i]||0,[x,y]=pos[n];
      nos+=`<button class="adesivo no ${!lib?'tranca':e?'feito':'livre'}" data-f="${i}" style="left:${x}%;top:${y}%" aria-label="Fase ${i+1}">${lib?i+1:ICON('cadeado')}${lib?`<span class="estr">${[0,1,2].map(k=>ICON(k<e?'estrela':'estrelaVazia')).join('')}</span>`:''}</button>`}
    return `<div class="mundo${bloq?' bloq':''}" style="--mundo:${m.cor}">${cenarioSVG(mi)}<div class="titulo">${m.nome}</div><div class="trilha"><svg class="caminho" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M20 68 Q35 20 50 34 Q65 48 80 68" stroke="#fff" stroke-width="5" fill="none" stroke-dasharray="1 7" stroke-linecap="round" vector-effect="non-scaling-stroke" style="stroke-width:7px"/></svg>${nos}</div></div>`;
  }).join('')+(FASES.every((f,i)=>P.estrelas[i])?`<div class="adesivo grande amarelo" style="cursor:default">${ICON('trofeu')}Você é ${dr()==='o'?'o':'a'} melhor ${dr()==='o'?'doutor':'doutora'}!</div>`:'');
  $('#mpRolo').querySelectorAll('.no').forEach(el=>el.onclick=()=>{const i=+el.dataset.f;if(!faseLiberada(i)){som.erro();diga([F('fase_trancada')]);return}som.clique();comecarFase(i)});
  diga([F('mapa')],{educado:true});
  const prox=FASES.findIndex((f,i)=>faseLiberada(i)&&!P.estrelas[i]);
  if(prox>2)setTimeout(()=>{const el=$(`.no[data-f="${prox}"]`);el&&el.scrollIntoView({block:'center',behavior:'smooth'})},100);
}
$('#mpVoltar').innerHTML=ICON('voltar');$('#mpVoltar').onclick=()=>{som.clique();irMenu()};

/* ============================================================
   CLÍNICA
   ============================================================ */
function comecarFase(i){
  const f=FASES[i];G.fase=f;
  document.documentElement.style.setProperty('--mundo',MUNDOS[f.m].cor);
  document.documentElement.style.setProperty('--mundo2',MUNDOS[f.m].cor2);
  $('#clCenario').innerHTML=cenarioSVG(f.m);$('#coCenario').innerHTML=cenarioSVG(f.m);
  G.berco=[null,null,null,null];G.fila=[];G.gerados=0;G.curados=0;G.prox=.8;G.proxMover=0;G.erros=0;G.choros=0;G.atual=null;G.ocupado=false;G.rodando=true;
  mostrar('clinica');montarBercos();renderFila();renderProg();
  diga([f.n===1?F('mundo_'+f.m,ctx()):F('fase_comeco',ctx())]);
}
function novoBebe(f,base){
  const g=base?base.g:(Math.random()<.7?'f':'m');
  const ap=base?Object.assign({},base,{g}):aparencia(g);
  const novos=f.novos.filter(s=>f.sints.includes(s));
  let s1=(novos.length&&Math.random()<.4)?pick(novos):pick(f.sints);
  const sints=[s1];
  if(Math.random()<f.duplo){const outro=pick(f.sints.filter(s=>s!==s1));sints.push(outro)}
  return Object.assign(ap,{id:++G.id,nome:nomeNovo(g),sints,tratados:[],saude:100,examinado:false,erros:0,fase:'doente',need:null,chorando:false,chorou:false,urgente:false});
}
function humor(b){
  if(b.fase==='curado')return 'feliz';
  if(b.fase==='cuidar')return b.need==='sono'?'sono':b.need==='manha'?'choro':'normal';
  return b.saude<35?'choro':'doente';
}
function desenhoBebe(b){return babySVG(b,{mood:humor(b),sints:b.fase==='doente'?b.sints:[],tratados:b.tratados,need:b.fase==='cuidar'?b.need:null})}
function renderProg(){const f=G.fase,p=G.curados/f.bebes;$('#clProgI').style.width=(p*100)+'%';$('#clProgB').textContent=`Fase ${f.i+1} · ${G.curados}/${f.bebes}`}
function renderFila(){
  const el=$('#fila');let h=G.fila.map(b=>`<div class="mini">${desenhoBebe(b)}${b.urgente?`<span class="tag">${ICON('sirene')}</span>`:''}</div>`).join('');
  if(!G.fila.length)h=`<div class="msg">${G.gerados>=G.fase.bebes?'Últimos pacientes da fase!':'Mais nenês chegando…'}</div>`;
  el.innerHTML=h;
}
function montarBercos(){
  const c=$('#bercos');c.innerHTML=[0,1,2,3].map(i=>`<div class="berco vazio" data-i="${i}"></div>`).join('');
  c.querySelectorAll('.berco').forEach(el=>el.addEventListener('click',()=>{const i=+el.dataset.i;if(G.berco[i])abrirConsulta(i);else{som.pop();toast('Esse berço está esperando um nenê!')}}));
  for(let i=0;i<4;i++)renderBerco(i);
}
function iconeBalao(b){return b.fase==='curado'?'tchau':b.fase==='cuidar'?b.need:b.examinado?b.sints[0]:'pergunta'}
function renderBerco(i){
  const el=$(`.berco[data-i="${i}"]`),b=G.berco[i];if(!el)return;
  if(!b){el.className='berco vazio';el.innerHTML=`<div class="livre">Berço livre</div>`;return}
  el.className='berco'+(b.chorando&&b.fase!=='curado'?' chora':'')+(b.fase==='curado'?' feliz':'')+(b.urgente&&b.fase!=='curado'?' urg':'');
  const rod=b.fase==='curado'?`<div class="pronto">Pront${b.g==='f'?'a':'o'} pra ir pra casa!</div>`:`<div class="vida">${ICON('coracao')}<div class="trilho"><div class="enche${b.saude<35?' baixa':''}" id="v${b.id}" style="width:${b.saude}%"></div></div></div>`;
  el.innerHTML=`<div class="nome">${b.nome}</div>${b.urgente&&b.fase!=='curado'?`<span class="marca">${ICON('sirene')}</span>`:''}<div class="balao">${sIC(iconeBalao(b))}</div><div class="bb">${desenhoBebe(b)}</div>${rod}`;
}

/* ---------- consulta ---------- */
const atualB=()=>G.atual===null?null:G.berco[G.atual];
function abrirConsulta(i){
  G.atual=i;G.ocupado=false;const b=G.berco[i];
  $('#consulta').classList.remove('oculto');renderConsulta();som.pop();
  if(b.fase==='doente'&&!b.examinado)diga([F('oi_consulta',ctx(b))]);else falarAtual();
}
function fecharConsulta(){G.atual=null;G.ocupado=false;$('#consulta').classList.add('oculto');for(let i=0;i<4;i++)renderBerco(i)}
function textoBalao(b){
  if(b.fase==='curado')return `Curadinh${b.g==='f'?'a':'o'}!`;
  if(b.fase==='cuidar')return NEED[b.need].nome;
  if(!b.examinado)return 'O que será?';
  return SINT[b.sints[0]].nome+(b.sints.length>1?' + 1':'');
}
function renderConsulta(){
  const b=atualB();if(!b){fecharConsulta();return}
  $('#coNome').textContent=b.nome;
  $('#coBalao').innerHTML=sIC(iconeBalao(b))+`<span>${textoBalao(b)}</span>`;
  $('#coDoc').innerHTML=P.medico?medicoSVG(P.medico):'';
  $('#coBebe').innerHTML=desenhoBebe(b);
  const a=$('#coAcoes');
  if(b.fase==='curado'){a.innerHTML=`<div class="dicaTxt">Toque n${b.g==='f'?'a':'o'} ${b.nome} pra brincar!</div><button class="adesivo grande verde" id="bTchau">${ICON('coracao')}Tchau, ${b.nome}!</button>`;$('#bTchau').onclick=tchau;return}
  if(b.fase==='doente'&&!b.examinado){a.innerHTML=`<div class="dicaTxt">O que será que ${b.g==='f'?'ela':'ele'} tem?</div><button class="adesivo grande azul" id="bExam">${ICON('esteto')}Examinar</button>`;$('#bExam').onclick=examinar;return}
  const f=G.fase,meds=f.sints.map(s=>SINT[s].rem),novos=f.novos.map(s=>SINT[s].rem);
  const btn=k=>`<button class="adesivo med${novos.includes(k)&&f.i>0?' novo':''}" data-k="${k}">${medSVG(k)}<span>${REM[k].nome}</span></button>`;
  a.innerHTML=`<div class="rotulo">${ICON('maleta')}Remédios</div><div class="prateleira">${meds.map(btn).join('')}</div><div class="rotulo">${ICON('coracao')}Cuidados</div><div class="prateleira">${['mamadeira','ninar','carinho'].map(btn).join('')}</div>`;
  a.querySelectorAll('.med').forEach(el=>el.addEventListener('click',()=>escolher(el.dataset.k,el)));
  if(b.erros>=2)marcarDica(b);
}
const alvo=b=>b.fase==='doente'?SINT[b.sints[0]].rem:NEED[b.need].rem;
function marcarDica(b){const el=$(`.med[data-k="${alvo(b)}"]`);if(el)el.classList.add('dica')}
function falarAtual(){
  const b=atualB();if(!b)return;const c=ctx(b);
  if(b.fase==='curado')diga([F('toque_feliz',c)]);
  else if(b.fase==='cuidar')diga([F('need_'+b.need,c),F('need_pergunta',c)]);
  else if(!b.examinado)diga([F('examinar_pede',c)]);
  else diga([F('sint_'+b.sints[0],c),F('pergunta_rem',c)]);
}
function examinar(){
  const b=atualB();if(!b||G.ocupado)return;G.ocupado=true;
  const est=document.createElement('div');est.className='esteto';est.innerHTML=ICON('esteto');$('#palco').appendChild(est);
  diga([F('escutando')]);som.batida();setTimeout(som.batida,600);
  preCarregar([F('sint_'+b.sints[0],ctx(b),0),F('sint_'+b.sints[0],ctx(b),1)]);
  setTimeout(()=>{
    est.remove();G.ocupado=false;if(atualB()!==b)return;
    b.examinado=true;renderConsulta();renderBerco(G.atual);som.pop();
    const c=centro($('#coBalao'));FX.burst(c.x,c.y,'brilho',10);falarAtual();
  },1400);
}
function escolher(k,btn){
  const b=atualB();if(!b||G.ocupado||b.fase==='curado')return;
  if(k===alvo(b)){G.ocupado=true;som.pop();voar(btn,medSVG(k),$('#coBebe'),()=>{G.ocupado=false;if(atualB()===b)acertou(b)});return}
  b.erros++;G.erros++;som.erro();anima(btn,'nao');anima($('#coBebe'),'nao');
  const c=ctx(b);let p;
  if(b.fase==='doente'&&REM[k].cuidado)p=F('erro_cuidado_antes',c);
  else if(b.fase==='cuidar'&&!REM[k].cuidado)p=F('erro_ja_tomou',c);
  else p=F('erro',c);
  const pec=[p];if(b.erros>=2){marcarDica(b);pec.push(F('dica'))}
  diga(pec);
}
function acertou(b){
  const bg=$('#coBebe'),c=centro(bg),cx=ctx(b);
  if(b.fase==='doente'){
    som.acerto();FX.burst(c.x,c.y-40,'brilho',16);
    const feito=b.sints.shift();b.tratados.push(feito);b.erros=0;
    if(b.sints.length){b.saude=Math.min(100,b.saude+40);renderConsulta();renderBerco(G.atual);diga([F('melhorou',cx),F('mais_um',cx),F('sint_'+b.sints[0],cx),F('pergunta_rem',cx)]);return}
    b.saude=100;b.chorando=false;
    if(Math.random()<G.fase.cuidados){b.fase='cuidar';b.need=pick(['fome','sono','manha']);renderConsulta();renderBerco(G.atual);diga([F('melhorou',cx),F('need_'+b.need,cx)]);}
    else curar(b);
  }else{som.acerto();curar(b)}
}
function curar(b){
  b.fase='curado';b.tratados.forEach(s=>P.album[s]=(P.album[s]||0)+1);P.curados++;salvar();
  renderConsulta();renderBerco(G.atual);
  anima($('#coBebe'),'pula');const c=centro($('#coBebe'));FX.burst(c.x,c.y-60,'confete',44);FX.burst(c.x,c.y-40,'coracao',8);
  setTimeout(som.risada,250);diga([F('curou',ctx(b))]);
}
function tchau(){
  const i=G.atual,b=G.berco[i];if(!b)return;
  G.berco[i]=null;G.curados++;fecharConsulta();renderProg();som.estrela();
  toast(`${b.nome} foi pra casa!`);diga([F('tchau')]);
  const el=$(`.berco[data-i="${i}"]`);if(el){const c=centro(el);FX.burst(c.x,c.y,'estrela',8)}
  if(G.curados>=G.fase.bebes)setTimeout(fimFase,1100);
}
function fimFase(){
  G.rodando=false;const f=G.fase,pont=G.erros+G.choros*2;
  const est=pont<=2?3:pont<=6?2:1,antes=P.estrelas[f.i]||0;
  P.estrelas[f.i]=Math.max(antes,est);salvar();
  const prox=FASES[f.i+1],mundoNovo=prox&&prox.m!==f.m&&!antes,remNovo=prox&&prox.novos.length&&!antes;
  let extra='';
  if(remNovo)extra=prox.novos.map(s=>`<div class="novo-item">${medSVG(SINT[s].rem)}<div><b>Remédio novo!</b><br>${REM[SINT[s].rem].nome}</div></div>`).join('');
  if(mundoNovo)extra+=`<div class="novo-item">${ICON('mapa')}<div><b>Mundo novo!</b><br>${MUNDOS[prox.m].nome}</div></div>`;
  const ultimo=!prox;
  modal(`<h2>${ultimo?'Você zerou!':'Fase completa!'}</h2><div class="estrelas-grandes">${[0,1,2].map(k=>ICON(k<est?'estrela':'estrelaVazia')).join('')}</div><p>Você cuidou de <b>${f.bebes}</b> nenezinhos.</p>${extra}`,
    prox?[{t:'Mapa',ic:'mapa',cor:'azul',f:abrirMapa},{t:'Próxima',ic:'play',cor:'verde',f:()=>comecarFase(f.i+1)}]:[{t:'Mapa',ic:'mapa',cor:'azul',f:abrirMapa}]);
  FX.burst(innerWidth/2,innerHeight/3,'confete',70);som.estrela();
  const pec=[F('fase_fim',ctx()),F('estrelas_'+est)];
  if(ultimo)pec.push(F('fim_jogo',ctx()));else{if(remNovo)pec.push(F('remedio_novo'));if(mundoNovo)pec.push(F('mundo_novo'))}
  diga(pec);
}
$('#clVoltar').innerHTML=ICON('voltar');$('#clVoltar').onclick=()=>{som.clique();modal('<h2>Sair da fase?</h2><p>Os nenês vão esperar no berço.</p>',[{t:'Ficar',cor:'azul'},{t:'Sair',ic:'mapa',cor:'rosa',f:abrirMapa}])};
$('#coVoltar').innerHTML=ICON('voltar');$('#coVoltar').onclick=()=>{som.clique();fecharConsulta()};
$('#coFalar').innerHTML=ICON('fala');$('#coFalar').onclick=falarAtual;
$('#coBebe').addEventListener('click',()=>{
  const b=atualB();if(!b)return;const c=centro($('#coBebe'));
  if(b.fase==='curado'){som.risada();FX.burst(c.x,c.y-30,'coracao',6);anima($('#coBebe'),'pula');diga([F('toque_feliz')],{educado:true})}
  else{tom(500,.2,'sine',.15,0,380);diga([F('toque_doente')])}
});

function chegaNoBerco(){
  const livre=G.berco.indexOf(null);
  if(livre<0||!G.fila.length||G.proxMover>0)return;
  const b=G.fila.shift();G.berco[livre]=b;G.proxMover=1.4;renderBerco(livre);renderFila();
  if(b.urgente)som.sirene();else som.campainha();
  preCarregar([N(b.nome),F('oi_consulta',ctx(b),0),F('examinar_pede',ctx(b),0)]);
  if(G.atual===null){
    if(b.urgente)diga([F('urgente',ctx(b))]);
    else if(b.gemeo&&b.gemeo===1)diga([F('gemeos')]);
    else diga([N(b.nome),F('chegou')],{educado:G.gerados>2});
    const el=$(`.berco[data-i="${livre}"]`);if(el){const c=centro(el);FX.burst(c.x,c.y,'coracao',6)}
  }
}
function gerarChegada(){
  const f=G.fase;if(G.gerados>=f.bebes||G.fila.length>=3)return;
  if(f.gemeos&&Math.random()<f.gemeos&&G.gerados<=f.bebes-2&&G.fila.length<=1){
    const a=novoBebe(f),b=novoBebe(f,a);a.gemeo=1;b.gemeo=2;G.fila.push(a,b);G.gerados+=2;
  }else{const b=novoBebe(f);if(Math.random()<f.urgente)b.urgente=true;G.fila.push(b);G.gerados++}
  G.prox=G.gerados<2?2.5:f.intervalo;renderFila();som.pop();
}

/* ============================================================
   CASINHA
   ============================================================ */
const NEC=[{k:'fome',ic:'mamadeira',taxa:1.2},{k:'sono',ic:'lua',taxa:.8},{k:'banho',ic:'banho',taxa:.6},{k:'brincar',ic:'ursinho',taxa:1},{k:'carinho',ic:'coracao',taxa:1}];
let K=store.get('casa',null);
const KS={timer:0,alegre:0,ultAviso:0,avisados:{},aberta:false};
function salvaK(){if(K){K.t=Date.now();store.set('casa',K)}}
const kNivel=()=>K?Math.floor(K.amor/100)+1:1;
const kctx=()=>({g:K.bebe.g,d:dr()});
const kNomeVoz=()=>[...NOMES_F,...NOMES_M].includes(K.bebe.nome)?N(K.bebe.nome):null;
function aplicaTempoFora(){
  const min=Math.min(8*60,(Date.now()-(K.t||Date.now()))/60000);if(min<=0)return;
  NEC.forEach(n=>{K.n[n.k]=Math.max(8,K.n[n.k]-n.taxa*min*.6)});
  if(K.dorme&&Date.now()>K.dorme){K.dorme=0;K.n.sono=100}
  if(!K.sint&&min>120&&Math.random()<.4)K.sint=pick(ORDEM);
}
function kHumor(){
  if(K.dorme)return 'sono';if(Date.now()<KS.alegre)return 'feliz';if(K.sint)return 'doente';
  const mn=Math.min(...NEC.map(n=>K.n[n.k]));if(mn<20)return 'choro';if(K.n.sono<30)return 'sono';return mn>60?'feliz':'normal';
}
function kUrgente(){
  if(K.dorme)return ['sono','Dormindo…'];
  if(K.sint)return [K.sint,SINT[K.sint].nome];
  const n=NEC.slice().sort((a,b)=>K.n[a.k]-K.n[b.k])[0];
  const txt={fome:'Fome!',sono:'Sono…',banho:'Banho!',brincar:'Brincar!',carinho:'Colo!'};
  if(K.n[n.k]<40)return [n.k==='banho'?'banhoI':n.k==='brincar'?'brincarI':n.k==='carinho'?'manha':n.k,txt[n.k]];
  return ['curado','Feliz!'];
}
SI.banhoI=()=>ICONES.banho();SI.brincarI=()=>ICONES.ursinho();
function renderK(){
  if(!K)return;
  $('#kNome').textContent=K.bebe.nome+' · Nível '+kNivel();
  const hr=new Date().getHours();$('#janela').classList.toggle('noite',hr<6||hr>=18);
  const [ic,tx]=kUrgente();$('#kBalao').innerHTML=sIC(ic)+tx;
  $('#escuro').classList.toggle('on',!!K.dorme);$('#kBebe').classList.toggle('balanca',!!K.dorme);
  $('#kMovel').classList.toggle('oculto',kNivel()<2);$('#kPelucia').classList.toggle('oculto',kNivel()<3);
  $('#kBebe').innerHTML=babySVG(K.bebe,{mood:kHumor(),sints:K.sint?[K.sint]:[],sujo:K.n.banho<30&&!K.dorme});
  $('#barras').innerHTML=NEC.map(n=>{const v=Math.round(K.n[n.k]);return `<div class="bar${v<25?' baixo':''}">${ICON(n.ic)}<div class="trilho"><div class="enche${v<35?' baixa':''}" id="kb-${n.k}" style="width:${v}%"></div></div></div>`}).join('');
  renderKAcoes();
}
const KACOES=[{k:'mamar',ic:'mamadeira',n:'Mamar',nec:'fome'},{k:'banho',ic:'banho',n:'Banho',nec:'banho'},{k:'brincar',ic:'ursinho',n:'Brincar',nec:'brincar'},{k:'ninar',ic:'lua',n:'Ninar',nec:'sono'},{k:'carinho',ic:'coracao',n:'Carinho',nec:'carinho'},{k:'remedio',ic:'maleta',n:'Remédio'}];
function renderKAcoes(){
  $('#kAcoes').innerHTML=KACOES.map(a=>{
    let ic=a.ic,n=a.n,dis=false,al=false;
    if(K.dorme){if(a.k==='ninar'){ic='sol';n='Acordar'}else dis=true}
    if(a.k==='remedio'&&K.sint)al=true;
    if(a.nec&&!K.dorme&&K.n[a.nec]<30)al=true;
    return `<button class="adesivo kA${al?' alerta':''}" data-k="${a.k}"${dis?' disabled':''}>${ICON(ic)}${n}</button>`;
  }).join('');
  $('#kAcoes').querySelectorAll('.kA').forEach(el=>el.addEventListener('click',()=>kAcao(el.dataset.k,el)));
}
function kGanha(pts){
  const antes=kNivel();K.amor+=pts;
  if(kNivel()>antes){const c=centro($('#kBebe'));FX.burst(c.x,c.y-60,'confete',50);som.estrela();
    setTimeout(()=>{toast(`Nível ${kNivel()}! Coisas novas para vestir!`);diga([F('casa_nivel')])},700)}
}
function kNao(id){som.erro();anima($('#kBebe'),'nao');diga([F(id,kctx())])}
function kAcao(k,btn){
  ac();const c=centro($('#kBebe')),cx=kctx();
  if(k==='remedio'){abrirKRem();return}
  if(K.dorme&&k==='ninar'){K.dorme=0;KS.alegre=Date.now()+2500;som.estrela();diga([F('casa_acordou')]);salvaK();renderK();return}
  if(k==='mamar'){if(K.n.fome>88)return kNao('casa_cheio');voar(btn,medSVG('mamadeira'),$('#kBebe'),null,1400);som.mamar();K.n.fome=Math.min(100,K.n.fome+40);KS.alegre=Date.now()+2600;kGanha(6);setTimeout(()=>{FX.burst(c.x,c.y-20,'coracao',5);diga([F('casa_mamou',cx)])},900)}
  else if(k==='banho'){if(K.n.banho>88)return kNao('casa_limpo');for(let i=0;i<4;i++)setTimeout(()=>FX.burst(c.x+rnd(-60,60),c.y+rnd(0,80),'bolha',10),i*300);som.bolhas();K.n.banho=100;KS.alegre=Date.now()+3000;kGanha(6);anima($('#kBebe'),'pula');diga([F('casa_banhou',cx)])}
  else if(k==='brincar'){if(K.sint)return kNao('casa_dodoi_brincar');if(K.n.sono<15)return kNao('casa_cansado');K.n.brincar=Math.min(100,K.n.brincar+35);K.n.sono=Math.max(0,K.n.sono-5);K.n.fome=Math.max(0,K.n.fome-3);KS.alegre=Date.now()+2500;anima($('#kBebe'),'pula');som.risada();FX.burst(c.x,c.y-40,'estrela',8);kGanha(6);diga([F('casa_brincou',cx)])}
  else if(k==='carinho'){K.n.carinho=Math.min(100,K.n.carinho+40);KS.alegre=Date.now()+2500;FX.burst(c.x,c.y-40,'coracao',12);som.risada();kGanha(5);diga([F('casa_carinhou',cx)])}
  else if(k==='ninar'){if(K.n.sono>85)return kNao('casa_sem_sono');K.dorme=Date.now()+40000;kGanha(6);som.ninar();diga([F('casa_ninar')])}
  salvaK();renderK();
}
function abrirKRem(){
  som.pop();const p=$('#kRem');p.classList.remove('oculto');
  p.innerHTML=`<div class="rotulo">${ICON('maleta')}${K.sint?`${K.bebe.nome}: ${SINT[K.sint].nome.toLowerCase()}`:'Caixinha de remédios'}</div><div class="prateleira">${ORDEM.map(s=>`<button class="adesivo med" data-k="${SINT[s].rem}">${medSVG(SINT[s].rem)}<span>${REM[SINT[s].rem].nome}</span></button>`).join('')}</div><button class="adesivo grande azul" id="kFechaRem">${ICON('voltar')}Fechar</button>`;
  $('#kFechaRem').onclick=()=>{som.clique();p.classList.add('oculto')};
  p.querySelectorAll('.med').forEach(el=>el.addEventListener('click',()=>kRemedio(el.dataset.k,el)));
  if(K.sint)diga([F('sint_'+K.sint,kctx()),F('casa_rem_qual')]);else diga([F('casa_rem_sem',kctx())]);
}
function kRemedio(k,el){
  if(!K.sint){som.erro();diga([F('casa_rem_sem',kctx())]);return}
  if(k!==SINT[K.sint].rem){K.errosRem=(K.errosRem||0)+1;som.erro();anima(el,'nao');anima($('#kBebe'),'nao');const pec=[F('erro')];
    if(K.errosRem>=2){const d=$(`#kRem .med[data-k="${SINT[K.sint].rem}"]`);if(d)d.classList.add('dica');pec.push(F('dica'))}diga(pec);return}
  K.sint=null;K.errosRem=0;$('#kRem').classList.add('oculto');
  voar(el,medSVG(k),$('#kBebe'),()=>{som.acerto();KS.alegre=Date.now()+3500;kGanha(20);const c=centro($('#kBebe'));FX.burst(c.x,c.y-50,'confete',40);setTimeout(som.risada,300);diga([F('casa_sarou',kctx())]);salvaK();renderK()});
}
function kTick(){
  if(!KS.aberta||!K)return;
  const dt=1/60,vel=4*(K.sint?1.3:1);
  if(K.dorme){
    K.n.sono=Math.min(100,K.n.sono+2.5);NEC.forEach(n=>{if(n.k!=='sono')K.n[n.k]=Math.max(0,K.n[n.k]-n.taxa*dt*vel*.3)});
    if(Date.now()>K.dorme){K.dorme=0;KS.alegre=Date.now()+2500;som.estrela();diga([F('casa_acordou')]);renderK()}
  }else{
    NEC.forEach(n=>{K.n[n.k]=Math.max(0,K.n[n.k]-n.taxa*dt*vel)});
    const mn=Math.min(...NEC.map(n=>K.n[n.k]));
    if(!K.sint&&Math.random()<(mn<30?1/150:1/500)){K.sint=pick(ORDEM);som.choro();diga([F('casa_ficou_dodoi',kctx())]);renderK()}
    const agora=Date.now();
    if(agora-KS.ultAviso>20000){const n=NEC.find(n=>K.n[n.k]<30&&!KS.avisados[n.k]);if(n){KS.avisados[n.k]=1;KS.ultAviso=agora;diga([F('casa_'+n.k,kctx())],{educado:true});renderK()}}
    NEC.forEach(n=>{if(K.n[n.k]>45)KS.avisados[n.k]=0});
  }
  NEC.forEach(n=>{const el=document.getElementById('kb-'+n.k);if(el){el.style.width=K.n[n.k]+'%';el.classList.toggle('baixa',K.n[n.k]<35);el.parentNode.parentNode.classList.toggle('baixo',K.n[n.k]<25)}});
  const m=kHumor();if(m!==KS.humorAnt){KS.humorAnt=m;renderK()}
  if(Math.random()<.1)salvaK();
}
function abrirCasa(){
  ac();if(!K){criarBebeCasa(true);return}
  aplicaTempoFora();salvaK();mostrar('casa');KS.aberta=true;KS.humorAnt=null;renderK();
  clearInterval(KS.timer);KS.timer=setInterval(kTick,1000);
  const urg=NEC.find(n=>K.n[n.k]<35),nv=kNomeVoz(),cx=kctx();
  if(K.sint)diga([nv,F('casa_ficou_dodoi',cx)]);else if(urg)diga([nv,F('casa_'+urg.k,cx)]);else diga([nv,F('casa_oi')]);
}
function fecharCasa(){KS.aberta=false;clearInterval(KS.timer);salvaK();irMenu()}
function criarBebeCasa(novo){
  const g=K?K.bebe.g:'f',base=K?K.bebe:Object.assign(aparencia('f'),{nome:nomeNovo('f'),roupa:'macacao',acessorio:'laco'});
  KS.aberta=false;clearInterval(KS.timer);
  abrirCriador({titulo:novo?'Seu nenê':'Trocar visual',okTxt:novo?'Pronto!':'Salvar',obj:base,cats:catBebe(kNivel()),nivel:kNivel(),
    desenha:(o,mini)=>babySVG(o,{mood:mini?'feliz':'normal'}),
    aoOk:o=>{if(!o.nome)o.nome=nomeNovo(o.g);if(!K)K={n:{fome:70,sono:80,banho:90,brincar:60,carinho:70},sint:null,amor:0,t:Date.now(),dorme:0};K.bebe=o;salvaK();abrirCasa()},
    voltar:()=>K?abrirCasa():irMenu()});
  diga([F('casa_criar')]);
}
$('#kVoltar').innerHTML=ICON('voltar');$('#kVoltar').onclick=()=>{som.clique();fecharCasa()};
$('#kEditar').innerHTML=ICON('pincel');$('#kEditar').onclick=()=>{som.clique();criarBebeCasa(false)};
$('#kBebe').addEventListener('click',()=>{
  if(!K)return;const c=centro($('#kBebe'));
  if(K.dorme){diga([F('casa_dormindo')]);return}
  K.n.carinho=Math.min(100,K.n.carinho+4);KS.alegre=Date.now()+1500;som.risada();FX.burst(c.x,c.y-30,'coracao',4);anima($('#kBebe'),'pula');renderK();
});
$('#kMovel').innerHTML=`<svg viewBox="0 0 90 110"><path d="M45 0 V12" stroke="${OL}" stroke-width="3"/><g class="gira-movel"><path d="M10 14 Q45 4 80 14" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>${[[14,'#ff8fb8'],[45,'#ffd24a'],[76,'#6cc4ff']].map(([x,c],i)=>`<path d="M${x} 14 V${40+i%2*16}" stroke="${OL}" stroke-width="2"/><g transform="translate(${x} ${52+i%2*16})"><path d="M0 -12 l3.5 7.5 8 1 -6 5.5 1.6 8 -7.1 -4 -7.1 4 1.6 -8 -6 -5.5 8 -1z" fill="${c}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/></g>`).join('')}</g></svg>`;
$('#kPelucia').innerHTML=`<svg viewBox="0 0 64 70">${ICONES.ursinho()}<ellipse cx="32" cy="62" rx="18" ry="8" fill="#d9a074" stroke="${OL}" stroke-width="3"/></svg>`;

/* ============================================================
   ÁLBUM
   ============================================================ */
function abrirAlbum(){
  som.pop();
  modal(`<h2>Meu álbum</h2><p>Você já curou <b>${P.curados}</b> nenezinhos!</p><div class="album">${ORDEM.map(s=>{const n=P.album[s]||0;return n?`<div class="fig">${sIC(s)}<b>${SINT[s].nome}</b><small>${n}×</small></div>`:`<div class="fig trancada">${ICON('cadeado')}<b>???</b></div>`}).join('')}</div>`,[{t:'Fechar',cor:'azul'}]);
  diga([F('album')]);
}

/* ============================================================
   LAÇO PRINCIPAL
   ============================================================ */
let ultimo=performance.now();
function laco(agora){
  const dt=Math.min(.1,(agora-ultimo)/1000);ultimo=agora;
  if(G.rodando&&G.tela==='clinica'&&$('#modal').classList.contains('oculto')){
    G.prox-=dt;G.proxMover-=dt;
    if(G.prox<=0)gerarChegada();
    chegaNoBerco();
    let chora=false;
    G.berco.forEach((b,i)=>{
      if(!b||b.fase==='curado')return;
      b.saude=Math.max(0,b.saude-G.fase.decai*(b.urgente?2:1)*(b.fase==='cuidar'?.5:1)*dt);
      const ch=b.saude<35;
      if(ch!==b.chorando){b.chorando=ch;if(ch&&!b.chorou){b.chorou=true;G.choros++}renderBerco(i);if(G.atual===i&&!G.ocupado)$('#coBebe').innerHTML=desenhoBebe(b)}
      if(ch)chora=true;
      const el=document.getElementById('v'+b.id);if(el)el.style.width=b.saude+'%';
    });
    if(chora&&G.atual===null&&agora-G.ultChoro>8000){G.ultChoro=agora;som.choro()}
  }
  FX.up(dt);requestAnimationFrame(laco);
}

/* ============================================================
   INÍCIO
   ============================================================ */
function atualizaSom(){const h=ICON(G.som?'somOn':'somOff');$('#mSom').innerHTML=h;$('#clSom').innerHTML=h}
function trocaSom(){G.som=!G.som;salvar();atualizaSom();if(!G.som)pararVoz();else{ac();som.pop()}}
$('#mSom').onclick=trocaSom;$('#clSom').onclick=trocaSom;
$('#mJogar').onclick=()=>{som.clique();if(!P.medico)criarMedico(abrirMapa);else abrirMapa()};
$('#mDoc').onclick=()=>{som.clique();criarMedico()};
$('#mCasa').onclick=()=>{som.clique();abrirCasa()};
$('#mAlbum').onclick=abrirAlbum;
let primeiroToque=true;
document.addEventListener('pointerdown',e=>{
  destravarAudio();ac();
  if(primeiroToque){primeiroToque=false;if(G.tela==='menu'&&!e.target.closest('button'))setTimeout(()=>{if(!VOZ.tocando)diga([P.medico?F('voltou',ctx()):F('boas_vindas')],{educado:true})},350)}
},{capture:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){salvaK();pararVoz()}});
addEventListener('pagehide',salvaK);

FX.init();atualizaSom();renderMenu();iniciarVoz();requestAnimationFrame(laco);
