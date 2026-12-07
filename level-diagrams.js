function levelFigure(mode,kind,legend) {
  const labels=legend.split("~");
  return `<figure class="level-diagram ${mode}">
    <canvas width="640" height="238" data-level-graphic="${kind}" data-level-mode="${mode}" data-label-count="${labels.length}" role="img" aria-label="${labels.join(". ")}"></canvas>
    <figcaption><ol>${labels.map((label,i)=>`<li><b>${i+1}</b>${label}</li>`).join("")}</ol></figcaption>
  </figure>`;
}

function drawLevelGraphic(canvas) {
  const c=canvas.getContext("2d");
  if(!c)return;
  const advanced=canvas.dataset.levelMode==="high";
  const ink=advanced?"#213865":"#2e5843", accent=advanced?"#315795":"#397b61";
  const pale=advanced?"#dee9f6":"#dcecdf", blue="#31759e", orange="#b85b29", soft="#f0c8a6";
  const box=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,h);};
  const dot=(x,y,r,fill)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();};
  const stroke=(pts,color=ink,w=3)=>{c.beginPath();c.moveTo(...pts[0]);for(const pt of pts.slice(1))c.lineTo(...pt);c.strokeStyle=color;c.lineWidth=w;c.lineCap="round";c.lineJoin="round";c.stroke();};
  const poly=(pts,fill)=>{c.beginPath();c.moveTo(...pts[0]);for(const pt of pts.slice(1))c.lineTo(...pt);c.closePath();c.fillStyle=fill;c.fill();};
  const number=(n,x,y)=>{dot(x,y,15,accent);c.fillStyle="#fff";c.font="bold 17px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText(n,x,y+.5);};
  const arrow=(x,y,X,Y,color=ink)=>{const a=Math.atan2(Y-y,X-x);stroke([[x,y],[X,Y]],color);stroke([[X-11*Math.cos(a-.5),Y-11*Math.sin(a-.5)],[X,Y],[X-11*Math.cos(a+.5),Y-11*Math.sin(a+.5)]],color);};
  box(0,0,640,238,advanced?"#f0f5fb":"#f0f6ef");
  if(advanced){
    for(let x=20;x<640;x+=20)stroke([[x,0],[x,238]],"#e3ecf8",1);
    for(let y=20;y<238;y+=20)stroke([[0,y],[640,y]],"#e3ecf8",1);
  }
  switch(canvas.dataset.levelGraphic){
    case "plan":
      box(43,32,545,175,pale);stroke([[81,182],[241,132],[393,126],[548,60]],"#d6b397",24);dot(145,72,32,"#83ad87");dot(491,157,35,"#b4dbea");number(1,145,72);number(2,316,127);number(3,491,157);break;
    case "dimension":
      box(186,57,260,130,pale);stroke([[186,34],[446,34]],ink);stroke([[186,24],[186,46]],ink);stroke([[446,24],[446,46]],ink);
      stroke([[468,57],[468,187]],ink);stroke([[458,57],[478,57]],ink);stroke([[458,187],[478,187]],ink);number(1,316,34);number(2,468,122);number(3,316,122);break;
    case "profile":
      box(73,174,492,15,pale);stroke([[84,65],[552,153]],orange,6);stroke([[84,66],[84,174],[552,174],[552,153]],ink,2);
      arrow(252,80,424,113,blue);number(1,84,65);number(2,552,153);number(3,320,174);break;
    case "compare":
      for(const [i,x] of [54,342].entries()){
        box(x,40,243,154,pale);
        if(i===0){stroke([[x+120,58],[x+120,176]],orange,5);for(const z of [x+34,x+152])for(const y of [70,127])box(z,y,52,29,"#79a588");}
        else{stroke([[x+15,140],[x+66,115],[x+122,142],[x+185,80],[x+220,65]],blue,8);dot(x+60,73,17,"#79a588");dot(x+183,152,20,"#79a588");}
        number(i+1,x+122,203);
      }break;
    case "branches":
      for(const [i,x] of [177,462].entries()){
        stroke([[x,37],[x,179]],ink,5);
        for(const [j,y] of [70,115,157].entries()){
          if(!i || j%2===0){stroke([[x,y],[x-58,y-18]],accent,3);dot(x-66,y-21,13,"#82ad87");}
          if(!i || j%2!==0){stroke([[x,y],[x+58,y-18]],accent,3);dot(x+66,y-21,13,"#82ad87");}
        }
        number(i+1,x,202);
      }break;
    case "spacing":
      box(52,145,535,59,"#ead1b8");box(83,58,105,45,"#e4c481");
      for(const x of [263,397]){dot(x,104,61,"#afcfab");dot(x,104,9,accent);}
      stroke([[72,166],[565,166]],ink,2);number(1,132,79);number(2,397,52);number(3,514,173);break;
    case "matrix": {
      const count=Number(canvas.dataset.labelCount) || 4;
      for(let i=0;i<count;i++){
        const col=i%2,row=Math.floor(i/2),x=55+col*275,y=44+row*87;
        box(x,y,253,66,i%2?pale:advanced?"#d1dff3":"#c9e2c6");
        number(i+1,x+32,y+33);stroke([[x+67,y+25],[x+212,y+25],[x+212,y+42],[x+104,y+42]],accent,4);
      }break;
    }
    case "earth":
      poly([[57,135],[57,65],[192,70],[314,130],[314,135]],soft);
      poly([[314,135],[443,180],[580,173],[580,135]],"#b0c7e9");
      stroke([[57,65],[192,70],[314,130],[443,180],[580,173]],ink,4);
      stroke([[57,135],[580,135]],orange,3);number(1,150,102);number(2,320,135);number(3,504,156);break;
    case "layers":
      for(const [i,color] of [soft,"#ead6a5","#bdc8d7",pale].entries()){
        const y=32+i*45;box(79,y,475,39,color);stroke([[79,y+39],[554,y+39]],ink,2);number(i+1,98,y+19);
        if(i===0)for(let x=148;x<550;x+=54)stroke([[x,y+6],[x,y+32]],ink,2);
        if(i===2)for(let x=148;x<550;x+=31)dot(x,y+18,5,"#768ba5");
      }break;
    case "steps":
      for(let i=0;i<4;i++){const x=38+i*147;box(x,79,119,82,pale);number(i+1,x+60,120);if(i<3)arrow(x+119,120,x+143,120);}
      break;
    case "decision":
      box(249,31,142,62,pale);box(74,151,198,55,"#e8d2ae");box(368,151,198,55,"#d6e7f4");
      arrow(319,94,175,149);arrow(321,94,465,149);number(1,320,61);number(2,173,178);number(3,467,178);break;
    case "overlay":
      for(let i=0;i<4;i++){
        const x=52+i*139;box(x,44,119,139,i===3?"#cbdcf5":pale);
        if(i===0)for(const y of [73,95,117,139])stroke([[x+14,y],[x+45,y-12],[x+99,y+3]],ink,2);
        if(i===1)for(const [a,b] of [[37,93],[74,115],[56,146]])dot(x+a,b,12,"#6e9676");
        if(i===2)arrow(x+14,67,x+93,146,blue);
        if(i===3)poly([[x+23,85],[x+88,75],[x+101,132],[x+49,159]],"#789bd2");
        number(i+1,x+58,188);
      }break;
    case "axis":
      box(54,48,238,144,pale);box(342,48,238,144,pale);
      arrow(174,177,174,59,orange);stroke([[69,116],[271,116]],ink,2);
      for(const [x,y] of [[103,87],[240,87],[103,148],[240,148]])dot(x,y,14,"#719e83");
      stroke([[356,165],[390,159],[426,117],[486,127],[546,75]],orange,7);arrow(426,117,515,91,blue);dot(546,75,13,accent);number(1,174,203);number(2,461,203);break;
    case "grid":
      box(77,38,492,156,pale);box(404,38,165,71,soft);
      for(let x=102;x<556;x+=34)for(let y=61;y<186;y+=25)if(x<404||y>109)dot(x,y,4,accent);
      stroke([[102,131],[136,131]],ink,2);
      number(1,74,39);number(2,480,74);number(3,136,130);number(4,551,191);break;
    case "network":
      arrow(100,117,268,60);arrow(100,117,268,178);arrow(295,60,520,117);arrow(295,178,520,117);
      number(1,98,117);number(2,279,56);number(3,279,179);number(4,527,117);break;
    case "split":
      box(54,36,245,166,pale);box(345,36,240,166,"#fff");
      rectPlan(70,53);for(const y of [75,104,134,164])stroke([[380,y],[549,y]],accent,2);
      number(1,81,187);number(2,368,187);break;
  }
  function rectPlan(x,y){box(x,y,211,111,"#b9cbe6");stroke([[x+14,y+91],[x+96,y+47],[x+186,y+43]],orange,9);dot(x+159,y+73,16,"#8fab91");}
}
