function layoutRangeLanes(){const rows=[];[...document.querySelectorAll('.event.range')].sort((a,b)=>parseFloat(a.style.left)-parseFloat(b.style.left)).forEach(node=>{const left=parseFloat(node.style.left);const right=left+parseFloat(node.style.width);let row=rows.findIndex(end=>end+18<=left);if(row<0){row=rows.length;rows.push(-Infinity)}rows[row]=right;node.style.setProperty('--range-lane',(42+row*66)+'px')})}
layoutRangeLanes();
semanticCanvas.addEventListener('wheel',()=>setTimeout(layoutRangeLanes,0),{passive:true});
