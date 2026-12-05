/* Built-in era decks live in folders.  User-created decks deliberately remain
   ungrouped, so a person can always find their own material at the library root. */
const eraFolders={
  '1–99':['tech1','industrial1','economy1','military1','arts1','inventions1'],
  '100s':['tech100','industrial100','economy100','military100','arts100','inventions100'],
  '200s':['tech200','industrial200','economy200','military200','arts200','inventions200'],
  '300s':['tech300','industrial300','economy300','military300','arts300','inventions300'],
  '400s':['tech400','industrial400','economy400','military400','arts400','inventions400'],
  '500s':['tech500','industrial500','economy500','military500','arts500','inventions500'],
  '600s':['tech600','industrial600','economy600','military600','arts600','inventions600'],
  '700s':['tech700','industrial700','economy700','military700','arts700','inventions700'],
  '800s':['tech800','industrial800','economy800','military800','arts800','inventions800'],
  '900s':['tech900','industrial900','economy900','military900','arts900','inventions900'],
  '1000s':['tech1000','industrial1000','economy1000','military1000','arts1000','inventions1000'],
  '1100s':['tech1100','industrial1100','economy1100','military1100','arts1100','inventions1100'],
  '1200s':['tech1200','industrial1200','economy1200','military1200','arts1200','inventions1200'],
  '1300s':['tech1300','industrial1300','economy1300','military1300','arts1300','inventions1300'],
  '1400s':['tech1400','industrial1400','economy1400','military1400','arts1400','inventions1400'],
  '1500s':['tech1500','industrial1500','economy1500','military1500','arts1500','inventions1500'],
  '1600s':['tech1600','industrial1600','economy1600','military1600','arts1600','inventions1600'],
  '1700s':['tech1700','presidents1700','industrial1700','economy1700','military1700','arts1700','inventions1700'],
  '1800s':['tech1800','presidents1800','industrial1800','economy1800','military1800','arts1800','inventions1800'],
  '1900s':['wwi','wwii','tech','presidents','industrial','economy','military','arts','inventions'],
  '2000s':['tech2000','auspm','nzpm','industrial2000','economy2000','military2000','arts2000','inventions2000']
};
const folderGrid=document.querySelector('.library-grid');
const timelineFolder=new Map(Object.entries(eraFolders).flatMap(([folder,ids])=>ids.map(id=>[id,folder])));
let openEraFolder=null;
const folderCards=[];

function renderEraFolder(folder=null){
  openEraFolder=folder;
  [...folderGrid.children].forEach(card=>{
    if(!card.classList.contains('timeline-card'))return;
    if(card.classList.contains('era-folder-card')){card.hidden=Boolean(folder);return}
    if(card.classList.contains('era-folder-back')){card.hidden=!folder;return}
    const cardFolder=timelineFolder.get(card.dataset.timeline);
    card.hidden=folder?cardFolder!==folder:Boolean(cardFolder);
  });
}

const rootCard=document.createElement('button');
rootCard.type='button';
rootCard.className='timeline-card era-folder-back';
rootCard.innerHTML='<span>Library</span>';
rootCard.onclick=()=>renderEraFolder();
folderGrid.prepend(rootCard);

Object.keys(eraFolders).reverse().forEach(folder=>{
  const card=document.createElement('button');
  card.type='button';
  card.className='timeline-card era-folder-card';
  card.dataset.folder=folder;
  card.innerHTML=`<span>${folder}</span>`;
  card.onclick=()=>renderEraFolder(folder);
  folderGrid.prepend(card);
  folderCards.push(card);
});

const priorBackHandler=document.querySelector('#back').onclick;
document.querySelector('#back').onclick=()=>{priorBackHandler?.();renderEraFolder()};
new MutationObserver(()=>renderEraFolder(openEraFolder)).observe(folderGrid,{childList:true});
window.renderEraFolder=renderEraFolder;
renderEraFolder();
