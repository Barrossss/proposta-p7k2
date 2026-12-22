/* Demonstração do SGA Ajubemge. Tudo é fictício e fica só na memória da página. */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---- dados fictícios ---- */
const ASS=[
 {m:1001,n:'Ana Exemplo Moreira',s:'A',so:'Sim',sx:'F',b:'Savassi',mu:'Belo Horizonte',uf:'MG',tp:'D',bl:'Não',pe:0,em:1,ap:'Aposentadoria',nasc:'12/03/1951'},
 {m:1002,n:'José Teste Cardoso',s:'A',so:'Sim',sx:'M',b:'Funcionários',mu:'Belo Horizonte',uf:'MG',tp:'D',bl:'Não',pe:1,em:1,ap:'Aposentadoria',nasc:'04/09/1948'},
 {m:1003,n:'Helena Modelo Ribeiro',s:'A',so:'Sim',sx:'F',b:'Santa Efigênia',mu:'Belo Horizonte',uf:'MG',tp:'O',bl:'Não',pe:0,em:1,ap:'Pensão',nasc:'27/11/1956'},
 {m:1004,n:'Carlos Exemplo Pinto',s:'A',so:'Não',sx:'M',b:'Centro',mu:'Contagem',uf:'MG',tp:'O',bl:'Sim',pe:0,em:0,ap:'Aposentadoria',nasc:'30/01/1950'},
 {m:1005,n:'Luzia Teste Santana',s:'A',so:'Sim',sx:'F',b:'Cidade Nova',mu:'Belo Horizonte',uf:'MG',tp:'D',bl:'Não',pe:1,em:1,ap:'Pensão',nasc:'18/06/1945'},
 {m:1006,n:'Antônio Modelo Barbosa',s:'F',so:'Sim',sx:'M',b:'Lourdes',mu:'Belo Horizonte',uf:'MG',tp:'D',bl:'Sim',pe:1,em:0,ap:'Aposentadoria',nasc:'09/12/1942'},
 {m:1007,n:'Marta Exemplo Queiroz',s:'A',so:'Sim',sx:'F',b:'Barreiro',mu:'Belo Horizonte',uf:'MG',tp:'D',bl:'Não',pe:0,em:1,ap:'Aposentadoria',nasc:'22/12/1953'},
 {m:1008,n:'Paulo Teste Nogueira',s:'E',so:'Não',sx:'M',b:'Tijuca',mu:'Rio de Janeiro',uf:'RJ',tp:'O',bl:'Não',pe:0,em:1,ap:'Aposentadoria',nasc:'05/05/1949'},
 {m:1009,n:'Regina Modelo Duarte',s:'A',so:'Sim',sx:'F',b:'Santo Agostinho',mu:'Belo Horizonte',uf:'MG',tp:'D',bl:'Não',pe:0,em:1,ap:'Pensão',nasc:'14/08/1957'},
 {m:1010,n:'Sérgio Exemplo Lacerda',s:'A',so:'Sim',sx:'M',b:'Jardim Paulista',mu:'São Paulo',uf:'SP',tp:'O',bl:'Não',pe:1,em:1,ap:'Aposentadoria',nasc:'01/12/1947'},
 {m:1011,n:'Teresa Teste Andrade',s:'A',so:'Sim',sx:'F',b:'Sion',mu:'Belo Horizonte',uf:'MG',tp:'D',bl:'Não',pe:0,em:1,ap:'Aposentadoria',nasc:'19/12/1952'},
 {m:1012,n:'Roberto Modelo Siqueira',s:'A',so:'Não',sx:'M',b:'Padre Eustáquio',mu:'Belo Horizonte',uf:'MG',tp:'O',bl:'Não',pe:0,em:0,ap:'Aposentadoria',nasc:'11/10/1946'}
];
const SIT={A:'Ativo',E:'Excluído',F:'Falecido'};
const MENS=[
 {a:1003,d:'10/12/2026',v:'93,00',o:'Pago no escritório'},{a:1004,d:'09/12/2026',v:'93,00',o:''},
 {a:1010,d:'05/12/2026',v:'93,00',o:'Transferência'},{a:1012,d:'02/12/2026',v:'93,00',o:''},
 {a:1003,d:'10/11/2026',v:'93,00',o:''},{a:1004,d:'08/11/2026',v:'93,00',o:'Pago no escritório'},
 {a:1008,d:'03/11/2026',v:'93,00',o:''}
];
const ini=n=>n.split(' ').filter(p=>p.length>2).slice(0,2).map(p=>p[0]).join('').toUpperCase();
const tagSit=a=>`<span class="tag ${a.s==='A'?'ok':a.s==='F'?'ambar':'alerta'}">${SIT[a.s]}</span>`;
const nomeDe=m=>(ASS.find(x=>x.m==m)||{}).n||'';
const mais=(nome)=>ASS.filter(a=>a.tp==='D');

