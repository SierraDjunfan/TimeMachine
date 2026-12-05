const labels=[...document.querySelectorAll('.event.single')].sort((a,b)=>parseFloat(a.style.left)-parseFloat(b.style.left));
const laneEnds=[];const labelWidth=178;const gap=18;
labels.forEach(node=>{const left=parseFloat(node.style.left);let lane=laneEnds.findIndex(end=>end+gap<=left);if(lane<0){lane=laneEnds.length;laneEnds.push(-Infinity)}laneEnds[lane]=left+labelWidth;const offset=lane*82;node.style.bottom=`calc(58% + ${offset}px)`;node.style.setProperty('--connector',(offset+6)+'px')});
