const $=s=>document.querySelector(s);
let diamonds=0,coins=0,score=0,playing=false,claimed=false;
const owned=new Set(["adam"]);
const prices={hiphop:1200,sheru:1800,ak:450,mp40:500,m1887:550,scar:400};
const labels={adam:"Adam Default Bundle",hiphop:"Hip Hop Bundle",sheru:"Sheru Bhai Bundle",ak:"AK – Neon Skin",mp40:"MP40 – Frost Skin",m1887:"M1887 – Ember Skin",scar:"SCAR – Jungle Skin"};
function update(){ $("#diamonds").textContent=diamonds;$("#coins").textContent=coins;$("#score").textContent=score;renderInventory();}
function renderInventory(){ $("#inventory").innerHTML=[...owned].map(k=>`<article class="item"><div class="avatar">${k==="adam"?"🧑🏻‍🚀":k==="hiphop"?"🎧":k==="sheru"?"🦁":"🔫"}</div><h3>${labels[k]}</h3><p>Unlocked</p></article>`).join("");}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab,.page").forEach(x=>x.classList.remove("active"));b.classList.add("active");$("#"+b.dataset.page).classList.add("active");}));
$("#topupBtn").onclick=()=>{diamonds+=5000;update();alert("Demo top-up successful: 5000 Diamonds added. No real payment was made.");};
$("#dailyBtn").onclick=()=>{if(claimed){alert("Daily reward already claimed in this session.");return;}diamonds+=400;claimed=true;$("#dailyStatus").textContent="400 Diamonds claimed! Come back tomorrow.";$("#dailyBtn").disabled=true;update();};
document.querySelectorAll("[data-buy]").forEach(b=>b.onclick=()=>{let k=b.dataset.buy,p=prices[k];if(owned.has(k)){alert("Already owned!");return;}if(diamonds<p){alert("Not enough Diamonds. Try the demo top-up or daily reward.");return;}diamonds-=p;owned.add(k);update();alert(labels[k]+" unlocked!");});
const canvas=$("#game"),ctx=canvas.getContext("2d");
let player={x:400,y:240,r:13},bots=[{x:170,y:130},{x:640,y:330},{x:600,y:100}],loot=[{x:260,y:210},{x:520,y:370},{x:720,y:210},{x:330,y:390}],keys={};
function draw(){ctx.clearRect(0,0,800,480);ctx.fillStyle="#83b879";ctx.fillRect(0,0,800,480);
// water and roads
ctx.fillStyle="#6aa5b2";ctx.fillRect(0,0,800,28);ctx.fillRect(0,452,800,28);
ctx.strokeStyle="#d7c89a";ctx.lineWidth=24;ctx.beginPath();ctx.moveTo(40,240);ctx.lineTo(760,240);ctx.moveTo(400,45);ctx.lineTo(400,435);ctx.stroke();
ctx.strokeStyle="#eee0b5";ctx.lineWidth=2;ctx.setLineDash([12,12]);ctx.stroke();ctx.setLineDash([]);
const buildings=[[70,70,100,65],[250,65,90,75],[540,60,120,80],[80,320,130,75],[570,315,130,90],[330,330,85,60]];
buildings.forEach(([x,y,w,h],i)=>{ctx.fillStyle=i%2?"#b88b61":"#9b7655";ctx.fillRect(x,y,w,h);ctx.fillStyle="#55483e";ctx.fillRect(x+12,y+12,w-24,h-24);});
loot.forEach(l=>{ctx.fillStyle="#ffe16b";ctx.beginPath();ctx.arc(l.x,l.y,9,0,Math.PI*2);ctx.fill();ctx.fillStyle="#6d4b15";ctx.font="12px sans-serif";ctx.fillText("★",l.x-5,l.y+4);});
bots.forEach(b=>{ctx.fillStyle="#5c4d9c";ctx.beginPath();ctx.arc(b.x,b.y,14,0,Math.PI*2);ctx.fill();ctx.fillStyle="white";ctx.font="10px sans-serif";ctx.fillText("BOT",b.x-11,b.y+3);});
ctx.fillStyle="#2368db";ctx.beginPath();ctx.arc(player.x,player.y,player.r,0,Math.PI*2);ctx.fill();ctx.fillStyle="white";ctx.font="12px sans-serif";ctx.fillText("YOU",player.x-12,player.y-20);
ctx.fillStyle="rgba(10,20,30,.7)";ctx.fillRect(10,10,145,24);ctx.fillStyle="white";ctx.font="13px sans-serif";ctx.fillText("Island training zone",18,27);
}
function move(dx,dy){if(!playing)return;player.x=Math.max(20,Math.min(780,player.x+dx));player.y=Math.max(42,Math.min(438,player.y+dy));loot=loot.filter(l=>{if(Math.hypot(l.x-player.x,l.y-player.y)<24){coins+=10;score+=10;update();return false;}return true;});bots.forEach(b=>{let d=Math.hypot(b.x-player.x,b.y-player.y);if(d<24){player.x=400;player.y=240;$("#matchStatus").textContent="Bot tagged you — respawned";}});draw();}
function loop(){if(playing){let dx=0,dy=0;if(keys.ArrowUp||keys.w)dy-=2.5;if(keys.ArrowDown||keys.s)dy+=2.5;if(keys.ArrowLeft||keys.a)dx-=2.5;if(keys.ArrowRight||keys.d)dx+=2.5;if(dx||dy)move(dx,dy);bots.forEach((b,i)=>{b.x+=Math.sin(Date.now()/800+i)*.45;b.y+=Math.cos(Date.now()/900+i)*.4;});draw();}requestAnimationFrame(loop);}
window.addEventListener("keydown",e=>{keys[e.key]=true;});window.addEventListener("keyup",e=>{keys[e.key]=false;});
document.querySelectorAll("[data-dir]").forEach(b=>{const d=b.dataset.dir,delta={up:[0,-18],down:[0,18],left:[-18,0],right:[18,0]}[d];b.addEventListener("click",()=>move(...delta));});
$("#actionBtn").onclick=()=>{if(playing){player.x=Math.max(20,Math.min(780,player.x+30));draw();}};
$("#startBtn").onclick=()=>{playing=true;$("#matchStatus").textContent="Match running";draw();};
owned.add("adam");update();draw();loop();