/* ---- navegação ---- */
const telas=$$('#tela>section'); let atual='inicio';
function ir(id,extra){
  if(!telas.some(s=>s.dataset.tela===id)) id='inicio';
  atual=id;
  telas.forEach(s=>s.classList.toggle('ativa',s.dataset.tela===id));
  $$('.nav').forEach(b=>b.toggleAttribute('aria-current',b.dataset.ir===id)); $$('.nav').forEach(b=>{ if(b.dataset.ir===id) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current'); });
  $('#titulo-tela').textContent=$(`#tela>section[data-tela="${id}"]`).dataset.titulo;
  if(location.hash!=='#'+id) history.replaceState(null,'','#'+id);
  $('#tela').scrollTop=0;
  if(extra&&extra.rel) escolheRel(extra.rel);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-ir]'); if(b){ir(b.dataset.ir,{rel:b.dataset.rel});return;}
  const av=e.target.closest('[data-aviso]'); if(av){toast(av.dataset.aviso);return;}
  if(e.target.closest('[data-bloq]')){dialogo('Função bloqueada neste computador','Gerar a remessa, cancelá-la e processar o retorno do débito automático estão bloqueados neste computador.',[['Entendi',true]]);}
});

/* ---- avisos ---- */
let tt; function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,4200);}
function dialogo(t,p,botoes){return new Promise(res=>{
  $('#dlg-t').textContent=t;$('#dlg-p').textContent=p;const b=$('#dlg-b');b.innerHTML='';
  botoes.forEach(([rot,prim],i)=>{const x=document.createElement('button');x.className='btn'+(prim?'':' sec');x.textContent=rot;x.onclick=()=>{$('#dlg').hidden=true;res(i);};b.appendChild(x);});
  $('#dlg').hidden=false;b.firstChild.focus();});}

/* ---- tamanho do texto ---- */
$$('.texto-ctrl button').forEach(b=>b.onclick=()=>{document.documentElement.dataset.texto=b.dataset.tam;$$('.texto-ctrl button').forEach(x=>x.setAttribute('aria-pressed',x===b));});

/* ---- entrada ---- */
$('#btn-entrar').onclick=()=>{$('#etapa1').hidden=true;$('#etapa2').hidden=false;$('#senha2').focus();};
$('#btn-confirmar').onclick=()=>{$('#entrada').hidden=true;ir(location.hash.slice(1)||'inicio');$('#tela').focus();};
$('#btn-sair').onclick=()=>{$('#entrada').hidden=false;$('#etapa1').hidden=false;$('#etapa2').hidden=true;};
['senha1','senha2','usuario'].forEach(id=>$('#'+id).addEventListener('keydown',e=>{if(e.key==='Enter')(id==='senha2'?$('#btn-confirmar'):$('#btn-entrar')).click();}));

