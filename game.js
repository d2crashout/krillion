(() => {
"use strict";
const puzzles = [
 {prompt:"Name something you might find in the ocean.",answers:[
  {name:"Coelacanth",aliases:["coelacanth fish"],hint:"A rare fish once thought extinct."},{name:"Shipwreck",aliases:["wreck","sunken ship"],hint:"A lost vessel resting below the waves."},{name:"Jellyfish",aliases:["jelly fish"],hint:"A drifting creature with no bones."},{name:"Octopus",aliases:[],hint:"An eight-armed problem solver."},{name:"Coral",aliases:["coral reef"],hint:"Tiny animals build these colorful structures."},{name:"Seashell",aliases:["shell","sea shell"],hint:"A keepsake left by the tide."},{name:"Fish",aliases:[],hint:"A very common ocean resident."}
 ]},
 {prompt:"Name something you would pack for a camping trip.",answers:[
  {name:"Satellite phone",aliases:["sat phone"],hint:"Useful far beyond cell service."},{name:"Water filter",aliases:["filter"],hint:"Makes a natural water source safer to drink."},{name:"Binoculars",aliases:["binocular"],hint:"Bring distant wildlife a little closer."},{name:"Compass",aliases:[],hint:"Points you in the right direction."},{name:"Sleeping bag",aliases:["sleeping bags"],hint:"A portable bed for the outdoors."},{name:"Flashlight",aliases:["torch"],hint:"A beam of light after sunset."},{name:"Tent",aliases:[],hint:"Your home away from home."}
 ]},
 {prompt:"Name something you might see in the night sky.",answers:[
  {name:"Quasar",aliases:[],hint:"An incredibly bright active galactic core."},{name:"Aurora",aliases:["northern lights","southern lights"],hint:"Shimmering curtains near Earth's poles."},{name:"Comet",aliases:[],hint:"An icy visitor with a glowing tail."},{name:"Saturn",aliases:[],hint:"A planet famous for its rings."},{name:"Meteor",aliases:["shooting star"],hint:"A streak of light across the sky."},{name:"Moon",aliases:[],hint:"Earth's natural satellite."},{name:"Star",aliases:["stars"],hint:"A point of light in the darkness."}
 ]},
 {prompt:"Name something you might find in a kitchen.",answers:[
  {name:"Mandoline",aliases:["mandolin slicer"],hint:"A precise slicing tool."},{name:"Mortar and pestle",aliases:["mortar","pestle"],hint:"Crushes spices by hand."},{name:"Colander",aliases:["strainer"],hint:"Drains water from pasta."},{name:"Whisk",aliases:[],hint:"Adds air to a mixture."},{name:"Measuring cup",aliases:["measuring cups"],hint:"Helps recipes stay consistent."},{name:"Spatula",aliases:[],hint:"Flips, folds, and scrapes."},{name:"Spoon",aliases:["spoons"],hint:"A familiar eating utensil."}
 ]},
 {prompt:"Name an animal that can fly.",answers:[
  {name:"Flying fox",aliases:["fruit bat"],hint:"A large fruit-eating bat."},{name:"Albatross",aliases:[],hint:"A seabird built for long-distance gliding."},{name:"Pterosaur",aliases:["pterodactyl"],hint:"A flying reptile from prehistoric times."},{name:"Hummingbird",aliases:[],hint:"A tiny bird that can hover."},{name:"Owl",aliases:["owls"],hint:"A mostly nocturnal bird of prey."},{name:"Pigeon",aliases:["dove"],hint:"A familiar city bird."},{name:"Butterfly",aliases:["butterflies"],hint:"An insect with colorful wings."}
 ]}
];
const DAY=86400000, epoch=Date.UTC(2026,0,1);
const localDate=new Date(), dateKey=[localDate.getFullYear(),String(localDate.getMonth()+1).padStart(2,"0"),String(localDate.getDate()).padStart(2,"0")].join("-");
const dayNumber=Math.max(1,Math.floor((Date.UTC(localDate.getFullYear(),localDate.getMonth(),localDate.getDate())-epoch)/DAY)+1);
const puzzle=puzzles[(dayNumber-1)%puzzles.length], storageKey="krillion-v2";
const $=s=>document.querySelector(s), normalized=s=>s.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g,"").trim().replace(/\s+/g," ");
let saved={};try{saved=JSON.parse(localStorage.getItem(storageKey)||"{}")||{}}catch{}
const old=saved.daily&&saved.daily.date===dateKey?saved.daily:{date:dateKey,found:[],finished:false};
const state={found:Array.isArray(old.found)?old.found.filter(n=>Number.isInteger(n)&&n>=0&&n<7):[],finished:Boolean(old.finished)};
const stats={played:Number(saved.played)||0,perfect:Number(saved.perfect)||0,streak:Number(saved.streak)||0,lastDate:saved.lastDate||"",best:Number(saved.best)||0};
$("#today").textContent=new Intl.DateTimeFormat(undefined,{month:"long",day:"numeric",year:"numeric"}).format(localDate).toUpperCase();
$("#puzzle-id").textContent=String(dayNumber).padStart(3,"0");$("#question").textContent=puzzle.prompt;
function persist(){try{localStorage.setItem(storageKey,JSON.stringify({daily:{date:dateKey,...state},...stats}))}catch{}}
function message(text,type=""){const node=$("#message");node.textContent=text;node.className="message"+(type?" "+type:"")}
function render(){
 $("#count").textContent=state.found.length;
 puzzle.answers.forEach((a,i)=>{const row=$(".answer-row:nth-child("+(i+1)+")"),found=state.found.includes(i),answer=row.querySelector(".answer");row.classList.toggle("found",found);answer.textContent=found||state.finished?a.name:"••••••••";row.querySelector(".mark").textContent=found?"✓":state.finished?"—":"○";row.setAttribute("aria-label",a.name+(found?", found":state.finished?", revealed":", hidden"))});
 $("#guess").disabled=state.finished;$("#guess-form button").disabled=state.finished;$("#give-up").disabled=state.finished;
 if(state.finished){$("#guess").placeholder="Come back tomorrow for a new dive";$("#give-up").innerHTML="Dive complete ✓"}
}
function finish(){if(state.finished)return;state.finished=true;stats.played+=1;if(state.found.length===7)stats.perfect+=1;if(stats.lastDate!==dateKey){const yesterday=new Date(localDate);yesterday.setDate(yesterday.getDate()-1);const y=[yesterday.getFullYear(),String(yesterday.getMonth()+1).padStart(2,"0"),String(yesterday.getDate()).padStart(2,"0")].join("-");stats.streak=stats.lastDate===y?stats.streak+1:1;stats.lastDate=dateKey}stats.best=Math.max(stats.best,state.found.length);persist();render();showResults()}
$("#guess-form").addEventListener("submit",e=>{e.preventDefault();if(state.finished)return;const guess=normalized($("#guess").value);if(!guess)return;const index=puzzle.answers.findIndex((a,i)=>!state.found.includes(i)&&[a.name,...a.aliases].some(x=>normalized(x)===guess));if(index<0){const duplicate=puzzle.answers.some((a,i)=>state.found.includes(i)&&[a.name,...a.aliases].some(x=>normalized(x)===guess));message(duplicate?"You already found that answer. Go deeper!":"Not in the list. Try another idea.","error");$("#guess").select();return}state.found.push(index);state.found.sort((a,b)=>a-b);persist();render();message(puzzle.answers[index].hint,"success");$("#guess").value="";if(state.found.length===7){message("Perfect dive! You found all seven.","success");finish()}else $("#guess").focus()});
$("#give-up").addEventListener("click",()=>{if(state.finished)return;if(confirm("Surface now? The remaining answers will be revealed."))finish()});
const modal=$("#modal");function openModal(){if(modal.showModal)modal.showModal();else modal.setAttribute("open","")}
function closeModal(){if(modal.close)modal.close();else modal.removeAttribute("open")}
$("#help").addEventListener("click",()=>{$("#modal-kicker").textContent="THE LOWDOWN";$("#modal-title").textContent="How to play";$("#modal-body").innerHTML="<p>Each day has one question and <strong>seven accepted answers</strong>, ranked from rarest to most familiar.</p><p>Type an answer and press enter. Correct answers reveal their place in the list. Find all seven for a perfect dive.</p><p>Your progress is saved on this device. A new question rotates in every day.</p>";openModal()});
function showResults(){$("#modal-kicker").textContent="TODAY'S DIVE";$("#modal-title").textContent="Dive complete";const pct=Math.round(state.found.length/7*100);$("#modal-body").innerHTML='<p>You found <strong>'+state.found.length+' of 7</strong> answers.</p><div class="stats-grid"><div><strong>'+state.found.length+'/7</strong><span>FOUND</span></div><div><strong>'+pct+'%</strong><span>SCORE</span></div><div><strong>'+stats.streak+'</strong><span>DAY STREAK</span></div></div><p>Come back tomorrow for another challenge.</p><button class="primary" id="share-result" type="button">Share your result ↗</button>';$("#share-result").addEventListener("click",share);openModal()}
$("#stats").addEventListener("click",()=>{$("#modal-kicker").textContent="KEEP DIVING";$("#modal-title").textContent="Your stats";$("#modal-body").innerHTML='<div class="stats-grid"><div><strong>'+stats.played+'</strong><span>PUZZLES PLAYED</span></div><div><strong>'+stats.streak+'</strong><span>DAY STREAK</span></div><div><strong>'+stats.perfect+'</strong><span>PERFECT DIVES</span></div></div><p>Your stats are stored locally in this browser.</p>';openModal()});
async function share(){const text="Krillion #"+dayNumber+"\n"+state.found.length+"/7 answers found\n"+(state.found.length===7?"🟩 Perfect dive!":"🌊 Still exploring…")+"\nCan you go deeper?";try{if(navigator.share)await navigator.share({title:"My Krillion dive",text});else if(navigator.clipboard){await navigator.clipboard.writeText(text);message("Result copied to clipboard!","success")}}catch{}}
$("#close").addEventListener("click",closeModal);$("#modal-done").addEventListener("click",closeModal);modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
if(state.finished)message(state.found.length+" of 7 found. A new dive awaits tomorrow.");render();
})();