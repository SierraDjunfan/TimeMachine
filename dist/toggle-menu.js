const toggleLegend=document.querySelector('.timeline-key');
function renderActiveKey(){toggleLegend.hidden=selected.length<2;toggleLegend.innerHTML=selected.map(id=>`<span><i style="background:${timelines[id].color}"></i>${timelines[id].name}</span>`).join('')}
function renderToggleMenu(){menu.innerHTML='';Object.entries(timelines).forEach(([id,timeline])=>{const isActive=selected.includes(id);const button=document.createElement('button');button.className=isActive?'active':'inactive';button.textContent=(isActive?'✓  ':'')+timeline.name;button.onclick=()=>{if(isActive&&selected.length===1)return;if(isActive)selected=selected.filter(activeId=>activeId!==id);else selected=[...selected,id];zoomLevel=1;draw();renderActiveKey();renderToggleMenu()};menu.appendChild(button)})}
document.querySelector('#merge').onclick=()=>{menu.hidden=!menu.hidden;if(!menu.hidden)renderToggleMenu()};
new MutationObserver(renderActiveKey).observe(nodes2,{childList:true});renderActiveKey();
