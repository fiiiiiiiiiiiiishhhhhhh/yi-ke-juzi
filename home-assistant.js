const homeAssistantTopics=[
  {id:'fruit',label:'帮我选橘子',icon:'b-citrus-wheel'},
  {id:'shipping',label:'怎么寄送',icon:'b-cloud-flow'},
  {id:'diy',label:'本子怎么定制',icon:'a-corner-citrus'},
  {id:'merch',label:'看看橘香周边',icon:'b-leaf-seal'},
  {id:'orders',label:'查看我的订单',icon:'a-sun-hills'},
  {id:'about',label:'认识阳光一号',icon:'a-tag-citrus'}
];
function homeAssistantReply(topic,data={}){
  const replies={
    intro:{title:'你好，我是阳光一号。',text:'选橘子、看寄送说明，或做一件喜欢的小物，点一个问题，我来帮你找入口。',links:[]},
    fruit:{title:'这箱橘子，想和谁分享？',text:'给自己吃，可以先看看日常鲜果；送给惦记的人，可以看看心意礼赠。按人数和用途挑选，商品规格与价格目前为演示资料。',links:[{label:'日常鲜果',href:'#shop/self'},{label:'心意礼赠',href:'#shop/gift'}]},
    shipping:{title:'从大邑出发，寄往外地。',text:'可配送地区、快递、运费与发货时间正在确认。结算中显示的零元运费仅用于演示，不代表包邮承诺；当前不会收款或安排真实发货。',links:[{label:'挑选鲜果',href:'#shop'},{label:'管理收货地址',href:'#addresses'}]},
    diy:{title:'选好封面，做一本喜欢的本子。',text:'本子可以选阳光一号默认封面，也可以切换白板 DIY，添加喜欢的图标。常规内页在空白、方格、横线、点阵中四选一；年、月、周、日计划全部配套。设计可保存，也可导出预览。',links:[{label:'开始定制笔记本',href:'#custom/orange-paper'}]},
    merch:{title:'把橘香，带进日常。',text:'手工纸、香包、清洁皂、植物染织物，还有心意卡、贴纸和布袋，都可以在周边商品里看看。详细规格与价格待补充，可以先收藏或试试 DIY 预览。',links:[{label:'查看周边商品',href:'#shop/merch'}]},
    orders:{title:'看看这份心意的记录。',text:'这里只展示当前浏览器里的模拟订单。进入订单页可查看处理状态与演示寄送信息。',links:[{label:'查看我的订单',href:'#orders'}]},
    about:{title:'我是橘乡小使者，阳光一号。',text:'喜欢分享甜橘，也喜欢探索自然。愿橘香和一点温暖，陪你走进每一个日常。',links:[{label:'认识阳光一号',href:'#story'}]}
  };
  const reply={...(replies[topic]||replies.intro)};
  if(topic==='orders'&&Array.isArray(data.orders)){const pending=data.orders.filter(order=>order?.status==='待处理').length;reply.text=`当前浏览器里共有 ${data.orders.length} 份模拟订单，其中 ${pending} 份待处理。进入订单页查看记录；这里不查询快递公司的实际运输轨迹。`;}
  return reply;
}
function homeAssistantReplyHtml(reply){return `<h3>${esc(reply.title)}</h3><p>${esc(reply.text)}</p>${reply.links.length?`<div class="home-helper-links">${reply.links.map(link=>`<a class="btn light small" data-home-helper-link href="${link.href}">${link.label} ↗</a>`).join('')}</div>`:''}`;}
function homeAssistantMarkup(){return `<aside class="home-ip-assistant" id="home-ip-assistant" aria-label="阳光小助手"><a class="home-ip-launcher" id="home-helper-launcher" href="#assistant" aria-label="进入阳光小助手聊天"><img src="/yi-ke-juzi/assets/home-assistant-peek.png" alt="" aria-hidden="true" width="84" height="98" draggable="false"><span>小助手</span></a></aside>`;}
function homeAssistantTopicFor(text){
  const value=String(text).trim();
  const rules=[['diy',/diy|定制|白板|笔记本|本子|内页|图标|计划|封面|符号|保存|导出/i],['merch',/周边|香包|清洁皂|布袋|贴纸|纸品|手工纸|织物/],['orders',/订单|运单|物流|查单|发货状态/],['shipping',/运费|包邮|快递|配送|寄|发货|地址|售后|几天/],['about',/阳光|是谁|角色|吉祥物/],['fruit',/橘子|鲜果|水果|价格|怎么买|送礼|礼赠|买|吃/]];
  return rules.find(([,pattern])=>pattern.test(value))?.[0]||null;
}
const assistantChatTurns=[];let assistantChatDraft='';
function assistantChatAdd(message,data={}){
  const text=String(message??'').trim().slice(0,200);if(!text)return null;
  const topic=homeAssistantTopicFor(text),reply=topic?homeAssistantReply(topic,data):{title:'我先帮你找到店铺入口。',text:'目前可以帮你了解选果、寄送、周边、笔记本定制和订单等常见问题。可以点下方引导，或说说你想了解哪一项。',links:[]};
  const turn={user:text,reply};assistantChatTurns.push(turn);if(assistantChatTurns.length>30)assistantChatTurns.shift();return turn;
}
function assistantChatGuides(){return `<section class="assistant-chat-guides" aria-label="聊天引导"><h2>你可以先问我</h2><div>${homeAssistantTopics.map(topic=>{const symbol=diySymbols.find(s=>s.id===topic.icon);return `<button type="button" data-home-helper-topic="${topic.id}"><img src="${symbol.image}" alt="" aria-hidden="true" width="24" height="24"><span>${topic.label}</span></button>`;}).join('')}</div></section>`;}
function assistantChatBubble(reply){return `<article class="assistant-chat-message assistant"><img class="assistant-chat-avatar" src="/yi-ke-juzi/assets/home-assistant-peek.png" alt="" aria-hidden="true" width="34" height="40"><div><span class="assistant-chat-sender">阳光一号</span><div class="assistant-chat-bubble">${homeAssistantReplyHtml(reply)}</div></div></article>`;}
function assistantChatLog(){return assistantChatBubble(homeAssistantReply('intro'))+assistantChatTurns.map(turn=>`<article class="assistant-chat-message user"><div class="assistant-chat-bubble"><span class="sr-only">我：</span><p>${esc(turn.user)}</p></div></article>${assistantChatBubble(turn.reply)}`).join('')+assistantChatGuides();}
function assistantChatCompanion(){return `<button type="button" class="assistant-chat-companion" id="assistant-chat-companion" data-mood="idle" aria-label="和阳光一号打个招呼"><span class="assistant-companion-portrait" aria-hidden="true"><img data-expression="idle" src="/yi-ke-juzi/assets/home-assistant-peek.png" alt="" width="84" height="101" draggable="false"><img data-expression="happy" src="/yi-ke-juzi/assets/home-assistant-happy.png" alt="" width="84" height="101" draggable="false"><img data-expression="curious" src="/yi-ke-juzi/assets/home-assistant-curious-v2.png" alt="" width="84" height="101" draggable="false"></span><span class="assistant-companion-caption" id="assistant-companion-caption" aria-hidden="true">我在呢</span></button>`;}
function assistantChatPage(){return `<section class="assistant-chat-page" id="assistant-chat-page" aria-labelledby="assistant-chat-title"><header class="assistant-chat-header"><a href="#home" aria-label="返回首页"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg></a><div><h1 id="assistant-chat-title">阳光小助手</h1><p>店铺常见问题指引</p></div><button type="button" data-assistant-clear>重新开始</button></header><div class="assistant-chat-log" id="assistant-chat-log" role="log" aria-label="与阳光小助手的聊天" aria-live="off">${assistantChatLog()}</div><div class="assistant-chat-composer"><form id="assistant-chat-form"><label class="sr-only" for="assistant-chat-input">输入想了解的店铺问题</label><input id="assistant-chat-input" name="message" type="text" maxlength="200" value="${esc(assistantChatDraft)}" placeholder="问问选果、寄送或定制…" autocomplete="off"><button type="submit" id="assistant-chat-send" ${assistantChatDraft.trim()?'':'disabled'}>发送</button></form><p>本地店铺指引 · 商品与寄送资料待确认</p></div>${assistantChatCompanion()}<p class="sr-only" id="assistant-chat-announcement" role="status" aria-live="polite"></p></section>`;}
let homeAssistantDispose=null;
function unmountHomeAssistant(){if(homeAssistantDispose)homeAssistantDispose();homeAssistantDispose=null;}
function mountAssistantChat(){
  unmountHomeAssistant();const root=document.querySelector('#assistant-chat-page');if(!root)return;
  const log=root.querySelector('#assistant-chat-log'),form=root.querySelector('#assistant-chat-form'),input=root.querySelector('#assistant-chat-input'),send=root.querySelector('#assistant-chat-send'),announcement=root.querySelector('#assistant-chat-announcement'),listeners=[];let composing=false;
  const listen=(el,type,fn)=>{el.addEventListener(type,fn);listeners.push(()=>el.removeEventListener(type,fn));};
  const companion=root.querySelector('#assistant-chat-companion'),caption=root.querySelector('#assistant-companion-caption');let reactionTimer=null,disposed=false;
  function react(mood,duration=0){
    if(disposed||!companion)return;
    if(reactionTimer!==null){clearTimeout(reactionTimer);reactionTimer=null;}
    companion.dataset.mood=mood;
    caption.textContent={idle:'我在呢',happy:'好开心',curious:'悄悄看看'}[mood];
    if(duration)reactionTimer=setTimeout(()=>{reactionTimer=null;if(!composing)react('idle');},duration);
  }
  function paint(scrollToEnd=true){log.innerHTML=assistantChatLog();log.scrollTop=scrollToEnd?log.scrollHeight:0;send.disabled=!input.value.trim();}
  function submit(message,clearInput=true){const turn=assistantChatAdd(message,state);if(!turn)return;if(clearInput){input.value='';assistantChatDraft='';}paint();react('happy',1300);announcement.textContent=turn.reply.title+' '+turn.reply.text;}
  listen(root,'click',event=>{
    if(event.target.closest('#assistant-chat-companion')){react('happy',1300);return;}
    const selected=event.target.closest('[data-home-helper-topic]'),topic=selected&&homeAssistantTopics.find(t=>t.id===selected.dataset.homeHelperTopic);if(topic){submit(topic.label,false);root.querySelector(`[data-home-helper-topic="${topic.id}"]`)?.focus({preventScroll:true});return;}
    if(event.target.closest('[data-assistant-clear]')){assistantChatTurns.length=0;input.value='';assistantChatDraft='';paint(false);announcement.textContent='聊天已重新开始。';input.focus({preventScroll:true});react('happy',1300);}
  });
  listen(form,'submit',event=>{event.preventDefault();if(composing)return;submit(input.value);input.focus({preventScroll:true});});
  listen(input,'focus',()=>react('happy',1300));listen(input,'blur',()=>{composing=false;react('idle');});
  listen(input,'input',()=>{assistantChatDraft=input.value.slice(0,200);send.disabled=!input.value.trim();react(input.value?'curious':'idle',input.value?1600:0);});
  listen(input,'compositionstart',()=>{composing=true;react('curious');});listen(input,'compositionend',()=>{composing=false;react(input.value?'curious':'idle',input.value?1600:0);});
  const viewport=typeof window==='object'?window.visualViewport:null;
  if(viewport){const resize=()=>{root.style.setProperty('--assistant-chat-height',viewport.height+'px');root.dataset.compact=String(viewport.height<500);if(assistantChatTurns.length)log.scrollTop=log.scrollHeight;};listen(viewport,'resize',resize);resize();}
  homeAssistantDispose=()=>{disposed=true;if(reactionTimer!==null)clearTimeout(reactionTimer);listeners.forEach(remove=>remove());};paint(assistantChatTurns.length>0);react('happy',1500);
}
if(typeof module==='object'&&module.exports)module.exports={topics:homeAssistantTopics,reply:homeAssistantReply,topicFor:homeAssistantTopicFor,add:assistantChatAdd,turns:assistantChatTurns};
