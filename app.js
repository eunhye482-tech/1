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
const modeLabels = {written:"필기", practical:"실기"};
const modeDescriptions = {
  written:"기출에서 나오는 주제와 현행 출제범위를 바탕으로 새로 만든 연습문제야. 각 문항에서 답을 고르면 바로 이유를 볼 수 있어.",
  practical:"큐넷의 작업형 분야에 맞춘 학습용 문제야. 도면 읽기, 수목 특징 구별, 시공 순서와 안전을 확인해."
};
const state = {
  written:{ index:0, answers:{} },
  practical:{ index:0, answers:{} }
};
const key = "landscape-study-answers-v1";
try {
  const saved=JSON.parse(localStorage.getItem(key) || "{}");
  for(const mode of Object.keys(state)){
    const index=saved[mode]?.index;
    if(Number.isInteger(index) && index>=0 && index<50) state[mode].index=index;
    for(const [i, answer] of Object.entries(saved[mode]?.answers ?? {})) {
      if(/^\d+$/.test(i) && Number(i)<50 && Number.isInteger(answer) && answer>=0 && answer<4) state[mode].answers[i]=answer;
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
  <section><h2>어디부터 볼까?</h2><div class="card-grid">
    <a class="card card-link" href="#learn"><h3>그림 개념서</h3><p>공원을 조사하고, 나무를 심고, 돌보는 과정을 그림으로 읽어.</p></a>
    <a class="card card-link" href="#written"><h3>필기 50문항</h3><p>설계, 재료, 시공, 관리에서 자주 나오는 개념을 풀어 봐.</p></a>
    <a class="card card-link" href="#practical"><h3>실기 50문항</h3><p>도면과 나무를 알아보고 실제 작업 순서를 확인해.</p></a>
  </div></section>`;
}
function learn() {
  return `<p class="eyebrow">그림 개념서</p><h1>공원을 만드는 순서</h1><p class="lead">조사는 자리를 살펴보는 일, 설계는 무엇을 어디에 둘지 그리는 일, 시공은 직접 만드는 일이야. 그다음에는 오래 쓸 수 있게 관리해.</p>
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
  const attempted=Object.keys(answers).length;
  const correct=Object.values(answers).filter(answer=>answer===0).length;
  return `<div class="article"><p class="eyebrow">${mode==="written"?"기출 주제 연습":"작업형 대비 연습"}</p>
    <h1>${modeLabels[mode]} 50문항</h1><p>${modeDescriptions[mode]} <a href="#resources">${mode==="written"?"과년도 기출 보기":"실기 공개문제 보기"}</a></p>
    <section class="card quiz" aria-labelledby="question"><div class="quiz-meta"><span>${topic}</span><span>${index+1} / ${deck.length}문항</span></div>
      <h2 id="question" tabindex="-1">${prompt}</h2>
      <div class="options">${optionOrder(index,mode).map(i=>
        `<button type="button" data-answer="${i}" ${selected===undefined?"":"disabled"} class="${selected===undefined?"":i===0?"correct":i===selected?"incorrect":""}">${choices[i]}${selected!==undefined&&i===0?" · 정답":selected===i?" · 내가 고른 답":""}</button>`).join("")}</div>
      <div class="feedback" role="status">${selected===undefined?"":`<strong>${selected===0?"맞았어!":"정답은 "+choices[0]+"이야."}</strong> <span>${explanation}</span>`}</div>
      <div class="actions"><button type="button" class="secondary" data-step="-1" ${index===0?"disabled":""}>이전 문제</button><button type="button" data-step="1" ${index+1===deck.length?"disabled":""}>다음 문제</button></div>
    </section>
    <div class="quiz-meta"><label>문제 번호 <select id="jump">${deck.map((_,i)=>`<option value="${i}" ${index===i?"selected":""}>${i+1}번${answers[i]===undefined?"":answers[i]===0?" · 정답":" · 오답"}</option>`).join("")}</select></label><span>푼 문제 ${attempted} · 정답 ${correct}</span></div>
    ${attempted===deck.length?'<p class="takeaway">50문항을 모두 풀었어. 문제 번호에서 오답 표시를 골라 해설을 다시 읽을 수 있어.</p>':""}</div>`;
}
function route() {
  const hash=location.hash.slice(1);
  if(hash==="main") return;
  const match=/^lesson-(\d+)$/.exec(hash);
  const lesson=match?Number(match[1]):-1;
  if(lesson>=0&&lesson<concepts.length) main.innerHTML=lessonPage(lesson);
  else if(hash==="learn") main.innerHTML=learn();
  else if(hash==="resources") main.innerHTML=resources();
  else if(Object.hasOwn(state,hash)) main.innerHTML=practice(hash);
  else main.innerHTML=home();
  main.querySelectorAll("[data-diagram]").forEach(canvas=>drawDiagram(canvas,canvas.dataset.diagram));
  document.querySelectorAll("nav a").forEach(a=>{
    if(a.hash===location.hash || (match&&a.hash==="#learn")) a.setAttribute("aria-current","page");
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
route();
