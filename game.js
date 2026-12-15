(()=>{"use strict";
const $=s=>document.querySelector(s), DAY=86400000;
const packs=[
{questions:[
["ANIMALS","Name an animal that can run faster than a human.",[["pronghorn",100,["antelope"]],["ostrich",85,[]],["greyhound",60,[]],["cheetah",30,[]],["horse",15,[]],["dog",10,[]]]],
["GEOGRAPHY","Name a country that borders exactly one other country.",[["Monaco",100,[]],["Portugal",85,[]],["Qatar",60,[]],["Denmark",30,[]],["Canada",15,[]],["Gambia",10,[]]]],
["FOOD","Name a spice used in sweet dishes.",[["mahlab",100,[]],["mace",85,[]],["cardamom",60,[]],["cinnamon",30,[]],["nutmeg",15,[]],["vanilla",10,[]]]],
["SPACE","Name something found in our solar system.",[["centaur",100,[]],["Triton",85,[]],["Ceres",60,[]],["Saturn",30,[]],["Mars",15,[]],["the Moon",10,["moon"]]]],
["NATURE","Name a tree that produces edible nuts.",[["ginkgo",100,[]],["pistachio tree",85,["pistachio"]],["hazel",60,["hazelnut tree"]],["walnut",30,["walnut tree"]],["almond",15,["almond tree"]],["oak",10,[]]]],
["SCIENCE","Name a material that can conduct electricity.",[["graphene",100,[]],["tungsten",85,[]],["brass",60,[]],["aluminium",30,["aluminum"]],["copper",15,[]],["silver",10,[]]]],
["SPORTS","Name a sport played with a ball.",[["jai alai",100,[]],["sepaktakraw",85,["sepak takraw"]],["polo",60,[]],["rugby",30,[]],["basketball",15,[]],["soccer",10,["football"]]]]
]},
{questions:[
["ANIMALS","Name a bird that cannot fly.",[["kakapo",100,[]],["cassowary",85,[]],["kiwi",60,[]],["emu",30,[]],["penguin",15,[]],["ostrich",10,[]]]],
["GEOGRAPHY","Name a capital city in Africa.",[["Gitega",100,[]],["Maseru",85,[]],["Windhoek",60,[]],["Accra",30,[]],["Nairobi",15,[]],["Cairo",10,[]]]],
["HISTORY","Name an ancient writing system.",[["Linear B",100,[]],["Ugaritic",85,[]],["Cuneiform",60,[]],["hieroglyphics",30,["hieroglyphs"]],["Latin",15,[]],["Greek",10,[]]]],
["FOOD","Name a fermented food.",[["hákarl",100,["hakarl"]],["natto",85,[]],["tempeh",60,[]],["kimchi",30,[]],["yogurt",15,["yoghurt"]],["cheese",10,[]]]],
["SPACE","Name a moon of a planet other than Earth.",[["Nereid",100,[]],["Enceladus",85,[]],["Europa",60,[]],["Titan",30,[]],["Phobos",15,[]],["Ganymede",10,[]]]],
["ARTS","Name an instrument with strings.",[["nyckelharpa",100,[]],["oud",85,[]],["cello",60,[]],["harp",30,[]],["violin",15,[]],["guitar",10,[]]]],
["NATURE","Name a type of cloud.",[["asperitas",100,[]],["noctilucent",85,[]],["lenticular",60,[]],["cumulonimbus",30,[]],["cirrus",15,[]],["cumulus",10,[]]]]
]},
{questions:[
["SCIENCE","Name a chemical element that is a gas at room temperature.",[["krypton",100,[]],["xenon",85,[]],["argon",60,[]],["chlorine",30,[]],["oxygen",15,[]],["nitrogen",10,[]]]],
["GEOGRAPHY","Name an island country.",[["Tuvalu",100,[]],["Comoros",85,[]],["Madagascar",60,[]],["Iceland",30,[]],["Japan",15,[]],["Australia",10,[]]]],
["ANIMALS","Name an animal that uses echolocation.",[["oilbird",100,[]],["dolphin",85,[]],["bat",60,[]],["beluga whale",30,[]],["porpoise",15,[]],["orca",10,["killer whale"]]]],
["FOOD","Name a type of pasta.",[["malloreddus",100,[]],["orecchiette",85,[]],["cavatappi",60,[]],["farfalle",30,[]],["penne",15,[]],["spaghetti",10,[]]]],
["HISTORY","Name a historical empire.",[["Aksumite Empire",100,["aksum"]],["Sassanian Empire",85,[]],["Mughal Empire",60,[]],["Ottoman Empire",30,[]],["Roman Empire",15,[]],["British Empire",10,[]]]],
["SPORTS","Name a sport that uses a racket.",[["real tennis",100,[]],["squash",85,[]],["badminton",60,[]],["table tennis",30,["ping pong"]],["tennis",15,[]],["racquetball",10,[]]]],
["NATURE","Name a type of gemstone.",[["alexandrite",100,[]],["iolite",85,[]],["tourmaline",60,[]],["garnet",30,[]],["opal",15,[]],["diamond",10,[]]]]
]}
];
const tiers=[{min:95,name:"ONE IN A KRILLION",points:100},{min:80,name:"DEEP CUT",points:85},{min:55,name:"RARE",points:60},{min:25,name:"SCHOOLER",points:30},{min:12,name:"TOO CLEVER",points:15},{min:0,name:"PLANKTON",points:10}];
const utcNow=()=>new Date(), utcKey=d=>d.toISOString().slice(0,10), epoch=Date.UTC(2026,0,1), today=utcNow(), day=Math.floor((Date.UTC(today.getUTCFullYear(),today.getUTCMonth(),today.getUTCDate())-epoch)/DAY)+1;
const daily=packs[(Math.max(0,day-1))%packs.length];$("#daily-number").textContent="#"+String(day).padStart(3,"0");
let mode="daily",questions=[],round=0,score=0,answers=[],seconds=25,timer=null,finished=false,roundLocked=false;
let log={};try{log=JSON.parse(localStorage.getItem("krillion-log")||"{}")||{}}catch{}
const save=()=>{try{localStorage.setItem("krillion-log",JSON.stringify(log))}catch{}};
function modal(k,t,body){$("#modal-kicker").textContent=k;$("#modal-title").textContent=t;$("#modal-content").innerHTML=body;$("#modal").showModal()}
$("#how-btn").onclick=()=>modal("THE LOWDOWN","How to play","<p>Each dive has <strong>seven open-ended prompts</strong>. You have <strong>25 seconds</strong> to give one answer for each.</p><p>Common answers earn fewer points. Rare answers sink you deeper. A correct answer can earn 10, 15, 30, 60, 85 or 100 points.</p><p>Every point is 10 metres. A perfect dive reaches 7,000 metres. This independent demo uses a small sample answer bank and fixed sample tiers.</p>");
$("#stats-btn").onclick=()=>modal("YOUR LOGBOOK","My Krillion",'<p><strong>'+(log.played||0)+'</strong> dives played</p><p><strong>'+(log.best||0)+'</strong> best score</p><p><strong>'+(log.streak||0)+'</strong> day streak</p><p>Your logbook is saved only in this browser.</p>');
$("#modal-close").onclick=$("#modal-ok").onclick=()=>$("#modal").close();
function switchScreen(id){["#home-screen","#game-screen","#result-screen"].forEach(s=>$(s).classList.toggle("hidden",s!==id))}
function start(practice){mode=practice?"practice":"daily";questions=daily.questions.map(q=>q);if(practice)questions=questions.slice().sort(()=>Math.random()-.5);round=0;score=0;answers=[];finished=false;switchScreen("#game-screen");nextQuestion()}
function nextQuestion(){clearInterval(timer);if(round>=7){finish();return}roundLocked=false;seconds=25;const q=questions[round];$("#category").textContent=q[0];$("#prompt").textContent=q[1];$("#answer").value="";$("#answer").disabled=false;$("#dive-btn").disabled=false;$("#timer").textContent="25";$("#timer-bar").style.width="100%";$("#round").innerHTML=(round+1)+' <small>OF 7</small>';$("#score").textContent=score;$("#depth").innerHTML=score*10+'<span>m</span>';$("#round-dots").innerHTML=Array.from({length:7},(_,i)=>'<i class="'+(i<round?"done":"")+'"></i>').join("");$("#feedback").textContent="Think beyond the obvious.";$("#feedback").className="feedback";setZone(score*10);$("#answer").focus();timer=setInterval(()=>{seconds--;$("#timer").textContent=seconds;$("#timer-bar").style.width=(seconds/25*100)+"%";if(seconds<=0){clearInterval(timer);record(null,0,"TIME");}},1000)}
function setZone(depth){const labels=depth<200?"THE SUNLIT SHALLOWS":depth<1000?"THE TWILIGHT ZONE":depth<3800?"THE MIDNIGHT ZONE":depth<6000?"THE ABYSSAL PLAIN":"THE HADAL ZONE";$("#zone-label").textContent=labels;const scene=$("#dive-scene");scene.style.background=depth<200?"linear-gradient(180deg,#0d405e,#0a2c49)":depth<1000?"linear-gradient(180deg,#0a3551,#082641)":depth<3800?"linear-gradient(180deg,#092b46,#061b32)": "linear-gradient(180deg,#071e36,#020d1a)";scene.querySelector(".scene-glow").style.opacity=depth<200?".2":".04"}
function normalize(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g,"").trim().replace(/\s+/g," ")}
function lookup(input){const q=questions[round],guess=normalize(input);if(!guess)return null;for(const entry of q[2])if([entry[0],...entry[2]].some(a=>normalize(a)===guess))return entry;return null}
function submit(e){e.preventDefault();if(finished)return;const found=lookup($("#answer").value);if(!found){$("#feedback").textContent="Not in this demo's answer bank. Try a different answer.";$("#feedback").className="feedback bad";$("#answer").select();return}record(found[0],found[1],found[1]>=85?"DEEP":found[1]>=55?"RARE":found[1]>=25?"MID":"COMMON")}
function record(answer,points,tier){if(roundLocked||finished)return;roundLocked=true;clearInterval(timer);answers.push({prompt:questions[round][1],answer:answer||"—",points,tier});score+=points;$("#feedback").textContent=answer?("Accepted · "+tier+" · +"+points+" points"): "Time's up · no points this round";$("#feedback").className="feedback "+(answer?"good":"");$("#answer").disabled=true;$("#dive-btn").disabled=true;$("#score").textContent=score;$("#depth").innerHTML=score*10+'<span>m</span>';$("#round-dots").querySelectorAll("i")[round].classList.add("done");setZone(score*10);$("#dive-btn").textContent="DESCEND";setTimeout(()=>{$("#dive-btn").textContent="DIVE ↓";round++;nextQuestion()},answer?1450:1100)}
$("#answer-form").addEventListener("submit",submit);$("#pass-btn").onclick=()=>{if(finished||roundLocked)return;record(null,0,"PASS")};$("#quit-btn").onclick=()=>{if(confirm("Surface now and end this dive?")){clearInterval(timer);finish()}}
function finish(){clearInterval(timer);finished=true;$("#final-depth").textContent=score*10;$("#final-score").textContent=score+" / 700";$("#result-list").innerHTML=answers.map((a,i)=>'<div class="result-row"><span>'+(i+1).toString().padStart(2,"0")+'</span><span>'+escapeHtml(a.answer)+'</span><b>+'+a.points+' <small>'+a.tier+'</small></b></div>').join("");if(mode==="daily"){const key=utcKey(today);if(log.last!==key){const y=new Date(today);y.setUTCDate(y.getUTCDate()-1);log.streak=log.last===utcKey(y)?(log.streak||0)+1:1;log.last=key;log.played=(log.played||0)+1;log.best=Math.max(log.best||0,score);save()}}switchScreen("#result-screen")}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#begin-btn").onclick=()=>start(false);$("#practice-btn").onclick=()=>start(true);$("#again-btn").onclick=()=>switchScreen("#home-screen");
$("#share-btn").onclick=async()=>{const line="KRILLION · "+(mode==="daily"?"DAILY":"PRACTICE")+" DIVE\n"+score+" points · "+(score*10)+"m\n"+answers.map(a=>a.points>=85?"🟪":a.points>=55?"🟦":a.points>=25?"🟩":a.points?"🟨":"⬛").join("");try{if(navigator.share)await navigator.share({title:"My Krillion dive",text:line});else{await navigator.clipboard.writeText(line);$("#share-btn").textContent="COPIED ✓"}}catch{}};
$("#dive-btn").addEventListener("click",e=>{if($("#dive-btn").textContent==="DESCEND")e.preventDefault()});
})();