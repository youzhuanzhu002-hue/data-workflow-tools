
const LEVELS=[
  {
    "name": "First shift",
    "w": 6,
    "h": 5,
    "map": [
      ".....a",
      ".#X...",
      "A..#~.",
      "..~#..",
      "......"
    ],
    "budget": 8,
    "par": 7
  },
  {
    "name": "Crosswind",
    "w": 7,
    "h": 5,
    "map": [
      "....~.a",
      "..X#.#.",
      "A.....b",
      "..~#...",
      "B...Y.."
    ],
    "budget": 18,
    "par": 17
  },
  {
    "name": "Heat toll",
    "w": 7,
    "h": 6,
    "map": [
      "A.~....",
      ".~.X...",
      "..##..a",
      "...#..b",
      "...Y..~",
      "B....~."
    ],
    "budget": 17,
    "par": 17
  },
  {
    "name": "Split decision",
    "w": 8,
    "h": 6,
    "map": [
      ".~.#~...",
      "A......a",
      "....X#..",
      "...#..~b",
      "....Y...",
      "B......."
    ],
    "budget": 20,
    "par": 19
  },
  {
    "name": "Night contract",
    "w": 8,
    "h": 7,
    "map": [
      "A...~#..",
      ".~..X...",
      "..##..~a",
      "........",
      "...Y.##.",
      ".......b",
      "B......~"
    ],
    "budget": 20,
    "par": 20
  }
];
const ROUTES=[['A','X','a'],['B','Y','b']];
function tiles(l){return l.map.join('')}
function initial(l){const s=tiles(l);return ROUTES.filter(r=>s.includes(r[0])).map(r=>[s.indexOf(r[0])]);}
function energy(l,paths){const s=tiles(l);return paths.reduce((n,p)=>n+p.slice(1).reduce((a,i)=>a+(s[i]==='~'?2:1),0),0)}
function complete(l,path,k){const s=tiles(l),r=ROUTES[k];return s[path.at(-1)]===r[2]&&path.some(i=>s[i]===r[1])}
function step(l,paths,k,i){const s=tiles(l),p=paths[k],r=ROUTES[k];if(!p||!Number.isInteger(i)||i<0||i>=s.length)return 'Invalid cell';if(p.length>1&&i===p.at(-2)){p.pop();return ''}if(complete(l,p,k))return 'Route delivered. Undo to change.';const last=p.at(-1);if(Math.abs(i%l.w-last%l.w)+Math.abs(Math.floor(i/l.w)-Math.floor(last/l.w))!==1)return 'Choose an adjacent cell.';if(s[i]==='#'||(s[i]!=='.'&&s[i]!=='~'&&s[i]!==r[1]&&s[i]!==r[2]))return 'Blocked tile or other contract.';if(paths.some(q=>q.includes(i)))return 'Routes cannot cross or loop.';if(s[i]===r[2]&&!p.some(j=>s[j]===r[1]))return 'Visit the processor first.';if(energy(l,paths)+(s[i]==='~'?2:1)>l.budget)return 'Power budget exceeded. Undo or reroute.';p.push(i);return ''}
function won(l,paths){return paths.every((p,k)=>complete(l,p,k))&&energy(l,paths)<=l.budget}
if(typeof module!=='undefined')module.exports={LEVELS,initial,energy,step,complete,won};
if(typeof document!=='undefined'){
let level=0,paths=initial(LEVELS[0]),active=0,busy=false,passed=false,solved=new Set();const $=id=>document.getElementById(id);const tell=t=>$('message').textContent=t;
function render(){const l=LEVELS[level],s=tiles(l);$('name').textContent=`Shift ${level+1} · ${l.name}`;$('budget').textContent=`${energy(l,paths)} / ${l.budget}`;$('contracts').textContent=paths.map((p,k)=>`${'AB'[k]}: ${complete(l,p,k)?'Ready ✓':'Unfinished'}`).join(' · ');$('progress').textContent=`Shifts shipped: ${solved.size}/${LEVELS.length}`;$('a').className=active===0?'active':'';$('b').className=active===1?'active':'';$('b').disabled=busy||paths.length<2;$('a').disabled=busy;$('undo').disabled=busy||paths[active].length===1;$('clear').disabled=busy||paths[active].length===1;$('test').disabled=busy;$('reset').disabled=busy;$('next').disabled=busy||!passed||level===LEVELS.length-1;$('board').style.gridTemplateColumns=`repeat(${l.w},minmax(0,1fr))`;$('board').replaceChildren();for(let i=0;i<s.length;i++){const ch=s[i],b=document.createElement('button');b.className='cell';b.dataset.i=i;b.setAttribute('aria-label',`row ${Math.floor(i/l.w)+1}, column ${i%l.w+1}, ${ch}`);let k=paths.findIndex(p=>p.includes(i));if(k<0)k=ROUTES.findIndex(r=>r.includes(ch));if(k>=0)b.classList.add(k?'b':'a');if(ch==='#')b.classList.add('wall');if(ch==='~')b.classList.add('heat');if('ABXYab'.includes(ch))b.classList.add('endpoint');if(i===paths[active].at(-1))b.classList.add('head');b.textContent=ch==='#'?'■':ch==='.'?'·':ch==='~'?'≈':ch;if(paths.some(p=>p.includes(i))&&'.~'.includes(ch))b.textContent='●';if(ch==='~'){const sm=document.createElement('small');sm.textContent='2';b.append(sm)}b.disabled=busy;b.onclick=()=>{let msg=step(l,paths,active,i);if(!msg)passed=false;tell(msg||'Line updated.');render();$('board').querySelector(`[data-i="${i}"]`)?.focus()};$('board').append(b)}$('levels').replaceChildren();LEVELS.forEach((_,i)=>{let b=document.createElement('button');b.textContent=(solved.has(i)?'✓ ':'')+(i+1);b.className=i===level?'active':'';b.disabled=busy;b.onclick=()=>load(i);$('levels').append(b)})}
function load(i){level=i;paths=initial(LEVELS[level]);active=0;passed=false;tell('Build the first route.');render()}
$('a').onclick=()=>{active=0;render()};$('b').onclick=()=>{active=1;render()};$('undo').onclick=()=>{paths[active].pop();passed=false;tell('Last tile removed.');render()};$('clear').onclick=()=>{paths[active]=paths[active].slice(0,1);passed=false;tell('Route cleared.');render()};$('reset').onclick=()=>load(level);$('next').onclick=()=>load(level+1);$('test').onclick=async()=>{const l=LEVELS[level];if(!won(l,paths)){tell('Incomplete shipment: finish all contracts first.');return}busy=true;render();for(let j=0;j<Math.max(...paths.map(p=>p.length));j++){document.querySelectorAll('.pulse').forEach(c=>c.classList.remove('pulse'));paths.forEach(p=>{if(p[j]!==undefined)$('board').children[p[j]].classList.add('pulse')});await new Promise(r=>setTimeout(r,90))}busy=false;passed=true;solved.add(level);tell(`Shipment accepted! Energy ${energy(l,paths)}/${l.budget}. ${solved.size===LEVELS.length?'All shifts complete!':'Next shift available.'}`);render()};load(0)}
