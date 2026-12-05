const zoomCanvas=document.querySelector('#canvas');
const zoomContent=document.querySelector('.timeline-content');
const baseWidth=6200;let zoom=1;
function applyZoom(next,pointerX){const previous=zoom;zoom=Math.max(.55,Math.min(2.8,next));if(zoom===previous)return;const point=(zoomCanvas.scrollLeft+pointerX)/previous;zoomContent.style.width=baseWidth+'px';zoomContent.style.transform=`scaleX(${zoom})`;zoomContent.style.transformOrigin='left top';zoomCanvas.scrollLeft=point*zoom-pointerX}
zoomCanvas.addEventListener('wheel',event=>{if(event.ctrlKey)return;event.preventDefault();const rect=zoomCanvas.getBoundingClientRect();const pointerX=event.clientX-rect.left;applyZoom(zoom*(event.deltaY<0?1.12:.89),pointerX)},{passive:false});
