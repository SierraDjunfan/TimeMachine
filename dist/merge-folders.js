/* The merge picker follows the same era folders as the library.  Its item grid
   fills downward first, then starts a new column when the viewport is short. */
const mergeButton=document.querySelector('#merge');
let openMergeFolder=null;

function mergeRows(){return Math.max(3,Math.floor((window.innerHeight-164)/44))}
function toggleTimeline(id){const active=selected.includes(id);if(active&&selected.length===1)return;if(active)selected=selected.filter(current=>current!==id);else selected=[...selected,id];zoomLevel=1;draw();renderActiveKey();renderMergeMenuFolders()}
function createTimelineToggle(id){const timeline=timelines[id],active=selected.includes(id),button=document.createElement('button');button.type='button';button.className=`merge-timeline-toggle ${active?'active':'inactive'}`;button.textContent=(active?'✓  ':'')+timeline.name;button.onclick=()=>toggleTimeline(id);return button}
function createFolderButton(folder){const button=document.createElement('button');button.type='button';button.className='merge-folder-button';button.textContent=folder;button.onclick=()=>{openMergeFolder=folder;renderMergeMenuFolders()};return button}
function renderMergeMenuFolders(){menu.replaceChildren();menu.classList.add('merge-menu-folders');menu.style.setProperty('--merge-menu-rows',mergeRows());const grid=document.createElement('div');grid.className='merge-menu-grid';if(openMergeFolder){const back=document.createElement('button');back.type='button';back.className='merge-folder-back';back.textContent='All timelines';back.onclick=()=>{openMergeFolder=null;renderMergeMenuFolders()};menu.appendChild(back);(eraFolders[openMergeFolder]||[]).filter(id=>timelines[id]).forEach(id=>grid.appendChild(createTimelineToggle(id)))}else{Object.keys(eraFolders).forEach(folder=>grid.appendChild(createFolderButton(folder)));Object.keys(timelines).filter(id=>!timelineFolder.has(id)).forEach(id=>grid.appendChild(createTimelineToggle(id)))}menu.appendChild(grid)}

mergeButton.onclick=()=>{if(!menu.hidden){menu.hidden=true;return}openMergeFolder=null;menu.hidden=false;renderMergeMenuFolders()};
document.addEventListener('pointerdown',event=>{if(menu.hidden||menu.contains(event.target)||mergeButton.contains(event.target))return;menu.hidden=true},true);
document.addEventListener('keydown',event=>{if(event.key==='Escape')menu.hidden=true});
window.addEventListener('resize',()=>{if(!menu.hidden)renderMergeMenuFolders()});
