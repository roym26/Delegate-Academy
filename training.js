const main=document.querySelector('main')
const number=i=>String(i+1).padStart(2,'0')
const groups={0:'Before you arrive',2:'Work together and write',6:'In formal debate',11:'Youth Assembly'}
function show(html,n=0){
 main.innerHTML=html
 document.querySelectorAll('nav button').forEach((b,i)=>b.className=i===n?'active':'')
 main.focus();window.scrollTo(0,0)
}
function home(){location.hash='guide'}
function guide(){location.hash='committee'}
function glossary(){location.hash='words'}
const back='<a href="#guide">← All chapters</a>'
const link=i=>`<a class="option" href="#chapter-${i+1}">${number(i)} &nbsp; ${chapters[i][0]} →</a>`
function contents(){
 show(`<section class="hero"><small>PS-MUN &nbsp; / &nbsp; FIRST-TIME DELEGATES</small><h1>Delegate Academy</h1><p>Follow one idea from your first conversation to the final vote. See what to say, what to write and how to help your group.</p><a class="gold" href="#chapter-1">Start here &nbsp; →</a></section>
 <div class="row"><h2>Your conference guide</h2><a href="#committee">Need help in the room? →</a></div>
 <div class="grid">${chapters.map(([title,desc],i)=>`${groups[i]?'<small class="group">'+groups[i]+'</small>':''}<a class="card" href="#chapter-${i+1}"><small>CHAPTER ${number(i)}</small><b>↗</b><h3>${title}</h3>${desc}</a>`).join('')}</div>`)
}
function format(body){
 let out='',quoted=false
 for(const line of body.trim().split('\n')){
  if(line.startsWith('>')){
   if(!quoted)out+='<blockquote>'
   quoted=true
   let t=line.slice(1)
   if(/^(Guided by|Recognizing|Concerned by)/.test(t))t=t.replace(/^(Guided by|Recognizing|Concerned by)/,'<em>$1</em>')
   t=t.replace(/^(\d+\. )(Encourages|Calls upon|Invites)/,'$1<u>$2</u>')
   out+='<div>'+t+'</div>';continue
  }
  if(quoted){out+='</blockquote>';quoted=false}
  out+=line.startsWith('# ')?'<h2>'+line.slice(2)+'</h2>':line.startsWith('+')?'<aside><strong>Try this if you like</strong><br>'+line.slice(1)+'</aside>':'<p>'+line+'</p>'
 }
 return out+(quoted?'</blockquote>':'')
}
function read(i){
 const [title,summary,body]=chapters[i]
 show(`<article>${back}<small>CHAPTER ${number(i)} OF ${chapters.length}</small><h1>${title}</h1><p class="intro">${summary}</p>${format(body)}${i===4?lab:i===9?experiment:''}
 <div class="turn">${i?'<a href="#chapter-'+i+'">← Previous</a>':''}${i<chapters.length-1?'<a class="gold" href="#chapter-'+(i+2)+'">'+chapters[i+1][0]+' →</a>':back}</div></article>`)
 if(i===4)compose()
 if(i===9)revision()
}
const manual='https://ps-mun.gr/wp-content/uploads/2020/03/PSMUN_Delegate_Manual.pdf'
const defaults='In the general committee examples, raise your placard and wait for recognition. For a final resolution, abstentions are permitted and votes for must exceed votes against.'
function reference(){
 show(`<article>${back}<small>IN COMMITTEE</small><h1>What do you need?</h1><p>Pick a situation for a phrase you can use right now.</p>${[
 ['I cannot hear the speaker','“Point of personal privilege. Could the speaker please speak louder?” Only audibility can interrupt a speaker under this point.',7],
 ['I am lost or unsure of a rule','At a pause, ask “Point of parliamentary enquiry. Are we debating the amendment or the resolution?”',7],
 ['I want to join a group','“What are you working on? Could I help turn one idea into a clause?”',2],
 ['I need to speak','Raise your placard when invited. Once called, try “Honourable Chairs, fellow delegates, the delegation of … supports clause … because …”',6],
 ['I want to question a speaker','Wait until the speaker accepts questions and the Chair calls you. Ask one question. “Who would pay for these materials?” Remain standing for the reply.',7],
 ['I want to fix a clause','Follow the submission instructions. After recognition ask “Would the Chair entertain an amendment to clause 2?” Have your exact wording ready.',9],
 ['I need to end my speech','“The delegation yields the floor back to the Chair.”',6],
 ['I need to leave or send a note','Send a note to the Chairs and wait for permission before leaving. For debate notes use English and pass them through admin staff. If you feel unsafe or unwell, alert a responsible adult immediately.',0],
 ['I am about to vote','Identify the exact text or procedure. Listen for allowed voting options. Procedural matters do not allow abstentions.',10]
 ].map(([t,d,i])=>`<details><summary>${t}</summary><p>${d}</p>${link(i)}</details>`).join('')}
 <h2>Conference guidance</h2><a href="${manual}">PSMUN Delegate Manual</a><p>The guide draws on the PSMUN Rules of Procedure and Youth Assembly workshops. Follow your committee’s current instructions and the Chair’s rulings.</p><aside><strong>Configurable practice defaults</strong><br>${defaults}</aside></article>`,1)
}
const words=[
 ['Abstain','Choose neither for nor against when permitted.',10],['Agenda','The topics the committee will discuss, in order.',0],['Amendment','A proposed change to the wording of a draft.',9],['Chair','The student officer who manages debate and recognises speakers.',0],['Clause','One part of a resolution. It can explain background or propose action.',4],['Committee','The group assigned to discuss a set of issues.',0],['Delegate','A participant representing a country or organisation.',0],['Floor','Permission to address the committee. The Chair gives you the floor.',6],['Lobbying','Informal discussion to find partners and write a proposal together.',2],['Motion','A request to change how the meeting proceeds.',8],['Operative clause','A numbered part of a draft describing an action.',4],['Placard','The sign showing your delegation’s name.',6],['Point of information (POI)','A question to a speaker or the Chair.',7],['Preamble','Opening clauses giving the reasons for a resolution.',3],['Resolution','A written proposal adopted by the committee. Before adoption it is a draft.',5],['Roll call','The attendance check at the start of a session.',0],['Second','A signal of support for considering a motion.',8],['Submitter','A delegation putting a draft or amendment forward.',2],['Yield','Give up the floor at the end of a speech.',6]]
function dictionary(){show(`<article>${back}<small>PLAIN ENGLISH</small><h1>Glossary</h1><label>Find a term<input type="search" oninput="filterWords(this.value)" placeholder="Try ‘floor’ or ‘POI’"></label><div id="terms" aria-live="polite"></div></article>`,2);filterWords('')}
function filterWords(s){document.querySelector('#terms').innerHTML=words.filter(([w,t])=>(w+' '+t).toLowerCase().includes(s.trim().toLowerCase())).map(([w,t,i])=>`<h3>${w}</h3><p>${t} <a href="#chapter-${i+1}">See example →</a></p>`).join('')||'No matching term. Try a shorter word.'}
function route(){
 const hash=location.hash,i=Number(hash.split('#chapter-')[1])-1
 if(chapters[i])read(i)
 else if(hash==='#words')dictionary()
 else if(hash==='#committee')reference()
 else contents()
}
window.addEventListener('hashchange',route);route()
