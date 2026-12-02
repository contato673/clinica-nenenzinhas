/* ============================================================
   ARTE — tudo desenhado por código (SVG procedural)
   bebês, médico(a), remédios, ícones e cenários
   ============================================================ */
const OL = '#4a2d48';
let _uid = 0;
const uid = p => p + (++_uid);

function hex2rgb(h){h=h.replace('#','');return [0,2,4].map(i=>parseInt(h.substr(i,2),16))}
function mix(a,b,t){const A=hex2rgb(a),B=hex2rgb(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
const claro=(c,t=.35)=>mix(c,'#ffffff',t), escuro=(c,t=.25)=>mix(c,'#2a1630',t);

/* ---------- catálogos ---------- */
const PELES=['#ffe3cc','#f7cfa6','#e2ab7f','#b97f52','#8a5a39','#5e3b25'];
const CABELOS=[{n:'Castanho',c:'#6b4226'},{n:'Preto',c:'#2c1f1c'},{n:'Loiro',c:'#f0c35a'},{n:'Ruivo',c:'#d0612f'},{n:'Mel',c:'#a8713f'},{n:'Platinado',c:'#f3e6c6'},{n:'Rosa',c:'#ff8fc6'},{n:'Azul',c:'#6db8ff'},{n:'Lilás',c:'#b49bff'}];
const OLHOS=[{n:'Castanho',c:'#6a4325'},{n:'Pretinho',c:'#2c1f1c'},{n:'Azul',c:'#3f8fd6'},{n:'Verde',c:'#3f9e6a'},{n:'Mel',c:'#c08a2c'},{n:'Cinza',c:'#7d8ea0'}];
const ROUPA_CORES=['#ffb3d1','#a8d8ff','#cbb6ff','#b6f0c4','#ffe08a','#ffc2a1','#ff8fa3','#8fe3e0','#ffffff'];
const ESTILOS_BEBE=[
  {k:'careca',n:'Carequinha'},{k:'tufo',n:'Topetinho'},{k:'franja',n:'Franjinha'},{k:'chuquinhas',n:'Chuquinhas'},
  {k:'cachinhos',n:'Cachinhos'},{k:'coque',n:'Coquinho'},{k:'palmeirinha',n:'Palmeirinha'},{k:'black',n:'Black power'},
  {k:'moicano',n:'Moicano'},{k:'lisinho',n:'Lisinho'}];
const ROUPAS=[
  {k:'macacao',n:'Macacão',nivel:1},{k:'vestido',n:'Vestidinho',nivel:1},{k:'listras',n:'Listrado',nivel:1},
  {k:'urso',n:'Pijama de Urso',nivel:2},{k:'coelho',n:'Pijama de Coelho',nivel:3},{k:'gato',n:'Pijama de Gato',nivel:4},
  {k:'dino',n:'Pijama de Dino',nivel:5},{k:'unicornio',n:'Pijama de Unicórnio',nivel:6}];
const ACESSORIOS=[
  {k:'nenhum',n:'Nada',nivel:1},{k:'laco',n:'Laço',nivel:1},{k:'chupeta',n:'Chupeta',nivel:1},{k:'tiara',n:'Tiara de flor',nivel:2},
  {k:'touca',n:'Touquinha',nivel:3},{k:'oculos',n:'Oculinhos',nivel:4},{k:'coroa',n:'Coroa',nivel:7}];
const ESTILOS_MED=[{k:'curto',n:'Curto'},{k:'longo',n:'Longo'},{k:'cacheado',n:'Cacheado'},{k:'coque',n:'Coque'},{k:'rabo',n:'Rabo de cavalo'},{k:'trancas',n:'Tranças'},{k:'bob',n:'Chanel'},{k:'black',n:'Black power'},{k:'careca',n:'Careca'}];
const JALECOS=['#ff8fb8','#6cc4ff','#7fd9a8','#b49bff','#ffb35c','#5fcfc6'];
const ACESS_MED=[{k:'nenhum',n:'Nada'},{k:'oculos',n:'Óculos'},{k:'touca',n:'Touca'},{k:'tiara',n:'Tiara'},{k:'brincos',n:'Brincos'},{k:'barba',n:'Barba'},{k:'bigode',n:'Bigode'}];

/* ---------- utilidades ---------- */
function gradCabeca(id,c){return `<radialGradient id="${id}" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="${claro(c,.35)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${escuro(c,.18)}"/></radialGradient>`}
function gradV(id,c){return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${claro(c,.3)}"/><stop offset="1" stop-color="${escuro(c,.12)}"/></linearGradient>`}
/* círculos unidos com contorno único (cachinhos, black, nuvens) */
function bolhas(lista,cor,larg=6){
  return lista.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${cor}" stroke="${OL}" stroke-width="${larg}"/>`).join('')+
         lista.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${cor}"/>`).join('');
}

/* ============================================================
   BEBÊ
   b: {pele, estilo, corCabelo, olhos, roupa, roupaCor, acessorio, sardas, g}
   op: {mood, sints:[...], tratados:[...], need, sujo}
   ============================================================ */
function babySVG(b,op={}){
  const u=uid('b'), m=op.mood||'normal', sints=op.sints||[], trat=op.tratados||[], need=op.need;
  const pele=PELES[b.pele]||PELES[0], peleS=escuro(pele,.16), cab=(CABELOS[b.corCabelo]||CABELOS[0]).c, iris=(OLHOS[b.olhos]||OLHOS[0]).c;
  const rc=b.roupaCor||ROUPA_CORES[0], rk=b.roupa||'macacao';
  const capuz=['urso','coelho','gato','dino','unicornio'].includes(rk);
  const temCabelo=!capuz&&b.acessorio!=='touca';
  const tem=s=>sints.includes(s);
  let o=`<svg viewBox="0 0 200 244" class="bebe-svg" xmlns="http://www.w3.org/2000/svg"><defs>${gradCabeca(u+'h',pele)}${gradV(u+'r',rc)}${gradCabeca(u+'p',pele)}
    <pattern id="${u}l" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="${rc}"/><rect width="14" height="6" fill="#fff" opacity=".85"/></pattern></defs>`;
  o+=`<ellipse cx="100" cy="236" rx="66" ry="7" fill="#3b1d3a" opacity=".13"/><g class="corpo">`;

  /* capuz de bichinho (atrás da cabeça) */
  if(capuz){
    const cc=rc, ce=escuro(rc,.12), dentro=claro(rc,.55);
    if(rk==='urso')o+=`<circle cx="46" cy="50" r="20" fill="${cc}" stroke="${OL}" stroke-width="3"/><circle cx="154" cy="50" r="20" fill="${cc}" stroke="${OL}" stroke-width="3"/><circle cx="46" cy="50" r="10" fill="${dentro}"/><circle cx="154" cy="50" r="10" fill="${dentro}"/>`;
    if(rk==='coelho')o+=`<ellipse cx="70" cy="26" rx="14" ry="36" transform="rotate(-14 70 26)" fill="${cc}" stroke="${OL}" stroke-width="3"/><ellipse cx="130" cy="26" rx="14" ry="36" transform="rotate(14 130 26)" fill="${cc}" stroke="${OL}" stroke-width="3"/><ellipse cx="70" cy="30" rx="6" ry="24" transform="rotate(-14 70 30)" fill="#ffc6dc"/><ellipse cx="130" cy="30" rx="6" ry="24" transform="rotate(14 130 30)" fill="#ffc6dc"/>`;
    if(rk==='gato')o+=`<path d="M40 70 L44 22 L80 44Z M160 70 L156 22 L120 44Z" fill="${cc}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M48 58 L50 34 L68 46Z M152 58 L150 34 L132 46Z" fill="#ffc6dc"/>`;
    if(rk==='dino')o+=[[60,34],[82,22],[106,18],[130,24],[150,38]].map(([x,y],i)=>`<path d="M${x-12} ${y+16} L${x} ${y-8} L${x+12} ${y+16}Z" fill="${['#ffd24a','#ff9fc4','#8fe3e0'][i%3]}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`).join('');
    if(rk==='unicornio')o+=`<path d="M92 34 L100 -4 L108 34Z" fill="#ffd96b" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M95 22 L105 18 M94 12 L104 9" stroke="#e0a92e" stroke-width="2.5"/><path d="M52 60 L58 30 L78 48Z M148 60 L142 30 L122 48Z" fill="${cc}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`+bolhas([[146,62,12],[156,82,11],[160,104,10]],'#ffb3e0',5);
    o+=`<circle cx="100" cy="104" r="77" fill="${cc}" stroke="${OL}" stroke-width="3.5"/><circle cx="100" cy="104" r="77" fill="none" stroke="${ce}" stroke-width="6" opacity=".35"/>`;
  }
  if(temCabelo&&b.estilo==='black')o+=bolhas([[100,74,58],[52,96,30],[148,96,30],[64,56,30],[136,56,30],[100,40,32]],cab,6);

  /* corpo / roupa */
  const fillR=rk==='listras'?`url(#${u}l)`:`url(#${u}r)`;
  if(rk==='vestido')o+=`<path d="M40 214 Q38 182 70 174 L130 174 Q162 182 160 214 Q152 230 140 220 Q128 234 116 222 Q100 236 84 222 Q72 234 60 220 Q48 230 40 214Z" fill="url(#${u}r)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M50 206 Q100 222 150 206" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-dasharray="2 9" stroke-linecap="round"/>`;
  else o+=`<ellipse cx="100" cy="208" rx="61" ry="37" fill="${fillR}" stroke="${OL}" stroke-width="3"/>`;
  if(capuz)o+=`<ellipse cx="100" cy="214" rx="27" ry="19" fill="${claro(rc,.55)}"/>`;
  if(rk==='macacao')o+=`<circle cx="100" cy="202" r="4" fill="#fff" stroke="${OL}" stroke-width="1.5"/><circle cx="100" cy="218" r="4" fill="#fff" stroke="${OL}" stroke-width="1.5"/>`;
  if(rk==='dino')o+=`<circle cx="76" cy="196" r="5" fill="${claro(rc,.5)}"/><circle cx="128" cy="206" r="6" fill="${claro(rc,.5)}"/>`;
  o+=`<path d="M76 176 Q100 192 124 176" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M76 176 Q100 192 124 176" stroke="${OL}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".35"/>`;
  if(rk==='vestido')o+=`<path d="M100 184 l-12 -7 v14z M100 184 l12 -7 v14z" fill="#ff6fa5" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`;
  if(tem('barriga'))o+=`<path class="gira" d="M100 208 m-10 0 a10 10 0 1 1 10 10 a6 6 0 1 1 -6 -6" stroke="#3f9e5f" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;

  /* braços */
  for(const x of [44,156]){o+=`<circle cx="${x}" cy="200" r="16" fill="url(#${u}p)" stroke="${OL}" stroke-width="3"/><path d="M${x-14} 192 q14 -8 28 0" stroke="${rc}" stroke-width="6" fill="none" stroke-linecap="round"/>`}
  if(tem('pintinhas'))o+=`<circle cx="40" cy="198" r="3.5" fill="#ff4f63"/><circle cx="160" cy="206" r="3.5" fill="#ff4f63"/>`;

  /* orelhas */
  if(!capuz){
    const ore=tem('ouvido')?'#ff8a8a':pele;
    o+=`<circle cx="37" cy="112" r="14" fill="${pele}" stroke="${OL}" stroke-width="3"/><circle cx="163" cy="112" r="14" fill="${ore}" stroke="${OL}" stroke-width="3"/><circle cx="38" cy="112" r="6" fill="${peleS}"/><circle cx="162" cy="112" r="6" fill="${tem('ouvido')?'#ff4d62':peleS}"/>`;
  }
  /* cabeça */
  o+=`<circle cx="100" cy="106" r="64" fill="url(#${u}h)" stroke="${OL}" stroke-width="3.5"/>`;
  if(tem('febre'))o+=`<circle cx="100" cy="106" r="62" fill="#ff3b3b" opacity=".17"/>`;
  if(tem('barriga'))o+=`<circle cx="100" cy="106" r="62" fill="#53c46f" opacity=".2"/>`;
  if(tem('frio'))o+=`<circle cx="100" cy="106" r="62" fill="#6db8ff" opacity=".22"/>`;
  /* bochechas */
  const bf=tem('febre')||tem('sol');
  o+=`<ellipse cx="62" cy="131" rx="${bf?15:11}" ry="${bf?12:8}" fill="${bf?'#ff5c74':'#ff8fab'}" opacity="${bf?.8:.5}"/><ellipse cx="138" cy="131" rx="${bf?15:11}" ry="${bf?12:8}" fill="${bf?'#ff5c74':'#ff8fab'}" opacity="${bf?.8:.5}"/>`;
  if(b.sardas)[[56,124],[64,128],[58,134],[142,124],[136,128],[144,134]].forEach(([x,y])=>o+=`<circle cx="${x}" cy="${y}" r="1.8" fill="${escuro(pele,.35)}" opacity=".7"/>`);
  if(tem('dente'))o+=`<ellipse cx="140" cy="133" rx="21" ry="17" fill="#ff8f8f" opacity=".7"/>`;
  if(tem('sol'))o+=`<ellipse cx="100" cy="122" rx="12" ry="8" fill="#ff5c5c" opacity=".55"/><ellipse cx="100" cy="66" rx="30" ry="10" fill="#ff6b6b" opacity=".35"/>`;

  /* olhos */
  o+=olhosBebe(m,iris,pele,b.g==='f',tem('olho'));
  o+=`<ellipse cx="100" cy="124" rx="6.5" ry="5" fill="${peleS}"/><ellipse cx="98" cy="122.5" rx="2" ry="1.4" fill="#fff" opacity=".6"/>`;
  /* boca */
  const chup=b.acessorio==='chupeta'&&(m==='feliz'||m==='sono'||m==='normal');
  if(chup)o+=`<ellipse cx="100" cy="147" rx="17" ry="12" fill="${rc==='#ffffff'?'#ffb3d1':rc}" stroke="${OL}" stroke-width="2.5"/><circle cx="100" cy="147" r="5" fill="#fff" stroke="${OL}" stroke-width="2"/>`;
  else if(m==='feliz')o+=`<path d="M83 138 Q100 160 117 138 Z" fill="#c94a62" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M91 149 Q100 155 109 149" stroke="#ff9aae" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  else if(m==='choro')o+=`<ellipse cx="100" cy="147" rx="15" ry="12" fill="#a8354f" stroke="${OL}" stroke-width="2.5"/><ellipse cx="100" cy="153" rx="8" ry="4" fill="#ff8fa3"/>`;
  else if(m==='sono')o+=`<ellipse cx="100" cy="146" rx="4" ry="5" fill="#a8354f"/>`;
  else if(m==='doente')o+=`<path d="M87 148 Q100 139 113 148" stroke="${OL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  else o+=`<path d="M89 142 Q100 151 111 142" stroke="${OL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;

  /* cabelo */
  if(temCabelo)o+=cabeloBebe(b.estilo,cab);
  /* acessórios */
  o+=acessorioBebe(b.acessorio,rc,temCabelo);

  /* sintomas */
  if(tem('febre'))o+=`<g transform="rotate(-38 104 148)"><rect x="100" y="148" width="10" height="48" rx="5" fill="#fff" stroke="${OL}" stroke-width="2.5"/><rect x="103" y="160" width="4" height="28" rx="2" fill="#ff4d4d"/><circle cx="105" cy="196" r="8" fill="#ff4d4d" stroke="${OL}" stroke-width="2.5"/></g><path class="suor" d="M146 58 q-7 11 0 15 q7 -4 0 -15z" fill="#9fd8ff" stroke="${OL}" stroke-width="1.5"/><path class="suor l2" d="M56 66 q-6 9 0 12 q6 -3 0 -12z" fill="#9fd8ff" stroke="${OL}" stroke-width="1.5"/>`;
  if(tem('tosse'))o+=`<g class="puff">${bolhas([[148,152,8],[164,142,11],[184,128,14]],'#f3f3fc',4)}</g>`;
  if(tem('nariz'))o+=`<path d="M103 128 v6" stroke="#8fd96a" stroke-width="6" stroke-linecap="round"/><path class="pingo" d="M103 133 q-5 8 0 13 q5 -5 0 -13z" fill="#8fd96a" stroke="${OL}" stroke-width="1.5"/>`;
  if(tem('dodoi'))o+=`<circle cx="76" cy="62" r="14" fill="#ff7a8a" stroke="${OL}" stroke-width="2.5"/><circle cx="76" cy="62" r="6" fill="#e04a62"/><path d="M63 43 l-4 -7 M76 40 v-8 M89 43 l4 -7" stroke="#ff5a6a" stroke-width="3.5" stroke-linecap="round"/>`;
  if(trat.includes('dodoi'))o+=`<g transform="rotate(25 76 62)"><rect x="52" y="53" width="48" height="18" rx="9" fill="#f3c79a" stroke="${OL}" stroke-width="2.5"/><rect x="68" y="55" width="16" height="14" rx="3" fill="#fbe3c8"/><circle cx="59" cy="62" r="1.6" fill="#c9905e"/><circle cx="93" cy="62" r="1.6" fill="#c9905e"/></g>`;
  if(tem('pintinhas'))[[70,82],[92,70],[130,86],[60,112],[146,106],[86,134],[120,132],[112,76],[74,152],[128,154],[100,96]].forEach(([x,y])=>o+=`<circle cx="${x}" cy="${y}" r="4.6" fill="#ff4f63" stroke="#c8324a" stroke-width="1"/>`);
  if(tem('ouvido'))o+=`<path class="pisca" d="M178 90 l10 -6 l-4 10 l10 -5" stroke="#ff4d6a" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(tem('dente'))o+=`<g transform="translate(170 154)"><path d="M-10 -11 Q0 -16 10 -11 Q13 0 8 13 Q4 15 2 7 Q0 3 -2 7 Q-4 15 -8 13 Q-13 0 -10 -11Z" fill="#fff" stroke="${OL}" stroke-width="2.5"/></g>`;
  if(tem('frio'))o+=`<path class="treme" d="M26 128 q-6 8 0 16 M18 124 q-7 12 0 24 M174 128 q6 8 0 16 M182 124 q7 12 0 24" stroke="#6db8ff" stroke-width="3.5" fill="none" stroke-linecap="round"/><g transform="translate(160 44)" stroke="#6db8ff" stroke-width="3.5" stroke-linecap="round"><path d="M0 -13 V13 M-11 -6.5 L11 6.5 M-11 6.5 L11 -6.5"/></g>`;
  if(tem('sol'))o+=`<g transform="translate(166 42)"><circle r="11" fill="#ffd24a" stroke="${OL}" stroke-width="2.5"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0 -15 V-20" stroke="#ffb31a" stroke-width="3.5" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}</g>`;
  if(tem('soluco'))o+=`<g class="hic"><path d="M136 150 h44 a10 10 0 0 1 10 10 v8 a10 10 0 0 1 -10 10 h-30 l-10 8 v-8 h-4 a10 10 0 0 1 -10 -10 v-8 a10 10 0 0 1 10 -10z" fill="#fff" stroke="${OL}" stroke-width="2.5"/><text x="158" y="170" font-size="17" font-family="Fredoka,sans-serif" font-weight="700" fill="#a88bff" text-anchor="middle">hic!</text></g>`;

  /* necessidades */
  if(need==='fome')o+=`<circle cx="152" cy="64" r="5" fill="#fff" stroke="${OL}" stroke-width="2"/><circle cx="172" cy="40" r="24" fill="#fff" stroke="${OL}" stroke-width="2.5"/><g transform="translate(172 41) rotate(-20) scale(.8)">${mamadeiraForma()}</g>`;
  if(need==='sono'||m==='sono')o+=`<text class="zzz" x="146" y="54" font-size="28" fill="#7a6cff" stroke="#fff" stroke-width="1" font-family="Fredoka,sans-serif" font-weight="700">z</text><text class="zzz z2" x="168" y="34" font-size="21" fill="#7a6cff" stroke="#fff" stroke-width="1" font-family="Fredoka,sans-serif" font-weight="700">z</text>`;
  if(op.sujo)[[66,88],[134,78],[120,142],[80,202],[132,216]].forEach(([x,y])=>o+=`<ellipse cx="${x}" cy="${y}" rx="8" ry="5.5" fill="#8a6440" opacity=".5"/>`);
  o+=`</g></svg>`;
  return o;
}

function olhosBebe(m,iris,pele,cilios,olhoDoente){
  const L=[78,122];let o='';
  if(m==='feliz')return `<path d="M67 110 Q78 97 89 110 M111 110 Q122 97 133 110" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if(m==='sono')return `<path d="M67 108 Q78 117 89 108 M111 108 Q122 117 133 108" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/>`+(cilios?`<path d="M68 110 l-4 4 M132 110 l4 4" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>`:'');
  if(m==='choro')return `<path d="M67 101 L86 109 L67 117 M133 101 L114 109 L133 117" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path class="lagrima" d="M74 121 q-7 11 0 15 q7 -4 0 -15z" fill="#6cc4ff" stroke="${OL}" stroke-width="1.5"/><path class="lagrima l2" d="M126 121 q-7 11 0 15 q7 -4 0 -15z" fill="#6cc4ff" stroke="${OL}" stroke-width="1.5"/>`;
  L.forEach((x,i)=>{
    const ruim=olhoDoente&&i===1;
    o+=`<ellipse cx="${x}" cy="108" rx="11" ry="12.5" fill="${ruim?'#ffd0d0':'#fff'}" stroke="${OL}" stroke-width="2.5"/>`;
    o+=`<circle cx="${x+1}" cy="110" r="8" fill="${iris}"/><circle cx="${x+1}" cy="111" r="4.2" fill="#1d1220"/><circle cx="${x+4}" cy="106" r="3" fill="#fff"/><circle cx="${x-2}" cy="114" r="1.5" fill="#fff"/>`;
    if(cilios)o+=`<path d="M${i?x+10:x-10} 100 l${i?5:-5} -4" stroke="${OL}" stroke-width="2.6" stroke-linecap="round"/>`;
    if(m==='doente'||ruim)o+=`<path d="M${x-12} 107 Q${x} 92 ${x+12} 107 L${x+12} 94 L${x-12} 94Z" fill="${pele}"/><path d="M${x-11.5} 106 Q${x} 99 ${x+11.5} 106" stroke="${OL}" stroke-width="2.5" fill="none"/>`;
  });
  if(m==='doente')o+=`<path d="M64 92 L88 86 M112 86 L136 92" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`;
  if(olhoDoente)o+=`<path class="lagrima" d="M128 122 q-6 9 0 12 q6 -3 0 -12z" fill="#6cc4ff" stroke="${OL}" stroke-width="1.5"/>`;
  return o;
}

function cabeloBebe(e,c){
  const s=`stroke="${OL}" stroke-width="3" stroke-linejoin="round"`;
  switch(e){
    case 'tufo':return `<path d="M95 47 Q88 18 116 24 Q100 30 107 45 Z" fill="${c}" ${s}/>`;
    case 'franja':return `<path d="M37 100 Q35 40 100 40 Q165 40 163 100 Q156 72 134 64 Q124 79 104 70 Q86 81 72 66 Q50 74 37 100Z" fill="${c}" ${s}/>`;
    case 'chuquinhas':return `${bolhas([[38,60,21],[162,60,21]],c,6)}<circle cx="54" cy="72" r="6" fill="#ff6fa5" stroke="${OL}" stroke-width="2"/><circle cx="146" cy="72" r="6" fill="#ff6fa5" stroke="${OL}" stroke-width="2"/><path d="M43 90 Q48 43 100 42 Q152 43 157 90 Q140 62 100 60 Q60 62 43 90Z" fill="${c}" ${s}/>`;
    case 'cachinhos':{const l=[];for(let a=196;a<=344;a+=18){const r=a*Math.PI/180;l.push([+(100+61*Math.cos(r)).toFixed(1),+(106+61*Math.sin(r)).toFixed(1),15])}return bolhas(l,c,6)}
    case 'coque':return `<path d="M44 84 Q52 44 100 42 Q148 44 156 84 Q138 60 100 58 Q62 60 44 84Z" fill="${c}" ${s}/>${bolhas([[100,34,20]],c,6)}<path d="M84 50 Q100 58 116 50" stroke="#ff6fa5" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    case 'palmeirinha':return `<path d="M100 48 Q86 20 70 22 M100 48 Q100 16 100 10 M100 48 Q114 20 130 22 M100 48 Q80 30 66 38 M100 48 Q120 30 134 38" stroke="${OL}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M100 48 Q86 20 70 22 M100 48 Q100 16 100 10 M100 48 Q114 20 130 22 M100 48 Q80 30 66 38 M100 48 Q120 30 134 38" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="48" rx="9" ry="6" fill="#ffd24a" stroke="${OL}" stroke-width="2.5"/>`;
    case 'black':return `<path d="M44 92 Q50 50 100 48 Q150 50 156 92 Q144 70 124 66 Q100 74 76 66 Q56 70 44 92Z" fill="${c}" ${s}/>`;
    case 'moicano':return [[76,46],[88,36],[100,32],[112,36],[124,46]].map(([x,y])=>`<path d="M${x-9} ${y+16} L${x} ${y-14} L${x+9} ${y+16}Z" fill="${c}" ${s}/>`).join('');
    case 'lisinho':return `<path d="M36 112 Q30 40 100 38 Q170 40 164 112 Q160 82 150 72 Q150 92 142 98 Q138 72 124 64 Q100 70 76 64 Q62 72 58 98 Q50 92 50 72 Q40 82 36 112Z" fill="${c}" ${s}/>`;
    default:return `<path d="M95 44 q7 -15 17 -4 q-6 9 -11 0" stroke="${OL}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M95 44 q7 -15 17 -4 q-6 9 -11 0" stroke="${c}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  }
}

function acessorioBebe(a,rc,temCabelo){
  switch(a){
    case 'laco':return `<g transform="translate(142 50) rotate(20)"><path d="M0 0 L-20 -12 Q-24 0 -20 12Z M0 0 L20 -12 Q24 0 20 12Z" fill="#ff6fa5" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><circle r="6.5" fill="#ff3d8b" stroke="${OL}" stroke-width="2.5"/></g>`;
    case 'tiara':{let o='';const cores=['#ff8fc6','#ffd24a','#8fe3e0','#cbb6ff','#ff8f8f'];[212,236,260,284,308,332].forEach((ang,i)=>{const r=ang*Math.PI/180,x=100+60*Math.cos(r),y=104+60*Math.sin(r);o+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${[0,72,144,216,288].map(p=>`<circle cx="0" cy="-6" r="5" fill="${cores[i%5]}" stroke="${OL}" stroke-width="1.8" transform="rotate(${p})"/>`).join('')}<circle r="3.5" fill="#fff6c2" stroke="${OL}" stroke-width="1.5"/></g>`});return o}
    case 'touca':return `<path d="M38 96 Q36 36 100 34 Q164 36 162 96Z" fill="${rc==='#ffffff'?'#a8d8ff':rc}" stroke="${OL}" stroke-width="3"/><path d="M36 92 Q100 76 164 92 L164 104 Q100 88 36 104Z" fill="${claro(rc==='#ffffff'?'#a8d8ff':rc,.45)}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${bolhas([[100,30,13]],'#fff',5)}`;
    case 'oculos':return `<g fill="#ffffff2a" stroke="${OL}" stroke-width="3.5"><circle cx="78" cy="109" r="17"/><circle cx="122" cy="109" r="17"/><path d="M95 106 Q100 101 105 106" fill="none"/></g><g stroke="#ff6fa5" stroke-width="1.6" fill="none"><circle cx="78" cy="109" r="14.5"/><circle cx="122" cy="109" r="14.5"/></g>`;
    case 'coroa':return `<path d="M74 46 L78 22 L90 36 L100 16 L110 36 L122 22 L126 46Z" fill="#ffd24a" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="30" r="4" fill="#ff6fa5"/><circle cx="84" cy="38" r="3" fill="#6db8ff"/><circle cx="116" cy="38" r="3" fill="#7fd9a8"/>`;
    default:return '';
  }
}

