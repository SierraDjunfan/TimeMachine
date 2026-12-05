/* Curated 21st-century timelines.  Dots are discrete changes; bars mark a
   sustained era whose duration helps explain the surrounding events. */
const scholar=(date,title,what,why,wiki,options={})=>({
  date,title,copy:what,why,wiki,type:options.type||'Key event',turning:!!options.turning,
  overlapKey:options.overlapKey,
  details:[
    ...(options.context?[{heading:'Context',text:options.context}]:[]),
    {heading:'What happened',text:what},
    {heading:options.turning?'Why it was a turning point':'Why it mattered',text:why}
  ]
});
const curated=(name,dates,color,events)=>({name,dates,color,events});
const millenniumTimelines={
  tech2000:curated("Technology in the 2000's",'2000–2025','#60a5fa',[
    scholar('26 Jun 2000','Human genome draft announced','The Human Genome Project and Celera announced working drafts of the human genome sequence, making a reference map of human DNA broadly available.','Genomics became a data-rich field, accelerating research into inherited disease, drug targets and personalised medicine.','Human_Genome_Project',{turning:true}),
    scholar('15 Jan 2001','Wikipedia launches','Wikipedia opened as a collaboratively edited, free online encyclopedia.','It made knowledge production and reference material participatory, while raising enduring questions about authority and verification.','Wikipedia'),
    scholar('4 Feb 2004','Facebook launches','Facebook began at Harvard before expanding into a global social-media platform.','Networked profiles and algorithmic feeds changed how people socialise, organise politically and encounter news.','Facebook'),
    scholar('23 Apr 2005','YouTube’s first video is uploaded','YouTube demonstrated a simple platform for uploading and sharing video online.','Online video moved from specialist production toward an everyday medium for entertainment, education and political communication.','YouTube'),
    scholar('14 Mar 2006','Amazon S3 launches','Amazon introduced Simple Storage Service, offering developers on-demand online data storage.','It became a landmark in cloud computing: firms could rent scalable infrastructure instead of owning every server themselves.','Amazon_S3'),
    scholar('9 Jan 2007','iPhone is unveiled','Apple introduced the iPhone, combining a multi-touch interface, phone, media player and web browser in one device.','It helped make the smartphone the dominant personal-computing platform.','IPhone',{turning:true}),
    scholar('10 Jul 2008','App Store opens','Apple opened the App Store with 500 applications for iPhone and iPod touch.','A mass marketplace for mobile software created new businesses and put navigation, banking, cameras and games into a single device.','App_Store_(Apple)'),
    scholar('3 Jan 2009','Bitcoin network begins','The Bitcoin network started when its first block was mined.','It introduced a working, decentralised digital-currency system and sparked wider experiments with blockchain technology.','Bitcoin'),
    scholar('3 Apr 2010','iPad reaches consumers','Apple began selling the first iPad, popularising a new category between phone and laptop.','Tablets helped normalise touch-first computing for reading, classrooms, point-of-sale systems and creative work.','IPad'),
    scholar('28 Jun 2012','CRISPR-Cas9 is shown to be programmable','Research by Emmanuelle Charpentier and Jennifer Doudna showed how CRISPR-Cas9 could be directed to cut chosen DNA sequences.','Gene editing became faster, cheaper and more accessible, bringing major possibilities—and ethical dilemmas—in medicine, agriculture and biology.','CRISPR_gene_editing',{turning:true}),
    scholar('15 Mar 2016','AlphaGo defeats Lee Sedol','DeepMind’s AlphaGo won a five-game match against champion Go player Lee Sedol.','It demonstrated that machine learning could master a complex domain long thought resistant to computers.','AlphaGo_versus_Lee_Sedol'),
    scholar('12 Jun 2017','Transformer architecture is introduced','Researchers published “Attention Is All You Need,” describing the transformer neural-network architecture.','Transformers became central to modern language models and many systems for translation, images, science and generative AI.','Transformer_(deep_learning_architecture)'),
    scholar('8 Dec 2020','First mass COVID-19 vaccination begins','The United Kingdom administered the first authorised Pfizer–BioNTech COVID-19 vaccine outside a clinical trial.','Rapidly developed mRNA vaccines showed the practical power of a platform that can be adapted quickly to new pathogens.','COVID-19_vaccination_in_the_United_Kingdom'),
    scholar('30 Nov 2022','ChatGPT is released','OpenAI released ChatGPT as a public conversational interface for a large language model.','Generative AI moved from a specialist field into daily public use, renewing debates about work, education, misinformation and creative ownership.','ChatGPT',{turning:true})
  ]),
  auspm:curated('Australian Prime Ministers','1996–2025','#f59e0b',[
    scholar('11 Mar 1996','John Howard becomes prime minister','John Howard formed a Liberal–National Coalition government after the 1996 election.','His government provides the starting political context for Australia’s early twenty-first century.','John_Howard'),
    scholar('3 Dec 2007','Kevin Rudd becomes prime minister','Kevin Rudd led Labor to victory after eleven years of Coalition government.','The change brought a new government into office just as the global financial crisis approached.','Kevin_Rudd'),
    scholar('24 Jun 2010','Julia Gillard becomes prime minister','Julia Gillard replaced Kevin Rudd as Labor leader and prime minister.','She became Australia’s first woman prime minister and led a minority government after the 2010 election.','Julia_Gillard'),
    scholar('27 Jun 2013','Kevin Rudd returns as prime minister','Kevin Rudd regained the Labor leadership from Julia Gillard.','The rapid leadership change illustrates the intensely unstable federal political period of 2007–2013.','Kevin_Rudd'),
    scholar('18 Sep 2013','Tony Abbott becomes prime minister','Tony Abbott led the Coalition to government after the 2013 election.','The result ended six years of Labor government.','Tony_Abbott'),
    scholar('15 Sep 2015','Malcolm Turnbull becomes prime minister','Malcolm Turnbull replaced Tony Abbott after a Liberal leadership ballot.','Another mid-term leadership change reshaped the Coalition government’s direction and style.','Malcolm_Turnbull'),
    scholar('24 Aug 2018','Scott Morrison becomes prime minister','Scott Morrison became Liberal leader and prime minister after a party-room ballot.','He led the Coalition through the COVID-19 pandemic and the 2022 election.','Scott_Morrison'),
    scholar('23 May 2022','Anthony Albanese becomes prime minister','Anthony Albanese was sworn in after Labor won the 2022 federal election.','The change returned Labor to government and ended nearly nine years of Coalition rule.','Anthony_Albanese')
  ]),
  nzpm:curated('New Zealand Prime Ministers','1999–2025','#22c55e',[
    scholar('10 Dec 1999','Helen Clark becomes prime minister','Helen Clark formed a Labour-led coalition government after the 1999 election.','Her nine-year premiership frames New Zealand’s entry into the twenty-first century.','Helen_Clark'),
    scholar('19 Nov 2008','John Key becomes prime minister','John Key led National into government after the 2008 election.','The change occurred during the global financial crisis and began three National-led terms.','John_Key'),
    scholar('12 Dec 2016','Bill English becomes prime minister','Bill English succeeded John Key after Key resigned.','It marked a leadership transition within the National-led government rather than a general-election change.','Bill_English_(New_Zealand_politician)'),
    scholar('26 Oct 2017','Jacinda Ardern becomes prime minister','Jacinda Ardern formed a Labour–New Zealand First coalition government with Green support.','Her government became internationally visible for its responses to the Christchurch attacks and COVID-19.','Jacinda_Ardern'),
    scholar('25 Jan 2023','Chris Hipkins becomes prime minister','Chris Hipkins succeeded Jacinda Ardern as Labour leader and prime minister.','The handover came in a difficult post-pandemic economic and political environment.','Chris_Hipkins'),
    scholar('27 Nov 2023','Christopher Luxon becomes prime minister','Christopher Luxon formed a National-led coalition government after the 2023 election.','The result returned National to office after six years of Labour-led government.','Christopher_Luxon')
  ]),
  industrial2000:curated("Industrial Advancements in the 2000's",'2001–2025','#eab308',[
    scholar('11 Dec 2001','China joins the World Trade Organization','China became a member of the WTO after fifteen years of negotiations.','Its deeper integration into world trade accelerated the growth of globally distributed manufacturing and supply chains.','China_and_the_World_Trade_Organization',{turning:true}),
    scholar('1 Apr 2011','Industry 4.0 is launched as a strategy','Germany’s Industry 4.0 initiative framed the integration of sensors, software, automation and connected production.','It gave a name and policy focus to the “smart factory” model now shaping industrial investment.','Industry_4.0'),
    scholar('22 Jun 2012','Tesla delivers the Model S','Tesla began deliveries of the Model S electric car.','It helped prove that battery-electric vehicles could compete in performance and desirability, pressuring the wider auto industry to accelerate electrification.','Tesla_Model_S'),
    scholar('12 Dec 2015','Paris Agreement is adopted','195 parties adopted the Paris Agreement at COP21.','It strengthened the policy case for low-carbon power, batteries, electric vehicles and cleaner industrial processes.','Paris_Agreement',{turning:true}),
    scholar('11 Mar 2020','Pandemic disrupts global supply chains','COVID-19 restrictions and demand shocks disrupted factories, shipping and just-in-time logistics around the world.','The shock exposed the fragility of tightly optimised supply networks and revived interest in resilience, inventories and local capacity.','COVID-19_pandemic_supply_chain_disruptions'),
    scholar('9 Aug 2022','US CHIPS and Science Act is signed','The United States enacted major incentives for semiconductor manufacturing, research and supply-chain security.','The law reflected how advanced chips had become strategic industrial infrastructure.','CHIPS_and_Science_Act')
  ]),
  economy2000:curated('Global Economy 2000s','2001–2025','#06b6d4',[
    scholar('1 Jan 2002','Euro notes and coins enter circulation','Euro banknotes and coins entered circulation across twelve European countries.','The euro became a daily reality for hundreds of millions of people and a major experiment in shared monetary sovereignty.','Euro_coins'),
    scholar('11 Dec 2001','China joins the WTO','China’s accession integrated a vast, rapidly industrialising economy more deeply into global trade rules.','It transformed trade flows, supply chains and the balance of the world economy.','China_and_the_World_Trade_Organization',{overlapKey:'11 Dec 2001|China joins the World Trade Organization'}),
    scholar('15 Sep 2008','Lehman Brothers collapses','Lehman Brothers filed for bankruptcy after the US housing and credit crisis spread through the financial system.','The failure intensified the global financial crisis, leading to bank rescues, recession and major regulatory reforms.','Lehman_Brothers',{turning:true}),
    scholar('15 Nov 2008','G20 leaders meet in Washington','Leaders of major advanced and emerging economies met to coordinate a response to the financial crisis.','The summit signalled the G20’s rise as a central forum for global economic coordination.','2008_G20_Washington_summit'),
    scholar('2 May 2010','Greek bailout agreement is announced','Euro-area governments and the IMF agreed a rescue package for Greece.','It made the eurozone sovereign-debt crisis a central test of Europe’s monetary union.','Greek_government-debt_crisis'),
    scholar('23 Jun 2016','United Kingdom votes for Brexit','UK voters chose to leave the European Union in a referendum.','Brexit reshaped trade, investment and politics in Europe and challenged assumptions about economic integration.','Brexit',{turning:true}),
    scholar('11 Mar 2020','The Great Lockdown begins','The World Health Organization characterised COVID-19 as a pandemic as governments restricted movement and economic activity.','It produced the deepest global downturn since the Great Depression and triggered extraordinary fiscal and monetary support.','COVID-19_recession',{turning:true}),
    scholar('24 Feb 2022','Russia invades Ukraine','Russia’s full-scale invasion of Ukraine disrupted energy, food and commodity markets.','The resulting energy shock intensified global inflation and exposed the economic consequences of geopolitical dependence.','Economic_impact_of_the_Russian_invasion_of_Ukraine')
  ]),
  military2000:curated('Military Technology 2000s','2001–2025','#ef4444',[
    scholar('7 Oct 2001','Networked air power begins in Afghanistan','The US-led intervention in Afghanistan combined satellites, precision weapons, special forces and real-time communications.','It became an influential example of network-enabled warfare, while also revealing the limits of technology in achieving political aims.','United_States_invasion_of_Afghanistan'),
    scholar('3 Nov 2002','Armed drone strike in Yemen','A CIA-operated Predator drone killed six people in Yemen with a Hellfire missile.','The strike helped establish armed drones as a recurring instrument of surveillance and targeted attack.','Predator_drone_strike_in_Yemen'),
    scholar('27 Apr 2007','Estonia faces major cyberattacks','Estonian government, media and financial websites were disrupted by sustained denial-of-service attacks.','The episode helped persuade governments that cyber operations could affect national security at scale.','2007_cyberattacks_on_Estonia'),
    scholar('17 Jun 2010','Stuxnet is discovered','Security researchers identified Stuxnet, a sophisticated computer worm that damaged Iranian centrifuges.','It demonstrated that malware could cause physical effects in industrial systems and made cyber sabotage a visible strategic concern.','Stuxnet',{turning:true}),
    scholar('10 Jul 2013','X-47B lands autonomously on a carrier','A US Navy X-47B completed the first autonomous arrested landing on an aircraft carrier.','It marked a major step toward integrating uncrewed aircraft into demanding naval operations.','Northrop_Grumman_X-47B'),
    scholar('27 Sep 2020','Drones shape the Nagorno-Karabakh war','Azerbaijan’s use of armed drones and loitering munitions drew global attention during the renewed war.','The conflict showed how comparatively affordable uncrewed systems could threaten armour, artillery and air defences.','Second_Nagorno-Karabakh_War'),
    scholar('24 Feb 2022','Full-scale war in Ukraine accelerates drone innovation','Russia’s invasion of Ukraine turned the country into a fast-moving laboratory for commercial drones, electronic warfare and satellite-enabled targeting.','Cheap, adaptable systems became central to surveillance, strike and battlefield learning.','Drones_in_the_Russo-Ukrainian_War',{turning:true})
  ]),
  arts2000:curated('The Arts 2000s','2005–2025','#ec4899',[
    scholar('23 Apr 2005','YouTube opens a global stage','The first video was uploaded to YouTube, a platform that soon made publishing video accessible to anyone with an internet connection.','Artists, educators and audiences gained a new worldwide channel outside traditional broadcasters and galleries.','YouTube'),
    scholar('16 Jan 2007','Netflix introduces streaming','Netflix offered subscribers the option to watch films and television instantly online.','Streaming began to reorganise how screen works were financed, released, discovered and watched.','Netflix',{turning:true}),
    scholar('21 Dec 2012','“Gangnam Style” reaches one billion views','Psy’s music video became the first YouTube video to reach one billion views.','It illustrated how online platforms could turn a non-English-language hit into a worldwide cultural event.','Gangnam_Style'),
    scholar('6 Aug 2015','Hamilton opens on Broadway','Lin-Manuel Miranda’s Hamilton opened on Broadway after an acclaimed off-Broadway run.','Its blend of hip-hop, musical theatre and a deliberately diverse cast reshaped debate about history, representation and the modern musical.','Hamilton_(musical)'),
    scholar('9 Feb 2020','Parasite wins Best Picture','Bong Joon-ho’s Parasite became the first non-English-language film to win the Academy Award for Best Picture.','Its success signalled the growing global circulation and prestige of non-English-language screen culture.','Parasite_(2019_film)'),
    scholar('11 Mar 2021','Beeple NFT sells for $69 million','Everydays: the First 5000 Days sold at Christie’s as a non-fungible token.','The sale made digital ownership and blockchain-based art impossible for the mainstream art world to ignore, despite later market volatility.','Everydays:_the_First_5000_Days'),
    scholar('30 Nov 2022','Generative AI enters public creative practice','The release of ChatGPT followed image-generation tools into broad public use.','Artists and cultural institutions faced new questions about authorship, training data, labour and the meaning of creative work.','Generative_artificial_intelligence')
  ]),
  inventions2000:curated('Important Inventions 2000s','2000–2025','#8b5cf6',[
    scholar('26 Jun 2000','Human genome draft announced','A working draft of the human genome was announced, providing a reference for the three-billion-letter human DNA sequence.','It established a platform for modern genomics rather than a single finished cure or product.','Human_Genome_Project'),
    scholar('14 Mar 2006','Cloud object storage becomes available','Amazon S3 offered developers online storage that could expand on demand.','Cloud infrastructure became a foundational utility for web services, data science and software startups.','Amazon_S3'),
    scholar('9 Jan 2007','Multi-touch smartphone is introduced','Apple unveiled the iPhone, bringing a capacitive multi-touch interface and full web browser to a mass-market phone.','The device helped turn the mobile phone into a general-purpose pocket computer.','IPhone',{turning:true}),
    scholar('3 Jan 2009','Bitcoin’s first block is mined','The Bitcoin network began operation with a cryptographically linked public ledger.','It supplied a working model for decentralised digital money and later blockchain experiments.','Bitcoin'),
    scholar('28 Jun 2012','CRISPR-Cas9 genome editing is demonstrated','A programmable CRISPR-Cas9 system showed that DNA could be cut at selected sites using guide RNA.','It changed the speed and accessibility of genome engineering across biology and medicine.','CRISPR_gene_editing',{turning:true}),
    scholar('21 Dec 2015','Orbital rocket stage lands successfully','A Falcon 9 first stage returned to land after an orbital launch.','Reusable boosters lowered launch costs and made rapid, frequent access to space more plausible.','Falcon_9',{turning:true}),
    scholar('12 Jun 2017','Transformer neural networks are proposed','The transformer architecture replaced recurrent processing with attention mechanisms for sequence modelling.','It became the technical foundation for many leading language, image and multimodal AI systems.','Transformer_(deep_learning_architecture)'),
    scholar('8 Dec 2020','mRNA vaccine is deployed at scale','The first authorised COVID-19 vaccination outside a clinical trial used Pfizer–BioNTech’s mRNA platform.','It demonstrated a versatile vaccine technology that can be redesigned rapidly once a pathogen’s genetic sequence is known.','COVID-19_vaccination_in_the_United_Kingdom'),
    scholar('30 Nov 2022','Conversational generative AI reaches the public','ChatGPT made an advanced large language model easy for the general public to use.','It made the capabilities and risks of generative AI a mainstream issue in education, work and culture.','ChatGPT')
  ])
};

