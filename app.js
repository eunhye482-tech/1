const main = document.querySelector("#main");
const groups = [...new Set(concepts.map(lesson => lesson[0]))];
const materials = [
  ["공식 출제기준", "필기와 실기에서 어떤 내용을 평가하는지 볼 수 있어.", "https://www.q-net.or.kr/cst006.do?artlSeq=5213456&brdId=Q006&code=1202&gSite=Q&id=cst00602"],
  ["큐넷 실기 공개문제", "도면과 작업형 과제 예시를 시험기관 자료로 확인해.", "https://www.q-net.or.kr/cst006.do?artlSeq=5011088&brdId=Q006&code=1204&gSite=Q&id=cst00602"],
  ["큐넷 준비물 안내", "시험 날짜와 장소에 해당하는 지참 준비물을 확인해.", "https://www.q-net.or.kr/rcv013.do?JM_CD=7900&SELFLD_CD=00&SERIES_CD=04&gSite=Q&id=rcv01314s01"],
  ["2016년 1월 필기 기출", "과년도 원문과 답을 외부 기출문제 사이트에서 풀어 볼 수 있어.", "https://www.comcbt.com/xe/jx/2283905"],
  ["2016년 7월 필기 기출", "과년도 문제와 해설을 함께 확인할 수 있어.", "https://cbtbank.kr/exam/jx20160710"]
];
const videos = [
  ["공원 도면 그리기", "길과 데크의 위치를 평면도에 어떻게 옮기는지 봐.", "https://www.youtube.com/watch?v=kxPh9WZgxEU"],
  ["수목 감별 21–40", "영상에서 잎, 가지, 수형을 각각 찾아봐.", "https://www.youtube.com/watch?v=DAlHjD20Nf4"],
  ["비슷한 나무 비교하기", "표준수종을 과별로 묶어 비교하는 영상이야.", "https://www.youtube.com/watch?v=Cwd3kpJhwbg"],
  ["잔디 붙이기와 씨 뿌리기", "잔디판을 놓는 작업과 종자를 뿌리는 작업을 비교해.", "https://www.youtube.com/watch?v=cuYS_cD0gOI"]
];
const modeLabels = {written:"필기", practical:"실기", "mid-written":"중급 필기", "mid-practical":"중급 실기", "high-written":"고급 필기", "high-practical":"고급 실기"};
const modeDescriptions = {
  written:"기출에서 나오는 주제와 현행 출제범위를 바탕으로 새로 만든 연습문제야. 각 문항에서 답을 고르면 바로 이유를 볼 수 있어.",
  practical:"큐넷의 작업형 분야에 맞춘 학습용 문제야. 도면 읽기, 수목 특징 구별, 시공 순서와 안전을 확인해.",
  "mid-written":"조건을 읽고 축척, 경사, 재료 수량을 계산해. 단위를 맞춘 뒤 답을 골라 봐.",
  "mid-practical":"도면을 현장에 옮기는 치수를 계산하고 작업 순서를 확인해.",
  "high-written":"조경산업기사 필기의 주요 개념과 계산을 연습해. 실제 기출은 종목·날짜·번호를 표시했어.",
  "high-practical":"조경산업기사 실기에 맞춘 도면 검토·적산·검수 연습이야. 계산과 판단을 글로 써 보는 과제도 있어."
};
const state = Object.fromEntries(Object.keys(questionSets).map(mode => [mode, {index:0, answers:{}}]));
const key = "landscape-study-answers-v2";
try {
  const currentSave=localStorage.getItem(key);
  const saved=JSON.parse(currentSave || localStorage.getItem("landscape-study-answers-v1") || "{}");
  for(const mode of Object.keys(state)){
    if (!currentSave && mode.startsWith("high")) continue;
    const index=saved[mode]?.index;
    if(Number.isInteger(index) && index>=0 && index<questionSets[mode].length) state[mode].index=index;
    for(const [i, answer] of Object.entries(saved[mode]?.answers ?? {})) {
      if(/^\d+$/.test(i) && Number(i)<questionSets[mode].length && Number.isInteger(answer) && answer>=0 && answer<4) state[mode].answers[i]=answer;
    }
  }
} catch { /* Practice can continue without storage. */ }
function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch{/* In-memory state is still available. */}}

