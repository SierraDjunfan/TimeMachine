/* Detail navigation stays within the current chronological context.  The
   timeline-only route is available only when a merged view makes it meaningful. */
const navigationBaseDetail=showDetail;
const eventNavigation=document.createElement('nav');
eventNavigation.className='event-navigation';
eventNavigation.setAttribute('aria-label','Event navigation');
eventNavigation.innerHTML='<button class="event-nav-direction" type="button" data-step="-1">Previous</button><div class="event-nav-scopes"><button type="button" data-scope="all" aria-pressed="true">All</button><button type="button" data-scope="timeline" aria-pressed="false"></button></div><button class="event-nav-direction" type="button" data-step="1">Next</button>';
document.querySelector('#dLink').before(eventNavigation);

const navPrevious=eventNavigation.querySelector('[data-step="-1"]'),navNext=eventNavigation.querySelector('[data-step="1"]'),navScopes=eventNavigation.querySelector('.event-nav-scopes'),navAll=eventNavigation.querySelector('[data-scope="all"]'),navTimeline=eventNavigation.querySelector('[data-scope="timeline"]');
let detailNavigationEvent=null,detailNavigationScope='all';
const navigationItem=(timeline,item,eventIndex)=>({...item,timeline,eventIndex,dateObj:parseDate(item.date)});
function navigationItems(){if(!detailNavigationEvent)return[];if(detailNavigationScope==='timeline'){const timeline=timelines[detailNavigationEvent.timeline];return timeline?timeline.events.map((item,eventIndex)=>navigationItem(detailNavigationEvent.timeline,item,eventIndex)).sort((a,b)=>a.dateObj-b.dateObj):[]}return activeEvents()}
function navigationIndex(items){if(!detailNavigationEvent)return-1;return items.findIndex(item=>item.timeline===detailNavigationEvent.timeline&&item.eventIndex===detailNavigationEvent.eventIndex)}
function setNavigationButton(button,label,target){button.disabled=!target;button.setAttribute('aria-label',target?`${label}: ${target.title}`:`No ${label.toLowerCase()} event`);button.title=target?`${label}: ${target.title}`:`No ${label.toLowerCase()} event`}
function renderEventNavigation(){const items=navigationItems(),index=navigationIndex(items),timeline=detailNavigationEvent&&timelines[detailNavigationEvent.timeline],multiple=selected.length>1;navScopes.hidden=!multiple;navAll.setAttribute('aria-pressed',String(detailNavigationScope==='all'));navTimeline.setAttribute('aria-pressed',String(detailNavigationScope==='timeline'));navTimeline.textContent=timeline?.name||'';setNavigationButton(navPrevious,'Previous',index>0?items[index-1]:null);setNavigationButton(navNext,'Next',index>=0&&index<items.length-1?items[index+1]:null)}
function centreTimelineOn(item){const node=[...nodes2.querySelectorAll('.learn-event')].find(candidate=>candidate.dataset.timeline===item.timeline&&candidate.dataset.eventIndex===String(item.eventIndex));const x=Number.parseFloat(node?.style.left);if(!Number.isFinite(x))return;const max=Math.max(0,content2.clientWidth-canvas2.clientWidth),left=Math.max(0,Math.min(max,x-canvas2.clientWidth/2)),reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;canvas2.scrollTo({left,behavior:reduced?'auto':'smooth'})}
function openNavigationItem(item){if(!item)return;centreTimelineOn(item);const node=document.createElement('button');node.dataset.timeline=item.timeline;node.dataset.title=item.title;node.dataset.eventDate=item.date;node.dataset.eventIndex=item.eventIndex;if(dialog2.open)dialog2.close();showDetail(node)}
function moveEvent(step){const items=navigationItems(),index=navigationIndex(items);openNavigationItem(items[index+step])}
eventNavigation.addEventListener('click',event=>{const button=event.target.closest('button');if(!button||button.disabled)return;if(button.dataset.step){moveEvent(Number(button.dataset.step));return}if(button.dataset.scope){detailNavigationScope=button.dataset.scope;renderEventNavigation()}});
dialog2.addEventListener('keydown',event=>{if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;event.preventDefault();moveEvent(event.key==='ArrowLeft'?-1:1)});
showDetail=function(node){navigationBaseDetail(node);const item=eventForNode(node);if(!item)return;detailNavigationEvent={timeline:node.dataset.timeline,eventIndex:Number(node.dataset.eventIndex),title:item.title,date:item.date};renderEventNavigation()};
