const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
function setup(file,hash=''){
 let listeners={},selected=null,focused=null,scrolled=false,html='';let hashValue=hash;const location={get hash(){return hashValue},set hash(v){hashValue=v&&!v.startsWith('#')?'#'+v:v}};
 function el(id){return {id,hidden:true,className:'',textContent:'',listeners:{},focus(){focused=id},scrollIntoView(){scrolled=true},addEventListener(e,f){this.listeners[e]=f}}}
 const main=el('conteudo'),skip=el('skip');let form,feedback,next,retry;
 Object.defineProperty(main,'innerHTML',{get(){return html},set(v){html=v;form=v.includes('id="quizform"')?el('quizform'):null;feedback=v.includes('id="feedback"')?el('feedback'):null;next=v.includes('id="next"')?el('next'):null;retry=v.includes('id="retry"')?el('retry'):null}});
 const context={document:{getElementById(id){return ({conteudo:main,quizform:form,feedback,next,retry})[id]},querySelector(s){return s==='.skip'?skip:null},querySelectorAll(){return []}},location,history:{replaceState(a,b,h){location.hash=h}},window:{addEventListener(e,f){listeners[e]=f}},FormData:class{get(){return selected}}};vm.createContext(context);vm.runInContext(fs.readFileSync(file,'utf8'),context);
 return {get html(){return html},get hash(){return location.hash},get focused(){return focused},get feedback(){return feedback},route(h){location.hash=h;listeners.hashchange()},submit(n){selected=n;form.listeners.submit({preventDefault(){}})},next(){next.listeners.click();if(location.hash==='#resultado')listeners.hashchange()},retry(){retry.listeners.click();listeners.hashchange()},skip(){let prevented=false;if(skip.listeners.click)skip.listeners.click({preventDefault(){prevented=true}});if(!prevented){location.hash='#conteudo';listeners.hashchange();main.focus()}return {prevented,scrolled}}}
}
const tests={
 'Home e cinco temas':f=>{let a=setup(f);assert.match(a.html,/Segurança digital para todos/);for(let h of ['golpes','senhas','privacidade','redes','dispositivos']){a.route('#'+h);assert.match(a.html,/Como se proteger/);assert.match(a.html,/Exemplo fictício/);a.route('#aprender');assert.match(a.html,/Escolha um tema/)}},
 'Sem resposta: aviso e foco':f=>{let a=setup(f,'#quiz');a.submit(null);assert.match(a.feedback.textContent,/Selecione uma alternativa/);assert.equal(a.focused,'feedback');assert.match(a.html,/Pergunta 1 de 3/)},
 'Acerto, erro e resultado 2/3':f=>{let a=setup(f,'#quiz');a.submit('1');assert.match(a.html,/Resposta correta/);a.next();a.submit('1');assert.match(a.html,/Ainda não é essa/);a.next();a.submit('2');a.next();assert.match(a.html,/2 de 3/);assert.match(a.html,/Revisão das respostas/)},
 'Refazer reinicia quiz':f=>{let a=setup(f,'#quiz');for(let n of ['1','0','2']){a.submit(n);a.next()}a.retry();assert.match(a.html,/Pergunta 1 de 3/);assert.doesNotMatch(a.html,/Resposta correta/)},
 'Resultado incompleto redireciona':f=>{let a=setup(f,'#resultado');assert.equal(a.hash,'#quiz')},
 'Atalho preserva rota e foco':f=>{let a=setup(f,'#golpes');a.skip();assert.equal(a.hash,'#golpes');assert.equal(a.focused,'conteudo');assert.match(a.html,/Golpes e phishing/)},
 'Acesso direto #conteudo renderiza conteúdo':f=>{let a=setup(f,'#conteudo');assert.match(a.html,/Segurança digital para todos/)},
};
for(const file of process.argv.slice(2)){let pass=0;console.log(file);for(const [name,test] of Object.entries(tests)){try{test(file);pass++;console.log('PASS '+name)}catch(e){console.log('FAIL '+name+' — '+e.message.split('\n')[0])}}console.log(pass+'/'+Object.keys(tests).length)}
