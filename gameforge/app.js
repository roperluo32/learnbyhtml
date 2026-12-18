const $ = s => document.querySelector(s)
const main = $('main')
const base = 'https://github.com/AlterLab-IEU/AlterLab_GameForge/blob/7e42ca54b50f9a03a3fd78e1f55b370e67796e02/'
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const find = id => guide.find(s => s.id === id)
const groups = [...new Set(guide.map(s => s.group))]
let filter = '全部', query = '', saved = new Set()
function save(key,value) {
  try {localStorage.setItem('forge.'+key,value)} catch {}
}
try {
  saved = new Set(JSON.parse(localStorage.getItem('forge.saved') || '[]'))
  document.body.classList.toggle('light', localStorage.getItem('forge.theme') === 'light')
} catch {}
function theme() { $('#theme').textContent = document.body.classList.contains('light')?'☾':'☀' }
theme()
$('#theme').onclick = () => {
  save('theme',document.body.classList.toggle('light')?'light':'dark')
  theme()
}
function star(id){
  return `<button data-star="${id}" class="star ${saved.has(id)?'saved':''}" aria-label="收藏${find(id).title}" aria-pressed="${saved.has(id)}">${saved.has(id)?'★':'☆'}</button>`
}
function cards(){
  const words = query.trim().toLowerCase().split(/\s+/)
  const result = guide.filter(s => (filter==='全部'||filter===s.group||(filter==='收藏'&&saved.has(s.id))) &&
    words.every(w => Object.values(s).join(' ').toLowerCase().includes(w)))
  $('#count').textContent = result.length+' / 41'
  $('#cards').innerHTML = result.map(s => `<div class="card" data-type="${s.group}">
    <a href="#${s.id}"><small>${s.group}</small><h3>${s.title}</h3><p>${s.when}</p>
    <span class="row between id">game-${s.id}<span>→</span></span></a>${star(s.id)}</div>`).join('') ||
    '<p class="muted">这里还没有匹配的技能。<button data-reset>查看全部</button></p>'
  document.querySelectorAll('[data-group]').forEach(b=>b.classList.toggle('on',filter===b.dataset.group))
}
function home(){
  main.innerHTML = `<section class="hero">
  <svg viewBox="0 0 400 260" fill="none" aria-hidden="true">
  <defs><linearGradient id="beam"><stop stop-color="#fff1bd"/><stop offset="1" stop-color="#ffe6aa" stop-opacity="0"/></linearGradient></defs>
  <circle cx="239" cy="132" r="106" stroke="#635899" stroke-dasharray="4 7"/>
  <circle cx="239" cy="132" r="83" fill="#53498b"/>
  <path fill="url(#beam)" d="M254 38L400 12V115L254 57Z"/>
  <path fill="#171937" d="M34 216L129 177L165 183L213 152L275 178L363 216Z"/>
  <path d="M210 180L224 65H252L267 180Z" fill="#e3dfff"/>
  <path d="M225 66L253 66L256 94L219 113L222 88L253 71M216 141L259 119L262 143L212 167Z" fill="#9582ed"/>
  <path d="M240 66H253L267 180H244Z" fill="#3b335e" opacity=".55"/>
  <path fill="#151632" d="M210 64H266V72H210ZM215 35L238 16L261 35Z"/>
  <path fill="#ffe8ab" stroke="#232140" stroke-width="4" d="M222 36H254V63H222Z"/>
  <path d="M0 39L206 8V142L0 58Z" fill="url(#beam)" transform="translate(222 0) scale(-1 1)" opacity=".6"/>
  <path d="M50 218H361M96 232H190M212 232H324M151 246H242" stroke="#8bd8d7" stroke-width="4" stroke-linecap="round"/>
  <path d="M59 165H113L100 179H70Z" fill="#90e5d6"/><path d="M88 159V118L62 159Z" fill="#efebff"/>
  <path stroke="#ffefca" stroke-width="3" d="M117 54h16m-8-8v16M333 137h12m-6-6v12"/></svg>
  <small>ALTERLAB　/　GAMEFORGE</small>
  <h1>GameForge 技能手册</h1>
  <p>从第一束灯光到《雾港》上线，跟着一个灯塔游戏学用 25 个工作流、11 个团队角色和 5 个引擎专项。</p>
  <a class="btn primary" href="#pick">帮我选技能 →</a>　<a href="#setup">安装与使用 ↗</a></section>
  <div class="bar"><input type="search" aria-label="搜索技能" placeholder="搜索技能、命令或任务，如「试玩」或 Unity">
  ${['全部',...groups,'收藏'].map(g=>`<button data-group="${g}">${g}</button>`).join('')}</div>
  <div class="row between"><h2>技能目录</h2><span id="count" class="muted"></span></div><section class="grid" id="cards"></section>`
  $('.bar input').value=query
  $('.bar input').oninput=e=>{query=e.target.value;cards()}
  cards()
}
function sample(content) {
  return `<div><button data-copy>复制</button><pre class="wrap">${esc(content)}</pre></div>`
}
function setup(){
  main.innerHTML=`<article><small>GET STARTED</small><h1>在 Claude Code 中使用</h1>
  <p>这本手册可以离线阅读。要运行技能，在 Claude Code 会话里按顺序输入下面两行命令，每次一行。</p>
  ${sample('/plugin marketplace add AlterLab-IEU/AlterLab_GameForge\n/plugin install gameforge@alterlab-gameforge')}
  <h2>先试一次导航</h2><p>在目标项目里运行下面的示例。把项目现状换成自己的情况，再按推荐选择下一步。</p>
  ${sample('/gameforge:game-help 我只有一个灯塔游戏的想法，周末想让朋友试玩，先做什么？')}
  <p>工作流按任务组织，团队角色提供专业判断，引擎专项处理具体实现。示例中的路径、日期和参数都可以替换。部分技能会写文件或调用工具，运行前请检查项目状态及权限。</p>
  <h2>收录范围</h2><p>来自 <a href="${base}README.md">AlterLab GameForge · 7e42ca54</a>。41 份 SKILL.md 均提供正文中文译本，141 份独立参考文档保留英文。中文导读和《雾港》示例由本站编写。中文原文为机器辅助翻译，技术细节可对照英文原文，配置字段请查看源码。</p>
  <p>Copyright © 2026 Cem Ipek, AlterLab Creative Technologies Laboratory · <a href="LICENSE">MIT</a>。本页用 <a href="MARKED-LICENSE.txt">Marked</a> 排版。收藏和主题仅保存在当前浏览器。</p><a href="#pick">按项目阶段选技能 →</a></article>`
}
function pick(){
  main.innerHTML=`<small>WORKFLOWS　/　雾港实战</small><h1>你现在想做什么？</h1>
  <p class="muted">选一个接近当前状况的任务，从左到右打开技能。每一步都可以复制示例，再把上一步的结果补进去。</p>
  ${routes.map(([name,list,note],i)=>`<section class="box"><small>0${i+1}</small><h2>${name}</h2>${note}
  <div class="flow">${list.split(' ').map(id=>`<a href="#${id}">${find(id).title}</a>`).join(' → ')}</div></section>`).join('')}
  <a class="back" href="#help">还是不确定？从技能导航开始 →</a>`
}
const renderer = new marked.Renderer()
renderer.html = ({text})=>esc(text)
renderer.image = ({text})=>esc(text)
renderer.link = ({text,href})=>/^https?:\/\//i.test(href)?`<a href="${esc(href)}">${esc(text)}</a>`:esc(text)
function reader(s,mode,ref){
  const files = Object.keys(sources[s.id])
  const path = files.find(f=>f.split('/').pop()===ref)||s.path
  const raw = sources[s.id][path]
  const suffix = path===s.path?'':'/'+path.split('/').pop()
  if(suffix && mode==='zh') mode='doc'
  const language = mode==='guide'?'':'/'+mode
  const link = m=>'#'+s.id+'/'+m+suffix
  const next = find(s.next)
  main.innerHTML=`<div class="layout">
  <aside class="library" aria-label="技能目录">
    <div class="filter"><strong>技能目录</strong><input type="search" aria-label="筛选技能" placeholder="筛选技能…"></div>
    ${groups.map(g=>`<details ${s.group===g?'open':''}><summary>${g}</summary>
      ${guide.filter(t=>t.group===g).map(t=>`<a data-id="${t.id}" ${s===t?'aria-current="page"':''} href="#${t.id}${language}">${t.title}</a>`).join('')}</details>`).join('')}
    <p hidden>没有匹配的技能</p>
  </aside>
  <article>
  <div class="crumbs"><a href="#home">技能目录</a> / <span>${s.group}</span> / <span class="id">game-${s.id}</span></div>
  <select class="switch" aria-label="切换技能">${groups.map(g=>`<optgroup label="${g}">${guide.filter(t=>t.group===g).map(t=>`<option value="#${t.id}${language}" ${s===t?'selected':''}>${t.title}</option>`).join('')}</optgroup>`).join('')}</select>
  <h1>${s.title}</h1>
  <p class="muted">${s.when}</p>
  ${suffix?`<p>参考文档　${path.split('/').pop()}</p>`:''}
  <div class="row tools"><label>${star(s.id)}收藏</label>
  <button data-focus aria-pressed="false"><svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" fill="none" stroke-width="1.5"><path d="M2 6V2H6M10 2H14V6M14 10V14H10M6 14H2V10"/></svg><span>专注</span></button>
  <a href="${base+path}">GitHub ↗</a></div>
  <div class="tabs"><a class="btn ${mode==='guide'?'on':''}" href="#${s.id}">中文导读</a>
  ${suffix?'':`<a class="btn ${mode==='zh'?'on':''}" href="${link('zh')}">中文原文</a>`}
  <a class="btn ${mode==='doc'?'on':''}" href="${link('doc')}">英文原文</a>
  <a class="btn ${mode==='raw'?'on':''}" href="${link('raw')}">源码</a>
  </div>
  <div id="content"></div>
  ${files.length>1?`<details><summary>参考文档 · ${files.length-1} 篇</summary>${files.slice(1).map(f=>`<a href="#${s.id}/doc/${f.split('/').pop()}">${f.split('/').pop()}</a>`).join('')}</details>`:''}
  <div class="row between"><button data-top>回到顶部 ↑</button><a href="#${next.id}${language}">接着读 · ${next.title} →</a></div></article>
  <aside class="outline" aria-label="本页目录"><strong>本页目录</strong><div></div>
  <strong>接着读</strong><a href="#${next.id}${language}">${next.title} →</a><a href="#pick">推荐工作流 ↗</a></aside></div>`
  $('.switch').onchange=e=>{location.hash=e.target.value}
  const side=$('.library')
  const current=side.querySelector('[aria-current]')
  side.scrollTop=current.offsetTop-side.clientHeight/2
  side.querySelector('input').oninput=e=>{
    const term=e.target.value.trim().toLowerCase()
    for(const group of side.querySelectorAll('details')){
      for(const a of group.querySelectorAll('a')){
        const item=find(a.dataset.id)
        a.hidden=![item.title,item.command,item.when].join(' ').toLowerCase().includes(term)
      }
      group.hidden=!group.querySelector('a:not([hidden])')
      group.open=!!term||group.contains(current)
    }
    side.querySelector('p').hidden=!!side.querySelector('details:not([hidden])')
    side.scrollTop=0
  }
  if(mode==='raw') $('#content').innerHTML=sample(raw)
  else if(mode==='doc'||mode==='zh'){
    const zh = mode==='zh'
    const body = zh ? translations[s.id] : raw.replace(/^---\n[\s\S]*?\n---\n/,'')
    $('#content').innerHTML=(zh?'<p class="muted">SKILL.md 正文译本 · 机器辅助翻译，命令与代码保留原样。</p>':'')+
      `<section class="doc" lang="${zh?'zh-CN':'en'}">`+marked.parse(body,{renderer})+'</section>'
    if(!suffix) $('.doc > h1:first-child')?.remove()
  }else{
    $('#content').innerHTML=`<h2>怎么做，如何验收</h2><p>${s.how}</p>
    <h2>《雾港》实战</h2><p>在 <a href="#setup">安装 GameForge</a> 后，把下面的命令粘贴到 Claude Code。</p>
    ${sample(s.command+' '+s.example)}
    <p class="muted">上游参数提示　<code>${esc(raw.match(/^argument-hint: (.+)$/m)?.[1]||'')}</code></p>
    ${raw.includes('disable-model-invocation: true')?'<p>此技能需要手动调用。</p>':''}`
  }
  buildOutline()
}
let updateOutline
function buildOutline(){
  const heads=[...document.querySelectorAll('#content h1,#content h2,#content h3')]
  const toc=$('.outline div')
  if(!heads.length){toc.previousElementSibling.hidden=true;return}
  const select=document.createElement('select')
  select.className='jump'
  select.setAttribute('aria-label','章节跳转')
  select.add(new Option('跳转到章节…',''))
  const buttons=heads.map((h,i)=>{
    select.add(new Option(h.textContent,i))
    const button=document.createElement('button')
    button.textContent=h.textContent
    button.onclick=()=>h.scrollIntoView()
    toc.append(button)
    return button
  })
  select.onchange=()=>{heads[select.value]?.scrollIntoView();select.value=''}
  $('#content').prepend(select)
  let active=-1
  updateOutline=()=>{
    const i=Math.max(0,heads.findLastIndex(h=>h.getBoundingClientRect().top<=105))
    if(active===i)return
    buttons[active]?.removeAttribute('aria-current')
    const button=buttons[i]
    button.setAttribute('aria-current','location')
    const side=toc.parentElement
    if(button.offsetTop<side.scrollTop||button.offsetTop+button.offsetHeight>side.scrollTop+side.clientHeight)
      side.scrollTop=button.offsetTop-side.clientHeight/2
    active=i
  }
  updateOutline()
}
window.addEventListener('scroll',()=>updateOutline?.(),{passive:true})
function focusReader(enable){
  document.body.classList.toggle('focus',enable)
  $('[data-focus]').setAttribute('aria-pressed',enable)
  $('[data-focus] span').textContent=enable?'退出专注':'专注'
}
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&document.body.classList.contains('focus'))focusReader(false)
})
main.onclick=async e=>{
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset
  if('top' in d)window.scrollTo(0,0)
  if('focus' in d)focusReader(!document.body.classList.contains('focus'))
  if(d.group){filter=d.group;cards()}
  if('reset' in d){filter='全部';query='';home()}
  if(d.star){
    if(saved.has(d.star))saved.delete(d.star)
    else saved.add(d.star)
    save('saved',JSON.stringify([...saved]))
    if($('#cards'))cards()
    else b.outerHTML=star(d.star)
  }
  if('copy' in d){
    const pre=b.nextElementSibling
    try{await navigator.clipboard.writeText(pre.textContent);b.textContent='已复制'}
    catch{window.getSelection().selectAllChildren(pre);b.textContent='已选中，请手动复制'}
    setTimeout(()=>b.textContent='复制',2200)
  }
}
function render(){
  const [page,mode,ref]=location.hash.slice(1).split('/')
  const s=find(page)
  updateOutline=null
  document.body.classList.toggle('reading',!!s)
  document.body.classList.remove('focus')
  document.title=(s?.title||({pick:'帮我选技能',setup:'使用说明'}[page]||'技能目录'))+' · GameForge 手册'
  document.querySelectorAll('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+(page||'home')))
  if(s)reader(s,['zh','doc','raw'].includes(mode)?mode:'guide',ref)
  else if(page==='pick')pick()
  else if(page==='setup')setup()
  else home()
  window.scrollTo(0,0)
}
window.addEventListener('hashchange',render)
render()
