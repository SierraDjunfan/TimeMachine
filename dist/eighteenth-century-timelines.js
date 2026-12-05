/* Curated nineteenth-century decks.  A bar marks a historical process; a dot
   marks a dated decision, invention, demonstration, or change of office. */
const period1800=(date,endDate,title,what,why,wiki,options={})=>({...scholar(date,title,what,why,wiki,options),endDate});
const president1800=(date,name,context,wiki)=>scholar(date,`${name} becomes president`,`${name} entered office ${context}.`,'Presidential changes are useful anchors: they place elections, succession and policy choices against the longer history of the United States. ',wiki);

const nineteenthCenturyTimelines={
  tech1800:curated('Technology in the 1800s','1800-1899','#a78bfa',[
    scholar('20 Mar 1800',"Volta's pile demonstrated",'Alessandro Volta announced an apparatus that produced a continuous electric current: the first battery.','Reliable current made electricity an experimental and later industrial resource rather than a brief laboratory curiosity.','Voltaic_pile',{turning:true}),
    scholar('21 Feb 1804','Steam locomotive makes a rail journey','Richard Trevithick demonstrated a high-pressure steam locomotive hauling wagons on rails in Wales.','Steam traction pointed to a transport system able to move heavy freight and, soon, people far faster and more cheaply than roads.','Richard_Trevithick'),
    period1800('27 Sep 1825','1 Jan 1900','Railway age expands','The Stockton and Darlington Railway opened to passengers and freight, a milestone in the spread of public steam railways.','Railways compressed distance, reorganised markets, encouraged standard time and changed how industrial societies understood movement and scale.','Stockton_and_Darlington_Railway'),
    scholar('24 May 1844','Morse telegraph message is sent','Samuel Morse sent "What hath God wrought" over the Washington-Baltimore line.','Electric communication began to detach information from the speed of people, ships and trains.','First_telegraph_message'),
    scholar('10 Mar 1876','First telephone call','Alexander Graham Bell called Thomas Watson using his newly patented telephone.','Voice communication at a distance created a new kind of network and transformed commerce, news and private life.','Invention_of_the_telephone',{turning:true}),
    scholar('21 Oct 1879','Practical incandescent lamp demonstrated','Thomas Edison demonstrated a long-lasting incandescent electric lamp at Menlo Park.','The lamp was significant because it was part of a system: generation, wiring, switches and customers could now be connected at scale.','Incandescent_light_bulb'),
    scholar('4 Sep 1882','Pearl Street power station opens','Edison Electric Light Company began supplying direct-current electricity to customers in lower Manhattan.','Central stations made electricity a practical urban utility and opened the way for electrified factories, streets and homes.','Pearl_Street_Station'),
    scholar('29 Jan 1886','Benz patents a motor car','Karl Benz received a patent for his three-wheeled gasoline-powered Motorwagen.','It supplied a workable model for the automobile, a technology that would reshape cities, energy use, work and warfare.','Benz_Patent-Motorwagen'),
    scholar('28 Dec 1895','Lumiere public film programme','The Lumiere brothers held a paid public screening of moving pictures in Paris.','Cinema created a new mass medium capable of recording, entertaining, persuading and building shared visual culture.','Lumi%C3%A8re_brothers')
  ]),
  presidents1800:curated('American Presidents in the 1800s','1801-1897','#22c55e',[
    president1800('4 Mar 1801','Thomas Jefferson','after a fiercely contested election and the first peaceful transfer of power between rival US parties','Thomas_Jefferson'),
    president1800('4 Mar 1809','James Madison','as conflict with Britain and debate over trade and national power intensified','James_Madison'),
    president1800('4 Mar 1817','James Monroe','as the United States entered a period of postwar expansion and sectional tension','James_Monroe'),
    president1800('4 Mar 1825','John Quincy Adams','after the House of Representatives decided an election with no Electoral College majority','John_Quincy_Adams'),
    president1800('4 Mar 1829','Andrew Jackson','as a new mass politics and a stronger presidency took shape','Andrew_Jackson'),
    president1800('4 Mar 1837','Martin Van Buren','just before the financial Panic of 1837 tested the Jacksonian coalition','Martin_Van_Buren'),
    president1800('4 Mar 1841','William Henry Harrison','after the first Whig presidential victory','William_Henry_Harrison'),
    president1800('6 Apr 1841','John Tyler','following Harrison’s death, establishing a consequential precedent for vice-presidential succession','John_Tyler'),
    president1800('4 Mar 1845','James K. Polk','with the annexation of Texas and continental expansion at the centre of politics','James_K._Polk'),
    president1800('4 Mar 1849','Zachary Taylor','as arguments over slavery’s expansion into western territories sharpened','Zachary_Taylor'),
    president1800('10 Jul 1850','Millard Fillmore','after Taylor’s death during the crisis that produced the Compromise of 1850','Millard_Fillmore'),
    president1800('4 Mar 1853','Franklin Pierce','during escalating conflict over slavery, territorial expansion and federal authority','Franklin_Pierce'),
    president1800('4 Mar 1857','James Buchanan','on the eve of secession and civil war','James_Buchanan'),
    president1800('4 Mar 1861','Abraham Lincoln','as southern states seceded and the Union faced civil war','Abraham_Lincoln'),
    president1800('15 Apr 1865','Andrew Johnson','after Lincoln’s assassination, at the beginning of the contested Reconstruction era','Andrew_Johnson'),
    president1800('4 Mar 1869','Ulysses S. Grant','during Reconstruction and the struggle to protect civil and political rights after emancipation','Ulysses_S._Grant'),
    president1800('4 Mar 1877','Rutherford B. Hayes','after the disputed 1876 election and the effective end of Reconstruction','Rutherford_B._Hayes'),
    president1800('4 Mar 1881','James A. Garfield','as civil-service reform became a central question of government','James_A._Garfield'),
    president1800('20 Sep 1881','Chester A. Arthur','after Garfield died from wounds inflicted by an assassin','Chester_A._Arthur'),
    president1800('4 Mar 1885','Grover Cleveland','as the first Democratic president since the Civil War','Grover_Cleveland'),
    president1800('4 Mar 1889','Benjamin Harrison','as industrial expansion and arguments over tariffs and voting rights grew','Benjamin_Harrison'),
    president1800('4 Mar 1893','Grover Cleveland','for a non-consecutive second term, just as a severe economic depression began','Grover_Cleveland'),
    president1800('4 Mar 1897','William McKinley','as the United States entered a period of overseas expansion and war with Spain','William_McKinley')
  ]),
  industrial1800:curated('Industrial Advancements in the 1800s','1800-1899','#eab308',[
    period1800('1 Jan 1800','1 Jan 1870','Industrial Revolution matures','Mechanised production, coal, steam power and factory organisation expanded from early industrial centres into wider economies.','This transformation changed labour, class, cities and the environmental costs of production; it was not a single invention or a uniform experience.','Industrial_Revolution',{turning:true}),
    scholar('27 Sep 1825','Public steam railway opens','The Stockton and Darlington Railway connected coalfields, towns and ports using steam locomotives.','It demonstrated why railways became essential industrial infrastructure for moving bulky raw materials and manufactured goods.','Stockton_and_Darlington_Railway'),
    scholar('13 Aug 1856','Bessemer steel process patented','Henry Bessemer patented a process that blew air through molten iron to make steel more cheaply.','Cheap steel made possible larger rail networks, bridges, machines, ships and later skyscrapers.','Bessemer_process'),
    scholar('10 May 1869','US transcontinental railroad is completed','The Union Pacific and Central Pacific railroads met at Promontory Summit, Utah.','The line bound continental markets more tightly together while also accelerating settler colonialism and dispossession of Indigenous peoples.','First_transcontinental_railroad'),
    period1800('1 Jan 1870','1 Aug 1914','Second Industrial Revolution','Steel, chemicals, electricity, petroleum, corporate research and new management systems reshaped production in several industrialising economies.','The period created extraordinary productive capacity while sharpening imperial competition, labour conflict and dependence on fossil fuels.','Second_Industrial_Revolution',{turning:true}),
    scholar('4 Sep 1882','Central electric supply begins','Pearl Street Station supplied electricity to customers in New York City.','Electricity became an industrial system, enabling new factory layouts, night work, urban lighting and later household appliances.','Pearl_Street_Station'),
    scholar('1 May 1890','Mass production and corporate consolidation accelerate','Large firms increasingly integrated production, transport, finance and distribution in sectors such as steel, oil and food.','The modern corporation concentrated economic power and helped provoke new movements for labour rights and regulation.','Trust_(business)')
  ]),
  economy1800:curated('Global Economy 1800s','1800-1899','#06b6d4',[
    period1800('1 Jan 1816','1 Aug 1914','Classical gold standard','Britain formalised a gold-based monetary system that became a model for an expanding international financial order.','Gold-standard rules linked national monetary policy to international capital flows, supporting integration while constraining governments in crises.','Gold_standard'),
    scholar('1 Dec 1825','Panic of 1825','A speculative boom collapsed in Britain, producing a banking and commercial crisis with international repercussions.','It is often treated as the first modern financial crisis, revealing the vulnerability of credit-driven, interconnected markets.','Panic_of_1825'),
    scholar('24 Jan 1848','California Gold Rush begins','Gold was discovered at Sutter’s Mill, drawing migrants, capital and goods to California.','The rush accelerated Pacific commerce and settlement while bringing immense violence and dispossession to Indigenous communities.','California_Gold_Rush'),
    scholar('17 Nov 1869','Suez Canal opens','The canal opened a sea route connecting the Mediterranean and Red Sea.','By shortening the Europe-Asia route, it changed trade, empire, shipping costs and the strategic value of Egypt.','Suez_Canal'),
    period1800('18 Sep 1873','1 Jan 1879','Panic of 1873 and Long Depression','The failure of Jay Cooke and Company helped trigger a financial crisis and a prolonged international downturn.','The crisis exposed the global reach of rail finance and industrial overinvestment, while its social effects intensified conflict over wages, currency and protection.','Panic_of_1873',{turning:true}),
    scholar('8 Nov 1890','Baring Crisis','The near-failure of Baring Brothers after risky Argentine investments threatened London’s financial system.','A Bank of England-led rescue became an early example of coordinated action to contain systemic financial panic.','Baring_crisis')
  ]),
  military1800:curated('Military Technology 1800s','1800-1899','#ef4444',[
    scholar('21 Oct 1805','Trafalgar confirms naval gunnery and sail power','Britain’s victory at Trafalgar secured command of the seas during the Napoleonic Wars.','The battle illustrates the strategic importance of naval technology, training and logistics before steam and armour transformed warships.','Battle_of_Trafalgar'),
    scholar('1 Jan 1849','Minié ball spreads rifled-musket firepower','The expanding use of the Minié ball made rifles quicker to load and far more accurate than earlier smoothbore muskets.','Greater range and lethality helped make older close-order tactics disastrously costly in mid-century wars.','Mini%C3%A9_ball'),
    scholar('8 Mar 1862','Ironclads fight at Hampton Roads','USS Monitor and CSS Virginia fought the first battle between ironclad warships.','Armour and steam had made wooden battle fleets obsolete, setting navies on a new technological course.','Battle_of_Hampton_Roads',{turning:true}),
    period1800('1 Jan 1860','1 Aug 1914','Industrialised warfare develops','Railways, telegraphs, mass-produced weapons, explosives and professional staffs became increasingly integrated into military power.','War could now mobilise economies and populations at a scale that foreshadowed the catastrophe of the First World War.','Military_Revolution'),
    scholar('1 Jan 1884','Maxim gun enters the arms race','Hiram Maxim developed a practical recoil-operated machine gun.','Automatic firepower amplified the advantage of entrenched defenders and carried devastating consequences in colonial and industrial wars.','Maxim_gun'),
    scholar('1 Jan 1898','Modern naval arms race intensifies','Rapid-firing guns, armour plate, turbines and wireless communication began changing the design and employment of fleets.','These linked technologies helped turn naval construction into a central measure of great-power security and rivalry.','Naval_arms_race')
  ]),
  arts1800:curated('The Arts 1800s','1800-1899','#ec4899',[
    period1800('1 Jan 1800','1 Jan 1850','Romanticism flourishes','Writers, composers and visual artists privileged emotion, imagination, nature, history and the sublime over strict Enlightenment rationalism.','Romanticism broadened artistic subject matter and remains vital to how modern culture imagines the individual, landscape and nation.','Romanticism'),
    scholar('26 Mar 1821','Beethoven premieres late-period innovation','Beethoven’s late works increasingly stretched inherited musical forms, harmony and expectations of artistic expression.','They helped establish the idea of the composer as an original, difficult and autonomous artistic figure.','Ludwig_van_Beethoven'),
    period1800('1 Jan 1848','1 Jan 1875','Realism foregrounds modern life','Realist artists and writers rejected idealisation in favour of ordinary people, labour and contemporary social conditions.','Realism made everyday life a serious artistic subject and connected art to the political upheavals of the mid-century.','Realism_(arts)'),
    scholar('15 Apr 1874','First Impressionist exhibition opens','Artists including Monet, Renoir and Degas mounted an independent exhibition in Paris.','Their loose brushwork and attention to light challenged academic authority and altered the public language of modern art.','First_Impressionist_Exhibition',{turning:true}),
    period1800('15 Apr 1874','1 Jan 1886','Impressionism develops','Impressionist painters explored changing light, colour and the rhythms of modern leisure and city life.','The movement loosened conventions of finish and subject matter, opening paths toward later modernism.','Impressionism'),
    scholar('1 May 1886','Post-Impressionism emerges','A generation including Seurat, van Gogh, Gauguin and Cézanne pushed beyond Impressionism in sharply different directions.','Their experiments with structure, colour and expression became foundations for twentieth-century modern art.','Post-Impressionism'),
    scholar('1 Jan 1890','Art Nouveau reshapes design','Designers applied organic forms, new materials and integrated decoration across posters, furniture, architecture and graphic arts.','Art Nouveau treated everyday design as an art form and helped define the visual culture of the fin de siècle.','Art_Nouveau')
  ]),
  inventions1800:curated('Important Inventions 1800s','1800-1899','#8b5cf6',[
    scholar('20 Mar 1800',"Volta's pile demonstrated",'Alessandro Volta announced the first battery capable of producing continuous electric current.','It opened a century of electrical experimentation, measurement and invention.','Voltaic_pile'),
    scholar('21 Feb 1804','Steam locomotive makes a rail journey','Richard Trevithick demonstrated that a steam engine could haul a load on rails.','Locomotive power provided the technical premise for the railway age.','Richard_Trevithick'),
    scholar('24 May 1844','Morse telegraph message is sent','Morse’s Washington-Baltimore transmission showed that electric signals could carry messages over a dedicated wire.','The telegraph transformed diplomacy, journalism, markets and command by shrinking communication time.','First_telegraph_message'),
    scholar('10 Sep 1846','Howe patents the sewing machine','Elias Howe received a US patent for a lockstitch sewing machine.','Mechanised sewing altered clothing production and household work, while also helping create new factory labour systems.','Elias_Howe'),
    scholar('10 Mar 1876','First telephone call','Bell used his telephone to call Thomas Watson days after receiving the decisive patent.','The telephone changed communication from coded messages to immediate conversation.','Invention_of_the_telephone'),
    scholar('21 Nov 1877','Phonograph announced','Thomas Edison announced a machine that could record and reproduce sound.','Recorded sound separated performance from physical presence and created a future music and media industry.','Phonograph'),
    scholar('21 Oct 1879','Practical incandescent lamp demonstrated','A durable electric lamp helped make electric lighting commercially viable.','Its importance lay in the connected electrical system it encouraged: power stations, wiring and standardised appliances.','Incandescent_light_bulb'),
    scholar('29 Jan 1886','Benz patents a motor car','Karl Benz patented a purpose-built gasoline motor car.','The automobile became a foundational technology of twentieth-century mobility, industry and energy consumption.','Benz_Patent-Motorwagen'),
    scholar('8 Nov 1895','X-rays discovered','Wilhelm Conrad Röntgen observed a new form of penetrating radiation while experimenting with cathode rays.','X-rays immediately transformed diagnosis and began a larger revolution in medical imaging and radiation science.','X-ray',{turning:true}),
    scholar('28 Dec 1895','Lumiere public film programme','The Lumiere brothers’ Paris screening demonstrated cinema as a public commercial medium.','Moving images created a new language for art, documentation, advertising and politics.','Lumi%C3%A8re_brothers')
  ])
};

Object.assign(timelines,nineteenthCenturyTimelines);
Object.entries(nineteenthCenturyTimelines).forEach(([id,timeline])=>{
  const card=document.createElement('button');
  card.className='timeline-card';
  card.dataset.timeline=id;
  card.innerHTML=`<span>${timeline.name}</span><small>${timeline.dates}</small>`;
  card.onclick=()=>openTimeline(id);
  document.querySelector('.library-grid').appendChild(card);
});
