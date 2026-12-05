const legend=document.querySelector('.timeline-key');
function refreshLibraryControls(){legend.hidden=selected.length<2}
new MutationObserver(refreshLibraryControls).observe(nodes2,{childList:true});
document.querySelector('#merge').onclick=()=>{menu.hidden=!menu.hidden;menu.innerHTML='';Object.entries(timelines).forEach(([id,t])=>{const active=selected.includes(id);const button=document.createElement('button');button.className=active?'active':'inactive';button.textContent=(active?'✓ ':'')+t.name;button.onclick=()=>{if(active){if(selected.length===1)return;selected=selected.filter(current=>current!==id)}else selected=[...selected,id];zoomLevel=1;draw();refreshLibraryControls();menu.hidden=false};menu.appendChild(button)})};
refreshLibraryControls();