/* ---- associados + ficha ---- */
const GRUPOS=[
 ['Identificação',[['Matrícula','m'],['Nome','n'],['CPF',()=>'000.000.000-00'],['RG',()=>'MG-00.000.000'],['Sexo','sx'],['Estado civil',()=>'Casado(a)'],['Data de Nascimento','nasc'],['Município de nascimento',()=>'Belo Horizonte'],['UF de nascimento',()=>'MG'],['Cônjuge',()=>'Nome Exemplo do Cônjuge'],['Situação',a=>a.s+' · '+SIT[a.s]],['Sócio','so'],['Data de inclusão como sócio',()=>'02/05/2001']]],
 ['Contato',[['Email 1',a=>a.em?'exemplo'+a.m+'@example.com':''],['Email 2',()=>''],['Fone',()=>'(31) 0000-0000'],['Celular',()=>'(31) 90000-0000'],['Fone Comercial',()=>'']]],
 ['Vínculo e aposentadoria',[['Matrícula Bemge',a=>'B'+a.m],['Matrícula Itaú',a=>'I'+a.m],['Cargo Aposentadoria',()=>'Escriturário (exemplo)'],['Data de Admissão',()=>'10/03/1978'],['Data de aposentadoria',()=>'15/07/2003'],['Data da Pensão',()=>''],['Município de aposentadoria',()=>'Belo Horizonte'],['Quantidade de dependentes',()=>'1']]],
 ['Endereço residencial',[['CEP',()=>'30000-000'],['Endereço',()=>'Rua Exemplo'],['Número',()=>'100'],['Complemento',()=>'apto 101'],['Bairro','b'],['Município','mu'],['UF','uf']]],
 ['Endereço comercial',[['CEP',()=>''],['Endereço',()=>''],['Número',()=>''],['Complemento',()=>''],['Bairro',()=>''],['Município',()=>''],['UF',()=>'']]],
 ['Pagamento',[['Tipo de pagamento',a=>a.tp==='D'?'D · Débito automático':'O · Outros'],['Bloqueado para DAC?','bl'],['Quem debita',()=>'Titular'],['Agência',()=>'0000'],['Conta corrente',()=>'00000-0'],['Nome da agência',()=>'Agência Exemplo'],['Código do boleto',()=>'']]],
 ['Pecúlio',[['Pago em vida',a=>a.pe?'Sim':'Não'],['Data de pagamento do pecúlio',()=>''],['Valor Pago',()=>''],['Observação',()=>'']]],
 ['Observações',[['Observação',()=>'Registro fictício para demonstração.']]]
];
let selAss=ASS[0], editando=false, aba=0;
function listaAss(){
  const por=$('input[name="a-por"]:checked').value, q=$('#a-buscar').value.trim().toLowerCase();
  const chave={nome:a=>a.n,cpf:a=>'000.000.000-00',bairro:a=>a.b,municipio:a=>a.mu,mat:a=>String(a.m)}[por];
  const r=ASS.filter(a=>!q||(por==='mat'?String(a.m)===q:chave(a).toLowerCase().includes(q)));
  $('#a-lista').innerHTML=r.map(a=>`<button class="item-ass" data-m="${a.m}" aria-current="${a.m==selAss.m}"><span class="av">${ini(a.n)}</span><span><b>${esc(a.n)}</b><small>Matrícula ${a.m} · ${esc(a.b)} · ${SIT[a.s]}</small></span></button>`).join('')||'<p class="vazio">Nenhum registro encontrado.</p>';
  $('#a-cont').textContent=r.length+' associado'+(r.length===1?'':'s')+' encontrado'+(r.length===1?'':'s');
  $$('#a-lista .item-ass').forEach(b=>b.onclick=()=>{selAss=ASS.find(a=>a.m==b.dataset.m);editando=false;ficha();listaAss();});
}
function ficha(){
  const a=selAss;
  $('#f-nome').textContent=a.n; $('#f-sub').innerHTML='Matrícula <b>'+a.m+'</b> · Nascimento '+a.nasc;
  $('#f-foto').textContent=ini(a.n);$('#f-tags').innerHTML=tagSit(a)+(a.so==='Sim'?'<span class="tag azul">Sócio</span>':'<span class="tag">Não sócio</span>')+(a.tp==='D'?'<span class="tag azul">Pagamento: débito automático</span>':'<span class="tag">Pagamento: outro</span>')+(a.bl==='Sim'?'<span class="tag alerta">Bloqueio DAC</span>':'')+(a.pe?'<span class="tag ok">Pecúlio</span>':'');
  $('#f-abas').innerHTML=GRUPOS.map((g,i)=>`<button role="tab" aria-selected="${i===aba}" data-i="${i}">${g[0]}</button>`).join('');
  $$('#f-abas button').forEach(b=>b.onclick=()=>{aba=+b.dataset.i;ficha();});
  const g=GRUPOS[aba];
  const campos=g[1].map(([rot,f],i)=>{const v=typeof f==='string'?a[f]:f(a);const ro=!editando||rot==='Matrícula'?'readonly':'';
    return rot==='Observação'||rot==='Observações'?`<div class="campo" style="grid-column:1/-1"><label>${rot}</label><textarea ${ro}>${esc(v)}</textarea></div>`:`<div class="campo"><label>${rot}</label><input ${ro} value="${esc(v)}"></div>`;}).join('');
  $('#f-paineis').innerHTML=`<h3 class="painel-ficha-t">${g[0]}</h3><div class="grade g3">${campos}</div>`;
  $('#f-alterar').hidden=editando;$('#f-gravar').hidden=!editando;$('#f-cancelar').hidden=!editando;
}
$('#f-alterar').onclick=()=>{editando=true;ficha();$('#f-paineis input:not([readonly])')?.focus();};
$('#f-cancelar').onclick=()=>{editando=false;ficha();};
$('#f-gravar').onclick=()=>{editando=false;ficha();toast('Gravado com sucesso.');};
$('#busca-inicio').addEventListener('submit',e=>{e.preventDefault();const q=$('#bi-txt').value.trim();const por=/^\d{1,6}$/.test(q)?'mat':(/[\d]{3}[.\-]/.test(q)?'cpf':'nome');$('input[name="a-por"][value="'+por+'"]').checked=true;$('#a-buscar').value=q;ir('associados');listaAss();});
$('#a-pesq').onclick=listaAss;$('#a-buscar').addEventListener('keydown',e=>{if(e.key==='Enter')listaAss();});
$('#a-limpa').onclick=()=>{$('#a-buscar').value='';$('input[name="a-por"][value="nome"]').checked=true;listaAss();};