/* ============================================================
   MÉDICO(A)
   d: {pele, estilo, corCabelo, olhos, jaleco, acessorio}
   ============================================================ */
function medicoSVG(d,op={}){
  const u=uid('m'), pele=PELES[d.pele]||PELES[1], cab=(CABELOS[d.corCabelo]||CABELOS[0]).c, iris=(OLHOS[d.olhos]||OLHOS[0]).c, jc=JALECOS[d.jaleco]||JALECOS[0];
  const s=`stroke="${OL}" stroke-width="3" stroke-linejoin="round"`, e=d.estilo, ac=d.acessorio;
  let o=`<svg viewBox="0 0 200 224" class="medico-svg" xmlns="http://www.w3.org/2000/svg"><defs>${gradCabeca(u+'h',pele)}<linearGradient id="${u}j" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6e9f5"/></linearGradient></defs>`;
  /* cabelo de trás */
  if(e==='longo')o+=`<path d="M46 96 Q44 40 100 38 Q156 40 154 96 L160 176 Q130 186 100 182 Q70 186 40 176Z" fill="${cab}" ${s}/>`;
  if(e==='bob')o+=`<path d="M44 96 Q42 40 100 38 Q158 40 156 96 L158 138 Q130 146 100 144 Q70 146 42 138Z" fill="${cab}" ${s}/>`;
  if(e==='cacheado')o+=bolhas([[56,70,24],[144,70,24],[48,104,22],[152,104,22],[52,136,20],[148,136,20],[78,48,24],[122,48,24],[100,40,24]],cab,6);
  if(e==='black')o+=bolhas([[100,66,58],[52,90,30],[148,90,30],[62,50,28],[138,50,28]],cab,6);
  if(e==='rabo')o+=`<path d="M148 70 Q182 80 172 132 Q166 150 156 156 Q166 120 146 96Z" fill="${cab}" ${s}/>`;
  /* corpo e jaleco */
  o+=`<rect x="86" y="140" width="28" height="26" fill="${escuro(pele,.1)}" ${s}/>`;
  o+=`<path d="M26 224 Q28 170 100 158 Q172 170 174 224Z" fill="url(#${u}j)" ${s}/>`;
  o+=`<path d="M78 162 L100 200 L122 162 Q100 170 78 162Z" fill="${jc}" ${s}/>`;
  o+=`<path d="M78 162 L92 224 M122 162 L108 224" stroke="${OL}" stroke-width="2.5" fill="none" opacity=".55"/>`;
  o+=`<rect x="128" y="196" width="26" height="20" rx="4" fill="#fff" stroke="${OL}" stroke-width="2.5"/><rect x="134" y="188" width="4" height="14" rx="2" fill="${jc}" stroke="${OL}" stroke-width="1.6"/>`;
  o+=`<rect x="48" y="192" width="30" height="14" rx="4" fill="${jc}" stroke="${OL}" stroke-width="2"/><circle cx="56" cy="199" r="3" fill="#fff"/>`;
  /* estetoscópio */
  o+=`<path d="M76 164 Q66 196 86 206 M124 164 Q132 186 118 200" stroke="#5b6f8a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M86 206 Q100 214 110 204" stroke="#5b6f8a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="114" cy="202" r="8" fill="#c9d6e8" stroke="${OL}" stroke-width="2.5"/>`;
  /* cabeça */
  o+=`<circle cx="46" cy="100" r="11" fill="${pele}" stroke="${OL}" stroke-width="3"/><circle cx="154" cy="100" r="11" fill="${pele}" stroke="${OL}" stroke-width="3"/>`;
  if(ac==='brincos')o+=`<circle cx="45" cy="116" r="5" fill="#ffd24a" stroke="${OL}" stroke-width="2"/><circle cx="155" cy="116" r="5" fill="#ffd24a" stroke="${OL}" stroke-width="2"/>`;
  o+=`<ellipse cx="100" cy="98" rx="54" ry="58" fill="url(#${u}h)" stroke="${OL}" stroke-width="3.5"/>`;
  o+=`<ellipse cx="68" cy="118" rx="10" ry="7" fill="#ff8fab" opacity=".45"/><ellipse cx="132" cy="118" rx="10" ry="7" fill="#ff8fab" opacity=".45"/>`;
  for(const x of [80,120]){o+=`<ellipse cx="${x}" cy="100" rx="8.5" ry="10" fill="#fff" stroke="${OL}" stroke-width="2.5"/><circle cx="${x+1}" cy="102" r="6" fill="${iris}"/><circle cx="${x+1}" cy="103" r="3.2" fill="#1d1220"/><circle cx="${x+3.5}" cy="99" r="2.2" fill="#fff"/>`}
  o+=`<path d="M70 84 Q80 78 90 83 M110 83 Q120 78 130 84" stroke="${escuro(cab,.2)}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  o+=`<ellipse cx="100" cy="114" rx="5" ry="4" fill="${escuro(pele,.18)}"/>`;
  if(ac==='barba')o+=`<path d="M52 110 Q54 160 100 160 Q146 160 148 110 Q140 132 126 130 Q112 142 100 140 Q88 142 74 130 Q60 132 52 110Z" fill="${cab}" ${s}/>`;
  o+=`<path d="M84 126 Q100 142 116 126" fill="#fff" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`;
  if(ac==='bigode')o+=`<path d="M100 122 Q88 114 76 124 Q86 128 100 124 Q114 128 124 124 Q112 114 100 122Z" fill="${cab}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`;
  /* cabelo da frente */
  switch(e){
    case 'curto':o+=`<path d="M46 92 Q44 38 100 36 Q156 38 154 92 Q146 64 120 58 Q106 72 80 62 Q60 66 46 92Z" fill="${cab}" ${s}/>`;break;
    case 'longo':case 'bob':o+=`<path d="M46 96 Q46 40 100 38 Q154 40 154 96 Q146 62 112 56 Q100 66 86 58 Q56 64 46 96Z" fill="${cab}" ${s}/>`;break;
    case 'cacheado':o+=bolhas([[64,56,16],[84,46,16],[104,44,16],[124,48,16],[140,60,15]],cab,6);break;
    case 'coque':o+=`${bolhas([[100,30,22]],cab,6)}<path d="M46 92 Q46 40 100 40 Q154 40 154 92 Q140 60 100 58 Q60 60 46 92Z" fill="${cab}" ${s}/>`;break;
    case 'rabo':o+=`<path d="M46 92 Q46 40 100 40 Q154 40 154 92 Q140 60 100 58 Q60 60 46 92Z" fill="${cab}" ${s}/><circle cx="150" cy="74" r="6" fill="${jc}" stroke="${OL}" stroke-width="2"/>`;break;
    case 'trancas':o+=`<path d="M46 92 Q46 40 100 40 Q154 40 154 92 Q140 60 100 58 Q60 60 46 92Z" fill="${cab}" ${s}/>`+[48,152].map(x=>[0,1,2,3].map(i=>`<ellipse cx="${x}" cy="${118+i*18}" rx="10" ry="11" fill="${cab}" ${s}/>`).join('')+`<circle cx="${x}" cy="190" r="5" fill="${jc}" stroke="${OL}" stroke-width="2"/>`).join('');break;
    case 'black':o+=`<path d="M48 90 Q52 46 100 44 Q148 46 152 90 Q140 66 100 62 Q60 66 48 90Z" fill="${cab}" ${s}/>`;break;
    case 'careca':o+=`<ellipse cx="80" cy="56" rx="14" ry="7" fill="#fff" opacity=".4"/>`;break;
  }
  if(ac==='oculos')o+=`<g fill="#ffffff30" stroke="${OL}" stroke-width="3.5"><rect x="64" y="88" width="32" height="26" rx="10"/><rect x="104" y="88" width="32" height="26" rx="10"/><path d="M96 98 Q100 94 104 98" fill="none"/></g>`;
  if(ac==='touca')o+=`<path d="M44 86 Q42 30 100 28 Q158 30 156 86 Q100 70 44 86Z" fill="${jc}" ${s}/>${[60,80,100,120,140].map(x=>`<circle cx="${x}" cy="${x%40?52:62}" r="4" fill="#fff" opacity=".6"/>`).join('')}`;
  if(ac==='tiara')o+=`<path d="M50 72 Q100 36 150 72" stroke="${OL}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M50 72 Q100 36 150 72" stroke="${jc}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  o+=`</svg>`;return o;
}

/* ============================================================
   REMÉDIOS E CUIDADOS
   ============================================================ */
const REM={
  gotas:{nome:'Remédio da Febre',cor:'#ff6f7f',forma:'frasco',sim:'termo'},
  xarope:{nome:'Xarope da Tosse',cor:'#a88bff',forma:'frasco',sim:'colher'},
  curativo:{nome:'Curativo',cor:'#f3c79a',forma:'band'},
  cha:{nome:'Chazinho da Barriga',cor:'#5fd38d',forma:'xicara'},
  soro:{nome:'Soro do Nariz',cor:'#6cc4ff',forma:'spray'},
  pomada:{nome:'Pomada',cor:'#3fcfc0',forma:'tubo'},
  cobertor:{nome:'Cobertor Quentinho',cor:'#ff9f6b',forma:'cobertor'},
  locao:{nome:'Loção do Sol',cor:'#ffd24a',forma:'locao'},
  colirio:{nome:'Colírio',cor:'#7fb8ff',forma:'colirio'},
  gotaOuvido:{nome:'Gotinha do Ouvido',cor:'#ffa94d',forma:'frasco',sim:'orelha'},
  mordedor:{nome:'Mordedor Gelado',cor:'#8fd8ff',forma:'anel'},
  agua:{nome:'Copinho de Água',cor:'#9fdcff',forma:'copo'},
  mamadeira:{nome:'Mamadeira',cor:'#ffd24a',forma:'mamadeira',cuidado:true},
  ninar:{nome:'Ninar',cor:'#a88bff',forma:'lua',cuidado:true},
  carinho:{nome:'Carinho',cor:'#ff7eb3',forma:'coracao',cuidado:true}
};
function simbolo(s,x,y){
  if(s==='termo')return `<g transform="translate(${x} ${y})"><rect x="-3" y="-11" width="6" height="18" rx="3" fill="#fff" stroke="${OL}" stroke-width="1.8"/><circle cx="0" cy="8" r="5" fill="#ff4d4d" stroke="${OL}" stroke-width="1.8"/></g>`;
  if(s==='colher')return `<g transform="translate(${x} ${y}) rotate(-35)"><ellipse cx="0" cy="-5" rx="6" ry="8" fill="#fff" stroke="${OL}" stroke-width="1.8"/><rect x="-1.8" y="2" width="3.6" height="12" rx="1.8" fill="#fff" stroke="${OL}" stroke-width="1.6"/></g>`;
  if(s==='orelha')return `<g transform="translate(${x} ${y})"><path d="M-4 10 Q-9 -2 -2 -9 Q7 -13 8 -3 Q8 3 3 5 Q0 7 1 10" fill="#ffd9c4" stroke="${OL}" stroke-width="1.8"/></g>`;
  return '';
}
function mamadeiraForma(){return `<rect x="-9" y="-28" width="18" height="10" rx="5" fill="#ff9ac4" stroke="${OL}" stroke-width="2.5"/><rect x="-12" y="-19" width="24" height="7" rx="3" fill="#ffd24a" stroke="${OL}" stroke-width="2.5"/><rect x="-13" y="-12" width="26" height="36" rx="9" fill="#fff" stroke="${OL}" stroke-width="2.5"/><rect x="-10" y="4" width="20" height="17" rx="6" fill="#fdf3dc"/><path d="M-6 -4 h5 M-6 4 h5 M-6 12 h5" stroke="#9fd0ff" stroke-width="2" stroke-linecap="round"/>`}
function medSVG(k){
  const r=REM[k],c=r.cor,u=uid('r'),g=`url(#${u})`,s=`stroke="${OL}" stroke-width="3" stroke-linejoin="round"`;
  let d=`<defs>${gradV(u,c)}</defs>`,x='';
  switch(r.forma){
    case 'frasco':x=`<rect x="29" y="6" width="22" height="14" rx="4" fill="#fff" ${s}/><rect x="33" y="19" width="14" height="9" fill="${claro(c,.4)}" ${s}/><rect x="13" y="27" width="54" height="66" rx="17" fill="${g}" ${s}/><rect x="20" y="34" width="8" height="40" rx="4" fill="#fff" opacity=".5"/><circle cx="42" cy="62" r="15" fill="#fff" stroke="${OL}" stroke-width="2"/>${simbolo(r.sim,42,62)}`;break;
    case 'spray':x=`<path d="M34 3 h12 v9 h10 v7 h-22z" fill="#fff" ${s}/><rect x="30" y="18" width="20" height="12" rx="3" fill="${claro(c,.4)}" ${s}/><rect x="15" y="29" width="50" height="64" rx="15" fill="${g}" ${s}/><rect x="21" y="36" width="8" height="40" rx="4" fill="#fff" opacity=".5"/><circle cx="42" cy="62" r="14" fill="#fff" stroke="${OL}" stroke-width="2"/><path d="M38 56 q4 -6 6 2 q2 8 -4 8" stroke="${OL}" stroke-width="2.2" fill="#ffd9c4"/>`;break;
    case 'band':x=`<g transform="rotate(-28 40 52)"><rect x="1" y="37" width="78" height="30" rx="15" fill="${g}" ${s}/><rect x="27" y="40" width="26" height="24" rx="5" fill="#fbe3c8" stroke="${OL}" stroke-width="2"/>${[10,18,62,70].map(v=>`<circle cx="${v}" cy="52" r="2.2" fill="#c9905e"/>`).join('')}</g>`;break;
    case 'xicara':x=`<path d="M28 6 q-7 8 0 16 M42 2 q-7 8 0 16" stroke="#c9d3e6" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="39" cy="91" rx="35" ry="7" fill="#efe3ea" ${s}/><path d="M64 46 a12 12 0 0 1 0 24" stroke="${OL}" stroke-width="10" fill="none"/><path d="M64 46 a12 12 0 0 1 0 24" stroke="${c}" stroke-width="5" fill="none"/><path d="M10 34 h58 v26 a29 29 0 0 1 -58 0z" fill="${g}" ${s}/><ellipse cx="39" cy="34" rx="29" ry="6" fill="#c3f1d3" ${s}/><path d="M32 54 q8 -14 16 0 q-8 10 -16 0z" fill="#2f9e5c"/>`;break;
    case 'tubo':x=`<rect x="31" y="80" width="18" height="15" rx="3" fill="#fff" ${s}/><path d="M13 9 h54 l-11 73 h-32z" fill="${g}" ${s}/><rect x="13" y="6" width="54" height="8" rx="2" fill="${escuro(c,.1)}" ${s}/><circle cx="40" cy="44" r="13" fill="#fff" stroke="${OL}" stroke-width="2"/><path d="M40 35 l2.5 6 6.5 .5 -5 4 1.6 6.3 -5.6 -3.4 -5.6 3.4 1.6 -6.3 -5 -4 6.5 -.5z" fill="#ffd24a" stroke="${OL}" stroke-width="1.5"/>`;break;
    case 'anel':x=`<circle cx="40" cy="52" r="28" stroke="${OL}" stroke-width="20" fill="none"/><circle cx="40" cy="52" r="28" stroke="${c}" stroke-width="14" fill="none"/><circle cx="40" cy="52" r="28" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="5 10" opacity=".9"/><path d="M33 47 l7 -7 7 7 -7 7z" fill="#e8f8ff" stroke="${OL}" stroke-width="2"/>`;break;
    case 'cobertor':x=`<path d="M8 34 h64 v44 q-32 14 -64 0z" fill="${g}" ${s}/><path d="M8 34 q32 -12 64 0 v10 q-32 -12 -64 0z" fill="${claro(c,.4)}" ${s}/>${[20,36,52,64].map((v,i)=>`<circle cx="${v}" cy="${58+(i%2)*8}" r="4" fill="#fff" opacity=".8"/>`).join('')}`;break;
    case 'locao':x=`<rect x="34" y="4" width="10" height="12" fill="#fff" ${s}/><path d="M44 8 h14" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><rect x="28" y="16" width="24" height="12" rx="3" fill="#fff" ${s}/><rect x="16" y="27" width="48" height="66" rx="14" fill="${g}" ${s}/><circle cx="40" cy="60" r="14" fill="#fff" stroke="${OL}" stroke-width="2"/><circle cx="40" cy="60" r="6" fill="#ffb31a"/>${[0,60,120,180,240,300].map(a=>`<path d="M40 50 v-3" stroke="#ffb31a" stroke-width="3" stroke-linecap="round" transform="rotate(${a} 40 60)"/>`).join('')}`;break;
    case 'colirio':x=`<path d="M34 6 L40 -2 L46 6 V18 H34Z" fill="#fff" ${s}/><rect x="22" y="18" width="36" height="72" rx="13" fill="${g}" ${s}/><circle cx="40" cy="54" r="13" fill="#fff" stroke="${OL}" stroke-width="2"/><path d="M30 54 Q40 44 50 54 Q40 64 30 54Z" fill="#fff" stroke="${OL}" stroke-width="2"/><circle cx="40" cy="54" r="4" fill="#3f8fd6"/>`;break;
    case 'copo':x=`<path d="M16 16 h48 l-7 76 h-34z" fill="#eaf7ff" ${s}/><path d="M20 42 h40 l-4.5 48 h-31z" fill="${g}"/><path d="M16 16 h48 l-7 76 h-34z" fill="none" ${s}/><circle cx="34" cy="60" r="4" fill="#fff" opacity=".8"/><circle cx="46" cy="72" r="3" fill="#fff" opacity=".8"/>`;break;
    case 'mamadeira':x=`<g transform="translate(40 58) scale(1.35)">${mamadeiraForma()}</g>`;break;
    case 'lua':x=`<circle cx="40" cy="52" r="36" fill="#efe9ff"/><path d="M50 22 A30 30 0 1 0 64 74 A24 24 0 1 1 50 22Z" fill="#ffe27a" ${s}/><path d="M60 30 l2 5 5 .6 -4 3.4 1.2 5 -4.2 -2.6 -4.2 2.6 1.2 -5 -4 -3.4 5 -.6z" fill="#fff" stroke="${OL}" stroke-width="1.6"/>`;break;
    case 'coracao':x=`<circle cx="40" cy="52" r="36" fill="#ffe3ef"/><path d="M40 82 C6 60 12 30 30 30 C36 30 40 36 40 40 C40 36 44 30 50 30 C68 30 74 60 40 82Z" fill="${g}" ${s}/><ellipse cx="29" cy="42" rx="5" ry="7" fill="#fff" opacity=".6"/>`;break;
  }
  return `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">${d}${x}</svg>`;
}

/* ============================================================
   ÍCONES PRÓPRIOS (64x64)
   ============================================================ */
const ICONES={
  voltar:()=>`<circle cx="32" cy="32" r="26" fill="#fff" stroke="${OL}" stroke-width="3.5"/><path d="M36 20 L22 32 L36 44" stroke="${OL}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 32 H44" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>`,
  casa:()=>`<path d="M10 30 L32 10 L54 30" fill="#ff8fb8" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><rect x="15" y="28" width="34" height="26" rx="4" fill="#fff4e0" stroke="${OL}" stroke-width="3.5"/><rect x="27" y="38" width="10" height="16" rx="3" fill="#6cc4ff" stroke="${OL}" stroke-width="3"/><path d="M42 33 c-3 -3 -7 1 -3 4 l3 3 3 -3 c4 -3 0 -7 -3 -4z" fill="#ff6f9f"/>`,
  clinica:()=>`<rect x="10" y="20" width="44" height="34" rx="5" fill="#fff" stroke="${OL}" stroke-width="3.5"/><path d="M6 22 L32 8 L58 22" fill="#ff8fb8" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><rect x="26" y="26" width="12" height="18" rx="2" fill="#ff6f7f"/><rect x="23" y="29" width="18" height="12" rx="2" fill="#ff6f7f"/><rect x="27" y="44" width="10" height="10" fill="#6cc4ff" stroke="${OL}" stroke-width="3"/>`,
  somOn:()=>`<path d="M10 25 h10 l14 -12 v38 l-14 -12 h-10z" fill="#ffd24a" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M42 22 q7 10 0 20 M48 16 q12 16 0 32" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  somOff:()=>`<path d="M10 25 h10 l14 -12 v38 l-14 -12 h-10z" fill="#d9d1dc" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M42 24 l14 16 M56 24 l-14 16" stroke="#ff5a6a" stroke-width="5" stroke-linecap="round"/>`,
  album:()=>`<rect x="12" y="8" width="40" height="48" rx="6" fill="#a88bff" stroke="${OL}" stroke-width="3.5"/><rect x="12" y="8" width="9" height="48" rx="4" fill="#8a6cf0" stroke="${OL}" stroke-width="3"/><path d="M37 42 c-10 -6 -10 -16 -3 -16 c2 0 3 2 3 3 c0 -1 1 -3 3 -3 c7 0 7 10 -3 16z" fill="#ffd24a" stroke="${OL}" stroke-width="2.5"/>`,
  estrela:()=>`<path d="M32 6 l7.6 15.8 17.4 2.4 -12.6 12.2 3 17.2 -15.4 -8.2 -15.4 8.2 3 -17.2 -12.6 -12.2 17.4 -2.4z" fill="#ffd24a" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M26 22 l4 -6" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`,
  estrelaVazia:()=>`<path d="M32 6 l7.6 15.8 17.4 2.4 -12.6 12.2 3 17.2 -15.4 -8.2 -15.4 8.2 3 -17.2 -12.6 -12.2 17.4 -2.4z" fill="#ece3ee" stroke="#b9a7bd" stroke-width="3.5" stroke-linejoin="round"/>`,
  coracao:()=>`<path d="M32 56 C4 38 8 12 22 12 C28 12 32 18 32 22 C32 18 36 12 42 12 C56 12 60 38 32 56Z" fill="#ff7eb3" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="22" cy="24" rx="4" ry="6" fill="#fff" opacity=".6"/>`,
  mamadeira:()=>`<g transform="translate(32 34) scale(1.1)">${mamadeiraForma()}</g>`,
  banho:()=>`<circle cx="22" cy="14" r="6" fill="#dff2ff" stroke="${OL}" stroke-width="2.5"/><circle cx="34" cy="10" r="4" fill="#dff2ff" stroke="${OL}" stroke-width="2.5"/><circle cx="44" cy="17" r="5" fill="#dff2ff" stroke="${OL}" stroke-width="2.5"/><path d="M6 30 h52 v6 q0 18 -26 18 q-26 0 -26 -18z" fill="#6cc4ff" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M6 30 h52" stroke="${OL}" stroke-width="3.5"/><path d="M14 54 l-3 6 M50 54 l3 6" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="27" r="6" fill="#fff" stroke="${OL}" stroke-width="2.5"/><circle cx="31" cy="25" r="7" fill="#fff" stroke="${OL}" stroke-width="2.5"/><circle cx="43" cy="27" r="6" fill="#fff" stroke="${OL}" stroke-width="2.5"/>`,
  ursinho:()=>`<circle cx="16" cy="16" r="9" fill="#c98d5f" stroke="${OL}" stroke-width="3.5"/><circle cx="48" cy="16" r="9" fill="#c98d5f" stroke="${OL}" stroke-width="3.5"/><circle cx="32" cy="34" r="22" fill="#d9a074" stroke="${OL}" stroke-width="3.5"/><ellipse cx="32" cy="42" rx="11" ry="8" fill="#f3d1ae"/><circle cx="24" cy="30" r="3" fill="${OL}"/><circle cx="40" cy="30" r="3" fill="${OL}"/><ellipse cx="32" cy="38" rx="4" ry="3" fill="${OL}"/><path d="M28 45 q4 3 8 0" stroke="${OL}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  lua:()=>`<path d="M38 8 A24 24 0 1 0 56 44 A19 19 0 1 1 38 8Z" fill="#ffe27a" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M46 14 l1.6 4 4 .5 -3 2.6 1 4 -3.6 -2 -3.6 2 1 -4 -3 -2.6 4 -.5z" fill="#fff" stroke="${OL}" stroke-width="1.6"/>`,
  sol:()=>`<circle cx="32" cy="32" r="13" fill="#ffd24a" stroke="${OL}" stroke-width="3.5"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M32 10 v-5" stroke="#ffb31a" stroke-width="5" stroke-linecap="round" transform="rotate(${a} 32 32)"/>`).join('')}`,
  maleta:()=>`<rect x="22" y="8" width="20" height="10" rx="4" fill="none" stroke="${OL}" stroke-width="3.5"/><rect x="6" y="16" width="52" height="38" rx="8" fill="#ff6f7f" stroke="${OL}" stroke-width="3.5"/><rect x="27" y="24" width="10" height="22" rx="2" fill="#fff"/><rect x="21" y="30" width="22" height="10" rx="2" fill="#fff"/>`,
  esteto:()=>`<path d="M18 8 v16 a14 14 0 0 0 28 0 v-16" stroke="#5b6f8a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M32 38 v8 a8 8 0 0 0 16 0 v-4" stroke="#5b6f8a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="48" cy="40" r="8" fill="#c9d6e8" stroke="${OL}" stroke-width="3.5"/><circle cx="18" cy="8" r="4" fill="${OL}"/><circle cx="46" cy="8" r="4" fill="${OL}"/>`,
  play:()=>`<circle cx="32" cy="32" r="26" fill="#7fd9a8" stroke="${OL}" stroke-width="3.5"/><path d="M26 20 L46 32 L26 44Z" fill="#fff" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`,
  trocar:()=>`<path d="M14 28 a18 18 0 0 1 32 -8" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M46 8 v14 h-14" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 36 a18 18 0 0 1 -32 8" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M18 56 v-14 h14" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  cadeado:()=>`<path d="M20 28 v-8 a12 12 0 0 1 24 0 v8" stroke="${OL}" stroke-width="5" fill="none"/><rect x="12" y="28" width="40" height="28" rx="7" fill="#ffd24a" stroke="${OL}" stroke-width="3.5"/><circle cx="32" cy="40" r="4" fill="${OL}"/><rect x="30" y="40" width="4" height="9" rx="2" fill="${OL}"/>`,
  trofeu:()=>`<path d="M18 10 h28 v14 a14 14 0 0 1 -28 0z" fill="#ffd24a" stroke="${OL}" stroke-width="3.5"/><path d="M18 14 h-8 a8 8 0 0 0 8 12 M46 14 h8 a8 8 0 0 1 -8 12" stroke="${OL}" stroke-width="3.5" fill="none"/><rect x="28" y="36" width="8" height="10" fill="#ffd24a" stroke="${OL}" stroke-width="3"/><rect x="18" y="46" width="28" height="9" rx="3" fill="#a88bff" stroke="${OL}" stroke-width="3.5"/>`,
  pincel:()=>`<path d="M10 40 c0 -18 14 -30 26 -30 c12 0 18 8 18 16 c0 6 -6 8 -10 8 h-4 c-4 0 -5 6 -2 9 c4 5 -2 11 -10 11 c-10 0 -18 -6 -18 -14z" fill="#fff4e0" stroke="${OL}" stroke-width="3.5"/><circle cx="22" cy="28" r="5" fill="#ff6f9f"/><circle cx="34" cy="20" r="5" fill="#ffd24a"/><circle cx="45" cy="25" r="4.5" fill="#6cc4ff"/><circle cx="19" cy="42" r="4.5" fill="#7fd9a8"/>`,
  check:()=>`<circle cx="32" cy="32" r="26" fill="#7fd9a8" stroke="${OL}" stroke-width="3.5"/><path d="M20 33 l8 8 l16 -18" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  mapa:()=>`<path d="M6 14 l16 -6 l20 6 l16 -6 v42 l-16 6 l-20 -6 l-16 6z" fill="#fff4e0" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M22 8 v42 M42 14 v42" stroke="${OL}" stroke-width="2.5"/><path d="M14 40 q8 -16 16 -6 t16 -12" stroke="#ff6f9f" stroke-width="3.5" fill="none" stroke-dasharray="4 4" stroke-linecap="round"/><path d="M44 18 l6 6 M50 18 l-6 6" stroke="#ff5a6a" stroke-width="3.5" stroke-linecap="round"/>`,
  fala:()=>`<path d="M8 12 h48 a6 6 0 0 1 6 6 v22 a6 6 0 0 1 -6 6 h-28 l-12 10 v-10 h-8 a6 6 0 0 1 -6 -6 v-22 a6 6 0 0 1 6 -6z" fill="#fff" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="20" cy="29" r="3.5" fill="${OL}"/><circle cx="32" cy="29" r="3.5" fill="${OL}"/><circle cx="44" cy="29" r="3.5" fill="${OL}"/>`,
  lupa:()=>`<circle cx="26" cy="26" r="16" fill="#dff2ff" stroke="${OL}" stroke-width="4"/><path d="M38 38 l16 16" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M38 38 l16 16" stroke="#ff8fb8" stroke-width="4" stroke-linecap="round"/><path d="M18 22 a9 9 0 0 1 8 -7" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  sirene:()=>`<path d="M16 44 v-14 a16 16 0 0 1 32 0 v14z" fill="#ff5a6a" stroke="${OL}" stroke-width="3.5"/><rect x="10" y="44" width="44" height="10" rx="3" fill="#fff" stroke="${OL}" stroke-width="3.5"/><path d="M26 28 a7 7 0 0 1 6 -6" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M6 20 l6 4 M58 20 l-6 4 M32 4 v6" stroke="#ffb31a" stroke-width="4" stroke-linecap="round"/>`,
  gemeos:()=>`<circle cx="22" cy="32" r="14" fill="#ffe3cc" stroke="${OL}" stroke-width="3"/><circle cx="42" cy="32" r="14" fill="#f7cfa6" stroke="${OL}" stroke-width="3"/><circle cx="18" cy="31" r="2" fill="${OL}"/><circle cx="26" cy="31" r="2" fill="${OL}"/><circle cx="38" cy="31" r="2" fill="${OL}"/><circle cx="46" cy="31" r="2" fill="${OL}"/><path d="M19 37 q3 3 6 0 M39 37 q3 3 6 0" stroke="${OL}" stroke-width="2" fill="none" stroke-linecap="round"/>`
};
function ICON(n,cls=''){return `<svg class="ic ${cls}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${(ICONES[n]||ICONES.estrela)()}</svg>`}

