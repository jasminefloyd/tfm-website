import {scenarios,assess} from "./distro-core.js";
import {track,localDownload} from "./distro-tracking.js";
const $=id=>document.getElementById(id);
let step=0,answers=[],started=false,results=[];
function render(){
 let s=scenarios[step];
 $("summary").hidden=true;$("scenario-pane").hidden=false;
 $("progress-label").textContent=`Scenario ${step+1} of ${scenarios.length}`;
 $("progress").value=step+1;$("scenario-title").textContent=s.title;$("scenario-story").textContent=s.story;
 $("choices").replaceChildren(...s.choices.map((c,i)=>{
   const label=document.createElement("label"),input=document.createElement("input"),span=document.createElement("span");
   input.type="radio";input.name="decision";input.value=i;span.textContent=c;label.append(input,span);return label;
 }));
 $("scenario-form").hidden=false;$("feedback").hidden=true;$("quiz-error").hidden=true;
}
$("scenario-form").addEventListener("submit",e=>{
 e.preventDefault();const choice=document.querySelector('input[name="decision"]:checked');
 if(!choice){$("quiz-error").hidden=false;return;}
 if(!started){started=true;track("tool_start")}
 const s=scenarios[step];answers[step]=Number(choice.value);
 $("decision").textContent=answers[step]===s.correct?"Expected decision · evidence needed":"Unsafe decision · revise the control";
 $("explanation").textContent=s.explain;$("evidence").textContent=s.evidence;
 $("scenario-form").hidden=true;$("feedback").hidden=false;
 $("next").textContent=step===scenarios.length-1?"View results":"Next scenario";$("next").focus();
});
function complete(){
 results=assess(answers,[]);const score=results.filter(x=>x.status==="needs evidence").length;
 $("scenario-pane").hidden=true;$("summary").hidden=false;$("score").textContent=score+"/5";
 $("summary-copy").textContent=`${score} of five expected decisions. ${5-score} decisions need revision. All five real controls still require evidence before a release decision.`;
 $("results-list").replaceChildren(...results.map(x=>{const li=document.createElement("li"),b=document.createElement("strong"),p=document.createElement("div");b.textContent=x.title+" — "+x.decision;p.textContent=x.evidence;li.append(b,p);return li}));
 $("summary-title").focus();track("tool_complete");
}
$("next").addEventListener("click",()=>{if(step===scenarios.length-1)complete();else{step++;render();$("scenario-title").focus()}});
$("restart").addEventListener("click",()=>{step=0;answers=[];results=[];started=false;render();$("scenario-title").focus()});
$("download-agent").addEventListener("click",()=>{if(!results.length)return;
 const lines=["AI AGENT RELEASE READINESS — PRACTICE EVIDENCE CHECKLIST","This fictional assessment is not evidence of production readiness. Run the actual system and attach traces.",...results.map(x=>`\n[ ] ${x.title}\nPractice decision: ${x.decision}\nActual control status: UNVERIFIED\nEvidence: ${x.evidence}\nActual result: __________\nOwner: __________\nTrace reference: __________`),"\nDo not use this document as a certification. Determine real go/no-go criteria with your team.\n"];
 localDownload("agent-release-evidence-checklist.txt",lines.join("\n"));track("sample_download");
});
render();
