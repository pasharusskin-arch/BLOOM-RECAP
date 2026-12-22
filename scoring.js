'use strict';
// Era IDs follow the approved twelve-era order.
const ERA_IDS=['plot','main','rebranding','soft','empire','renaissance','side','loading','collector','unbothered','experimental','comeback'];
const ERA_NAMES=['THE PLOT TWIST','THE MAIN CHARACTER','THE REBRANDING','THE SOFT LIFE','THE EMPIRE ERA','THE RENAISSANCE','THE SIDE QUEST','THE LOADING SCREEN','THE COLLECTOR','THE UNBOTHERED','THE EXPERIMENTAL ERA','THE COMEBACK'];
const ERA_WEIGHTS={past:[10,25,10,20,25,10],future:[30,20,50]};
// Each option maps to a primary and secondary era. Unmapped custom text is neutral.
const ERA_MAP=[
[[6,10],[8,5],[11,0],[0,11],[8,3],[1,10],[10,0],[4,6]],
[[8,6],[8,3],[4,2],[6,8],[0,2],[4,1],[1,8],[4,1],[10,5],[3,11],[10,5],[8,3],[11,3],[11,2],[0,2],[2,7]],
[[3,7],[3,11],[8,3],[4,5],[6,4],[0,6]],
[[5,8],[8,3],[4,10],[5,10],[3,11],[1,4],[10,5],[11,7],[0,6],[11,7],[7,11],[8,7],[1,9],[0,7],[3,8]],
[[1,11],[9,1],[4,1],[4,2],[2,5],[3,11],[3,2],[10,5],[2,9],[7,2]],
[[0,2],[11,0],[0,10],[4,1],[2,9],[6,4],[5,10],[7,2],[11,0],[8,3]],
[[4,1],[5,3],[9,1],[10,4],[1,4],[8,3],[3,5],[0,11],[4,2],[11,2],[9,1],[5,10],[1,4],[9,2]],
[[9,1],[3,11],[7,1],[1,9],[9,3],[10,5],[4,9],[3,11],[10,1],[2,1],[9,1],[5,7]],
[[4,3],[3,11],[8,6],[3,5],[4,3],[6,8],[1,3],[3,8],[3,9],[10,0],[4,3],[6,10],[5,1]]
];
function scoreEra(answers, future=false){
 const offset=future?6:0,weights=future?ERA_WEIGHTS.future:ERA_WEIGHTS.past;
 const totals=ERA_IDS.map(()=>0),priority=ERA_IDS.map(()=>0);
 weights.forEach((weight,j)=>{
 const row=ERA_MAP[offset+j], picks=[...new Set(answers[offset+j]||[])].filter(i=>Number.isInteger(i)&&row[i]);
 if(!picks.length)return;
 picks.forEach(i=>row[i].forEach((era,k)=>{
 const points=(k===0?3:1)*weight/picks.length/4;
 totals[era]+=points;
 if(j===(future?2:4))priority[era]+=points;
 }));
 });
 const ranked=ERA_IDS.map((_,i)=>i).sort((a,b)=>Math.abs(totals[b]-totals[a])>1e-9?totals[b]-totals[a]:priority[b]-priority[a]||a-b);
 if(!totals.some(Boolean))return null;
 const i=ranked[0];return {id:ERA_IDS[i],name:ERA_NAMES[i],scores:Object.fromEntries(ERA_IDS.map((id,k)=>[id,totals[k]]))};
}
function calculateRecap(answers){return {past:scoreEra(answers),future:scoreEra(answers,true)};}
