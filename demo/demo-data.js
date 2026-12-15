// Hive public demo: every project, task, decision and agent result below is invented sample data.
// Nothing here comes from the owner's real Hive. Times are relative to "now" so the demo always looks current.
(function(){
const now=Date.now(),H=36e5,D=864e5,ago=ms=>now-ms;
const day=n=>{const d=new Date(now-n*D);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const ids={hub:"hub0001",cafe:"cafe001",cli:"clitidy",pod:"podcst2",studio:"studio1",inv:"invoice"};

window.HIVE_MCP_SEEN=now-2*H;
window.HIVE_DEMO=function(){
const projects=[
{id:ids.hub,name:"Hive",status:"Active",color:"#DDB035",updated:ago(2*H),
 summary:"The hub itself: projects, agents and decisions in one place.",
 brief:"This hub: every project, agent and decision in one place, connected to Claude through MCP.",
 authority:"I decide. Agents prepare; my latest decision wins over older notes.",
 measure:"A new Claude chat can pick up any project in one call, without me re-explaining it.",
 context:"Goal: one hub that holds the context of every project, so any Claude chat or scheduled agent starts from the same up-to-date picture.\n\nStructure per project: brief, who decides, decisions, evidence-tagged facts, tasks by phase, workflows, sources.",
 phases:[{id:"hb1",name:"Build"},{id:"hb2",name:"Harden"},{id:"hb3",name:"Share"}],
 tasks:[
  {t:"MCP server with read tools at three depths (brief, standard, full)",s:"done",ph:"hb1",at:ago(30*D),doneAt:ago(28*D)},
  {t:"Approval queue ('For the queen') for anything public, paid or irreversible",s:"done",ph:"hb1",at:ago(27*D),doneAt:ago(25*D)},
  {t:"Audit ledger: every change records who made it and why, with undo",s:"done",ph:"hb2",at:ago(24*D),doneAt:ago(21*D)},
  {t:"Rate brakes: pause an agent that makes too many changes in an hour",s:"done",ph:"hb2",at:ago(20*D),doneAt:ago(18*D)},
  {t:"Move storage from one JSON file to SQLite, with rollback",s:"done",ph:"hb2",at:ago(9*D),doneAt:ago(4*D)},
  {t:"Run history and automatic retry when a scheduled agent fails",s:"doing",ph:"hb2",who:"code",at:ago(3*D)},
  {t:"Event triggers (new email, file change) besides fixed schedules",s:"todo",ph:"hb3",at:ago(2*D)},
  {t:"Public demo with sample data",s:"doing",ph:"hb3",who:"chat",at:ago(1*D)}],
 decisions:[
  {at:ago(26*D),text:"Agent decisions are saved as proposed; only the owner can mark a decision decided.",state:"decided",by:"Owner",decidedAt:ago(26*D)},
  {at:ago(19*D),text:"The Critic is advisory only: it reports faults with evidence and a fix, it never changes data.",state:"decided",by:"Owner",decidedAt:ago(19*D)},
  {at:ago(6*D),text:"Switch storage to SQLite now and judge it by using it; keep rollback available.",state:"decided",by:"Owner (in chat)",confirmedInChat:true,decidedAt:ago(5*D)},
  {at:ago(1*D),text:"Give every scheduled agent a missed-run alert before trying to run agents with the PC off.",state:"proposed",by:"Worker bee",why:"A silent missed run is worse than a slow one."}],
 facts:[
  {text:"The MCP server exposes 45+ tools; reads come in three depths to keep chats small.",ev:"verified",at:ago(3*D),by:"Context bee",src:"Tool list read from the server"},
  {text:"10 test files cover data safety, ownership rules, agent identity and the page logic.",ev:"verified",at:ago(4*D),by:"Claude",src:"tests/ folder, run after the SQLite switch"},
  {text:"Scheduled agents pause when the PC is off.",ev:"verified",at:ago(8*D),by:"Critic",src:"Missed overnight run, logged"},
  {text:"Average tokens per scheduled run",ev:"unknown",at:ago(2*D),by:"Worker bee",src:"Not measured yet"}],
 log:[
  {at:ago(2*H),text:"Built the demo copy of the Hive page with sample data only; no real project data included.",by:"Scribe"},
  {at:ago(1*D),text:"Critic pass on the SQLite switch: 2 medium findings, both fixed and re-tested.",by:"Critic"},
  {at:ago(4*D),text:"SQLite store live; JSON file kept as a read-only mirror for one week.",by:"Scribe"}],
 workflows:"1. Chat starts → reads hive_overview → reads one project at the smallest depth → works → Scribe logs the session.\n2. Scheduled agent wakes → reads its project → does one bounded piece of work → writes a result with 'checked' and 'not done' lines → anything outward goes to the queen.",
 sources:"Server code, test suites and the ledger in the Hive folder.",
 pub:true,pubName:"Hive"},
{id:ids.cafe,name:"Corner Café orders",status:"Active",color:"#4A86D9",updated:ago(5*H),
 summary:"Pre-order assistant for a small café (sample client project).",
 brief:"Sample client project: an AI assistant that takes pre-orders for a small café and hands every refund or menu change to the owner.",
 authority:"The café owner decides on menu, prices and anything sent to customers.",
 rules:"Refunds, complaints and allergy questions always go to a person.\nNever change prices or the menu without the owner's yes.\nNothing is sent to customers during the pilot without review.",
 workflows:"1. Customer writes in the chat channel → assistant confirms the order and sums it up.\n2. Order goes to the kitchen screen → staff mark it ready.\n3. Anything unclear (size, allergy, refund) → handed to a person with the conversation attached.",
 sources:"Discovery call notes · structured menu file · 30-order test batch.",
 measure:"Share of pre-orders taken without a staff member typing anything.",
 phases:[{id:"cf1",name:"Discovery"},{id:"cf2",name:"Build"},{id:"cf3",name:"Pilot"}],
 tasks:[
  {t:"Map today's order flow (phone, Instagram DMs, walk-in)",s:"done",ph:"cf1",at:ago(14*D),doneAt:ago(12*D)},
  {t:"Menu as structured data (items, sizes, allergens, prices)",s:"done",ph:"cf2",at:ago(11*D),doneAt:ago(9*D)},
  {t:"Order-intake flow: confirm, summarise, send to the kitchen screen",s:"doing",ph:"cf2",who:"code",at:ago(6*D)},
  {t:"Test with 30 real past orders typed by staff",s:"todo",ph:"cf3",who:"chat",at:ago(3*D)},
  {t:"Send the pilot proposal to the café owner",s:"todo",ph:"cf3",who:"you",at:ago(1*D)}],
 decisions:[
  {at:ago(12*D),text:"Orders come in through one chat channel; phone stays manual.",state:"decided",by:"Café owner",decidedAt:ago(12*D)},
  {at:ago(2*D),text:"Refunds and allergy questions always go to a person, never answered by the assistant.",state:"decided",by:"Café owner",decidedAt:ago(2*D)},
  {at:ago(1*D),text:"Add a bilingual menu (Hebrew and English) in the pilot.",state:"proposed",by:"Worker bee"}],
 facts:[
  {text:"About 40 pre-orders a day at peak hours.",ev:"reported",at:ago(12*D),by:"Scribe",src:"Café owner, discovery call"},
  {text:"Menu has 34 items and 9 allergen tags.",ev:"verified",at:ago(9*D),by:"Worker bee",src:"Structured menu file"},
  {text:"Assistant read 28 of 30 test orders correctly; 2 missed a size.",ev:"verified",at:ago(1*D),by:"Worker bee",src:"Test batch result"},
  {text:"Kitchen screen model",ev:"unknown",at:ago(5*D),by:"Context bee",src:"Not confirmed by the café yet"}],
 log:[{at:ago(5*H),text:"Ran the 30-order test batch: 28 correct, 2 missed sizes; fix drafted as a task.",by:"Worker bee"}],
 pub:false},
{id:ids.cli,name:"csv-tidy library",status:"Active",color:"#3BAA85",updated:ago(9*H),
 summary:"Sample open-source tool: a command-line cleaner for messy CSV exports. The Coding bee proposes small changes as pull requests.",
 brief:"Sample open-source tool: a command-line cleaner for messy CSV exports. The Coding bee proposes small changes as pull requests.",
 authority:"I decide on scope and merges. The Coding bee never merges or pushes to main.",
 phases:[{id:"cl1",name:"v0.x"},{id:"cl2",name:"v1.0"}],
 tasks:[
  {t:"Detect delimiter and encoding automatically",s:"done",ph:"cl1",at:ago(20*D),doneAt:ago(16*D)},
  {t:"Merge duplicate header rows",s:"done",ph:"cl1",at:ago(15*D),doneAt:ago(10*D)},
  {t:"Read dates written in three common formats",s:"doing",ph:"cl2",who:"code",at:ago(2*D)},
  {t:"Write the v1.0 README with examples",s:"todo",ph:"cl2",who:"chat",at:ago(2*D)}],
 decisions:[{at:ago(18*D),text:"No network access, ever: the tool only reads and writes local files.",state:"decided",by:"Owner",decidedAt:ago(18*D)}],
 facts:[{text:"212 tests pass on main.",ev:"verified",at:ago(9*H),by:"Coding bee",src:"CI run on the latest commit"}],
 log:[{at:ago(9*H),text:"Coding bee: opened PR #14 (date formats), waiting for review.",by:"Coding bee"}],
 pub:false},
{id:ids.pod,name:"Podcast season 2",status:"Active",color:"#8270C4",updated:ago(1*D),
 summary:"Sample side project: planning a second season, with agents doing guest research and episode outlines.",
 brief:"Sample side project: planning a second season, with agents doing guest research and episode outlines.",
 authority:"I decide on guests and topics.",
 phases:[{id:"pd1",name:"Plan"},{id:"pd2",name:"Record"}],
 tasks:[
  {t:"Shortlist 12 possible guests with one-line reasons",s:"done",ph:"pd1",at:ago(7*D),doneAt:ago(5*D)},
  {t:"Outline episodes 1–4",s:"doing",ph:"pd1",who:"chat",at:ago(4*D)},
  {t:"Book the studio for two recording days",s:"todo",ph:"pd2",who:"you",at:ago(2*D)}],
 decisions:[{at:ago(5*D),text:"Season theme: people who automated their own small business.",state:"decided",by:"Owner",decidedAt:ago(5*D)}],
 facts:[{text:"Season 1 had 8 episodes.",ev:"verified",at:ago(10*D),by:"Context bee",src:"Episode list"}],
 log:[{at:ago(1*D),text:"Worker bee drafted the guest shortlist; 3 marked 'contact details unknown'.",by:"Worker bee"}],
 pub:false},
{id:ids.studio,name:"Bakery stock alerts",status:"Idea",color:"#C46FA0",updated:ago(6*D),
 summary:"Sample idea: warn a small bakery when flour, butter or boxes run low, from its weekly order sheet.",brief:"Sample idea: warn a small bakery when flour, butter or boxes run low, from its weekly order sheet.",
 tasks:[{t:"Ask which supplies run out most often",s:"todo",at:ago(6*D)}],pub:false},
{id:ids.inv,name:"Invoice reminders",status:"Paused",color:"#2A9D9D",updated:ago(11*D),
 summary:"Sample automation: draft polite payment reminders from a spreadsheet; a person sends each one.",brief:"Sample automation: draft polite payment reminders from a spreadsheet; a person sends each one.",
 tasks:[{t:"Decide whether reminders go by email or chat",s:"todo",who:"you",at:ago(11*D)}],pub:false}];
const conn={hub:["cafe","cli","pod","studio","inv"],cafe:["hub","inv"],cli:["hub"],pod:["hub","studio"],studio:["pod","hub"],inv:["cafe","hub"]};
projects.forEach(p=>{const k=Object.keys(ids).find(k=>ids[k]===p.id);p.conn=(conn[k]||[]).map(x=>ids[x]);
 ["decisions","facts","log","tasks","phases"].forEach(f=>p[f]=p[f]||[])});

const activity={};[1,1,2,3,0,4,2,5,3,1,6,2,4,3,7,2,1,5,3,4,2,6,8,3,2,4,5,3].forEach((n,i)=>{if(n)activity[day(27-i)]=n});

return {
 title:"Hive",seeded:false,claude:"desktop",inbox:["Try voice notes for quick tasks","Weekly digest by email?"],
 links:[{id:"l1",label:"GitHub",url:"https://github.com/danielmnm"}],
 itemState:{},cats:[],labels:{},focus:{},hidden:["feed"],
 layout:["today","queen","beework","score","stats","bay","flows","recent","inbox","claude","agents","activity"],
 activity,projects,hubId:ids.hub,dev:false,
 patches:["content-1","structure-1","agents-1","flows-1"],
 agents:{feed:{enabled:true},scribe:{enabled:true},critic:{enabled:true},keeper:{enabled:true},ctxbee:{enabled:true},codebee:{enabled:true}},
 agentState:{scribe:{lastRun:ago(2*H),last:"Hive: logged the demo build session."},keeper:{lastRun:ago(5*H),last:"Corner Café: ran the 30-order test batch; Podcast: guest shortlist drafted."}},
 limits:{repeat:3,keeper:{perDay:40,perHour:25},ctxbee:{perDay:25,perHour:15}},
 changes:[
  {at:ago(2*H),by:"Claude",text:"Scribe logged a session in Hive",why:"Demo build"},
  {at:ago(5*H),by:"Worker bee",text:"Added a fact in Corner Café orders",why:"Test batch result"},
  {at:ago(9*H),by:"Coding bee",text:"Sent a merge-or-close card for csv-tidy PR #14",why:"PR waiting for review"},
  {at:ago(1*D),by:"Context bee",text:"Flagged a fact as unknown in Corner Café orders",why:"No source for the kitchen screen model"},
  {at:ago(1*D),by:"Critic",text:"Added 2 findings on the SQLite switch",why:"On-demand review"},
  {at:ago(5*H),by:"Worker bee",text:"Worker bee run: 2 pieces of work, 0 changes",why:"Nightly run"},
  {at:ago(1*D+3*H),by:"Context bee",text:"Context bee run: 3 projects checked",why:"Daily run"},
  {at:ago(2*D),by:"Worker bee",text:"Worker bee run: 1 piece of work",why:"Nightly run"},
  {at:ago(8*D),by:"Worker bee",text:"Worker bee run: 3 pieces of work",why:"Nightly run"}],
 queen:[
  {id:"q1",at:ago(9*H),by:"Coding bee",project:ids.cli,kind:"decide",text:"Merge or close csv-tidy PR #14 (read three date formats)?",
   context:"Adds parsing for DD/MM/YYYY, YYYY-MM-DD and 'Jan 5, 2026'. +64/−8 lines in 2 files. 212 tests pass before and after; 9 new cases added. Risk: small; ambiguous dates like 03/04 are left as text.",
   why:"The Coding bee opens at most one PR at a time and waits for your call.",source:"Coding bee nightly run",ifYes:"A chat merges PR #14 into main.",ifNo:"The PR is closed and dates stay as text."},
  {id:"q2",at:ago(1*D),by:"Worker bee",project:ids.cafe,kind:"outside",text:"Send the pilot proposal to the Corner Café owner?",
   context:"Two-week pilot, one chat channel, refunds and allergy questions always to staff. Draft is in What the bees did.",
   why:"It goes to someone outside, so only you can send it.",source:"Worker bee, pilot task",ifYes:"You send the draft from your own email.",ifNo:"The draft stays unsent."},
  {id:"q3",at:ago(1*D),by:"Worker bee",project:ids.hub,kind:"decide",text:"Add a missed-run alert to every scheduled agent first?",
   context:"Agents pause when the PC is off. An alert tells you a run was missed; running with the PC off comes later.",
   why:"It changes how all agents run.",source:"Worker bee, options paper",ifYes:"The alert is built and tested before any wake-timer work.",ifNo:"Missed runs stay silent for now."},
  {id:"q4",at:ago(3*D),by:"Hive brakes",agent:"ctxbee",kind:"supervisor",text:"Context bee paused: 15 changes in one hour. Resume it?",
   context:"Stopped automatically so it can't keep changing things while something looks wrong.",why:"Hourly change limit reached",source:"Hive brakes",ifYes:"It runs again at its next scheduled time.",ifNo:"It stays paused.",state:"done"}],
 beeReport:[
  {at:ago(5*H),agent:"Worker bee",project:ids.cafe,task:"Test with 30 real past orders",title:"Order-intake test: 28 of 30 read correctly",
   path:"docs/cafe-test.md",summary:"Ran 30 past orders through the intake flow. 28 were read correctly; 2 missed a drink size. Drafted a fix as a task.",needs:"",yours:false,
   state:{produced:true,checked:"Each order compared with what staff actually made.",published:"NOT_DONE",tested:"PASSED_28_OF_30",outward_actions:0,not_done:"Did not contact the café or change the live menu."}},
  {at:ago(1*D),agent:"Worker bee",project:ids.cafe,task:"Send the pilot proposal",title:"Pilot proposal draft for Corner Café",
   path:"docs/cafe-proposal.md",summary:"A one-page, two-week pilot proposal: scope, what stays with staff, and how success is measured.",needs:"Your decision to send it",yours:true,
   state:{produced:true,checked:"Scope matches the decided rules (refunds and allergies to staff).",published:"NOT_DONE",tested:"NOT_RUN",outward_actions:0,not_done:"Not sent. Price not included."}},
  {at:ago(1*D),agent:"Worker bee",project:ids.pod,task:"Shortlist 12 possible guests",title:"Season 2 guest shortlist (12 names)",
   path:"docs/podcast-guests.md",summary:"Twelve possible guests who automated their own small business, each with a one-line reason. Three have no public contact details.",needs:"",yours:false,
   state:{produced:true,checked:"Each guest's business found on its own public site.",published:"NOT_DONE",tested:"NOT_RUN",outward_actions:0,not_done:"Nobody contacted."}},
  {at:ago(1*D),agent:"Critic",project:ids.hub,task:"Review the SQLite switch",title:"Critic: SQLite switch review",
   path:"docs/critic-sqlite.md",summary:"Two medium findings: a backup could copy a half-written file, and one test still used the old JSON file. Both fixed and re-tested.",needs:"",yours:false,
   state:{produced:true,checked:"Server code and tests read; tests run.",published:"NOT_DONE",tested:"PASSED",outward_actions:0,not_done:"Did not review the page code."}}],
 criticFeedback:{c1:{v:"y",at:ago(8*D),text:"Scheduled agents silently skip runs when the PC is off.",project:"Hive",severity:"high",evidence:"VERIFIED"}},
 beeQueue:[],
 howIWork:"- Short, plain answers; lead with the result.\n- Show me the evidence for every claim.\n- Anything public, paid or irreversible comes to me first.",
 consent:{},
 core:{state:"decided",at:ago(25*D),by:"Owner",items:[
  {text:"The owner decides; agents prepare. Anything irreversible, public, about money or changing a product's direction goes to the owner with full context."},
  {text:"Truth over polish. Every claim carries its evidence (VERIFIED / REPORTED / INFERRED / UNKNOWN) and a source; every result says what was checked and what is not done."},
  {text:"Traceable and reversible. Every change is logged with who made it and why, and can be undone."},
  {text:"Private by default. Nothing personal goes public and keys are never shared."}]},
 profile:{name:"Daniel Mendel",headline:"AI integration and automation: agent systems with a human in charge.",location:"Israel",
  about:"This is a demo copy of Hive with invented sample projects. The real Hive runs on my own computer and holds my real projects.",
  email:"",links:[{label:"GitHub",url:"https://github.com/danielmnm"}],skills:["AI agent systems","MCP","Python","JavaScript"],experience:[],cta:""},
 schemaVersion:1,ghHide:[]};
};

window.HIVE_DEMO_FLOWS={updated:new Date(now-2*H).toISOString(),source:"Sample flows for the demo",
 notes:["Every agent writes a result with what it checked and what it did NOT do","Anything that leaves the hub waits in For the queen"],
 nodes:[
  {id:"t-day",col:0,kind:"trigger",label:"Every day 13:17",sub:"Schedule"},
  {id:"t-night",col:0,kind:"trigger",label:"Every night 21:17",sub:"Schedule"},
  {id:"t-late",col:0,kind:"trigger",label:"Every night 01:43",sub:"Schedule"},
  {id:"t-btn",col:0,kind:"trigger",label:"Your buttons",sub:"Opens a Claude chat"},
  {id:"t-chat",col:0,kind:"trigger",label:"End of a chat",sub:"Session ends"},
  {id:"t-scout",col:0,kind:"trigger",label:"Weekday mornings",sub:"Schedule"},
  {id:"t-fri",col:0,kind:"trigger",label:"Fridays 15:40",sub:"Schedule"},
  {id:"ctxbee",col:1,kind:"bee",label:"Context bee",sub:"Checks facts and sources",model:"Claude",agent:"ctxbee",schedule:"Every day 13:17",info:"Curator, not author: records sources, flags stale or contradicting facts, merges duplicates, asks before changing meaning."},
  {id:"keeper",col:1,kind:"bee",label:"Worker bee",sub:"Moves projects forward",model:"Claude",agent:"keeper",schedule:"Every night 21:17",info:"Does up to 5 bounded pieces of real work per night and ticks off finished tasks. Never sends, pays or publishes."},
  {id:"critic",col:1,kind:"bee",label:"Critic",sub:"Attacks the work",model:"Claude",agent:"critic",schedule:"On demand",info:"Adversarial reviewer: assumes it's wrong until proven, points at file and line, gives the simplest fix. Advisory only."},
  {id:"scribe",col:1,kind:"bee",label:"Scribe",sub:"Logs each work session",model:"Chat's model",agent:"scribe",schedule:"End of a chat",info:"Writes one structured entry into the right project; anything it decides stays proposed."},
  {id:"scout",col:1,kind:"bee",label:"Scout",sub:"Scans sources, saves matches",model:"Claude",agent:"scout",schedule:"Weekday mornings",info:"Scans a fixed set of online sources and saves new matches for review. Never signs in, sends or applies."},
  {id:"weekly",col:1,kind:"bee",label:"Weekly summary",sub:"Your week in short",model:"Claude",agent:"weekly",schedule:"Fridays 15:40",info:"Gathers the week's work, decisions and open items."},
  {id:"codebee",col:1,kind:"bee",label:"Coding bee",sub:"Small changes as pull requests",model:"Claude",agent:"codebee",schedule:"Every night 01:43",info:"One small change per run on its own branch, left as a pull request. Never merges or pushes to main."},
  {id:"beework",col:2,kind:"out",label:"What the bees did",sub:"Results to review"},
  {id:"queen",col:2,kind:"out",label:"For the queen",sub:"Things only you decide"},
  {id:"projects",col:2,kind:"out",label:"Projects",sub:"Tasks, facts, logs, status"},
  {id:"criticrep",col:2,kind:"out",label:"Critic report",sub:"On the Agents page",go:"agents"},
  {id:"msg",col:2,kind:"out",label:"Message to you",sub:"Weekly digest"},
  {id:"pr",col:2,kind:"out",label:"Pull request",sub:"For you to review"}],
 edges:[["t-day","ctxbee"],["ctxbee","projects"],["ctxbee","queen"],["t-night","keeper"],["t-btn","keeper"],["keeper","beework"],["keeper","queen"],["keeper","projects"],["t-btn","critic"],["critic","criticrep"],["critic","queen"],["t-chat","scribe"],["scribe","projects"],["t-scout","scout"],["scout","beework"],["t-fri","weekly"],["weekly","msg"],["t-late","codebee"],["codebee","pr"],["codebee","queen"]]};

window.HIVE_DEMO_CRITIC={updated:new Date(now-1*D).toISOString(),
 limits:"Sample report. Read the server code and tests; ran the tests. Did not review the page code.",
 summary:"The SQLite switch is sound; two medium gaps were found and fixed the same day.",
 findings:[
  {project:"Hive",severity:"medium",evidence:"VERIFIED",where:"backup step",text:"The backup could copy the database while a write was half done.",fix:"Use SQLite's own backup call instead of copying the file."},
  {project:"Hive",severity:"medium",evidence:"VERIFIED",where:"one smoke test",text:"One test still read the old JSON file, so it passed without testing the new store.",fix:"Point the test at the SQLite store."},
  {project:"Corner Café orders",severity:"low",evidence:"INFERRED",where:"test batch",text:"30 orders is a small sample for drink sizes.",fix:"Add 20 orders that include sizes before the pilot."}],
 holds:[{project:"Hive",text:"Keeping the JSON file as a read-only mirror for a week is a cheap, safe rollback."}]};
})();
/* Press state of the primary button: keep it solid (the shorthand in the app's :active rule dropped the button's
   background layer and faded the colour in from transparent, so it flashed hollow for ~0.1 s). */
(function(){var st=document.createElement('style');st.textContent='.btn.pri:active{background-image:none!important;background-color:#101217!important;transition-property:transform,box-shadow!important}';(document.head||document.documentElement).appendChild(st)})();
