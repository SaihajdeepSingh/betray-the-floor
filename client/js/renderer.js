let flashUntil = 0;
export function triggerSwapFlash(){flashUntil=performance.now()+650}
export function render(canvas,state,selfId){
 const ctx=canvas.getContext('2d'), size=canvas.width, cell=size/state.gridSize; ctx.clearRect(0,0,size,size); ctx.fillStyle='#080d17';ctx.fillRect(0,0,size,size);
 const tiles=new Map(state.tiles.map(t=>[`${t.x},${t.y}`,t]));
 for(let y=0;y<state.gridSize;y++)for(let x=0;x<state.gridSize;x++){const tile=tiles.get(`${x},${y}`); if(tile?.state==='collapsed')continue; const crack=tile?.state==='cracking';ctx.fillStyle=crack?'#3c2947':'#122033';ctx.fillRect(x*cell+2,y*cell+2,cell-4,cell-4);ctx.strokeStyle=crack?'#fb7185':'#24425a';ctx.strokeRect(x*cell+2,y*cell+2,cell-4,cell-4);if(crack){ctx.strokeStyle='#fb7185';ctx.beginPath();ctx.moveTo((x+.2)*cell,(y+.25)*cell);ctx.lineTo((x+.7)*cell,(y+.75)*cell);ctx.lineTo((x+.95)*cell,(y+.45)*cell);ctx.stroke()}}
 if(state.status!=='playing')return;
 for(const p of state.players){if(!p.alive)continue;const px=p.x*cell,py=p.y*cell;ctx.beginPath();ctx.arc(px,py,cell*.28,0,Math.PI*2);ctx.fillStyle=p.color;ctx.shadowBlur=20;ctx.shadowColor=p.color;ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#f8fafc';ctx.textAlign='center';ctx.font=`bold ${Math.max(15,cell*.22)}px system-ui`;ctx.fillText(p.username,px,py-cell*.42);if(p.id===selfId){ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke()}}
 if(performance.now()<flashUntil){ctx.fillStyle='#facc1540';ctx.fillRect(0,0,size,size)}
}

