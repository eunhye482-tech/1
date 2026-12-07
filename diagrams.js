const diagramCaptions = {
  site:"공원에 가면 햇빛이 드는 곳, 사람들이 걷는 길, 비가 고이는 곳을 먼저 찾아봐.",
  plan:"입구에서 갈라진 길이 놀이터와 쉼터로 이어져. 나무는 통행로 한가운데를 피했어.",
  views:"같은 나무와 길을 위에서 보면 배치가, 옆을 잘라 보면 높이와 바닥 아래가 보여.",
  history:"대칭을 맞춘 정원과 자연스럽게 길을 굽힌 정원의 차이를 봐.",
  tree:"큰 교목은 그늘을 만들고, 여러 줄기가 난 낮은 관목은 공간의 경계를 만들 수 있어.",
  leaves:"부채 모양, 손바닥 모양, 바늘 모양처럼 잎의 윤곽부터 달라. 그림은 특징만 보여 줘.",
  soil:"물은 큰 틈이 많은 흙에서 비교적 빨리 내려가. 고운 흙은 물을 더 오래 붙잡기 쉬워.",
  drain:"높은 쪽에서 낮은 쪽으로 물이 흐르고, 낮은 쪽 배수구가 물을 받아.",
  plant:"뿌리분은 뿌리에 붙은 흙이야. 뿌리목은 줄기와 뿌리가 만나는 자리야.",
  paving:"발이 닿는 블록 아래에 깔기층과 다진 기층이 있어.",
  mulch:"흙 위에 덮개를 펼치고 줄기 바로 곁은 비워 둬.",
  prune:"가지가 줄기에 붙는 곳의 도톰한 부분이 가지깃이야. 자를 때 그 부분을 남겨.",
  practical:"첫날에는 도면과 수목 감별, 둘째 날에는 조경시공 작업이 있어. 일정과 준비물은 해당 회차 공지를 확인해."
};

