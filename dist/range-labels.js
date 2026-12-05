/* Long enough range bars identify both ends explicitly; compact bars keep
   their title uncluttered until there is enough real screen space. */
function enhanceRangeLabels(){
  nodes2.querySelectorAll('.learn-event.range:not(.range-date-enhanced)').forEach(node=>{
    const start=node.querySelector('.event-date'),end=node.querySelector('.range-end');
    if(!start||!end)return;
    [[start,'From'],[end,'To']].forEach(([element,label])=>{
      const value=element.textContent;
      const prefix=document.createElement('span');
      prefix.className='range-date-prefix';
      prefix.textContent=label;
      element.replaceChildren(prefix,document.createTextNode(value));
    });
    start.classList.add('range-start');
    node.classList.add('range-date-enhanced');
  });
  nodes2.querySelectorAll('.learn-event.range-date-enhanced').forEach(node=>{
    const width=parseFloat(node.style.getPropertyValue('--duration'))||0;
    node.classList.toggle('range-dates-visible',width>=320);
  });
}
new MutationObserver(()=>requestAnimationFrame(enhanceRangeLabels)).observe(nodes2,{childList:true});
new ResizeObserver(()=>requestAnimationFrame(enhanceRangeLabels)).observe(canvas2);
