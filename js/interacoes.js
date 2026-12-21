const objetos = {
  painel: {
    foco: [15, 35, 2.4],
    titulo: 'Painel de governança, riscos e conformidade',
    texto: 'O painel reúne os temas que orientam o trabalho: governança corporativa, gestão de riscos, LGPD, prevenção à fraude, investigação digital e due diligence.',
    nota: 'Repositórios e ferramentas de apoio em auditoria, análise documental e governança.',
    links: [
      { url: 'https://github.com/GRC-AUDIT/ARQUIVOS_REPETIDOS', rotulo: 'Arquivos repetidos' },
      { url: 'https://github.com/GRC-AUDIT/ANALISE-PDF-METADADOS', rotulo: 'Análise de PDF e metadados' },
      { url: 'https://github.com/GRC-AUDIT/GOVERNANCA_POLITICAS', rotulo: 'Governança e políticas' }
    ]
  },
  monitores: {
    foco: [49, 55, 2.6],
    titulo: 'Currículo',
    texto: 'Advogado, com formação em Ciência de Dados (UFSM) e Licenciatura em Computação e Robótica (UFRGS). O currículo completo, com formação, experiência e projetos, está no site pessoal.',
    nota: 'Direito e tecnologia trabalhando juntos.',
    link: { url: 'https://emiliodefreitas.com.br/', rotulo: 'Ver currículo completo' }
  },
  justica: {
    foco: [86, 57, 3],
    titulo: 'A esfera armilar',
    texto: 'Antigo instrumento de astronomia, a esfera armilar representa orientação e visão de conjunto. Ela representa uma atuação orientada por método, ética e responsabilidade.',
    nota: 'Este ponto apresenta os valores que orientam a atuação profissional.'
  },
  livros: {
    foco: [66.3, 80.2, 3.2],
    titulo: 'Livros e estudos',
    texto: 'A pilha traz Direito Digital, Compliance e ESG, Inteligência Artificial, Gestão de Riscos e Ciência de Dados: áreas que se cruzam no dia a dia.',
    nota: 'Cada livro poderá abrir uma ficha com capa, autor, resumo e links.'
  },
  horizonte: {
    foco: [76, 31, 2],
    titulo: 'O horizonte',
    texto: 'Pela janela, o mar, o pôr do sol, planetas e até uma nave: um lembrete de que boas decisões também pedem visão de longo prazo.',
    nota: 'Um espaço para curiosidades, ideias e temas de futuro.'
  }
};

const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const modalNote = document.getElementById('modalNote');
const panelRepoLinks = document.getElementById('panelRepoLinks');
const closeModal = document.getElementById('closeModal');
const roomImage = document.getElementById('roomImage');
const viewport = document.getElementById('roomViewport');
const toast = document.getElementById('toast');
let zoom = 1;
let toastTimer;