/* ---- consulta avançada ---- */
let fq='';
const chk=a=>{
  const v=id=>$('#'+id).value, t=(x,y)=>!y||x.toLowerCase().includes(y.toLowerCase()), i=(x,y)=>!y||x.toLowerCase().startsWith(y.toLowerCase());
  return t(a.n,v('c-nome'))&&i(a.b,v('c-bairro'))&&i(a.mu,v('c-mun'))&&(!v('c-uf')||a.uf===v('c-uf'))&&(!v('c-socio')||a.so===v('c-socio'))&&(!v('c-sit')||a.s===v('c-sit'))&&(!v('c-sexo')||a.sx===v('c-sexo'))&&(!v('c-tp')||a.tp===v('c-tp'))&&(!v('c-bloq')||a.bl===v('c-bloq'))&&(!v('c-email')||String(a.em)===v('c-email'))&&(!v('c-pec')||String(a.pe)===v('c-pec'))&&(!v('c-apos')||a.ap===v('c-apos'))&&(!fq||(fq==='ativos'?a.s==='A':fq==='socios'?a.so==='Sim':fq==='debito'?a.tp==='D':a.bl==='Sim'));};
let resC=ASS.slice();
function consulta(){resC=ASS.filter(chk);
  $('#c-corpo').innerHTML=resC.map(a=>`<tr class="sem-clique"><td class="num">${a.m}</td><td><div class="quem"><span class="av">${ini(a.n)}</span><b>${esc(a.n)}</b></div></td><td>${tagSit(a)}</td><td>${a.so}</td><td>${esc(a.b)}</td><td>${esc(a.mu)}</td><td>${a.uf}</td><td>${a.tp}</td></tr>`).join('')||'<tr><td colspan="8" class="vazio">Nenhum registro encontrado. Efetue uma nova pesquisa.</td></tr>';
  $('#c-cont').textContent=resC.length+' linha'+(resC.length===1?'':'s')+' no resultado';}
$('#c-pesq').onclick=consulta;
$$('#c-fq .fq').forEach(b=>b.onclick=()=>{fq=b.dataset.fq;$$('#c-fq .fq').forEach(x=>x.setAttribute('aria-pressed',x===b));consulta();});
$('#c-limpa').onclick=()=>{$$('#tela [data-tela="consulta"] input, #tela [data-tela="consulta"] select').forEach(x=>{if(x.type!=='radio')x.value='';});fq='';$$('#c-fq .fq').forEach((x,i)=>x.setAttribute('aria-pressed',i===0));consulta();};
$('#c-rel').onclick=async()=>{if(!resC.length)return toast('Nenhum registro encontrado. Efetue uma nova pesquisa.');
  const r=await dialogo('Deseja salvar em planilha?','O relatório tem '+resC.length+' registro(s). Não abre o documento no editor; Sim salva em Excel (.xlsx) ou CSV.',[['Sim',true],['Não',false]]);
  toast(r===0?'Arquivo gerado com sucesso. (demonstração: nada foi salvo)':'O relatório abriria no editor de documentos. (demonstração)');};
