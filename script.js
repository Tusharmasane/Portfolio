const skills = {
  'Programming & Scripting':'Python, C, C++, Bash, Shell Scripting',
  'HPC & Parallel Computing':'Slurm, MPI, OpenMPI, OpenMP, Pthreads, Nextflow, Apptainer, CUDA (familiar)',
  'Operating Systems':'Linux, Ubuntu, Enterprise Linux, Linux CLI, System Administration, SSH, Cgroups, Patch Management',
  'AI & Machine Learning':'Machine Learning, Anomaly Detection (Isolation Forest), Deep Learning, CNN, LSTM, NumPy, Pandas, Scikit-learn, OpenVINO',
  'Cloud & DevOps':'AWS EC2, Docker, Kubernetes, OpenStack, Ansible, Tailscale, GitHub Actions',
  'Monitoring & Observability':'Prometheus, Node Exporter, Grafana, Grafana Loki, Promtail, System Performance Monitoring, Log Analysis',
  'Networking & Storage':'TCP/IP, LAN/WAN Troubleshooting, WireGuard, Tailscale, NFS, MUNGE, SSH',
  'Databases':'PostgreSQL, TimescaleDB, MySQL, SQL',
  'Development Tools':'Git, GitHub, GitHub Actions, Linux Terminal, VS Code'
};
for (const [title,list] of Object.entries(skills)){
  const card=document.createElement('article');
  card.innerHTML='<h3>'+title+'</h3><div class="tags flex flex-wrap">'+list.split(', ').map(skill=>'<span>'+skill+'</span>').join('')+'</div>';
  document.querySelector('#skillsGrid').append(card);
}
const nav=document.querySelector('nav');
const filters = document.querySelectorAll('[data-filter]');
const gallery = document.querySelectorAll('a.project');
function filterProjects(category){
  let count=0;
  for(const button of filters)button.setAttribute('aria-pressed',String(button.dataset.filter===category));
  for(const card of gallery){
    card.hidden=category!=='all' && !card.dataset.category.split(' ').includes(category);
    if(!card.hidden)count++;
  }
  document.querySelector('#results').textContent=count+' projects shown';
}
for(const button of filters)button.onclick=()=>filterProjects(button.dataset.filter);
const sections=[...document.querySelectorAll('section')];
function trackSection(){
  const active=window.scrollY+innerHeight>=document.body.scrollHeight-2 ? sections.at(-1) :
    sections.filter(section=>section.getBoundingClientRect().top<=120).pop();
  for(const link of nav.children) link.classList.toggle('current',link.hash==='#'+active?.id);
}
window.addEventListener('scroll',trackSection,{passive:true});
trackSection();

// This terminal only reads portfolio content. No shell or network access.
const input=document.querySelector('#cmd'), log=document.querySelector('#log');
const commands=['help','whoami','about','projects','skills','experience','contact','github','clear'];
const historyItems=[];
let cursor=0;
function printLine(message,source){
  const line=document.createElement(source?'a':'div');
  line.textContent=message;
  if(source){
    line.href=source.href;
    if(source.target){line.target='_blank';line.rel='noopener noreferrer'}
  }
  log.append(line);
}
function runCommand(raw){
  const cmd=raw.trim().toLowerCase();
  if(!cmd)return;
  historyItems.push(cmd);
  cursor=historyItems.length;
  input.value='';
  if(cmd==='clear'){log.replaceChildren();return}
  const start=log.lastElementChild ? log.lastElementChild.offsetTop+log.lastElementChild.offsetHeight : 0;
  printLine('~ $ '+cmd);
  switch(cmd){
    case 'help': printLine(commands.join(' · ')+'\nUse ↑ and ↓ for command history.'); break;
    case 'whoami': case 'about': case './whoami.sh':
      printLine('Tushar Masane · Pune, Maharashtra, India');
      printLine(document.querySelector('.intro p').textContent);break;
    case 'ls': case 'projects': case 'ls projects':
      document.querySelectorAll('a.project').forEach(card=>{
        const title=card.querySelector('h3').textContent;
        if(card.href.includes('YOUR_USERNAME')) printLine(title+' (repo pending)');
        else printLine(title+' ↗',card);
      });break;
    case 'skills': case 'module avail':
      for(const [group,list] of Object.entries(skills))printLine(group+' — '+list);
      break;
    case 'experience':
      document.querySelectorAll('.history .entry').forEach(entry=>printLine(entry.querySelector('strong').textContent));
      break;
    case 'github': printLine('github.com/Tusharmasane ↗',document.querySelector('.actions a[target]'));break;
    case 'contact':
      printLine('Pune, Maharashtra, India');
      document.querySelectorAll('.links a').forEach(link=>printLine(link.textContent,link));break;
    default: printLine('Unknown command. Type help to list commands.');
  }
  log.scrollTop=start;
}
document.querySelector('#prompt').onsubmit=event=>{
  event.preventDefault();runCommand(input.value);input.focus({preventScroll:true});
};
document.querySelectorAll('.shortcuts button,#clear').forEach(button=>{
  button.onclick=()=>runCommand(button.textContent);
});
input.onkeydown=event=>{
  if(!['ArrowUp','ArrowDown'].includes(event.key))return;
  event.preventDefault();
  cursor=Math.max(0,Math.min(historyItems.length,cursor+(event.key==='ArrowUp'?-1:1)));
  input.value=historyItems[cursor]||'';
};
if('IntersectionObserver' in window){
  const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      entry.target.classList.add('appeared');
      reveal.unobserve(entry.target);
    }
  });
  document.querySelectorAll('section h2,article,.project,.history').forEach(el=>reveal.observe(el));
}

// Plot a layered point surface at the display's native resolution.
const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d');
function surface(){
  const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2);
  canvas.width=w*d;canvas.height=h*d;ctx.scale(d,d);
  const fade=ctx.createLinearGradient(0,0,w,0);
  fade.addColorStop(0,'transparent');fade.addColorStop(.25,'#219fcd');
  fade.addColorStop(.59,'#5affdc');fade.addColorStop(1,'#18bdda');
  ctx.fillStyle=fade;
  for(let row=0;row<96;row++){
    const t=row/95;
    for(let i=0;i<158;i++){
      const x=i/157;
      const peak=Math.exp(-Math.pow((x-.62-.18*t)/.205,2));
      const y=.52+.26*t-.32*peak+.115*Math.sin(8*x-4*t)+.084*Math.sin(13*x+4*t);
      ctx.globalAlpha=(.42+.54*Math.pow(Math.cos(t*5),2))*(1-.5*t);
      ctx.beginPath();ctx.arc(w*x,h*y,Math.max(.58,w/720)*(.85+.58*t),0,Math.PI*2);ctx.fill();
    }
  }
  ctx.globalAlpha=.42;
  for(let i=0;i<160;i++){
    const x=(i*.618034)%1,y=(i*i*.3177)%1;
    ctx.fillRect(x*w,(.1+.8*y)*h,1.6,1.6);
  }
}
new ResizeObserver(surface).observe(canvas);