/* The same historical occurrence can illuminate several subjects, but a merged
   view should never render it twice.  These keys preserve each event's own
   explanation while giving the renderer one shared identity. */
const sharedEventKeys={
  'YouTube’s first video is uploaded':'2005-04-23|youtube-begins',
  'YouTube opens a global stage':'2005-04-23|youtube-begins',
  'Amazon S3 launches':'2006-03-14|cloud-object-storage',
  'Cloud object storage becomes available':'2006-03-14|cloud-object-storage',
  'iPhone is unveiled':'2007-01-09|iphone-unveiled',
  'Multi-touch smartphone is introduced':'2007-01-09|iphone-unveiled',
  'Bitcoin network begins':'2009-01-03|bitcoin-network',
  'Bitcoin’s first block is mined':'2009-01-03|bitcoin-network',
  'CRISPR-Cas9 is shown to be programmable':'2012-06-28|crispr-cas9',
  'CRISPR-Cas9 genome editing is demonstrated':'2012-06-28|crispr-cas9',
  'Transformer architecture is introduced':'2017-06-12|transformer-architecture',
  'Transformer neural networks are proposed':'2017-06-12|transformer-architecture',
  'First mass COVID-19 vaccination begins':'2020-12-08|mrna-vaccination',
  'mRNA vaccine is deployed at scale':'2020-12-08|mrna-vaccination',
  'ChatGPT is released':'2022-11-30|chatgpt-release',
  'Conversational generative AI reaches the public':'2022-11-30|chatgpt-release',
  'Generative AI enters public creative practice':'2022-11-30|chatgpt-release'
};
Object.values(millenniumTimelines).forEach(timeline=>timeline.events.forEach(event=>{
  if(sharedEventKeys[event.title])event.overlapKey=sharedEventKeys[event.title];
}));