$('#c-eti').onclick=async()=>{if(!resC.length)return toast('Nenhum registro encontrado. Efetue uma nova pesquisa.');
  await dialogo('Deseja etiqueta somente com nome?','Sim imprime só o nome; Não imprime o endereço completo. Depois abre a prévia, que se imprime pelo Windows.',[['Sim',true],['Não',false]]);toast('A prévia das etiquetas abriria agora. (demonstração)');};
$('#c-mail').onclick=()=>toast(resC.length?'Os endereços de todos os associados encontrados iriam para o campo Para. (demonstração: nada é enviado)':'Nenhum registro encontrado. Efetue uma nova pesquisa.');

/* ---- mensalidades ---- */
const opts=$$('#m-ass, #mf-ass');
ASS.filter(a=>a.s==='A'&&a.so==='Sim'&&a.tp!=='D').forEach(a=>opts.forEach(s=>s.insertAdjacentHTML('beforeend',`<option value="${a.m}">${esc(a.n)}</option>`)));
let selM=null;
function mens(){
  const f=$('#m-filtro').value;let r=MENS.slice();
  if(f==='ass'&&$('#m-ass').value) r=r.filter(x=>x.a==$('#m-ass').value);
  if(f==='data'){const d=$('#m-data').value.trim();if(!/^\d\d\/\d\d\/\d{4}$/.test(d)){toast('Data Inválida.');return;} r=r.filter(x=>x.d===d);}
  $('#m-corpo').innerHTML=r.map((x,i)=>`<tr data-i="${MENS.indexOf(x)}"><td><div class="quem"><span class="av">${ini(nomeDe(x.a))}</span><b>${esc(nomeDe(x.a))}</b></div></td><td class="num">${x.d}</td><td class="dir">R$ ${x.v}</td><td>${esc(x.o)}</td></tr>`).join('')||'<tr><td colspan="4" class="vazio">Nenhuma mensalidade encontrada.</td></tr>';
  const tot=r.reduce((s,x)=>s+parseFloat(x.v.replace('.','').replace(',','.')),0);
  $('#m-resumo').innerHTML=`<div><small>Lançamentos exibidos</small><b>${r.length}</b></div><div><small>Total pago</small><b>R$ ${tot.toLocaleString('pt-BR',{minimumFractionDigits:2})}</b></div>`;
  $$('#m-corpo tr[data-i]').forEach(tr=>tr.onclick=()=>{selM=+tr.dataset.i;$$('#m-corpo tr').forEach(x=>x.setAttribute('aria-selected',x===tr));});
}
$('#m-filtro').onchange=()=>{const d=$('#m-filtro').value==='data';$('#m-box-ass').hidden=d;$('#m-box-data').hidden=!d;};
$('#m-pesq').onclick=mens;
$('#m-nova').onclick=()=>{$('#m-form').hidden=false;$('#mf-data').value='18/12/2026';$('#mf-erro').textContent='';$$('#m-form .campo').forEach(c=>c.classList.remove('erro'));$('#mf-ass').focus();};
$('#mf-cancela').onclick=()=>$('#m-form').hidden=true;
$('#mf-grava').onclick=()=>{
  const e=(id,m)=>{$('#mf-erro').textContent=m;$$('#m-form .campo').forEach(c=>c.classList.remove('erro'));$('#'+id+'-c').classList.add('erro');$('#'+id).focus();};
  if(!$('#mf-ass').value) return e('mf-ass','Campo Associado é obrigatório.');
  if(!/^\d\d\/\d\d\/\d{4}$/.test($('#mf-data').value.trim())) return e('mf-data','Campo data de pagamento é obrigatório.');
  const v=$('#mf-val').value.trim(); if(!v) return e('mf-val','Campo valor do pagamento é obrigatório.');
  if(!/^\d{1,3}(\.\d{3})*(,\d{1,2})?$|^\d+(,\d{1,2})?$/.test(v)) return e('mf-val','Valor inválido. Use vírgula nos centavos, como 93,00.');
  MENS.unshift({a:+$('#mf-ass').value,d:$('#mf-data').value.trim(),v:v.includes(',')?v:v+',00',o:$('#mf-obs').value});
  $('#m-form').hidden=true;$('#m-filtro').value='ass';$('#m-ass').value='';mens();toast('Gravado com sucesso.');
};
$('#m-recibo').onclick=()=>selM===null?toast('Selecione uma mensalidade para emitir o recibo.'):toast('O recibo abriria no editor de documentos, já preenchido. (demonstração)');
$('#m-exclui').onclick=async()=>{if(selM===null)return toast('Selecione uma mensalidade para excluir.');
  const x=MENS[selM];const r=await dialogo('Deseja realmente excluir o registro?',nomeDe(x.a)+' · '+x.d+' · R$ '+x.v,[['Excluir',true],['Cancelar',false]]);
  if(r===0){MENS.splice(selM,1);selM=null;mens();toast('Excluído com sucesso.');}};

