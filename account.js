const accountState={user:null,loading:true,error:'',busy:false,revision:0};
function accountPanel(){
  const user=accountState.user;
  return `<section class="account-card" aria-label="我的账号"><img class="account-avatar" src="/yi-ke-juzi/assets/brand/citrus.svg" alt=""><div class="account-identity"><span class="eyebrow">邑颗橘子 · 你的账号</span><h2>${user?esc(user.nickname):'登录，来橘子铺坐坐'}</h2><p>${user?'账号：'+esc(user.username):'注册一个账号，下次回来还能认出你。'}</p><small role="status">${accountState.loading?'正在确认登录状态…':user?'已登录':accountState.error||'当前以游客身份浏览'}</small></div><div class="account-actions">${user?`<button type="button" class="btn small light" data-account-action="profile" ${accountState.busy?'disabled':''}>修改昵称</button><button type="button" class="text-link" data-account-action="logout" ${accountState.busy?'disabled':''}>${accountState.busy?'正在退出…':'退出登录'}</button>`:`<button type="button" class="btn small" data-account-mode="login" ${accountState.loading||accountState.busy?'disabled':''}>登录</button><button type="button" class="text-link" data-account-mode="register" ${accountState.loading||accountState.busy?'disabled':''}>新用户注册</button>`}</div><p class="account-storage-note">当前订单、地址、购物袋与定制方案保存在此浏览器。</p></section>`;
}
async function accountRequest(endpoint,data){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000);
  try{
    const response=await fetch('/yi-ke-juzi/api/auth/'+endpoint,{method:data?'POST':'GET',credentials:'same-origin',cache:'no-store',headers:data?{'Content-Type':'application/json'}:{},body:data?JSON.stringify(data):undefined,signal:controller.signal});
    const result=await response.json().catch(()=>({}));
    if(!response.ok)throw Object.assign(new Error(result.error||(response.status===404?'登录服务尚未启动，请重新启动网页服务':'暂时无法完成操作，请稍后重试')),{status:response.status});
    return result;
  }catch(error){if(error.status)throw error;throw new Error('暂时无法连接登录服务，请稍后重试');}finally{clearTimeout(timeout);}
}
function accountRefreshPage(){if(['#my','#home',''].includes(location.hash||''))render();}
async function initAccount(){
  if(window.DAYI_STATIC_HOST||typeof fetch!=='function'){accountState.loading=false;return;}
  if(accountState.busy)return;
  const revision=++accountState.revision;
  try{const result=await accountRequest('me');if(revision!==accountState.revision)return;accountState.user=result.user;accountState.error='';}
  catch(error){if(revision!==accountState.revision)return;accountState.user=null;accountState.error=error.message;}
  if(revision===accountState.revision){accountState.loading=false;accountRefreshPage();}
}
function accountDialog(mode='login'){if(window.DAYI_STATIC_HOST){showModal('<section class="account-dialog"><h2>以游客身份探索</h2><p>当前为公开展示版，账号服务尚未接入。作品、地址与购物袋保存在当前浏览器，仍可继续游戏和创作。</p></section>');return;}
  if(accountState.busy)return;
  const profile=mode==='profile',register=mode==='register';
  if(profile&&!accountState.user){accountDialog('login');return;}
  showModal(`<section class="account-dialog"><span class="eyebrow">DAYI ORANGE / 欢迎回来</span><h2>${profile?'修改昵称':register?'加入橘子铺':'登录橘子铺'}</h2><p class="account-dialog-intro">${profile?'换个喜欢的名字，让问候更亲切。':register?'创建账号，留一个熟悉的名字。':'用你的账号和密码，回到熟悉的小铺。'}</p>${profile?'':`<div class="account-mode-tabs" role="group" aria-label="账号操作"><button type="button" data-account-mode="login" aria-pressed="${!register}">登录</button><button type="button" data-account-mode="register" aria-pressed="${register}">注册</button></div>`}<form id="account-form" data-mode="${mode}">${profile?'':`<label>账号<input class="input" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required pattern="[A-Za-z0-9_]{3,32}" minlength="3" maxlength="32" placeholder="字母、数字或下划线"><small>3–32 位，字母不区分大小写</small></label>`}${register||profile?`<label>昵称${register?'（选填）':''}<input class="input" name="nickname" autocomplete="nickname" maxlength="40" value="${profile?esc(accountState.user.nickname):''}" ${profile?'required':''} placeholder="大家怎么称呼你"><small>最多 20 个字符</small></label>`:''}${profile?'':`<label>密码<div class="account-password"><input class="input" type="password" name="password" autocomplete="${register?'new-password':'current-password'}" required minlength="8" maxlength="128" placeholder="8–128 位字符"><button type="button" data-account-password aria-label="显示密码" aria-pressed="false">显示</button></div></label>${register?'<label>确认密码<input class="input" type="password" name="confirmPassword" autocomplete="new-password" required minlength="8" maxlength="128" placeholder="再次输入密码"></label>':''}`}<p class="error account-form-error" id="account-error" role="alert"></p><button class="btn account-submit" type="submit">${profile?'保存昵称':register?'注册并登录':'登录'}</button><p class="account-dialog-note">登录状态将在此浏览器保留 7 天，可随时退出。</p></form></section>`);
  document.querySelector('#account-form input')?.focus({preventScroll:true});
}
document.addEventListener('click',async event=>{
  const mode=event.target.closest('[data-account-mode]');if(mode){accountDialog(mode.dataset.accountMode);return;}
  const toggle=event.target.closest('[data-account-password]');if(toggle){const input=document.querySelector('#account-form input[name="password"]');if(input){const visible=input.type==='password';input.type=visible?'text':'password';toggle.textContent=visible?'隐藏':'显示';toggle.setAttribute('aria-label',visible?'隐藏密码':'显示密码');toggle.setAttribute('aria-pressed',String(visible));}return;}
  const action=event.target.closest('[data-account-action]');if(!action||accountState.busy)return;
  if(action.dataset.accountAction==='profile'){accountDialog('profile');return;}
  if(action.dataset.accountAction!=='logout')return;
  accountState.busy=true;++accountState.revision;accountRefreshPage();
  try{await accountRequest('logout',{});accountState.user=null;accountState.error='';toast('已退出登录');}
  catch(error){toast(error.message);}finally{accountState.busy=false;accountRefreshPage();}
});
document.addEventListener('submit',async event=>{
  const form=event.target;if(form.id!=='account-form')return;event.preventDefault();if(accountState.busy)return;
  const mode=form.dataset.mode;if(!['login','register','profile'].includes(mode))return;
  const errorNode=form.querySelector('[role="alert"]'),submit=form.querySelector('[type="submit"]');errorNode.textContent='';
  if(mode==='register'&&form.elements.password.value!==form.elements.confirmPassword.value){errorNode.textContent='两次输入的密码不一致';form.elements.confirmPassword.focus();return;}
  const data=mode==='profile'?{nickname:form.elements.nickname.value}:{username:form.elements.username.value.trim(),password:form.elements.password.value,...(mode==='register'?{nickname:form.elements.nickname.value}:{} )};
  accountState.busy=true;++accountState.revision;submit.disabled=true;submit.textContent='正在提交…';
  try{const result=await accountRequest(mode,data);accountState.user=result.user;accountState.loading=false;accountState.error='';form.reset();if(document.getElementById('account-form')===form)document.getElementById('modal').close();toast(mode==='profile'?'昵称已更新':mode==='register'?'注册成功，欢迎来到橘子铺':'登录成功');}
  catch(error){if(error.status===401&&mode==='profile')accountState.user=null;errorNode.textContent=error.message;}
  finally{accountState.busy=false;submit.disabled=false;submit.textContent=mode==='profile'?'保存昵称':mode==='register'?'注册并登录':'登录';accountRefreshPage();}
});
window.addEventListener('focus',()=>{void initAccount();});
