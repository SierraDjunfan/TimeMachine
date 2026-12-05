const modal=document.querySelector('#eventDialog');
const allEvents=[...document.querySelectorAll('.event')];
let pressPoint=null;
function showDetails(node){const item=events[allEvents.indexOf(node)];if(!item)return;modal.querySelector('#dialogDate').textContent=item.date;modal.querySelector('#dialogType').textContent=item.type;modal.querySelector('#dialogTitle').textContent=item.title;modal.querySelector('#dialogCopy').textContent=item.copy;modal.querySelector('#dialogWhy').textContent=item.why;modal.querySelector('#wikiLink').href='https://en.wikipedia.org/wiki/'+item.wiki;if(!modal.open)modal.showModal()}
semanticCanvas.addEventListener('pointerdown',event=>{pressPoint={x:event.clientX,y:event.clientY}},{capture:true});
semanticCanvas.addEventListener('pointerup',event=>{if(!pressPoint)return;const moved=Math.hypot(event.clientX-pressPoint.x,event.clientY-pressPoint.y);pressPoint=null;if(moved>7)return;const target=document.elementFromPoint(event.clientX,event.clientY);const node=target&&target.closest('.event');if(node)showDetails(node)},{capture:true});