/* ============================================================
   CENÁRIOS DOS MUNDOS
   ============================================================ */
const MUNDOS=[
  {k:'arcoiris',nome:'Consultório Arco-íris',cor:'#ff8fb8',cor2:'#ffe3ef',escuro:false},
  {k:'bosque',nome:'Hospital do Bosque',cor:'#5fbf7f',cor2:'#e3f8e9',escuro:false},
  {k:'praia',nome:'Clínica da Praia',cor:'#3fb0e8',cor2:'#fff1d6',escuro:false},
  {k:'estrelas',nome:'Hospital das Estrelas',cor:'#8a6cf0',cor2:'#2f2466',escuro:true}
];
function nuvem(x,y,s=1,cor='#fff'){return `<g transform="translate(${x} ${y}) scale(${s})">${bolhas([[0,0,18],[22,-8,22],[46,0,18],[24,8,16]],cor,5)}</g>`}
function cenarioSVG(m){
  const u=uid('c');let o=`<svg class="cenario" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">`;
  if(m===0){
    o+=`<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd6ea"/><stop offset="1" stop-color="#fff3f8"/></linearGradient></defs><rect width="400" height="300" fill="url(#${u})"/>`;
    ['#ff8f8f','#ffc36b','#ffe680','#9fe3a6','#8fcfff','#c3a6ff'].forEach((c,i)=>{const r=170-i*14;o+=`<path d="M${200-r} 310 A${r} ${r} 0 0 1 ${200+r} 310" stroke="${c}" stroke-width="14" fill="none" opacity=".6"/>`});
    o+=nuvem(40,70,1)+nuvem(290,50,.9)+nuvem(170,120,.6);
    [[70,200],[330,180],[200,40],[120,30]].forEach(([x,y])=>o+=`<path d="M${x} ${y-8} l2.5 5.5 6 .8 -4.4 4.2 1 6 -5.1 -2.8 -5.1 2.8 1 -6 -4.4 -4.2 6 -.8z" fill="#fff" opacity=".8"/>`);
  }else if(m===1){
    o+=`<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6f4ff"/><stop offset="1" stop-color="#eefbe6"/></linearGradient></defs><rect width="400" height="300" fill="url(#${u})"/>`+nuvem(60,50,.8)+nuvem(280,70,.7);
    o+=`<path d="M0 220 Q100 170 200 210 T400 200 V300 H0Z" fill="#9fdc8f"/><path d="M0 250 Q120 210 240 245 T400 240 V300 H0Z" fill="#7fcb7a"/>`;
    [[40,190,1],[110,205,.8],[300,185,1.1],[360,210,.8]].forEach(([x,y,s])=>o+=`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="0" width="12" height="40" rx="4" fill="#a8713f" stroke="${OL}" stroke-width="3"/>${bolhas([[0,-14,24],[-18,2,16],[18,2,16]],'#5fbf7f',5)}<circle cx="-8" cy="-14" r="4" fill="#ff7a8a"/><circle cx="10" cy="-4" r="4" fill="#ff7a8a"/></g>`);
    [[180,262],[250,270]].forEach(([x,y])=>o+=`<g transform="translate(${x} ${y})"><rect x="-4" y="-2" width="8" height="12" rx="3" fill="#fff4e0" stroke="${OL}" stroke-width="2.5"/><path d="M-14 0 Q0 -20 14 0Z" fill="#ff6f7f" stroke="${OL}" stroke-width="2.5"/><circle cx="-5" cy="-6" r="2.5" fill="#fff"/><circle cx="5" cy="-8" r="2" fill="#fff"/></g>`);
  }else if(m===2){
    o+=`<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fe0ff"/><stop offset="1" stop-color="#e6f8ff"/></linearGradient></defs><rect width="400" height="300" fill="url(#${u})"/>`;
    o+=`<circle cx="320" cy="64" r="30" fill="#ffd24a" stroke="${OL}" stroke-width="3.5"/>`+nuvem(60,60,.8);
    o+=`<path d="M0 190 Q50 180 100 190 T200 190 T300 190 T400 190 V300 H0Z" fill="#3fb0e8"/><path d="M0 205 Q50 195 100 205 T200 205 T300 205 T400 205" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/>`;
    o+=`<path d="M0 240 Q200 215 400 238 V300 H0Z" fill="#ffe2a8"/>`;
    o+=`<g transform="translate(60 240)"><path d="M0 0 Q4 -50 -6 -90" stroke="#a8713f" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-6 -90 q-30 -6 -44 10 M-6 -90 q30 -10 42 6 M-6 -90 q-12 -26 -34 -26 M-6 -90 q14 -26 34 -22" stroke="#5fbf7f" stroke-width="12" fill="none" stroke-linecap="round"/></g>`;
    o+=`<g transform="translate(320 262)"><path d="M-14 0 a14 14 0 0 1 28 0z" fill="#ff8fb8" stroke="${OL}" stroke-width="3"/><path d="M-14 0 h28" stroke="${OL}" stroke-width="3"/></g><path d="M220 262 l10 -8 10 8 -10 8z" fill="#ffb35c" stroke="${OL}" stroke-width="2.5"/>`;
  }else{
    o+=`<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2468"/><stop offset="1" stop-color="#5a4ba8"/></linearGradient></defs><rect width="400" height="300" fill="url(#${u})"/>`;
    for(let i=0;i<40;i++){const x=(i*97)%400,y=(i*53)%220,r=1+(i%3);o+=`<circle class="brilha" style="animation-delay:${(i%7)*.3}s" cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`}
    o+=`<path d="M320 30 A34 34 0 1 0 352 84 A27 27 0 1 1 320 30Z" fill="#fff3b0" stroke="${OL}" stroke-width="3"/>`+nuvem(40,230,.9,'#7d6cc9')+nuvem(270,250,1,'#7d6cc9');
  }
  return o+`</svg>`;
}

