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
  "high-written":"공개 기출 문항과 기출·출제범위를 바탕으로 재구성한 문제를 풀어. 실제 기출은 회차와 문항 번호를 표시해.",
  "high-practical":"큐넷 공개과제의 작업 영역을 바탕으로 재구성한 연습이야. 과제의 조건, 시공 과정, 검수 기준을 확인해."
};
const state = Object.fromEntries(Object.keys(questionSets).map(mode => [mode, {index:0, answers:{}}]));
const key = "landscape-study-answers-v1";
try {
  const saved=JSON.parse(localStorage.getItem(key) || "{}");
  for(const mode of Object.keys(state)){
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
  <section><h2>학습 단계 고르기</h2><div class="card-grid level-chooser"><a class="card card-link" href="#learn"><h3>초급</h3><p>처음 보는 말도 그림으로 이해해.</p></a><a class="card card-link" href="#mid"><h3>중급</h3><p>중학생 수준의 계산과 현장 판단으로 연습해.</p></a><a class="card card-link" href="#high"><h3>고급</h3><p>고등학생·성인 수준의 시험 용어와 문제로 연습해.</p></a></div></section><section><h2>초급부터 시작하기</h2><div class="card-grid">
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
  if (higher && Number(higher[2])<levelLessons.length) main.innerHTML=higherLesson(higher[1],Number(higher[2]));
  else if (hash==="mid" || hash==="high") main.innerHTML=levelPage(hash);
  else if (hash==="high-work") main.innerHTML=workPage();
  else if(lesson>=0&&lesson<concepts.length) main.innerHTML=lessonPage(lesson);
  else if(hash==="learn") main.innerHTML=learn();
  else if(hash==="resources") main.innerHTML=resources();
  else if(Object.hasOwn(state,hash)) main.innerHTML=practice(hash);
  else main.innerHTML=home();
  main.querySelectorAll("[data-diagram]").forEach(canvas=>drawDiagram(canvas,canvas.dataset.diagram));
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
    0: "실제 기출 · 2016년 7월 10일 필기 2번 · CBT문제은행 수록"
  }
};
questionSets["high-written"].unshift([
  "조경사",
  "영국 튜터왕조에서 유행했던 화단으로 낮게 깎은 회양목 등으로 화단을 여러 가지 기하학적 문양으로 구획 짓는 것은?",
  "매듭화단", "기식화단", "카펫화단", "경재화단",
  "매듭화단은 낮은 식물을 다듬어 끈이 얽힌 듯한 무늬를 만들고, 그 안을 나눠 꾸민 화단이야."
]);
questionSets["high-written"].pop();

const levelInfo = {
  mid: {name:"중급", lead:"학교 정원이나 공원을 떠올리면서 도면의 cm를 실제 m로 바꾸고, 물길·식재·관리 순서를 이유와 함께 설명해 봐."},
  high: {name:"고급", lead:"시험 용어를 읽고 조건을 식으로 바꿔 봐. 도면과 시공 결과를 무엇으로 검사할지도 함께 배워."}
};

function levelPage(mode) {
  const {name,lead}=levelInfo[mode];
  const topics=[...new Set(levelLessons.map(row=>row[0]))];
  return `<p class="eyebrow">조경기능사 · ${name}</p><h1>${name} 개념서</h1><p class="lead">${lead}</p>
    <div class="actions"><a class="button" href="#${mode}-written">필기 50문항</a><a class="button secondary" href="#${mode}-practical">실기 50문항</a>
    ${mode==="high"?'<a class="button secondary" href="#high-work">작업형 과제</a>':""}</div>
    <section><h2>단원 목차</h2><div class="card-grid">${topics.map(group=>
      `<section class="card"><h3>${group}</h3><ul class="link-list">${levelLessons.map(([section,title],i)=>
        section===group?`<li><a href="#${mode}-lesson-${i}">${title}</a></li>`:"").join("")}</ul></section>`).join("")}</div></section>`;
}
function higherLesson(mode,index) {
  const [section,title,kind,mid,high,point]=levelLessons[index];
  return `<article class="article"><a class="eyebrow" href="#${mode}">${levelInfo[mode].name} · ${section}</a>
    <h1>${title}</h1><p class="lead">${mode==="mid"?mid:high}</p>${illustration(kind)}
    <section class="card"><h2>현장에서 이렇게 판단해</h2><p class="takeaway">${point}</p></section>
    <div class="actions">${index>0?`<a class="button secondary" href="#${mode}-lesson-${index-1}">이전 단원</a>`:""}
    <a class="button" href="${index+1<levelLessons.length?`#${mode}-lesson-${index+1}`:`#${mode}`}">${index+1<levelLessons.length?"다음 단원":"단계 목차"}</a>
    <a href="#${mode}-written">필기 연습</a><a href="#${mode}-practical">실기 연습</a></div></article>`;
}

const workTasks = [
  ["도면 과제","가로 16m, 세로 10m의 소공원이야. 남쪽 가운데에 입구를 두고, 동쪽에 가로 4m·세로 3m 쉼터를 배치해. 폭 2m 길을 입구에서 쉼터까지 이어. 축척은 1:200이야.","축척 1:200에서 외곽은 8cm×5cm, 쉼터는 2cm×1.5cm, 길 폭은 1cm야. 남쪽 가운데와 동쪽 쉼터가 실제로 연결되는지 그림을 확인해."],
  ["수목 감별 과제","나뭇가지의 바늘잎이 길고 단면처럼 모아 보니 한 묶음에 다섯 개다. 성숙한 열매에는 식용 잣이 있다. 수목 이름과 그렇게 판단한 단서 두 가지를 적어.","잣나무. 바늘잎이 5개씩 묶이고 잣이 열매에 들어 있다는 단서를 같이 썼는지 확인해."],
  ["시공 과제","보도블록을 깔 공원길을 인수했어. 기준점은 있지만 흙이 울퉁불퉁하고, 길 끝에 배수구가 있어. 시공 시작부터 검수까지 해야 할 일을 순서대로 적어.","기준고·배수 방향을 확인하고 바닥을 고른 뒤 다져. 기층과 깔기층을 설계 높이에 맞추고 가장자리와 블록을 고정해. 완성면의 높이·평탄·물 흐름을 확인하고 정리해."]
];

function workPage() {
  return `<article class="article"><a class="eyebrow" href="#high">고급</a><h1>작업형 과제</h1>
    <p class="lead">공개 시험의 작업 영역을 바탕으로 새로 구성했어. 조건을 읽고 답안을 써 본 뒤 점검 기준을 펼쳐 봐.</p>
    ${workTasks.map(([title,prompt,solution],i)=>`<section class="card"><h2>${title}</h2><p>${prompt}</p>
    <label for="task-${i}">내 설계·작업 메모</label><textarea id="task-${i}" rows="4"></textarea>
    <details><summary>예시 답안과 점검 기준</summary><p>${solution}</p></details></section>`).join("")}
    <div class="actions"><a class="button secondary" href="#high-practical">실기 계산·판단 문제</a></div></article>`;
}

route();
