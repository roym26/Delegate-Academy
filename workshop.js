const lab=`<section class="lab"><h3>Build a second clause</h3><label>Who should act?<select onchange="compose()"><option>Member States</option><option>social media companies</option></select></label><label>What should they do?<select onchange="compose()"><option>train teachers to demonstrate reporting tools</option><option>simplify the reporting button on their platforms</option></select></label><label>How will they check progress?<select onchange="compose()"><option>publish annual participation totals</option><option>publish quarterly response times</option></select></label><output aria-live="polite"></output></section>`
function compose(){
 const [a,b,c]=document.querySelectorAll('.lab select')
 document.querySelector('.lab output').textContent='2. Calls upon '+a.value+' to '+b.value+' and '+c.value+'. '+(a.selectedIndex!==b.selectedIndex?'Check responsibility. Who controls the classroom or the platform?':b.selectedIndex!==c.selectedIndex?'Check the measure. Would it tell you how this action is working?':'These choices work together. The actor can carry out the action and report a relevant measure.')
}
const experiment=`<section class="lab"><h3>Follow the wording</h3><label>First vote · Replace quarterly with annual?<select id="second" onchange="revision()"><option>Passes</option><option>Fails</option></select></label><p id="pending"></p><label>Next vote · Add that reporting requirement?<select id="first" onchange="revision()"><option>Passes</option><option>Fails</option></select></label><output aria-live="polite" id="result"></output></section>`
function revision(){
 const period=document.querySelector('#second').selectedIndex?'quarterly':'annual'
 document.querySelector('#pending').textContent='Still under discussion · Require '+period+' summaries.'
 document.querySelector('#result').textContent='Clause 2 now reads · Calls upon social media companies to simplify reporting procedures and explain the next steps in language young users can understand'+(document.querySelector('#first').selectedIndex?'':' and to publish '+period+' summaries of how quickly reports are answered')+';'
}