/* ---- relatórios ---- */
const REL=[
 ['aniversariantes','Aniversariantes','Aniversariantes do mês',['mes','socio']],
 ['ativos','Ativos no período','Ativos no período',['ini','fim']],
 ['falecidos','Falecidos no ano','Falecidos no ano',['ano']],
 ['idade','Idade dos associados','Idade dos associados',[]],
 ['quant','Quantitativos','Quantitativos',[]],
 ['mensal','Relatório de mensalidades','Relatório de mensalidades',['ini','fim']]
];
const MESES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const FILTRO={mes:`<div class="campo"><label for="rf-mes">Mês</label><select id="rf-mes">${MESES.map((m,i)=>`<option value="${i+1}"${i===11?' selected':''}>${m}</option>`).join('')}</select></div>`,
 socio:`<div class="campo"><label for="rf-socio">Sócio</label><select id="rf-socio"><option>(todos)</option><option>Sim</option><option>Não</option></select></div>`,
 ini:`<div class="campo"><label for="rf-ini">Data inicial</label><input id="rf-ini" value="01/01/2026"></div>`,
 fim:`<div class="campo"><label for="rf-fim">Data final</label><input id="rf-fim" value="31/12/2026"></div>`,
 ano:`<div class="campo"><label for="rf-ano">Ano</label><input id="rf-ano" value="2026"></div>`};
let relAtual='aniversariantes';
$('#r-lista').innerHTML=REL.map(r=>`<label><input type="radio" name="rel" value="${r[0]}"${r[0]==='aniversariantes'?' checked':''}>${r[1]}</label>`).join('');
$$('input[name="rel"]').forEach(i=>i.onchange=()=>escolheRel(i.value));
function escolheRel(id){relAtual=id;const r=REL.find(x=>x[0]===id);$(`input[name="rel"][value="${id}"]`).checked=true;
  $('#r-filtros').innerHTML=r[3].map(k=>FILTRO[k]).join('')||'<p class="lede" style="margin:0;grid-column:1/-1">Este relatório não tem filtros.</p>';
  $('#r-saida').innerHTML='<p class="vazio">Ajuste os filtros e clique em <b>Gerar relatório</b>.</p>';}
