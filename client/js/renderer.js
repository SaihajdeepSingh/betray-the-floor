let flashUntil = 0;
export function triggerSwapFlash(){flashUntil=performance.now()+650}
export function render(canvas,state,selfId){
 const ctx=canvas.getContext('2d'),size=canvas.width,cell=size/state.gridSize,now=Date.now();ctx.clearRect(0,0,size,size);const backdrop=ctx.createLinearGradient(0,0,size,size);backdrop.addColorStop(0,'#0a1726');backdrop.addColorStop(1,'#050914');ctx.fillStyle=backdrop;ctx.fillRect(0,0,size,size);
 const tiles=new Map(state.tiles.map(t=>[`${t.x},${t.y}`,t]));
 for(let y=0;y<state.gridSize;y++)for(let x=0;x<state.gridSize;x++){const tile=tiles.get(`${x},${y}`),left=x*cell+2,top=y*cell+2,side=cell-4;if(tile?.state==='collapsed'){ctx.fillStyle='#03060b';ctx.fillRect(left,top,side,side);ctx.strokeStyle='#111827';ctx.strokeRect(left,top,side,side);continue}const crack=tile?.state==='cracking',remaining=crack?Math.max(0,(tile.collapseAt-now)/2000):1;ctx.fillStyle=crack?`rgba(104,35,61,${.55+(1-remaining)*.35})`:'#122238';ctx.fillRect(left,top,side,side);ctx.strokeStyle=crack?'#fb7185':'#2d526e';ctx.lineWidth=crack?2:1;ctx.strokeRect(left,top,side,side);ctx.fillStyle=crack?'#fb718522':'#7dd3fc0d';ctx.fillRect(left+3,top+3,side-6,Math.max(2,side*.08));if(crack){ctx.strokeStyle='#ffd0d9';ctx.beginPath();ctx.moveTo((x+.18)*cell,(y+.22)*cell);ctx.lineTo((x+.48)*cell,(y+.48)*cell);ctx.lineTo((x+.78)*cell,(y+.25)*cell);ctx.lineTo((x+.92)*cell,(y+.8)*cell);ctx.stroke()}}
 if(state.status!=='playing')return;
 for(const p of state.players){if(!p.alive)continue;const px=p.x*cell,py=p.y*cell;ctx.beginPath();ctx.arc(px,py,cell*.3,0,Math.PI*2);ctx.fillStyle=p.color;ctx.shadowBlur=24;ctx.shadowColor=p.color;ctx.fill();ctx.shadowBlur=0;ctx.beginPath();ctx.arc(px,py,cell*.18,0,Math.PI*2);ctx.fillStyle='#ecfeff';ctx.fill();if(p.id===selfId){ctx.beginPath();ctx.arc(px,py,cell*.37,0,Math.PI*2);ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke()}ctx.fillStyle='#07101b';ctx.textAlign='center';ctx.font=`800 ${Math.max(13,cell*.18)}px ui-monospace, monospace`;ctx.fillText(p.username.toUpperCase(),px,py-cell*.47)}
 if(performance.now()<flashUntil){ctx.fillStyle='#facc1545';ctx.fillRect(0,0,size,size)}
}