function drawDiagram(canvas, kind) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const ink="#1c4136", leaf="#4e8b59", pale="#d8e9cd", blue="#236695", yellow="#e0a442", soil="#a76c49";
  const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);};
  const dot=(x,y,r,c)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();};
  const line=(points,c=ink,w=4)=>{ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineJoin="round";ctx.lineCap="round";ctx.stroke();};
  const shape=(points,c)=>{ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);ctx.closePath();ctx.fillStyle=c;ctx.fill();};
  const label=(t,x,y,c=ink)=>{ctx.fillStyle=c;ctx.font="bold 22px sans-serif";ctx.textAlign="center";ctx.fillText(t,x,y);};
  const arrow=(x,y,a,b,c=blue)=>{line([[x,y],[a,b]],c,4);const d=Math.atan2(b-y,a-x);line([[a-13*Math.cos(d-.52),b-13*Math.sin(d-.52)],[a,b],[a-13*Math.cos(d+.52),b-13*Math.sin(d+.52)]],c,4);};
  const tree=(x,y,s=1)=>{rect(x-5*s,y-30*s,10*s,30*s,soil);dot(x,y-54*s,27*s,leaf);dot(x-16*s,y-44*s,16*s,leaf);dot(x+15*s,y-43*s,16*s,leaf);};
  const blocks=(x,y)=>{for(let i=0;i<5;i++)rect(x+i*48,y,43,25,i%2?"#b87861":"#ca9677");};
  rect(0,0,600,238,"#f1f6ec");
  switch(kind) {
    case "site":
      dot(106,60,25,yellow); tree(218,149,1.2); arrow(306,90,380,90); rect(300,121,140,23,"#d6bba5"); dot(493,131,27,"#86bed1");
      label("햇빛",104,190);label("그늘",214,190);label("사람길",366,190);label("물 고임",496,190);break;
    case "plan":
      rect(72,28,456,159,pale);line([[300,188],[300,116],[174,81]],"#dca571",23);line([[300,116],[431,81]],"#dca571",23);
      rect(103,50,124,50,"#ffe2a1");rect(383,50,112,50,"#c3dfd8");dot(119,153,22,leaf);dot(480,151,23,leaf);
      label("놀이터",166,83);label("쉼터",441,83);label("입구",300,219);break;
    case "views":
      rect(41,42,237,122,pale);rect(41,105,237,28,"#d6bba5");dot(126,76,25,leaf);rect(322,132,237,32,soil);rect(424,120,135,11,"#d6bba5");tree(397,133,1.2);
      label("평면도 · 위에서",160,207);label("단면도 · 자른 옆모습",440,207);break;
    case "history":
      rect(38,38,243,130,pale);rect(319,38,243,130,pale);line([[159,47],[159,159]],"#c99459",13);
      for(const x of [79,189])for(const y of [58,107])rect(x,y,50,29,leaf);
      line([[332,74],[380,117],[424,119],[492,80],[550,83]],"#5ea4bf",18);dot(387,65,16,leaf);dot(490,139,19,leaf);
      label("정형식 · 좌우 대칭",160,209);label("풍경식 · 부드러운 곡선",439,209);break;
    case "tree":
      line([[48,156],[553,156]],soil,5);tree(176,156,1.8);tree(427,156,.65);tree(451,156,.58);tree(403,156,.5);
      label("교목 · 키 큰 나무",175,203);label("관목 · 키 작은 나무",432,203);break;
    case "leaves":
      shape([[109,142],[64,61],[77,44],[97,40],[112,54],[125,40],[145,44],[161,61]],leaf);line([[109,142],[109,157]],ink,4);
      shape([[300,144],[254,116],[267,98],[242,73],[276,77],[280,48],[298,69],[313,34],[326,75],[352,60],[341,95],[361,109],[328,130]],leaf);
      for (const x of [451,468,489,510,526])line([[489,144],[x,51]],leaf,5);
      label("부채 모양",109,202);label("손바닥 모양",300,202);label("바늘 모양",489,202);break;
    case "soil":
      for (const [shift,r] of [[0,10],[292,4]]) {
        rect(47+shift,67,214,97,"#dbae7b");
        for(let y=0;y<4;y++)for(let x=0;x<(r===10?7:13);x++)dot(60+shift+x*(r===10?27:15)+(y%2)*4,79+y*21,r,soil);
        arrow(150+shift,36,150+shift,r===10?175:110);
      }
      label("모래 · 틈이 큼",153,209);label("고운 흙 · 틈이 작음",446,209);break;
    case "drain":
      shape([[42,68],[513,148],[552,148],[552,185],[42,185]],pale);line([[42,68],[513,148]],soil,8);arrow(212,70,395,105);
      rect(497,146,55,26,ink);line([[505,154],[540,154]],"#c1ddd0",4);label("높은 곳",100,43);label("배수구",521,212);break;
    case "plant":
    case "mulch":
      rect(45,125,510,66,"#d7b696");tree(301,126,1.45);dot(301,155,34,soil);
      line([[301,130],[301,158],[278,169]],"#f4cf99",4);line([[301,155],[327,169]],"#f4cf99",4);
      if(kind==="mulch"){rect(101,114,159,12,"#93502f");rect(341,114,159,12,"#93502f");label("덮개",148,101);label("줄기 곁은 비워 두기",300,217);}
      else{arrow(433,93,319,124);arrow(167,168,264,153);label("뿌리목",459,85);label("뿌리분",121,174);}
      break;
    case "paving":
      blocks(55,48);rect(55,77,235,22,"#ead2aa");rect(55,101,235,42,"#a89580");rect(55,145,235,42,soil);
      for(const [y,t] of [[67,"보도블록"],[93,"깔기층"],[128,"다진 기층"],[173,"바닥 흙"]]){line([[303,y-5],[372,y-5]],ink,2);label(t,447,y);}break;
    case "prune":
      line([[256,199],[256,47]],soil,38);line([[269,129],[465,57]],soil,21);dot(280,125,14,"#82563f");line([[311,106],[321,136]],"#b44738",5);arrow(168,100,267,122);label("가지깃",125,97);label("자르는 위치",453,152);arrow(434,140,325,125);break;
    case "practical":
      for(const [i,t] of ["도면","수목 감별","시공"].entries()){const x=35+i*190;rect(x,46,154,115,i%2?pale:"#e3eee7");label(t,x+77,116);}
      arrow(189,103,224,103);arrow(379,103,414,103);label("첫날",204,204);label("둘째 날",492,204);break;
  }
}