$('#r-gerar').onclick=()=>{
  const r=REL.find(x=>x[0]===relAtual);let linhas,cab;
  if(relAtual==='aniversariantes'){const m=+$('#rf-mes').value,so=$('#rf-socio').value;
    const l=ASS.filter(a=>a.s==='A'&&+a.nasc.split('/')[1]===m&&(so==='(todos)'||a.so===so)).sort((a,b)=>+a.nasc.slice(0,2)-+b.nasc.slice(0,2));
    cab=['Dia','Nome','Sócio'];linhas=l.map(a=>[a.nasc.slice(0,2),a.n,a.so]);}
  else if(relAtual==='mensal'){cab=['Associado','Data Pgto','Valor'];linhas=MENS.map(x=>[nomeDe(x.a),x.d,'R$ '+x.v]);}
  else if(relAtual==='quant'){cab=['Grupo','Quantidade'];linhas=[['Ativos',ASS.filter(a=>a.s==='A').length],['Excluídos',ASS.filter(a=>a.s==='E').length],['Falecidos',ASS.filter(a=>a.s==='F').length]];}
  else {cab=['Nome','Situação'];linhas=ASS.slice(0,6).map(a=>[a.n,SIT[a.s]]);}
  $('#r-saida').innerHTML=`<h3>${r[2]}</h3><p class="meta">Dados fictícios · ${linhas.length} registro(s) · página 1 de 1</p>`+(linhas.length?`<div class="rolagem" style="border:0"><table><thead><tr>${cab.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${linhas.map(l=>`<tr class="sem-clique">${l.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<p class="vazio">Nenhum registro encontrado.</p>');};
$('#r-xlsx').onclick=()=>toast('A planilha Excel (.xlsx) seria salva agora, sem precisar do Excel instalado. (demonstração)');
$('#r-pdf').onclick=()=>toast('A janela de impressão do Windows abriria, com “Microsoft Print to PDF”. (demonstração)');

/* ---- débito automático (prévia) ---- */
$('#d-corpo').innerHTML=mais().slice(0,4).map(a=>`<tr class="sem-clique"><td><b>${esc(a.n)}</b></td><td class="num">${a.m}</td><td class="dir">R$ 93,00</td><td>04 · sem fundos (exemplo)</td></tr>`).join('');

/* ---- backup (simulação) ---- */
let timer=null;
const msg=(c,t)=>$('#b-msg').insertAdjacentHTML('beforeend',`<p class="${c}">${t}</p>`);
$$('input[name="b-acao"]').forEach(i=>i.onchange=()=>{$('#b-arq').value=i.value==='fazer'?'ajubemge_2026-12-18_1030.backup':'(escolha o arquivo .backup)';});
$('#b-exec').onclick=()=>{
  const acao=$('input[name="b-acao"]:checked').value;$('#b-msg').innerHTML='';$('#b-barra').style.width='0';
  $('#b-exec').disabled=true;$('#b-cancel').disabled=false;
  const passos={fazer:['Iniciando o backup sem parar o sistema…','Lendo todas as tabelas…','Conferindo o arquivo inteiro, tabela a tabela…','Gravando a assinatura (.sha256) e o manifesto…'],
    conferir:['Conferindo a assinatura do arquivo…','Lendo o arquivo inteiro…','Comparando a lista de tabelas com o manifesto…'],
    restaurar:['Criando um banco novo (o banco em uso não é tocado)…','Restaurando os dados numa só transação…','Comparando cada tabela com o manifesto…']}[acao];
  let i=0;msg('info',passos[0]);$('#b-barra').style.width='12%';
  timer=setInterval(()=>{i++;$('#b-barra').style.width=Math.min(100,12+i*(88/passos.length))+'%';
    if(i<passos.length) msg('info',passos[i]);
    else{clearInterval(timer);msg('ok',{fazer:'Backup realizado com sucesso. Todas as tabelas conferem. (demonstração: nenhum arquivo foi criado)',conferir:'Backup conferido: assinatura e tabelas conferem. (demonstração)',restaurar:'Banco novo restaurado e conferido. O banco em uso não foi alterado. (demonstração)'}[acao]);$('#b-exec').disabled=false;$('#b-cancel').disabled=true;}},900);};
$('#b-cancel').onclick=()=>{clearInterval(timer);msg('info','Operação cancelada. O arquivo incompleto é apagado.');$('#b-exec').disabled=false;$('#b-cancel').disabled=true;$('#b-barra').style.width='0';};

/* ---- início ---- */
$('#i-niver').innerHTML=ASS.filter(a=>a.s==='A'&&a.nasc.split('/')[1]==='12').sort((a,b)=>+a.nasc.slice(0,2)-+b.nasc.slice(0,2)).map(a=>{const d=+a.nasc.slice(0,2);return `<li><span class="dia${d<18?' passou':''}">${a.nasc.slice(0,2)}</span><div><b>${esc(a.n)}</b><small>${d<18?'já passou':d===18?'hoje':'em '+(d-18)+' dia'+(d-18>1?'s':'')} · Matrícula ${a.m}</small></div></li>`;}).join('');
listaAss();ficha();consulta();mens();escolheRel('aniversariantes');
const h=location.hash.slice(1), params=new URLSearchParams(location.search);
if(params.has('pular')||h){ $('#entrada').hidden=params.has('login')?false:true; }
if(params.get('rel')) escolheRel(params.get('rel'));
if(params.get('aba')){aba=+params.get('aba');ficha();}
if(params.has('nova')) $('#m-nova').click();
if(params.has('gerar')) $('#r-gerar').click();
if(params.has('backup')) $('#b-exec').click();
ir(h||'inicio');
window.addEventListener('hashchange',()=>{ if(location.hash.slice(1)!==atual) ir(location.hash.slice(1)); });
})();
