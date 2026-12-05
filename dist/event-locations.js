/* Deliberately specific locations only: broad processes and online events do
   not receive a misleading pin.  Event data can also provide `location`. */
const eventLocations={
  'Assassination at Sarajevo':{name:'Latin Bridge, Sarajevo',query:'Latin Bridge, Sarajevo, Bosnia and Herzegovina'},
  'Assassination of Archduke Franz Ferdinand':{name:'Latin Bridge, Sarajevo',query:'Latin Bridge, Sarajevo, Bosnia and Herzegovina'},
  'Austrian ultimatum to Serbia':{name:'Vienna, Austria',query:'Vienna, Austria'},
  'Austria-Hungary declares war':{name:'Vienna, Austria',query:'Vienna, Austria'},
  'Austria-Hungary declares war on Serbia':{name:'Vienna, Austria',query:'Vienna, Austria'},
  'Britain enters the war':{name:'London, United Kingdom',query:'Palace of Westminster, London, United Kingdom'},
  'First Battle of the Marne':{name:'Meaux, France',query:'Meaux, France'},
  'Sinking of RMS Lusitania':{name:'Celtic Sea wreck site',query:'51.25,-8.55'},
  'Gallipoli landings':{name:'ANZAC Cove, Gallipoli',query:'Anzac Cove, Gallipoli, Turkey'},
  'Second Battle of Ypres':{name:'Ypres, Belgium',query:'Ypres, Belgium'},
  'Battle of Verdun':{name:'Verdun, France',query:'Verdun, France'},
  'Battle of Verdun begins':{name:'Verdun, France',query:'Verdun, France'},
  'Battle of Jutland':{name:'North Sea battlefield',query:'57.0,6.0'},
  'Battle of the Somme':{name:'Somme, France',query:'Thiepval Memorial, France'},
  'Battle of the Somme begins':{name:'Somme, France',query:'Thiepval Memorial, France'},
  'Russian Revolution':{name:'Smolny Institute, Petrograd',query:'Smolny Institute, Saint Petersburg, Russia'},
  'United States enters the war':{name:'United States Capitol, Washington, DC',query:'United States Capitol, Washington, DC'},
  'Treaty of Brest-Litovsk':{name:'Brest Fortress, Belarus',query:'Brest Fortress, Belarus'},
  'German Spring Offensive':{name:'Somme, France',query:'Somme, France'},
  'Hundred Days Offensive':{name:'Amiens, France',query:'Amiens, France'},
  'Armistice with Germany':{name:'Compiègne, France',query:'Clairiere de l Armistice, Compiegne, France'},
  'Armistice':{name:'Compiègne, France',query:'Clairiere de l Armistice, Compiegne, France'},
  'Germany invades Poland':{name:'Westerplatte, Gdańsk',query:'Westerplatte, Gdansk, Poland'},
  'Battle of Britain begins':{name:'Battle of Britain Bunker, Uxbridge',query:'Battle of Britain Bunker, Uxbridge, United Kingdom'},
  'Operation Barbarossa begins':{name:'Brest Fortress, Belarus',query:'Brest Fortress, Belarus'},
  'Attack on Pearl Harbor':{name:'Pearl Harbor National Memorial',query:'Pearl Harbor National Memorial, Honolulu, Hawaii'},
  'Battle of Midway':{name:'Midway Atoll',query:'28.2,-177.4'},
  'D-Day landings':{name:'Normandy, France',query:'Omaha Beach, Normandy, France'},
  'First powered flight':{name:'Wright Brothers National Memorial',query:'Wright Brothers National Memorial, Kill Devil Hills, North Carolina'},
  'Moving assembly line':{name:'Highland Park Ford Plant',query:'Highland Park Ford Plant, Michigan'},
  'Penicillin discovered':{name:"St Mary's Hospital, London",query:"St Mary's Hospital, Paddington, London, United Kingdom"},
  'Transistor demonstrated':{name:'Bell Labs, Murray Hill',query:'Bell Labs Murray Hill, New Jersey'},
  'Stored-program computer':{name:'University of Manchester',query:'University of Manchester, United Kingdom'},
  'ARPANET sends first message':{name:'UCLA, Los Angeles',query:'UCLA, Los Angeles, California'},
  'World Wide Web proposed':{name:'CERN, Geneva',query:'CERN, Meyrin, Switzerland'},
  'First telephone call':{name:'Boston, Massachusetts',query:'Boston, Massachusetts'},
  'Morse telegraph message is sent':{name:'United States Capitol, Washington, DC',query:'United States Capitol, Washington, DC'},
  'US transcontinental railroad is completed':{name:'Golden Spike National Historical Park',query:'Golden Spike National Historical Park, Utah'},
  'California Gold Rush begins':{name:"Sutter's Mill, California",query:"Sutter's Mill, Coloma, California"},
  'Suez Canal opens':{name:'Port Said, Egypt',query:'Port Said, Egypt'},
  'Ironclads fight at Hampton Roads':{name:'Hampton Roads, Virginia',query:'Hampton Roads, Virginia'},
  'First Impressionist exhibition opens':{name:'Boulevard des Capucines, Paris',query:'35 Boulevard des Capucines, Paris, France'},
  'Sputnik launched':{name:'Baikonur Cosmodrome',query:'Baikonur Cosmodrome, Kazakhstan'},
  'Yuri Gagarin orbits Earth':{name:'Baikonur Cosmodrome',query:'Baikonur Cosmodrome, Kazakhstan'},
  'Hubble Space Telescope launches':{name:'Kennedy Space Center',query:'Kennedy Space Center, Florida'},
  'Crew Dragon carries astronauts to orbit':{name:'Kennedy Space Center',query:'Kennedy Space Center, Florida'},
  'James Webb Space Telescope launches':{name:'Guiana Space Centre',query:'Guiana Space Centre, Kourou, French Guiana'},
  'India gains independence':{name:'New Delhi, India',query:'New Delhi, India'},
  'Universal Declaration of Human Rights is adopted':{name:'Palais de Chaillot, Paris',query:'Palais de Chaillot, Paris, France'},
  'Brown v. Board of Education is decided':{name:'US Supreme Court, Washington, DC',query:'United States Supreme Court, Washington, DC'},
  'March on Washington':{name:'Lincoln Memorial, Washington, DC',query:'Lincoln Memorial, Washington, DC'},
  'First Earth Day':{name:'United States',query:'Washington, DC'},
  'Paris Agreement is adopted':{name:'Le Bourget, France',query:'Le Bourget, France'},
  'Hamilton opens on Broadway':{name:'Richard Rodgers Theatre, New York',query:'Richard Rodgers Theatre, New York, New York'}
};

const baseDetailWithLocation=showDetail;
showDetail=function(node){
  baseDetailWithLocation(node);
  const item=timelines[node.dataset.timeline]?.events.find(event=>event.title===node.dataset.title);
  const location=item?.location||eventLocations[item?.title];
  if(!item||!location)return;
  const block=document.createElement('div'),heading=document.createElement('h3'),link=document.createElement('a');
  block.className='detail-block detail-location';heading.textContent='Location';link.className='location-link';link.target='_blank';link.rel='noopener';link.href=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.query)}`;link.textContent=location.name;block.append(heading,link);document.querySelector('#dBlocks').appendChild(block);
};