Object.assign(timelines,millenniumTimelines);
Object.entries(millenniumTimelines).forEach(([id,timeline])=>{
  const card=document.createElement('button');
  card.className='timeline-card';
  card.dataset.timeline=id;
  card.innerHTML=`<span>${timeline.name}</span><small>${timeline.dates}</small>`;
  card.onclick=()=>openTimeline(id);
  document.querySelector('.library-grid').appendChild(card);
});

Object.assign(rangeMonths,{
  'Smartphone platform era':222,
  'Industry 4.0 era':177,
  'Great Financial Crisis':18,
  'COVID-19 global recession':24,
  'Inflation and energy shock':24,
  'Armed-drone era':276,
  'Cyber operations become a theatre':222,
  'Streaming era':228,
  'Pandemic disruption of the arts':24
});

/* Sustained forces belong below the ruler as bars, not as a misleadingly
   instantaneous dot. */
timelines.tech2000.events.push(scholar('29 Jun 2007','Smartphone platform era','Touchscreen smartphones became a general-purpose platform for software, media and communications.','This long transition changed how people access information, services and each other.','Smartphone'));
timelines.industrial2000.events.push(scholar('1 Apr 2011','Industry 4.0 era','Connected sensors, automation and industrial software increasingly fused digital and physical production.','The shift describes an ongoing transformation rather than a single invention.','Industry_4.0'));
timelines.economy2000.events.push(scholar('15 Sep 2008','Great Financial Crisis','A credit and banking crisis spread across the global economy after the collapse of Lehman Brothers.','The recession altered regulation, public debt and trust in financial institutions for years.','Financial_crisis_of_2007%E2%80%932008'));
timelines.economy2000.events.push(scholar('11 Mar 2020','COVID-19 global recession','Pandemic restrictions abruptly halted much economic activity before an uneven recovery.','It combined a public-health emergency with a sharp global downturn and unprecedented policy intervention.','COVID-19_recession'));
timelines.economy2000.events.push(scholar('24 Feb 2022','Inflation and energy shock','War-driven disruptions compounded post-pandemic shortages and rising energy prices.','Higher prices reshaped household budgets and forced central banks to raise interest rates.','2021%E2%80%932023_inflation_surge'));
timelines.military2000.events.push(scholar('3 Nov 2002','Armed-drone era','Armed uncrewed aircraft became a regular feature of surveillance and strike operations.','Their spread lowered barriers to precision attack while creating new legal and ethical questions.','Unmanned_combat_aerial_vehicle'));
timelines.military2000.events.push(scholar('27 Apr 2007','Cyber operations become a theatre','Cyber capabilities became an increasingly routine part of state competition, intelligence and conflict.','Digital networks are now both military tools and vulnerable infrastructure.','Cyberwarfare'));
timelines.arts2000.events.push(scholar('16 Jan 2007','Streaming era','Internet delivery increasingly replaced scheduled broadcast and physical media for screen culture.','Streaming changed commissioning, global discovery and viewing habits over more than a decade.','Streaming_media'));
timelines.arts2000.events.push(scholar('11 Mar 2020','Pandemic disruption of the arts','Closures halted live performance while creators and institutions experimented with online and hybrid forms.','The period exposed the precarity of cultural work and accelerated digital distribution.','Impact_of_the_COVID-19_pandemic_on_the_arts_and_cultural_heritage'));

