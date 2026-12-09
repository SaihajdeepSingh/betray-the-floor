export const $ = (selector) => document.querySelector(selector);
export function showMessage(message){$('#menu-message').textContent=message||''}
export function renderPlayers(state){$('#players').innerHTML=state.players.map(p=>`<li class="player ${p.alive?'':'dead'}"><span><i class="dot" style="background:${p.color};color:${p.color}"></i>${p.username}${p.id===state.hostId?' <small>HOST</small>':''}</span><b>${p.score}/3</b></li>`).join('')}