/* prédio da clínica (tela inicial) */
function predioSVG(){
  let o=`<svg viewBox="0 0 320 230" xmlns="http://www.w3.org/2000/svg" class="predio">`;
  o+=`<ellipse cx="160" cy="220" rx="150" ry="10" fill="#3b1d3a" opacity=".12"/>`;
  o+=`<rect x="40" y="70" width="240" height="148" rx="14" fill="#fff" stroke="${OL}" stroke-width="4"/>`;
  o+=`<path d="M24 78 L160 10 L296 78Z" fill="#ff8fb8" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
  o+=`<circle cx="160" cy="54" r="22" fill="#fff" stroke="${OL}" stroke-width="4"/><path d="M160 66 c-14 -9 -14 -22 -5 -22 c3 0 5 3 5 5 c0 -2 2 -5 5 -5 c9 0 9 13 -5 22z" fill="#ff5a7a"/>`;
  [[64,92],[208,92],[64,150],[208,150]].forEach(([x,y],i)=>{o+=`<rect x="${x}" y="${y}" width="48" height="40" rx="8" fill="#bfe6ff" stroke="${OL}" stroke-width="3.5"/><path d="M${x+24} ${y} v40 M${x} ${y+20} h48" stroke="#fff" stroke-width="3"/>`;});
  o+=`<path d="M128 218 v-56 a32 32 0 0 1 64 0 v56z" fill="#6cc4ff" stroke="${OL}" stroke-width="4"/><path d="M160 166 v52" stroke="${OL}" stroke-width="3"/><circle cx="150" cy="194" r="3" fill="${OL}"/><circle cx="170" cy="194" r="3" fill="${OL}"/>`;
  o+=`<rect x="112" y="100" width="96" height="30" rx="15" fill="#ffd24a" stroke="${OL}" stroke-width="3.5"/><text x="160" y="121" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="17" fill="${OL}">CLÍNICA</text>`;
  [[22,210,'#ff8fb8'],[298,210,'#6cc4ff'],[12,196,'#ffd24a'],[308,196,'#7fd9a8']].forEach(([x,y,c])=>o+=`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<circle cy="-6" r="5.5" fill="${c}" stroke="${OL}" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle r="4" fill="#fff6c2" stroke="${OL}" stroke-width="1.6"/></g>`);
  return o+`</svg>`;
}