/* The original presidents deck ended at Clinton's first inauguration.  These
   remain dots: each marks the constitutional transfer to a new administration. */
Object.assign(timelines.presidents.events.find(event=>event.title==='Bill Clinton becomes president'),{
  date:'20 Jan 1993',
  copy:'Bill Clinton took office as the 42nd president of the United States.',
  why:'The inauguration began the first Democratic administration since Jimmy Carter’s presidency.'
});
timelines.presidents.dates='1901–2025';
timelines.presidents.events.push(
  scholar('20 Jan 2001','George W. Bush becomes president','George W. Bush took office as the 43rd president after the 2000 election.','The transfer preceded a presidency reshaped by the attacks of 11 September 2001 and the subsequent wars in Afghanistan and Iraq.','George_W._Bush'),
  scholar('20 Jan 2009','Barack Obama becomes president','Barack Obama took office as the 44th president amid the global financial crisis.','He became the first African American president and led an administration associated with health-care reform and the post-crisis recovery.','Barack_Obama'),
  scholar('20 Jan 2017','Donald Trump becomes president','Donald Trump took office as the 45th president.','His first term intensified debates over immigration, trade, institutions and political polarisation.','Donald_Trump'),
  scholar('20 Jan 2021','Joe Biden becomes president','Joe Biden took office as the 46th president while the United States was confronting COVID-19 and its economic consequences.','The administration’s early agenda centred on pandemic recovery, infrastructure and alliances.','Joe_Biden'),
  scholar('20 Jan 2025','Donald Trump returns as president','Donald Trump was sworn in as the 47th president, beginning a non-consecutive second term.','The return made him the second US president, after Grover Cleveland, to serve non-consecutive terms.','Second_inauguration_of_Donald_Trump')
);

/* A concise popup should contain only sections that add explanatory value. */
showDetail=function(node){
  const item=timelines[node.dataset.timeline].events.find(event=>event.title===node.dataset.title);
  if(!item)return;
  const generic='It emerged from the political, scientific, cultural, or economic conditions of its time.';
  const blocks=item.details||[
    {heading:'What happened',text:item.copy},
    ...(item.cause&&item.cause!==generic?[{heading:'Why it happened',text:item.cause}]:[]),
    {heading:item.turning?'Why it was a turning point':'Why it mattered',text:item.why}
  ];
  document.querySelector('#dDate').textContent=item.date;
  document.querySelector('#dKind').textContent=item.type;
  document.querySelector('#dTitle').textContent=item.title;
  document.querySelector('#dBlocks').innerHTML=blocks.map(block=>`<div class="detail-block"><h3>${block.heading}</h3><p>${block.text}</p></div>`).join('');
  document.querySelector('#dLink').href='https://en.wikipedia.org/wiki/'+item.wiki;
  dialog2.showModal();
};