function abrirObjeto(id) {
  const item = objetos[id];
  if (!item) return;
  modalTitle.textContent = item.titulo;
  modalText.textContent = item.texto;
  modalNote.textContent = item.nota;
  const [fx, fy, fz] = item.foco;
  const det = document.getElementById('detailImage');
  det.style.transformOrigin = `${fx}% ${fy}%`;
  det.style.transform = `scale(${fz})`;
  const elLink = document.getElementById('modalLink');
  if (item.link) {
    elLink.href = item.link.url;
    elLink.textContent = item.link.rotulo + ' ↗';
    elLink.hidden = false;
  } else {
    elLink.hidden = true;
  }

  // Links extras exclusivos do painel de governança.
  panelRepoLinks.replaceChildren();
  if (item.links && item.links.length) {
    item.links.forEach(repo => {
      const a = document.createElement('a');
      a.href = repo.url;
      a.textContent = repo.rotulo + ' ↗';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'panel-repo-link';
      panelRepoLinks.appendChild(a);
    });
    panelRepoLinks.hidden = false;
  } else {
    panelRepoLinks.hidden = true;
  }
  modal.hidden = false;
  closeModal.focus();
}
function fecharObjeto() {
  modal.hidden = true;
}
let zoomAtual = 1;
function atualizarZoom() {
  zoom = Math.min(2.5, Math.max(1, zoom));
  const cx = (viewport.scrollLeft + viewport.clientWidth / 2) / zoomAtual;
  const cy = (viewport.scrollTop + viewport.clientHeight / 2) / zoomAtual;
  roomImage.style.transform = `scale(${zoom})`;
  viewport.scrollLeft = cx * zoom - viewport.clientWidth / 2;
  viewport.scrollTop = cy * zoom - viewport.clientHeight / 2;
  zoomAtual = zoom;
}
function centralizar() {
  viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
  viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
}
window.addEventListener('load', centralizar);
window.addEventListener('resize', () => { if (zoom === 1) centralizar(); });
function mostrarAviso(mensagem) {
  toast.textContent = mensagem;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

document.querySelectorAll('.hotspot').forEach(botao => {
  botao.addEventListener('click', () => abrirObjeto(botao.dataset.object));
});
closeModal.addEventListener('click', fecharObjeto);
modal.addEventListener('click', event => { if (event.target === modal) fecharObjeto(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') fecharObjeto(); });
document.getElementById('zoomIn').addEventListener('click', () => { zoom += .1; atualizarZoom(); });
document.getElementById('zoomOut').addEventListener('click', () => { zoom -= .1; atualizarZoom(); });
document.getElementById('resetZoom').addEventListener('click', () => { zoom = 1; atualizarZoom(); });
document.getElementById('fullscreen').addEventListener('click', async () => {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    else await document.exitFullscreen();
  } catch { mostrarAviso('A tela cheia não está disponível neste navegador.'); }
});
document.querySelectorAll('.upcoming').forEach(botao => {
  botao.addEventListener('click', () => mostrarAviso(`${botao.dataset.room}: ambiente em construção.`));
});


// Movimento discreto restrito à água do mar. A fotografia e os demais objetos ficam estáticos.
(() => {
  const canvas = document.getElementById('oceanMotion');
  const photo = document.getElementById('mainPhoto');
  const host = document.getElementById('roomImage');
  if (!canvas || !photo || !host) return;
  const ctx = canvas.getContext('2d');
  const W = 1360, H = 768;
  let width = 0, height = 0, dpr = 1, raf = 0;
  // Polígonos desenhados dentro das áreas envidraçadas onde a água aparece,
  // evitando costa, molduras, móveis e objetos do escritório.
  const seaAreas = [
    [[1110,278],[1344,268],[1344,558],[1270,554],[1205,540],[1150,516],[1110,488]],
  ];
  const waves = Array.from({length:42}, (_,i) => ({
    x: 880 + Math.random()*455,
    y: 385 + Math.random()*155,
    len: 8 + Math.random()*38,
    speed: .12 + Math.random()*.34,
    phase: Math.random()*Math.PI*2,
    alpha: .10 + Math.random()*.22,
    width: .6 + Math.random()*.9
  }));
  function resize(){
    const r=host.getBoundingClientRect(); dpr=Math.min(window.devicePixelRatio||1,2);
    width=r.width; height=r.height; canvas.width=Math.round(width*dpr); canvas.height=Math.round(height*dpr);
  }
  function inside(poly,x,y){
    let c=false; for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const a=poly[i],b=poly[j]; if(((a[1]>y)!==(b[1]>y))&&(x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])) c=!c;
    } return c;
  }
  let last=0;
  function draw(t){
    if(!width||!height){resize();}
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,canvas.width,canvas.height);
    const scale=Math.max(width/W,height/H), ox=(width-W*scale)/2, oy=(height-H*scale)/2;
    ctx.setTransform(dpr*scale,0,0,dpr*scale,dpr*ox,dpr*oy);
    ctx.save();
    seaAreas.forEach(poly=>{ctx.beginPath();poly.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();});
    ctx.clip();
    // Reflexos horizontais muito suaves, que deslizam lentamente como ondulações.
    waves.forEach((w,i)=>{
      const x=((w.x + t*w.speed*.035 - 880) % 465)+880;
      const y=w.y + Math.sin(t*.00045+w.phase)*2.2;
      if(!seaAreas.some(poly=>inside(poly,x,y))) return;
      ctx.beginPath(); ctx.moveTo(x,y);
      ctx.quadraticCurveTo(x+w.len*.45,y+Math.sin(t*.001+w.phase)*1.8,x+w.len,y+Math.sin(t*.0007+w.phase)*1.1);
      ctx.strokeStyle=`rgba(194,231,255,${w.alpha*(.72+.28*Math.sin(t*.001+w.phase))})`;
      ctx.lineWidth=w.width; ctx.lineCap='round'; ctx.stroke();
    });
    // Pequenos pontos de espuma/reflexo percorrem somente a superfície da água.
    for(let i=0;i<12;i++){
      const x=930+((i*37+t*.012)%405), y=430+(i*19%105)+Math.sin(t*.0008+i)*2;
      if(!seaAreas.some(poly=>inside(poly,x,y))) continue;
      ctx.fillStyle=`rgba(226,244,255,${.12+.10*Math.sin(t*.001+i)})`; ctx.fillRect(x,y,2.5,1);
    }
    ctx.restore();
    raf=requestAnimationFrame(draw);
  }
  const observer=new ResizeObserver(resize); observer.observe(host);
  photo.addEventListener('load',resize); window.addEventListener('resize',resize,{passive:true});
  resize(); raf=requestAnimationFrame(draw);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);}else{raf=requestAnimationFrame(draw);}});
})();
