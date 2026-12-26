(function () {
  "use strict";

  const chapters = window.GT_CHAPTERS;
  const bank = window.GT_BANK;
  const deepData = window.GT_DEEP || {};
  const SHORT_TITLES = ["博弈论入门","占优策略与迭代剔除","最优反应","纳什均衡与古诺模型","伯特兰与差异化定价","混合策略","混合策略应用","演化博弈与ESS","序贯博弈与斯塔克伯格","动态博弈与逆向归纳","声誉、消耗战与议价","子博弈完美与议价","子博弈应用与研发竞争","重复博弈与合作","无限重复、激励与信号"];
  chapters.forEach((c, i) => {
    const d = deepData[i + 1];
    if (d) { c.title = d.title || c.title; c.tagline = d.tagline || c.tagline; c.goals = d.goals || c.goals; c.overview = d.overview || ""; c.deepSections = d.sections || []; }
    c.baseBlocks = c.blocks.slice();
    c.title = SHORT_TITLES[i] || c.title;
  });
  const TYPE = {judge:"判断题", single:"单选题", short:"简答题", calc:"计算题"};
  const LETTER = ["A","B","C","D","E","F"];
  const STORE = "gt_final_review_v1";
  const STATIC_MODE = location.protocol === "file:" || location.hostname.endsWith("github.io");
  bank.forEach((q, i) => { q.id = "Q" + String(i + 1).padStart(3, "0"); });
  (window.GT_UPGRADES || []).forEach(u => {
    const list = bank.filter(q => q.ch === u.ch && q.type === u.type);
    const target = list[u.slot || 0];
    if (!target) return;
    ["kp","q","a","exp"].forEach(k => { if (u[k] !== undefined) target[k] = u[k]; });
  });

  function buildMocks() {
    const judge = bank.filter(q => q.type === "judge");
    const single = bank.filter(q => q.type === "single").slice(0, 30);
    const calc = bank.filter(q => q.type === "calc");
    const short = bank.filter(q => q.type === "short");
    const shortPicks = [[1,5,10],[3,7,13],[0,6,14]];
    const names = ["稳住基础卷", "模型进阶卷", "综合冲刺卷"];
    const sub = ["覆盖定义、直觉与基本计算", "强化古诺、混合、动态与重复博弈", "跨章节综合与易错点拦截"];
    return names.map((name, p) => {
      const ids = [];
      judge.filter((_, i) => i % 3 === p).forEach(q => ids.push({id:q.id, points:1}));
      single.filter((_, i) => i % 3 === p).forEach(q => ids.push({id:q.id, points:1}));
      shortPicks[p].forEach(i => ids.push({id:short[i].id, points:5}));
      calc.filter((_, i) => i % 3 === p).forEach((q, i) => ids.push({id:q.id, points:[10,10,15,15,15][i]}));
      return {id:"M" + (p + 1), name, sub, items:ids};
    });
  }
  const mocks = buildMocks();
  const byId = Object.fromEntries(bank.map(q => [q.id, q]));
  const MAP_MODULES = [
    {name:"模块一 · 博弈建模与理性推理",range:"第 1–3 章",desc:"先把现实问题写成策略与收益，再学会用占优、最优反应筛掉不合理选择。",chapters:[1,2,3]},
    {name:"模块二 · 同时行动与均衡",range:"第 4–8 章",desc:"从纳什均衡到价格竞争、混合策略、稽查博弈和演化稳定策略。",chapters:[4,5,6,7,8]},
    {name:"模块三 · 动态博弈与子博弈完美",range:"第 9–13 章",desc:"加入行动先后、承诺、声誉、议价、信息集与SPNE，再看混合延续和研发竞争。",chapters:[9,10,11,12,13]},
    {name:"模块四 · 重复合作、声誉与信号",range:"第 14–15 章",desc:"用未来惩罚维持合作，并进一步分析效率工资、不完全信息与教育信号。",chapters:[14,15]}
  ];
  const SUMMARY_EXAM = {
    1:["博弈三要素、策略互依、理性、共同知识、帕累托效率","判断情境是否属于博弈；解释囚徒困境与制度设计","占优策略均衡一定是纳什均衡"],
    2:["标准式、严格/弱占优、IESDS、理性层级","逐列比较并写清淘汰轮次；用选美博弈说明共同知识","严格占优才可无条件剔除"],
    3:["最优反应、期望效用、一阶/二阶条件、反应函数","给定混合信念求BR；连续策略求导并检查边界","纳什均衡=双方最优反应的交点"],
    4:["纳什均衡、划线法、多重均衡、古诺模型","找纯策略NE；用反应函数联立求古诺产量","qᵢ=(a-c)/(3b)，Q=2(a-c)/(3b)"],
    5:["伯特兰悖论、不连续需求、霍特林差异化","解释p=c的逐段排除；求差异化反应函数","同质p=c；差异化p=c+t"],
    6:["混合策略、支撑集、无差异原则、纳什存在定理","列期望收益方程求2×2混合均衡并验算偏离","对手的混合让自己无差异"],
    7:["税务稽查、比较静态、协调演化、临界规模","求p=A/(A+F)、q=C/(A+F)；判断参数变化","均衡概率是策略频率，不是单次预测"],
    8:["演化稳定策略ESS、突变入侵、鹰鸽博弈","用两条ESS条件判稳；区分V≥C与V<C","q鹰=V/C；鹰鸽混合收益相等"],
    9:["扩展式、逆向归纳、斯塔克伯格、可信承诺","画树倒推；先求追随者反应再优化领导者","q领导=D/2，q追随=D/4"],
    10:["完全/完美信息、Zermelo定理、SPNE思想","判断信息类型；把动态策略转成标准式并识别空威胁","先看事后最优，再信事前威胁"],
    11:["声誉、消耗战、有限/无限期议价","从最后一轮倒推；等贴现无限期现值方程","先手x=1/(1+δ)，回应者δ/(1+δ)"],
    12:["信息集、合法子博弈、SPNE、不等贴现议价","判断子博弈三条件；验证每个后续子博弈均为NE","x₁=(1−δ₂)/(1−δ₁δ₂)"],
    13:["子博弈混合延续、研发承诺、古诺战略替代","用后续均衡期望收益向前约化；比较采用前后利润","固定费不影响FOC但必须从净利润扣除"],
    14:["有限重复、倒推瓦解、冷酷触发、有限惩罚","列守约/背叛两条收益路径并比较临界δ","冷酷触发示例阈值δ=1/3"],
    15:["永久流现值、效率工资、不完全信息、分离信号","推合作临界δ；验证高类型愿发信号、低类型不模仿","PV=c/(1−δ)；信号需成本差异"]
  };
  const TREE_POINTS={
    1:["博弈与策略互依","标准式：参与人·策略·收益","理性与共同知识","囚徒困境与效率"],
    2:["策略集与收益函数","严格占优 vs 弱占优","迭代剔除IESDS","选美博弈与推理层级"],
    3:["给定信念求最优反应","混合信念与期望收益","连续策略求导","反应曲线与不动点"],
    4:["纳什均衡：无人愿单方偏离","划线法与多重均衡","古诺反应函数","古诺/竞争/垄断比较"],
    5:["伯特兰不连续需求","价格战为何到成本价","产能与同质假设","霍特林差异化定价"],
    6:["为什么要随机化","支撑集与无差异原则","2×2混合均衡公式","均衡收益与比较静态"],
    7:["税务稽查收益矩阵","均衡稽查与逃税概率","罚款和成本的比较静态","协调、习俗与路径依赖"],
    8:["复制者动态","ESS两条判定","鹰鸽收益矩阵","混合稳定比例V/C"],
    9:["扩展式与博弈树","逆向归纳","斯塔克伯格先动产量","可信承诺与道德风险"],
    10:["完全信息≠完美信息","Zermelo与归纳","完整策略与空威胁","纳什、逆向归纳与SPNE"],
    11:["连锁店声誉机制","消耗战抢先临界","有限期轮流出价","无限期先手份额1/(1+δ)"],
    12:["信息集与策略计数","合法子博弈三条件","SPNE逐子博弈检验","不等贴现议价公式"],
    13:["后续混合均衡向前约化","研发改变反应函数","固定费与采用门槛","战略承诺与社会福利"],
    14:["有限重复为何倒推瓦解","冷酷触发合作条件","有限惩罚更严格","声誉与关系契约"],
    15:["永久流现值c/(1−δ)","合作临界贴现因子","效率工资与离职租金","教育证书的分离信号"]
  };

  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE) || "{}"); } catch (_) {}
  const state = Object.assign({
    view:"review", reviewChapter:1, reviewDone:[], examplesOpen:[],
    practice:{chapter:1, type:"all", index:0}, answered:{}, fav:[],
    mock:{}, mapOpen:[0], mapChaptersOpen:[], pickerOpen:false, summaryTab:"concepts"
  }, saved);
  state.practice = Object.assign({chapter:1, type:"all", index:0}, state.practice || {});
  state.answered ||= {}; state.fav ||= []; state.mock ||= {};
  state.reviewDone ||= []; state.examplesOpen ||= [];
  let practiceIndex = state.practice.index || 0;
  let mockIndex = 0;
  let mockTimer = null;
  let account = {user:null, online:false};
  let cloudTimer = null;

  const $ = sel => document.querySelector(sel);
  const MATH_ATOM = String.raw`(?:∂?\p{L}[\p{L}\p{N}ᵢⱼₛ₀-₉₁₂₃′*]*|\d+(?:\.\d+)?|\([^()<>{}\n]{1,60}\)|\[[^\[\]<>{}\n]{1,80}\])`;
  const FRACTION_RE = new RegExp(`(${MATH_ATOM})\\s*\\/\\s*(${MATH_ATOM})`, "gu");
  function escapeMath(s) { return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
  function stars(s) { return escapeMath(s).replace(/\*/g, '<sup class="eqstar">∗</sup>'); }
  function renderMathText(raw) {
    let out="", last=0, m; FRACTION_RE.lastIndex=0;
    while ((m=FRACTION_RE.exec(raw))) {
      out += stars(raw.slice(last,m.index));
      const num=m[1].replace(/^\(([\s\S]*)\)$/,"$1"), den=m[2].replace(/^\(([\s\S]*)\)$/,"$1");
      out += `<span class="frac"><span class="num">${stars(num)}</span><span class="den">${stars(den)}</span></span>`;
      last=m.index+m[0].length;
    }
    return out+stars(raw.slice(last));
  }
  function beautifyMath(root=document.body) {
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){
      if(!n.nodeValue || (!n.nodeValue.includes("*") && !n.nodeValue.includes("/"))) return NodeFilter.FILTER_REJECT;
      const p=n.parentElement; if(!p || p.closest(".math-run,.frac,sup,svg,script,style,textarea,select")) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }});
    const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    for(const n of nodes){ const holder=document.createElement("span"); holder.className="math-run"; holder.innerHTML=renderMathText(n.nodeValue); n.replaceWith(holder); }
  }
  const mathObserver=new MutationObserver(ms=>{ for(const m of ms) for(const n of m.addedNodes) if(n.nodeType===1 && !n.classList.contains("math-run") && !n.closest?.(".frac,.eqstar")) beautifyMath(n); });
  mathObserver.observe(document.body,{childList:true,subtree:true});
  function save() {
    localStorage.setItem(STORE, JSON.stringify(state));
    if (account.user) {
      clearTimeout(cloudTimer);
      cloudTimer = setTimeout(pushCloud, 180);
    }
  }
  async function pushCloud() {
    if (!account.user) return;
    try {
      await fetch("/api/progress", {method:"PUT", headers:{"Content-Type":"application/json"}, credentials:"same-origin", body:JSON.stringify({progress:state})});
      account.synced = Date.now();
    } catch (_) {}
  }
  const icon = (name) => ({review:"▤",practice:"✎",mock:"◷",fav:"★",check:"✓",arrow:"→"}[name] || "•");
  const pct = (a,b) => b ? Math.round(a / b * 100) : 0;
  const fmtTime = sec => {
    sec = Math.max(0, Math.floor(sec));
    const h = String(Math.floor(sec / 3600)).padStart(2,"0");
    const m = String(Math.floor(sec % 3600 / 60)).padStart(2,"0");
    const s = String(sec % 60).padStart(2,"0");
    return `${h}:${m}:${s}`;
  };
  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 1800);
  }
  function chapterLabel(ch) { return `第 ${String(ch).padStart(2,"0")} 章 · ${chapters[ch-1].title}`; }
  function typeBadge(t) { return `<span class="badge type-${t}">${TYPE[t]}</span>`; }
  function starButton(q) {
    const on = state.fav.includes(q.id);
    return `<button class="icon-btn star ${on ? "active" : ""}" data-action="fav" data-id="${q.id}" aria-label="${on ? "取消收藏" : "收藏题目"}" title="${on ? "取消收藏" : "收藏题目"}">${on ? "★" : "☆"}</button>`;
  }

  function updateShell() {
    document.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === state.view));
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + state.view));
    const titles = {map:"知识结构图", assistant:"AI 知识助教", summary:"考前知识点汇总", review:"期末复习资料", practice:"章节刷题", mock:"期末模拟题", fav:"我的收藏本"};
    $("#topTitle").textContent = titles[state.view];
    const answeredCount = Object.keys(state.answered).length;
    const done = state.reviewDone.length;
    $("#sideMastery").textContent = `${done}/15`;
    $("#sideMasteryBar").style.width = pct(done,15) + "%";
    $("#sideAnswered").textContent = answeredCount;
    const favCount = state.fav.length;
    document.querySelectorAll(".fav-count").forEach(el => el.textContent = favCount);
    document.querySelectorAll(".fav-count").forEach(el => el.classList.toggle("zero", !favCount));
  }

  function switchView(view) {
    state.view = view; save(); updateShell(); renderCurrentView(); window.scrollTo({top:0,behavior:"smooth"});
  }

  function renderCurrentView() {
    if (state.view === "map") renderMap();
    if (state.view === "assistant") initAssistant();
    if (state.view === "summary") renderSummary();
    if (state.view === "review") renderReview();
    if (state.view === "practice") renderPractice();
    if (state.view === "mock") renderMockHome();
    if (state.view === "fav") renderFav();
  }

  function renderMap() {
    const open = state.mapOpen || [];
    const totalPoints = chapters.reduce((s,c,i) => s + (TREE_POINTS[i+1]?.length||c.goals.length), 0);
    $("#mapContent").innerHTML = `
      <div class="map-summary"><div><b>15</b><span>份讲义 / 章节</span></div><div><b>${totalPoints}</b><span>核心知识点</span></div><div><b>${chapters.reduce((s,c)=>s+c.baseBlocks.length,0)}</b><span>基础讲解</span></div><div><b>${chapters.reduce((s,c)=>s+(c.deepSections||[]).length,0)}</b><span>进阶精讲</span></div></div>
      <div class="map-guide"><span>小知识点</span><i>→</i><span>章节模型</span><i>→</i><span>四大模块</span><i>→</i><span>整门课程</span></div>
      <div class="knowledge-tree">
        <div class="tree-root"><span>博弈论</span><small>期末知识树</small></div>
        <ul class="tree-modules">${MAP_MODULES.map((m,mi)=>{
          const isOpen=open.includes(mi), points=m.chapters.reduce((s,n)=>s+(TREE_POINTS[n]?.length||chapters[n-1].goals.length),0);
          return `<li class="tree-module ${isOpen?"open":""}">
            <div class="tree-node-row"><button class="tree-toggle" data-action="map-toggle" data-mi="${mi}" aria-expanded="${isOpen}"><i>${isOpen?"−":"+"}</i><span><b>${m.name}</b><small>${m.range} · ${m.chapters.length} 章 · ${points} 个知识点</small></span></button></div>
            ${isOpen?`<ul class="tree-chapters">${m.chapters.map(n=>{const c=chapters[n-1];return `<li class="tree-chapter"><div class="tree-chapter-node"><button data-action="go-review" data-ch="${n}"><span>${String(n).padStart(2,"0")}</span><b>${c.title}</b><small>会学：${(TREE_POINTS[n]||[]).slice(0,3).join("、")}</small></button></div><ul class="tree-points">${(TREE_POINTS[n]||c.goals).map(g=>`<li>${g}</li>`).join("")}</ul></li>`}).join("")}</ul>`:""}
          </li>`;
        }).join("")}</ul>
      </div>`;
  }

  function renderSummary() {
    const tab=state.summaryTab||"concepts", shorts=bank.filter(q=>q.type==="short"), calcs=bank.filter(q=>q.type==="calc");
    const tabs=[["concepts","重点概念与考查点",15],["short","简答题题库",shorts.length],["calc","计算题题库",calcs.length]];
    let body="";
    if(tab==="concepts") body=`<div class="summary-grid">${chapters.map((c,i)=>{const s=SUMMARY_EXAM[i+1];return `<article class="summary-card"><div class="summary-no">${String(i+1).padStart(2,"0")}</div><div><h3>${c.title}</h3><p class="sum-concepts"><b>核心概念</b>${s[0]}</p><p><b>常见考法</b>${s[1]}</p><p class="sum-rule"><b>必记结论</b>${s[2]}</p><button class="mini" data-action="go-review" data-ch="${i+1}">回看第 ${i+1} 章 →</button></div></article>`}).join("")}</div>`;
    else {
      const list=tab==="short"?shorts:calcs;
      body=`<div class="bank-summary-head"><b>${tab==="short"?"简答题":"计算题"}高频题库</b><span>先看题干独立作答，再展开参考答案与评分点</span></div><div class="bank-summary-list">${list.map((q,i)=>`<details class="summary-question"><summary><span>${String(i+1).padStart(2,"0")}</span><div>${typeBadge(q.type)}<small>第${q.ch}章 · ${chapters[q.ch-1].title} · ${q.kp}</small><p>${q.q}</p></div><i>＋</i></summary><div class="summary-answer"><h4>参考答案</h4><div>${q.a}</div><h4>讲解 / 评分点</h4><p>${q.exp}</p><button class="mini" data-action="go-practice-chapter" data-ch="${q.ch}" data-type="${q.type}">去对应章节继续练 →</button></div></details>`).join("")}</div>`;
    }
    $("#summaryContent").innerHTML=`<div class="summary-tabs">${tabs.map(t=>`<button class="${tab===t[0]?"active":""}" data-action="summary-tab" data-tab="${t[0]}"><b>${t[1]}</b><small>${t[2]} 项</small></button>`).join("")}</div>${body}`;
  }

  let assistantBound=false, assistantImage=null, pendingPracticeImage=null;
  function clipboardImage(file, done) {
    if(!file || !file.type.startsWith("image/")) return;
    const rd=new FileReader();
    rd.onload=()=>{const img=new Image();img.onload=()=>{const max=1100,scale=Math.min(1,max/img.width,max/img.height),cv=document.createElement("canvas");cv.width=Math.round(img.width*scale);cv.height=Math.round(img.height*scale);cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);done(cv.toDataURL("image/jpeg",.82));};img.onerror=()=>done(rd.result);img.src=rd.result;};
    rd.readAsDataURL(file);
  }
  function pastePreview(target,data){const box=target.id==="assistantInput"?$("#imagePreview"):target.id==="writtenAnswer"?$("#practicePastePreview"):$("#mockPastePreview");if(box)box.innerHTML=data?`<span>已粘贴图片</span><img class="paste-thumb" src="${data}" alt="粘贴的作答图片">`:"已粘贴图片";}
  function addChat(role,html,extra="") {
    const box=$("#chatMessages"); const div=document.createElement("div"); div.className=`chat-msg ${role}`; div.innerHTML=`<div class="chat-avatar">${role==="user"?"我":"AI"}</div><div class="chat-bubble">${html}${extra}</div>`; box.appendChild(div); box.scrollTop=box.scrollHeight;
  }
  function initAssistant(){
    const box=$("#chatMessages"); if(!box.dataset.ready){box.dataset.ready="1";addChat("bot","<b>你好，我是课程知识库助教。</b><p>你可以直接问概念、公式或题目，也可以上传截图。我的回答只从这 15 份笔记、知识模块和题库中检索组织；若图片识别不清，请把关键文字一起发来。</p>");}
    if(assistantBound)return; assistantBound=true;
    const file=$("#assistantImage");
    file.addEventListener("change",()=>{const f=file.files[0];if(!f)return;if(f.size>8*1024*1024){toast("图片请控制在8MB以内");file.value="";return;}const rd=new FileReader();rd.onload=()=>{assistantImage={name:f.name,data:rd.result};$("#imagePreview").innerHTML=`<span>🖼 ${escapeHTML(f.name)}</span><button data-action="clear-image">移除</button>`;};rd.readAsDataURL(f);});
    $("#assistantInput").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendAssistant();}});
    $("#assistantSend").addEventListener("click",sendAssistant);
  }
  async function localAssistant(question){
    const terms=question.replace(/[？?，。；：、\s]/g,"").split("").filter((x,i,a)=>a.indexOf(x)===i); const scored=bank.map(q=>({q,score:terms.reduce((s,t)=>s+((q.q+q.a+q.exp+q.kp).includes(t)?1:0),0)})).sort((a,b)=>b.score-a.score).slice(0,3); return {html:`<p><b>离线检索结果：</b></p>${scored.map(x=>`<p>${x.q.q}</p><p class="ai-answer">答案：${x.q.a}</p>`).join("")}`,sources:scored.map(x=>`第${x.q.ch}章 · ${x.q.kp}`)};
  }
  async function sendAssistant(forced){
    initAssistant(); const input=$("#assistantInput"); const question=(typeof forced==="string"?forced:input.value).trim(); if(!question&&!assistantImage){toast("请输入问题或上传图片");return;} if(question)input.value="";
    const shown=question||"请解释我上传的图片内容"; addChat("user",`<p>${escapeHTML(shown)}</p>`,assistantImage?`<img src="${assistantImage.data}" alt="上传的题目图片">`:"");
    const image=assistantImage; assistantImage=null; $("#imagePreview").innerHTML=""; $("#assistantImage").value=""; const pendingId="p"+Date.now(); addChat("bot",`<span class="thinking" id="${pendingId}">正在检索课程知识库…</span>`);
    try{
      let data;
      if(STATIC_MODE) data=await localAssistant(shown);
      else {const r=await fetch("/api/ai",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({message:shown,imageData:image?.data||"",imageName:image?.name||""})}); data=await r.json(); if(!r.ok)throw new Error(data.error||"助教暂时不可用");}
      document.getElementById(pendingId)?.closest(".chat-msg")?.remove();
      addChat("bot",data.html,`<div class="ai-sources"><b>知识来源</b>${data.sources.map(s=>`<span>${s}</span>`).join("")}</div>`);
    }catch(e){document.getElementById(pendingId)?.closest(".chat-msg")?.remove();addChat("bot",`<p>助教暂时无法回答：${escapeHTML(e.message)}。可以先使用离线检索。</p>`);}
  }

  function renderReview() {
    const ch = state.reviewChapter;
    $("#chapterTabs").innerHTML = `<label class="select-wrap review-select"><span>章节</span><select id="reviewChapterSelect" aria-label="选择复习章节">${chapters.map((c,i)=>`<option value="${i+1}" ${i+1===ch?"selected":""}>${String(i+1).padStart(2,"0")}　${c.title}</option>`).join("")}</select></label>`;
    const c = chapters[ch-1], done = state.reviewDone.includes(ch);
    const deep = c.deepSections || [];
    const blockHTML = (b,i,isDeep) => {
      const key = `${ch}-${isDeep ? "d" : "b"}-${i}`, open = state.examplesOpen.includes(key);
      return `<article class="knowledge-block ${isDeep ? "deep-block" : ""}">
        <div class="block-head"><span class="tag">${b.tag}</span><span class="block-no">${isDeep ? "进阶 " : ""}${String(i+1).padStart(2,"0")}</span></div>
        <h3>${b.title}</h3><div class="prose">${b.body}</div>
        <div class="example ${open ? "open" : ""}">
          <div class="example-q"><span>随堂例</span><p>${b.example.q}</p></div>
          <button class="reveal" data-action="example" data-key="${key}">${open ? "收起答案 ↑" : "看答案与思路 ↓"}</button>
          ${open ? `<div class="example-a"><b>答案与解析</b><p>${b.example.a}</p><div class="example-method"><strong>答题步骤：</strong>${/计算|求解|推导|模型|公式|混合|议价|研发/.test(b.tag+b.title)?"① 写出模型假设或公式；② 代入题目条件逐步计算；③ 检查一阶/二阶条件或概率范围；④ 用一句话说明计算结果的经济含义。":"① 圈出题干中的参与人、行动和收益；② 写出对应定义或判定条件；③ 逐项比较题目给出的情况；④ 用规范术语下结论。"}</div></div>` : ""}
        </div>
      </article>`;
    };
    $("#material").innerHTML = `
      <div class="chapter-head">
        <div><span class="kicker">PDF ${String(ch).padStart(2,"0")} · 课程第 ${ch} 讲</span><h2>${c.title}</h2><p class="tagline">${c.tagline}</p></div>
        <button class="btn ${done ? "btn-soft done" : "btn-primary"}" data-action="toggle-done" data-ch="${ch}">${done ? "✓ 已掌握" : "本章已掌握"}</button>
      </div>
      ${c.overview ? `<section class="deep-overview"><b>本章完整知识链</b>${c.overview}</section>` : ""}
      ${c.memo ? `<aside class="memo"><b>📌 课堂备忘录</b> ${c.memo}</aside>` : ""}
      ${c.corrections ? `<aside class="correction"><b>✍ 识别补全 / 纠错</b>${c.corrections.map(x => `<p>${x}</p>`).join("")}</aside>` : ""}
      <div class="math-legend"><b>公式读法：</b>变量右上角的 <b>∗</b> 表示均衡值或最优值（例如 p∗ 是均衡概率）；<b>×</b> 表示乘法；除法已排成上下分数。</div>
      <div class="layer-label"><b>第一层</b><span>基础必会：先把定义、直觉和最小例题讲清楚</span></div>
      <div class="blocks">${c.baseBlocks.map((b,i) => blockHTML(b,i,false)).join("")}</div>
      ${deep.length ? `<div class="layer-divider"><span>第二层</span><b>模型精讲、推导与综合题型</b><small>这一部分补足假设、公式来源、比较分析和图表</small></div><div class="blocks deep-blocks">${deep.map((b,i) => blockHTML(b,i,true)).join("")}</div>` : ""}
      <div class="chapter-foot"><button class="btn btn-ghost" data-action="review-chapter" data-ch="${ch>1?ch-1:15}">← 上一章</button><button class="btn btn-primary" data-action="go-practice" data-ch="${ch}">去刷本章题 →</button><button class="btn btn-ghost" data-action="review-chapter" data-ch="${ch<15?ch+1:1}">下一章 →</button></div>`;
    beautifyMath($("#material"));
    updateShell();
  }

  function practiceList() {
    return bank.filter(q => q.ch === Number(state.practice.chapter) && (state.practice.type === "all" || q.type === state.practice.type));
  }

  function renderPractice() {
    const list = practiceList();
    if (practiceIndex >= list.length) practiceIndex = Math.max(0, list.length - 1);
    const counts = {}; bank.filter(q => q.ch === Number(state.practice.chapter)).forEach(q => counts[q.type] = (counts[q.type]||0)+1);
    const chips = [["all","全部",Object.values(counts).reduce((a,b)=>a+b,0)],["judge","判断",counts.judge||0],["single","单选",counts.single||0],["short","简答",counts.short||0],["calc","计算",counts.calc||0]];
    $("#practiceFilters").innerHTML = `
      <label class="select-wrap"><span>章节</span><select id="practiceChapter">${chapters.map((c,i)=>`<option value="${i+1}" ${i+1===Number(state.practice.chapter)?"selected":""}>${String(i+1).padStart(2,"0")}　${c.title}</option>`).join("")}</select></label>
      <div class="chips">${chips.map(([k,name,n]) => `<button class="chip ${state.practice.type===k?"active":""}" data-action="practice-type" data-type="${k}">${name}<small>${n}</small></button>`).join("")}</div>`;
    const wrap = $("#practiceCard");
    if (!list.length) { wrap.innerHTML = `<div class="empty"><div>🧩</div><h3>本节暂无该题型</h3><p>换一个题型，或点“全部”继续练习。</p></div>`; return; }
    const q = list[practiceIndex], ans = state.answered[q.id];
    const currentDone = bank.filter(x => x.ch === q.ch && state.answered[x.id]).length;
    const totalCh = bank.filter(x => x.ch === q.ch).length;
    wrap.innerHTML = `
      <div class="practice-meta"><div><span class="eyebrow">${chapterLabel(q.ch)}</span><div class="meta-tags">${typeBadge(q.type)}<span class="kp">知识点 · ${q.kp}</span></div></div><div>${starButton(q)}</div></div>
      <div class="question-title"><span class="qno">${practiceIndex+1}</span><p>${q.q}</p></div>
      ${renderAnswerArea(q, ans, "practice")}
      <div class="practice-nav"><button class="btn btn-ghost" data-action="practice-prev" ${practiceIndex===0?"disabled":""}>← 上一题</button><div class="dots">${list.map((x,i)=>`<button class="dot ${i===practiceIndex?"active":""} ${state.answered[x.id]?"done":""}" data-action="practice-jump" data-i="${i}" aria-label="第${i+1}题"></button>`).join("")}</div><button class="btn btn-primary" data-action="practice-next" ${practiceIndex===list.length-1?"disabled":""}>下一题 →</button></div>
      <div class="chapter-progress"><span>本章已作答 ${currentDone}/${totalCh}</span><div class="bar"><i style="width:${pct(currentDone,totalCh)}%"></i></div></div>`;
    beautifyMath(wrap);
  }

  function renderAnswerArea(q, ans, mode) {
    if (q.type === "judge" || q.type === "single") {
      const chosen = ans ? ans.choice : null;
      return `<div class="options">${q.opts.map((o,i) => {
        let cls = "";
        if (ans) { if (i === q.a) cls = "correct"; if (i === chosen && i !== q.a) cls = "wrong"; }
        return `<button class="option ${cls}" data-action="choose" data-i="${i}" ${ans ? "disabled" : ""}><span>${q.type==="judge" ? (i===0?"✓":"✕") : LETTER[i]}</span><p>${o}</p>${ans && i===q.a?'<b class="mark">✓</b>':ans&&i===chosen?'<b class="mark">×</b>':""}</button>`;
      }).join("")}</div>${ans ? feedbackHTML(q, ans) : ""}`;
    }
    const pic=ans?ans.image:pendingPracticeImage;
    return `<div class="written"><textarea id="writtenAnswer" placeholder="先写关键词/步骤，或直接 Ctrl+V 粘贴作答图片，再揭晓参考答案。" ${ans ? "disabled" : ""}>${ans && ans.text ? escapeHTML(ans.text) : ""}</textarea><div id="practicePastePreview" class="paste-preview">${pic?`<span>作答图片</span><img class="paste-thumb" src="${pic}" alt="作答图片">`:""}</div>${!ans ? `<button class="btn btn-primary" data-action="submit-written" data-id="${q.id}">提交并揭晓答案与解析</button>` : ""}</div>${ans ? feedbackHTML(q, ans) : ""}`;
  }

  function feedbackHTML(q, ans) {
    const verdict = ans.correct === true ? '<span class="verdict good">✔ 掌握</span>' : ans.correct === false ? '<span class="verdict bad">△ 需复习</span>' : '<span class="verdict neutral">已揭晓</span>';
    return `<section class="feedback ${ans.correct===false?"is-bad":""}">
      <div class="feedback-head"><h4>答案与解析</h4>${verdict}</div>
      <div class="fb-row answer"><b>答案</b><div>${q.a!==undefined && (q.type==="judge"||q.type==="single") ? `${LETTER[q.a]} · ${q.opts[q.a]}` : q.a}</div></div>
      <div class="fb-row"><b>所属知识点</b><div><span class="kp-pill">${chapterLabel(q.ch)}</span><span class="kp-pill light">${q.kp}</span></div></div>
      <div class="fb-row"><b>讲解</b><div>${q.exp}</div></div>
      ${ans.correct === true || ans.correct === false ? `<div class="feedback-actions"><button class="mini" data-action="mark-again" data-id="${q.id}">标记为需要复习</button><button class="mini" data-action="mark-ok" data-id="${q.id}">标记为已掌握</button><button class="mini" data-action="reset-one" data-id="${q.id}">重做</button></div>` : ""}
    </section>`;
  }
  function escapeHTML(s) { return String(s).replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m])); }

  function setPracticeIndex(i) { practiceIndex = Math.max(0,i); state.practice.index = practiceIndex; save(); renderPractice(); }

  function renderMockHome() {
    const cards = mocks.map(m => {
      const s = state.mock[m.id];
      const status = !s ? "尚未作答" : s.submitted ? "已交卷" : "作答中";
      let score = null;
      if (s && s.submitted) score = mockScore(m);
      return `<article class="paper-card ${s ? (s.submitted?"submitted":"started") : ""}">
        <div class="paper-top"><span class="paper-id">${m.id.replace("M","模拟 ")}</span><span class="status">${status}</span></div>
        <h3>${m.name}</h3><p>${m.sub}</p>
        <div class="score-strip">${score !== null ? `<strong>${score.total}</strong><span>/ 100 分</span>` : `<span>建议用时</span><strong>120</strong><span>分钟</span>`}</div>
        <button class="btn ${s&&!s.submitted?"btn-primary":s?"btn-soft":"btn-dark"}" data-action="mock-start" data-id="${m.id}">${!s?"开始模考":s.submitted?"查看试卷与解析":"继续作答"} →</button>
      </article>`;
    }).join("");
    $("#mockHome").innerHTML = `
      <div class="section-intro"><span class="kicker">严格按手写图片题型配比</span><h2>三套全真模拟 · 每套 100 分</h2><p>判断 10×1　+　单选 10×1　+　简答 3×5　+　计算 10+10+15+15+15。客观题自动判分，主观题交卷后对照参考答案自评。</p></div>
      <div class="composition">${[["判断",10,"×1"],["单选",10,"×1"],["简答",3,"×5"],["计算",5,"10/10/15/15/15"]].map(x=>`<div><b>${x[1]}</b><span>${x[0]}</span><small>${x[2]}</small></div>`).join("")}</div>
      <div class="paper-grid">${cards}</div>
      <div class="exam-tip"><b>考场策略</b><span>先拿稳 20 道客观题；简答写“定义＋条件＋结论”；计算题一定展示反应函数、联立或倒推步骤，步骤分比只写答案更值钱。</span></div>`;
    $("#mockWorkspace").classList.remove("active"); $("#mockHome").classList.add("active");
  }

  function mockScore(mock) {
    const s = state.mock[mock.id]; let objective = 0, subjective = 0, correctCount = 0, objectiveTotal = 0;
    mock.items.forEach(item => {
      const q = byId[item.id];
      if (q.type === "judge" || q.type === "single") { objectiveTotal += item.points; if (s && s.answers && s.answers[item.id] === q.a) { objective += item.points; correctCount++; } }
      else subjective += Number(s && s.selfScores && s.selfScores[item.id] || 0);
    });
    return {total:objective + subjective, objective, subjective, correctCount, objectiveTotal};
  }

  function startMock(id) {
    let s = state.mock[id];
    if (!s) s = state.mock[id] = {answers:{}, texts:{}, selfScores:{}, submitted:false, startedAt:Date.now(), submittedAt:null, index:0};
    mockIndex = Math.min(s.index || 0, 27);
    $("#mockHome").classList.remove("active"); $("#mockWorkspace").classList.add("active"); $("#mockWorkspace").dataset.mock = id;
    renderMockWorkspace();
    clearInterval(mockTimer); mockTimer = setInterval(updateTimer, 1000);
  }

  function updateTimer() {
    const m = mocks.find(x => x.id === currentMockId() && state.mock[x.id] && !state.mock[x.id].submitted);
    if (!m || !$("#mockTimer")) return;
    let s = state.mock[m.id], end = Date.now();
    $("#mockTimer").textContent = fmtTime((end - s.startedAt) / 1000);
  }
  function currentMockId() { return $("#mockWorkspace").dataset.mock || ""; }

  function renderMockWorkspace() {
    const id = currentMockId(); const m = mocks.find(x => x.id === id); if (!m) return renderMockHome();
    const s = state.mock[id]; mockIndex = Math.min(mockIndex, m.items.length - 1); s.index = mockIndex; save();
    const item = m.items[mockIndex], q = byId[item.id], submitted = s.submitted;
    const answered = s.answers[item.id] !== undefined || (s.texts[item.id] && s.texts[item.id].trim()) || (s.images && s.images[item.id]);
    let body;
    if (submitted) {
      const user = s.answers[item.id];
      const correct = user === q.a;
      if (q.type === "judge" || q.type === "single") {
        body = `<div class="options review-options">${q.opts.map((o,i)=>`<div class="option ${i===q.a?"correct":i===user?"wrong":""}"><span>${q.type==="judge"?(i===0?"✓":"✕"):LETTER[i]}</span><p>${o}</p>${i===q.a?'<b class="mark">✓</b>':i===user?'<b class="mark">×</b>':""}</div>`).join("")}</div>
          <section class="feedback ${correct?"":"is-bad"}"><div class="feedback-head"><h4>${correct?"回答正确":"回答有误"}</h4><span class="verdict ${correct?"good":"bad"}">${correct?"+"+item.points:"+0"} 分</span></div><div class="fb-row answer"><b>正确答案</b><div>${LETTER[q.a]} · ${q.opts[q.a]}</div></div><div class="fb-row"><b>所属知识点</b><div><span class="kp-pill">${chapterLabel(q.ch)}</span><span class="kp-pill light">${q.kp}</span></div></div><div class="fb-row"><b>讲解</b><div>${q.exp}</div></div></section>`;
      } else {
        const self = Number(s.selfScores[item.id] || 0);
        body = `<div class="user-answer"><b>我的作答</b><p>${escapeHTML(s.texts[item.id] || "（未作答，记 0 分）").replace(/\n/g,"<br>")}</p>${s.images&&s.images[item.id]?`<img class="paste-thumb" src="${s.images[item.id]}" alt="作答图片">`:""}</div>
          <section class="feedback"><div class="feedback-head"><h4>参考答案与评分点</h4><span class="verdict neutral">满分 ${item.points} 分</span></div><div class="fb-row answer"><b>参考答案</b><div>${q.a}</div></div><div class="fb-row"><b>所属知识点</b><div><span class="kp-pill">${chapterLabel(q.ch)}</span><span class="kp-pill light">${q.kp}</span></div></div><div class="fb-row"><b>讲解 / 阅卷思路</b><div>${q.exp}</div></div>
          <div class="self-score"><b>对照后自评</b><div>${[0,.5,1].map(r=>{const v=Math.round(item.points*r);return `<button class="${self===v?"active":""}" data-action="self-score" data-id="${item.id}" data-v="${v}">${r===0?"未答到要点":r===.5?"部分正确":"基本全对"}<small>${v} 分</small></button>`}).join("")}</div></div></section>`;
      }
    } else if (q.type === "judge" || q.type === "single") {
      body = `<div class="options">${q.opts.map((o,i)=>`<button class="option ${s.answers[item.id]===i?"selected":""}" data-action="mock-choose" data-id="${item.id}" data-i="${i}"><span>${q.type==="judge"?(i===0?"✓":"✕"):LETTER[i]}</span><p>${o}</p></button>`).join("")}</div>`;
    } else {
      body = `<div class="written"><textarea id="mockWritten" placeholder="输入答题要点/计算过程，或 Ctrl+V 粘贴作答图片（自动保存）">${escapeHTML(s.texts[item.id] || "")}</textarea><div id="mockPastePreview" class="paste-preview">${s.images&&s.images[item.id]?`<span>作答图片</span><img class="paste-thumb" src="${s.images[item.id]}" alt="作答图片">`:""}</div><p class="save-hint">文字与图片自动保存 · 参考答案交卷后显示</p></div>`;
    }
    const sc = mockScore(m);
    $("#mockWorkspace").innerHTML = `
      <div class="exam-bar"><button class="back-link" data-action="mock-exit">← 返回模拟题列表</button><div><span>${m.name}</span><b id="mockTimer">${submitted?fmtTime((s.submittedAt-s.startedAt)/1000):fmtTime((Date.now()-s.startedAt)/1000)}</b></div></div>
      ${submitted ? resultBanner(m,sc) : `<div class="exam-progress"><span>已答 ${m.items.filter(it=>s.answers[it.id]!==undefined||(s.texts[it.id]&&s.texts[it.id].trim())).length}/28</span><div class="bar"><i style="width:${pct(m.items.filter(it=>s.answers[it.id]!==undefined||(s.texts[it.id]&&s.texts[it.id].trim())).length,28)}%"></i></div></div>`}
      <div class="palette">${m.items.map((it,i)=>{const qq=byId[it.id], answered=s.answers[it.id]!==undefined||(s.texts[it.id]&&s.texts[it.id].trim()); let cls=i===mockIndex?"current ":""; if(answered)cls+=submitted&&(qq.type==="judge"||qq.type==="single")?(s.answers[it.id]===qq.a?"right":"wrong"):"filled";return `<button class="${cls}" data-action="mock-jump" data-i="${i}" title="${TYPE[qq.type]}·${chapterLabel(qq.ch)}">${i+1}</button>`}).join("")}</div>
      <article class="question-card mock-card">
        <div class="practice-meta"><div><span class="eyebrow">第 ${mockIndex+1} 题 / 28 · ${chapterLabel(q.ch)}</span><div class="meta-tags">${typeBadge(q.type)}<span class="kp">本题 ${item.points} 分 · ${q.kp}</span></div></div>${starButton(q)}</div>
        <div class="question-title"><span class="qno">${mockIndex+1}</span><p>${q.q}</p></div>${body}
        <div class="practice-nav"><button class="btn btn-ghost" data-action="mock-prev" ${mockIndex===0?"disabled":""}>← 上一题</button><span class="exam-pos">${mockIndex+1} / 28</span><button class="btn btn-primary" data-action="mock-next" ${mockIndex===27?"disabled":""}>下一题 →</button></div>
      </article>
      ${!submitted ? `<div class="submit-zone"><p>${m.items.filter(it=>s.answers[it.id]===undefined&&!(s.texts[it.id]&&s.texts[it.id].trim())).length ? "还有题目未作答；交卷后可查看全部解析并自评主观题。" : "全部题目已作答，可以交卷。"}</p><button class="btn btn-danger" data-action="mock-submit">交卷并自动判分</button></div>` : `<div class="exam-foot"><button class="btn btn-ghost" data-action="mock-start" data-id="${m.id}">回到成绩总览</button><button class="btn btn-danger-soft" data-action="mock-clear" data-id="${m.id}">清空并重新作答</button></div>`}`;
    clearInterval(mockTimer); if (!submitted) mockTimer = setInterval(updateTimer,1000);
    $("#mockWorkspace").dataset.mock = id;
  }

  function resultBanner(m,s) {
    const wrongObj = 20 - s.correctCount;
    return `<section class="result-banner"><div><span>模拟成绩</span><strong>${s.total}<small>/100</small></strong></div><div class="result-parts"><p><b>${s.objective}</b> 客观题</p><p><b>${s.subjective}</b> 主观自评</p><p><b>${wrongObj}</b> 客观错题</p></div><p class="result-note">${s.total>=85?"状态很棒：回看错题保持手感。":s.total>=60?"基础在线：优先复盘蓝色/红色标记题与计算步骤。":"别慌：先补第 3–6 章的 BR、混合和古诺，再做第 2 套。"}</p></section>`;
  }

  function renderFav() {
    const list = state.fav.map(id => byId[id]).filter(Boolean);
    $("#favContent").innerHTML = list.length ? `<div class="fav-toolbar"><span>共收藏 <b>${list.length}</b> 题</span><span>按收藏时间排列 · 点击星标可移除</span></div>${list.slice().reverse().map(q => `<article class="fav-card"><div class="fav-head"><div>${typeBadge(q.type)}<span class="kp-pill">${chapterLabel(q.ch)}</span><span class="kp-pill light">${q.kp}</span></div>${starButton(q)}</div><h3>${q.q}</h3>${q.opts ? `<ol class="fav-options">${q.opts.map((o,i)=>`<li class="${i===q.a?"right":""}"><span>${q.type==="judge"?(i===0?"✓":"✕"):LETTER[i]}</span>${o}${i===q.a?"　✓":""}</li>`).join("")}</ol>` : ""}<details open><summary>答案与解析</summary><div class="fav-ans"><b>答案</b><p>${q.a===0||q.a===1||q.a===2||q.a===3 ? (q.type==="judge"||q.type==="single"?q.opts[q.a]:q.a):q.a}</p><b>讲解</b><p>${q.exp}</p></div></details></article>`).join("")}` : `<div class="empty fav-empty"><div>☆</div><h3>收藏本还是空的</h3><p>刷题或模考解析里点一下星标，错题和好题就会出现在这里，并带上章节与知识点。</p><button class="btn btn-primary" data-action="go-practice" data-ch="1">去刷第一题 →</button></div>`;
    updateShell();
  }

  function choosePractice(i) {
    const q = practiceList()[practiceIndex]; if (!q || state.answered[q.id]) return;
    state.answered[q.id] = {choice:i, correct:i===q.a, at:Date.now()}; save();
    toast(i===q.a ? "回答正确，+1 掌握值" : "这题先记下，解析已展开"); renderPractice(); updateShell();
  }

  function submitWritten() {
    const q = practiceList()[practiceIndex], ta = $("#writtenAnswer");
    state.answered[q.id] = {text:ta ? ta.value : "", image:pendingPracticeImage||null, correct:null, at:Date.now()}; pendingPracticeImage=null; save(); renderPractice();
  }

  document.addEventListener("click", e => {
    const el = e.target.closest("[data-action],[data-view]"); if (!el) return;
    const a = el.dataset.action;
    if (el.dataset.view) return switchView(el.dataset.view);
    if (a === "map-toggle") { const i=Number(el.dataset.mi), p=state.mapOpen.indexOf(i); p>=0?state.mapOpen.splice(p,1):state.mapOpen.push(i); save(); renderMap(); return; }
    if (a === "go-review") { state.reviewChapter=Number(el.dataset.ch); save(); return switchView("review"); }
    if (a === "summary-tab") { state.summaryTab=el.dataset.tab; save(); renderSummary(); return; }
    if (a === "go-practice-chapter") { state.practice.chapter=Number(el.dataset.ch); state.practice.type=el.dataset.type; practiceIndex=0; state.practice.index=0; save(); return switchView("practice"); }
    if (a === "ask-quick") { return sendAssistant(el.textContent.trim()); }
    if (a === "clear-image") { assistantImage=null; $("#imagePreview").innerHTML=""; $("#assistantImage").value=""; return; }
    if (a === "picker-toggle") { state.pickerOpen=!state.pickerOpen; save(); renderReview(); return; }
    if (a === "review-chapter") { state.reviewChapter = Number(el.dataset.ch); state.pickerOpen=false; save(); renderReview(); return; }
    if (a === "example") { const k=el.dataset.key, i=state.examplesOpen.indexOf(k); i>=0?state.examplesOpen.splice(i,1):state.examplesOpen.push(k); save(); renderReview(); return; }
    if (a === "toggle-done") { const n=Number(el.dataset.ch), i=state.reviewDone.indexOf(n); i>=0?state.reviewDone.splice(i,1):state.reviewDone.push(n); save(); renderReview(); return; }
    if (a === "go-practice") { state.practice.chapter=Number(el.dataset.ch); state.practice.type="all"; practiceIndex=0; state.practice.index=0; save(); switchView("practice"); return; }
    if (a === "practice-type") { state.practice.type=el.dataset.type; practiceIndex=0; state.practice.index=0; save(); renderPractice(); return; }
    if (a === "practice-prev") return setPracticeIndex(Math.max(0,practiceIndex-1));
    if (a === "practice-next") return setPracticeIndex(Math.min(practiceList().length-1,practiceIndex+1));
    if (a === "practice-jump") return setPracticeIndex(Number(el.dataset.i));
    if (a === "choose") return choosePractice(Number(el.dataset.i));
    if (a === "submit-written") return submitWritten();
    if (a === "fav") { const id=el.dataset.id, i=state.fav.indexOf(id); i>=0?state.fav.splice(i,1):state.fav.push(id); save(); toast(i>=0?"已取消收藏":"已加入收藏本"); renderCurrentView(); updateShell(); return; }
    if (a === "reset-one") { delete state.answered[el.dataset.id]; save(); renderPractice(); return; }
    if (a === "mark-again") { state.answered[el.dataset.id].correct=false; save(); renderPractice(); return; }
    if (a === "mark-ok") { state.answered[el.dataset.id].correct=true; save(); renderPractice(); return; }
    if (a === "mock-start") {
      const id=el.dataset.id; const cur=state.mock[id];
      if (cur && cur.submitted) { startMock(id); } else startMock(id);
      window.scrollTo({top:0,behavior:"smooth"}); return;
    }
    if (a === "mock-back" || a === "mock-home" || a === "mock-exit") {
      clearInterval(mockTimer); $("#mockWorkspace").classList.remove("active"); delete $("#mockWorkspace").dataset.mock; return renderMockHome();
    }
    const id=currentMockId(), m=mocks.find(x=>x.id===id), s=state.mock[id]; if (!s) return;
    if (a === "mock-choose") { s.answers[el.dataset.id]=Number(el.dataset.i); save(); renderMockWorkspace(); return; }
    if (a === "mock-jump") { mockIndex=Number(el.dataset.i); renderMockWorkspace(); window.scrollTo({top:120,behavior:"smooth"}); return; }
    if (a === "mock-prev") { mockIndex=Math.max(0,mockIndex-1); renderMockWorkspace(); window.scrollTo({top:120,behavior:"smooth"}); return; }
    if (a === "mock-next") { mockIndex=Math.min(27,mockIndex+1); renderMockWorkspace(); window.scrollTo({top:120,behavior:"smooth"}); return; }
    if (a === "mock-submit") { if (confirm("确定交卷吗？交卷后会立即显示客观题成绩与全部解析。")) { s.submitted=true; s.submittedAt=Date.now(); s.index=mockIndex; save(); renderMockWorkspace(); window.scrollTo({top:0,behavior:"smooth"}); } return; }
    if (a === "self-score") { s.selfScores[el.dataset.id]=Number(el.dataset.v); save(); renderMockWorkspace(); return; }
    if (a === "mock-clear") { if (confirm("确定清空本套试卷的作答并重新开始吗？")) { delete state.mock[id]; save(); startMock(id); } return; }
  });

  document.addEventListener("change", e => {
    if (e.target.id === "practiceChapter") { state.practice.chapter=Number(e.target.value); practiceIndex=0; state.practice.index=0; save(); renderPractice(); }
    if (e.target.id === "reviewChapterSelect") { state.reviewChapter=Number(e.target.value); save(); renderReview(); window.scrollTo({top:220,behavior:"smooth"}); }
    if (e.target.id === "mockWritten") { const s=state.mock[currentMockId()]; if (s) { s.texts[e.target.dataset.id || mocks.find(x=>x.id===currentMockId()).items[mockIndex].id]=e.target.value; save(); const bar=$("#mockWorkspace .exam-progress"); if(bar) renderMockWorkspace(); } }
  });
  document.addEventListener("input", e => {
    if (e.target.id === "mockWritten") {
      const s=state.mock[currentMockId()]; if (!s) return; const item=mocks.find(x=>x.id===currentMockId()).items[mockIndex]; s.texts[item.id]=e.target.value; save();
    }
  });
  document.addEventListener("paste", e => {
    const item=[...(e.clipboardData?.items||[])].find(x=>x.type.startsWith("image/"));if(!item)return;
    const target=e.target;if(!["assistantInput","writtenAnswer","mockWritten"].includes(target.id))return;e.preventDefault();const file=item.getAsFile();clipboardImage(file,data=>{
      if(target.id==="assistantInput"){assistantImage={name:"clipboard-image.jpg",data};pastePreview(target,data);return;}
      if(target.id==="writtenAnswer"){pendingPracticeImage=data;pastePreview(target,data);return;}
      const s=state.mock[currentMockId()];if(!s)return;s.images ||= {};const m=mocks.find(x=>x.id===currentMockId());s.images[m.items[mockIndex].id]=data;save();pastePreview(target,data);
    });
  });

  $("#mobileMenu").addEventListener("click", () => $(".sidebar").classList.toggle("open"));
  $("#aiFloatBtn").addEventListener("click", () => { $("#aiFloat").classList.add("open"); initAssistant(); setTimeout(()=>$("#assistantInput").focus(),100); });
  $("#aiFloatClose").addEventListener("click", () => $("#aiFloat").classList.remove("open"));
  document.addEventListener("keydown", e => { if (e.key === "Escape") $(".sidebar").classList.remove("open"); });

  function normalizeState(obj) {
    const defaults = {view:"review",reviewChapter:1,reviewDone:[],examplesOpen:[],practice:{chapter:1,type:"all",index:0},answered:{},fav:[],mock:{},mapOpen:[0],mapChaptersOpen:[],pickerOpen:false,summaryTab:"concepts"};
    const next = Object.assign(defaults, obj || {});
    next.practice = Object.assign({chapter:1,type:"all",index:0}, next.practice || {});
    next.answered ||= {}; next.fav ||= []; next.mock ||= {}; next.reviewDone ||= []; next.examplesOpen ||= []; next.mapOpen ||= [0]; next.mapChaptersOpen ||= [];
    Object.keys(state).forEach(k => delete state[k]); Object.assign(state, next);
    practiceIndex = state.practice.index || 0;
  }
  function setAccount(name) {
    account.user = name || null; account.online = !!name;
    $("#sideUser").textContent = name ? `已登录 · ${name}` : "本地模式";
    $("#logoutBtn").hidden = !name;
  }
  function showAuth(show) { $("#authGate").classList.toggle("hidden", !show); document.body.classList.toggle("auth-locked", show); }
  async function readProgress() {
    const r = await fetch("/api/progress", {credentials:"same-origin", cache:"no-store"});
    if (!r.ok) return null;
    const data = await r.json(); return data.progress || null;
  }
  async function enterAfterAuth(name) {
    setAccount(name);
    try {
      const progress = await readProgress();
      if (progress) normalizeState(progress); else await pushCloud();
    } catch (_) {}
    showAuth(false); renderCurrentView(); updateShell();
  }
  $("#loginForm").addEventListener("submit", async e => {
    e.preventDefault(); const btn=$("#loginBtn"), err=$("#loginError");
    btn.disabled=true; btn.textContent="正在验证…"; err.textContent="";
    try {
      const r=await fetch("/api/login", {method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({username:$("#loginUser").value.trim(),password:$("#loginPass").value,remember:$("#loginRemember").checked})});
      const data=await r.json().catch(()=>({}));
      if (!r.ok) throw new Error(data.error || "登录失败");
      $("#loginPass").value="";
      await enterAfterAuth(data.user);
    } catch (ex) { err.textContent=ex.message || "无法连接学习服务器"; }
    btn.disabled=false; btn.textContent="登录并进入学习";
  });
  $("#logoutBtn").addEventListener("click", async () => {
    await fetch("/api/logout", {method:"POST",credentials:"same-origin"}).catch(()=>{});
    setAccount(null); showAuth(true);
  });
  async function boot() {
    if (STATIC_MODE) { setAccount(null); showAuth(false); renderCurrentView(); updateShell(); return; }
    try {
      const r=await fetch("/api/session", {credentials:"same-origin",cache:"no-store"});
      const data=await r.json();
      if (data.authenticated) return enterAfterAuth(data.user);
    } catch (_) {}
    setAccount(null); showAuth(true); renderCurrentView(); updateShell();
  }
  window.GT_APP = {state,mocks,bank,chapters,get account(){return account;},pushCloud};
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("./sw.js").catch(()=>{});
  boot();
})();