function illustration(kind) {
  return `<figure><canvas width="600" height="238" data-diagram="${kind}" role="img" aria-label="${diagramCaptions[kind]}"></canvas><figcaption>${diagramCaptions[kind]}</figcaption></figure>`;
}
function home() {
  return `<section class="hero">
    <div><p class="eyebrow">조경기능사 첫걸음</p><h1>공원 한 바퀴</h1>
    <p class="lead">나무 그늘은 어디에 생길까? 비가 오면 길에 떨어진 물은 어디로 갈까? 동네 공원에서 보던 장면으로 조경을 배워 보자.</p>
    <div class="actions"><a class="button" href="#learn">그림으로 배우기</a><a class="button secondary" href="#written">필기 문제 풀기</a></div></div>
    ${illustration("plan")}
  </section>
  <section><h2>학습 단계 고르기</h2><div class="card-grid level-chooser"><a class="card card-link" href="#learn"><h3>초급</h3><p>처음 보는 말도 그림으로 이해해.</p></a><a class="card card-link" href="#mid"><h3>중급</h3><p>중학생 수준의 계산과 현장 판단으로 연습해.</p></a><a class="card card-link" href="#high"><h3>고급</h3><p>조경산업기사 수준의 설계·식재·시공·관리 판단을 연습해.</p></a></div></section><section><h2>초급부터 시작하기</h2><div class="card-grid">
    <a class="card card-link" href="#learn"><h3>그림 개념서</h3><p>공원을 조사하고, 나무를 심고, 돌보는 과정을 그림으로 읽어.</p></a>
    <a class="card card-link" href="#written"><h3>필기 50문항</h3><p>설계, 재료, 시공, 관리에서 자주 나오는 개념을 풀어 봐.</p></a>
    <a class="card card-link" href="#practical"><h3>실기 50문항</h3><p>도면과 나무를 알아보고 실제 작업 순서를 확인해.</p></a>
  </div></section>`;
}
function learn() {
  return `<p class="eyebrow">초급 · 그림 개념서</p><h1>공원을 만드는 순서</h1><p class="lead">조사는 자리를 살펴보는 일, 설계는 무엇을 어디에 둘지 그리는 일, 시공은 직접 만드는 일이야. 그다음에는 오래 쓸 수 있게 관리해.</p>
    <div class="card-grid">${groups.map(group=>{
      const lessons=concepts.map((lesson,i)=>({lesson,i})).filter(({lesson})=>lesson[0]===group);
      return `<section class="card"><p class="eyebrow">${group}</p><h2>${lessons[0].lesson[1]}</h2><ul class="link-list">${lessons.map(({lesson,i})=>`<li><a href="#lesson-${i}">${lesson[2]}</a></li>`).join("")}</ul></section>`;
    }).join("")}</div>`;
}
function lessonPage(index) {
  const [group,,title,scene,detail,point,kind]=concepts[index];
  const followups=kind==="views"?[videos[0]]:kind==="leaves"?videos.slice(1,3):["plant","paving","practical"].includes(kind)?[videos[3]]:[];
  return `<article class="article"><a class="eyebrow" href="#learn">그림 개념서 · ${group}</a><h1>${title}</h1>
    <p class="lead">${scene}</p>${illustration(kind)}
    <section class="card"><h2>어떤 뜻일까?</h2><p>${detail}</p><p class="takeaway">${point}</p></section>
    ${followups.length?`<section><h2>영상으로 더 보기</h2>${sourceCards(followups)}</section>`:""}
    <div class="actions">${index>0?`<a class="button secondary" href="#lesson-${index-1}">이전 그림</a>`:""}
    <a class="button" href="${index+1<concepts.length?`#lesson-${index+1}`:"#learn"}">${index+1<concepts.length?"다음 그림":"개념서 목차"}</a></div></article>`;
}
function sourceCards(items) {
  return `<div class="card-grid">${items.map(([title,summary,url])=>
    `<a class="card card-link" href="${url}" target="_blank" rel="noopener"><h3>${title}</h3><p>${summary}</p></a>`).join("")}</div>`;
}
function resources() {
  return `<h1>영상·공개문제</h1><p class="lead">그림으로 개념을 잡은 뒤 실제 도면, 수목, 작업 모습을 살펴봐.</p>
    <section><h2>작업 영상</h2>${sourceCards(videos)}</section>
    <section><h2>공식 안내와 과년도 문제</h2>${sourceCards(materials)}</section>`;
}
function optionOrder(index, mode) {
  const order=[0,1,2,3];
  let seed=(index+1)*(mode==="written"?2593:3257);
  for(let i=3;i>0;i--){seed=(seed*1664525+1013904223)>>>0;const j=seed%(i+1);[order[i],order[j]]=[order[j],order[i]];}
  return order;
}
function practice(mode) {
  const deck=questionSets[mode];
  const {index,answers}=state[mode];
  const [topic,prompt,...rest]=deck[index];
  const choices=rest.slice(0,4), explanation=rest[4];
  const selected=answers[index];
  const provenance=questionProvenance[mode]?.[index];
  const attempted=Object.keys(answers).length;
  const correct=Object.values(answers).filter(answer=>answer===0).length;
  return `<div class="article"><p class="eyebrow">${mode==="written"?"기출 주제 연습":"작업형 대비 연습"}</p>
    <h1>${modeLabels[mode]} ${deck.length}문항</h1><p>${modeDescriptions[mode]}</p>
    <section class="card quiz" aria-labelledby="question"><div class="quiz-meta"><span>${topic}</span><span>${index+1} / ${deck.length}문항</span></div>
      <h2 id="question" tabindex="-1">${prompt}</h2>
      ${provenance ? `<p class="provenance">${provenance}</p>` : mode.startsWith("high") ? '<p class="provenance">출제 유형 연습</p>' : ""}
      <div class="options">${optionOrder(index,mode).map(i=>
        `<button type="button" data-answer="${i}" ${selected===undefined?"":"disabled"} class="${selected===undefined?"":i===0?"correct":i===selected?"incorrect":""}">${choices[i]}${selected!==undefined&&i===0?" · 정답":selected===i?" · 내가 고른 답":""}</button>`).join("")}</div>
      <div class="feedback" role="status">${selected===undefined?"":`<strong>${selected===0?"맞았어!":"정답은 "+choices[0]+"이야."}</strong> <span>${explanation}</span>`}</div>
      <div class="actions"><button type="button" class="secondary" data-step="-1" ${index===0?"disabled":""}>이전 문제</button><button type="button" data-step="1" ${index+1===deck.length?"disabled":""}>다음 문제</button></div>
    </section>
    <div class="quiz-meta"><label>문제 번호 <select id="jump">${deck.map((_,i)=>`<option value="${i}" ${index===i?"selected":""}>${i+1}번${answers[i]===undefined?"":answers[i]===0?" · 정답":" · 오답"}</option>`).join("")}</select></label><span>푼 문제 ${attempted} · 정답 ${correct}</span></div>
    ${attempted===deck.length?'<p class="takeaway">모든 문항을 풀었어. 문제 번호에서 오답 표시를 골라 해설을 다시 읽을 수 있어.</p>':""}</div>`;
}
function route() {
  const hash=location.hash.slice(1);
  if(hash==="main") return;
  const match=/^lesson-(\d+)$/.exec(hash);
  const lesson=match?Number(match[1]):-1;
  const higher=/^(mid|high)-lesson-(\d+)$/.exec(hash);
  if (higher && Number(higher[2])<differentiatedLessons[higher[1]].length) main.innerHTML=higherLesson(higher[1],Number(higher[2]));
  else if (hash==="mid" || hash==="high") main.innerHTML=levelPage(hash);
  else if (hash==="high-work") main.innerHTML=workPage();
  else if(lesson>=0&&lesson<concepts.length) main.innerHTML=lessonPage(lesson);
  else if(hash==="learn") main.innerHTML=learn();
  else if(hash==="resources") main.innerHTML=resources();
  else if(Object.hasOwn(state,hash)) main.innerHTML=practice(hash);
  else main.innerHTML=home();
  main.querySelectorAll("[data-diagram]").forEach(canvas=>drawDiagram(canvas,canvas.dataset.diagram));
  main.querySelectorAll("[data-level-graphic]").forEach(drawLevelGraphic);
  document.querySelectorAll("nav a").forEach(a=>{
    if(a.hash===location.hash || ((match || ["written","practical"].includes(hash))&&a.hash==="#learn") || (hash.startsWith("mid-")&&a.hash==="#mid") || (hash.startsWith("high-")&&a.hash==="#high")) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function rerenderPractice(mode) {
  main.innerHTML=practice(mode);
  main.querySelector("#question").focus({preventScroll:true});
  save();
}
main.addEventListener("click",event=>{
  const button=event.target.closest("button");
  const mode=location.hash.slice(1);
  if(!button || !Object.hasOwn(state,mode))return;
  const current=state[mode];
  if(button.dataset.answer!==undefined && current.answers[current.index]===undefined) {
    current.answers[current.index]=Number(button.dataset.answer);
    rerenderPractice(mode);
  }
  if(button.dataset.step!==undefined && !button.disabled) {
    current.index+=Number(button.dataset.step);
    rerenderPractice(mode);
  }
});
main.addEventListener("change",event=>{
  const mode=location.hash.slice(1);
  if(event.target.id!=="jump" || !Object.hasOwn(state,mode))return;
  state[mode].index=Number(event.target.value);
  rerenderPractice(mode);
});
window.addEventListener("hashchange",route);


const questionProvenance = {
  "high-written": {
    0: "조경산업기사 실제 기출 · 2020년 8월 22일 필기 18번 · CBT문제은행 수록"
  }
};
const levelInfo = {
  mid: {name:"중급", title:"그림을 보고 내가 판단하기", lead:"공원 도면에 표시된 거리, 높이, 나무의 특징을 읽어. 학습 그림의 숫자나 표시를 따라가고 직접 한 번 답을 생각해 봐."},
  high: {name:"고급", title:"조경산업기사 개념서", lead:"조경계획 및 설계, 조경식재시공, 조경시설물시공, 조경관리 순으로 읽어. 도면과 수량이 맞는지, 조건이 충돌하면 무엇부터 확인할지 근거를 찾아."}
};
const industrialStandard="https://www.q-net.or.kr/cst006.do?artlSeq=5213455&brdId=Q006&gSite=Q&id=cst00602";

function levelPage(mode) {
  const {name,title,lead}=levelInfo[mode];
  const rows=differentiatedLessons[mode];
  const topics=[...new Set(rows.map(row=>row[0]))];
  return `<p class="eyebrow">공원 한 바퀴 · ${name}</p><h1>${title}</h1><p class="lead">${lead}</p>
    <div class="actions"><a class="button" href="#${mode}-written">필기 50문항</a><a class="button secondary" href="#${mode}-practical">실기 50문항</a>
    ${mode==="high"?'<a class="button secondary" href="#high-work">도면·필답형 과제</a>':""}</div>
    <section><h2>단원 목차</h2><div class="card-grid">${topics.map(group=>
      `<section class="card"><h3>${group}</h3><ul class="link-list">${rows.map(([section,topic],i)=>
        section===group?`<li><a href="#${mode}-lesson-${i}">${topic}</a></li>`:"").join("")}</ul></section>`).join("")}</div></section>
    ${mode==="high"?`<p class="level-source"><a href="${industrialStandard}">큐넷 조경산업기사 출제기준</a></p>`:""}`;
}
function higherLesson(mode,index) {
  const rows=differentiatedLessons[mode];
  const [section,title,scene,method,check,answer,kind,legend]=rows[index];
  const intermediate=mode==="mid";
  const application=intermediate
    ? `<section class="card"><h2>직접 생각해 보기</h2><p>${check}</p><details><summary>이유와 답 보기</summary><p>${answer}</p></details></section>`
    : `<section class="card"><h2>판단 근거</h2><p>${check}</p><p class="takeaway">${answer}</p></section>`;
  return `<article class="article ${mode}-lesson"><a class="eyebrow" href="#${mode}">${levelInfo[mode].name} · ${section}</a>
    <h1>${title}</h1><p class="lead">${scene}</p>${levelFigure(mode,kind,legend)}
    <section class="card"><h2>${intermediate?"그림 읽는 법":"설계·시공 기준으로 해석하기"}</h2><p>${method}</p></section>${application}
    <div class="actions">${index>0?`<a class="button secondary" href="#${mode}-lesson-${index-1}">이전 단원</a>`:""}
    <a class="button" href="${index+1<rows.length?`#${mode}-lesson-${index+1}`:`#${mode}`}">${index+1<rows.length?"다음 단원":"단계 목차"}</a>
    <a href="#${mode}-written">필기 연습</a><a href="#${mode}-practical">실기 연습</a></div></article>`;
}

const workTasks = [
  ["도면 작업","아래 구역은 동서 24m×남북 16m의 소공원이다. 입구는 남쪽 가운데에 두고 북동쪽 기존 교목은 보전한다. 가로 6m·세로 4m의 쉼터와 폭 2m의 보행로를 놓아라. 축척 1:200으로 시설 치수를 잡고 단면선 하나를 정해, 절단하는 시설 순서를 메모하라.","대지 도면은 12cm×8cm, 쉼터는 3cm×2cm, 보행로 폭은 1cm다. 입구부터 쉼터가 연결되고 보전 구역을 침범하지 않는지 먼저 검수한다. 단면선 위치와 보는 방향을 표시하고, 평면의 교차 순서를 단면에 옮긴다.","plan","남쪽 입구~보행 연결~보전 구역 확인"],
  ["필답형 · 계획고와 적산","포장 시작점 표고 101.30m에서 16m 떨어진 집수구까지 1.5% 하향 구배를 둔다. 폭 2m의 산책로에 15cm 두께 기층을 설치한다. 집수구 표고와 기층의 정미 체적을 식과 단위까지 써라.","높이차는 16×0.015=0.24m, 집수구 표고는 101.30−0.24=101.06m다. 경로 평면 면적은 16×2=32m²이고 정미 체적은 32×0.15=4.8m³다. 여기에는 현장 여유나 체적 변화가 반영되지 않았다.","profile","시점 101.30 m~집수구 표고~16 m · 하향 1.5%"],
  ["필답형 · 품질과 공정","포장이 반복해서 내려앉고 데크 옆 같은 위치에 물도 고인다. 조사 항목과 시공 품질을 확인할 순서를 써라. 표면, 하부 구조, 배수 세 가지를 포함하라.","표면 저점과 기준고를 재고 물길을 확인한다. 침하 구역의 노상·기층 다짐과 두께, 깔기층의 균일성, 끝단 고정을 조사한다. 배수 경로와 방류구의 성능을 확인한 뒤 원인 부위부터 보수하고 표면 구배와 평탄성을 재검사한다.","layers","표층~깔기층~기층~노상"]
];

function workPage() {
  return `<article class="article"><a class="eyebrow" href="#high">고급 · 조경산업기사</a><h1>도면·필답형 과제</h1>
    <p class="lead">조경산업기사의 도면 작업과 필답형에 맞춰 만든 연습 과제야. 조건을 읽고 답안을 쓴 뒤 점검 기준을 펼쳐 봐.</p>
    ${workTasks.map(([title,prompt,solution,kind,legend],i)=>`<section class="card"><h2>${title}</h2><p>${prompt}</p>
    ${levelFigure("high",kind,legend)}
    <label for="task-${i}">내 설계·계산·검수 메모</label><textarea id="task-${i}" rows="4"></textarea>
    <details><summary>예시 답안과 점검 기준</summary><p>${solution}</p></details></section>`).join("")}
    <div class="actions"><a class="button secondary" href="#high-practical">고급 실기 문제</a></div></article>`;
}
route();
