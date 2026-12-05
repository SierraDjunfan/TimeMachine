/* 500s-700s: late-antique and early-medieval worlds, with bars for systems
   that changed over time and dots for securely dated political or technical milestones. */
const lateAntiquePeriod=(date,endDate,title,what,why,wiki,options={})=>({...scholar(date,title,what,why,wiki,options),endDate});

const lateAntiqueTimelines={
  tech500:curated('Technology in the 500s','500-599','#a78bfa',[
    lateAntiquePeriod('1 Jan 500','1 Jan 600','Silk, ships and urban engineering connect regions','Technologies of weaving, water management, ship travel and construction moved through Roman, Persian, African, South Asian and East Asian networks.','Technical change travelled through artisans, traders, migrants and states; it was not confined to one empire or one later "industrial" tradition.','Late_antiquity'),
    scholar('27 Dec 537','Hagia Sophia is dedicated','Justinian I dedicated Hagia Sophia in Constantinople, whose vast dome combined ambitious geometry, brick construction and specialist craft.','The building remains a landmark of structural engineering and illustrates how states used technical achievement to project religious and political authority.','Hagia_Sophia'),
    scholar('1 Jan 552','Silk production reaches Byzantium','Byzantine sources describe silk-making knowledge reaching Constantinople from the east in the sixth century.','Local silk production helped the empire compete in a valuable luxury trade and shows how states sought control over technical knowledge.','Byzantine_silk'),
    scholar('1 Jan 589','Sui reunifies China','The Sui dynasty reunified China after centuries of division.','Reunification created the administrative and labour capacity for transport works, including the Grand Canal system expanded in the following century.','Sui_dynasty')
  ]),
  industrial500:curated('Industrial Advancements in the 500s','500-599','#eab308',[
    lateAntiquePeriod('1 Jan 500','1 Jan 600','Textiles, metalwork and building sustain powerful states','Large states and trading communities organised artisans producing cloth, coinage, tools, ceramics and monumental buildings.','Industrial capacity in this era rested on skilled work, energy, material supply and social systems that could be highly unequal.','Late_antiquity'),
    scholar('27 Dec 537','Hagia Sophia is dedicated','Hagia Sophia required enormous quantities of brick, mortar, marble, metal fittings and skilled labour.','Its construction demonstrates the supply chains and coordination that underpinned late-antique monumental building.','Hagia_Sophia'),
    scholar('1 Jan 552','Silk production reaches Byzantium','The Byzantine court fostered silk manufacture in Constantinople after acquiring crucial knowledge and materials.','Textiles linked imperial policy, skilled labour and long-distance luxury markets.','Byzantine_silk'),
    scholar('1 Jan 589','Sui reunifies China','Sui rule brought together large agricultural and craft regions under a single administration.','That political foundation enabled later canal building and the movement of grain, people and materials on a continental scale.','Sui_dynasty')
  ]),
  economy500:curated('Global Economy 500s','500-599','#06b6d4',[
    lateAntiquePeriod('1 Jan 500','1 Jan 600','Red Sea, Indian Ocean and overland exchange persist','Aksum, Byzantine and Sasanian territories, South Asia and East Asia were connected through merchants, ports and caravan routes.','Long-distance exchange carried ideas and wealth as well as disease, coercion and competition for strategic routes.','Indian_Ocean_trade'),
    scholar('1 Jan 500','Aksum links Red Sea trade to Africa','The Christian kingdom of Aksum used its Red Sea port of Adulis to connect African hinterlands with Mediterranean and Indian Ocean commerce.','Aksum shows that African states were active shapers of late-antique trade rather than peripheral to it.','Kingdom_of_Aksum'),
    lateAntiquePeriod('1 Jan 541','1 Jan 549','Justinianic Plague disrupts Mediterranean societies','A major plague pandemic struck the eastern Mediterranean and recurred in waves across several regions.','The disease disrupted communities, labour and taxation, showing how interconnected movement could carry catastrophic risks.','Plague_of_Justinian',{turning:true}),
    scholar('1 Jan 589','Sui reunifies China','Sui reunification restored political links between major Chinese agricultural, urban and manufacturing regions.','The new state laid the groundwork for transport and market integration on a vast scale.','Sui_dynasty')
  ]),
  military500:curated('Military Technology 500s','500-599','#ef4444',[
    lateAntiquePeriod('1 Jan 500','1 Jan 600','Byzantine, Sasanian and steppe powers contest frontiers','Fortified cities, cavalry, siegecraft and long-distance supply shaped wars from the Mediterranean to Central Asia.','The century shows military technology as inseparable from diplomacy, taxation and the vulnerability of civilian populations.','Byzantine%E2%80%93Sasanian_wars'),
    scholar('1 Jan 532','Nika revolt challenges Justinian','Crowds and rival factions in Constantinople rose against Justinian before imperial forces violently suppressed the revolt.','The crisis shows the political danger concentrated in great cities and the importance of disciplined armed force to imperial survival.','Nika_riots'),
    scholar('1 Jan 552','First Turkic Khaganate emerges','The Göktürks overthrew the Rouran and built a powerful steppe confederation across Inner Asia.','Their cavalry power and control of routes made them a major force in diplomacy and warfare between China, Persia and Byzantium.','First_Turkic_Khaganate'),
    scholar('1 Jan 568','Lombards invade Italy','Lombard forces entered Italy, establishing a kingdom amid the weakening of Byzantine control.','The invasion reshaped Italian politics and demonstrates how migration, military force and settlement could transform post-Roman societies.','Lombards')
  ]),
  arts500:curated('The Arts 500s','500-599','#ec4899',[
    lateAntiquePeriod('1 Jan 500','1 Jan 600','Sacred art and architecture transform across regions','Christian, Buddhist, Hindu, Zoroastrian and other traditions created new visual forms through pilgrimage, court patronage and local workshop practice.','Art was a living field of exchange: materials, motifs and skilled makers crossed political and religious boundaries.','Late_antique_art'),
    scholar('27 Dec 537','Hagia Sophia is dedicated','Hagia Sophia united space, light, mosaic, marble and engineering in Justinian\'s imperial capital.','Its artistic and architectural language influenced Byzantine, Orthodox and later Ottoman visual culture for centuries.','Hagia_Sophia'),
    scholar('1 Jan 550','Ajanta cave painting reaches its late flowering','The murals and carved spaces at Ajanta in western India reached a late flowering around the fifth and sixth centuries.','They are exceptional evidence for Buddhist patronage, narrative painting and the skill of artists working in South Asia.','Ajanta_Caves'),
    scholar('1 Jan 589','Sui reunifies China','Sui reunification brought together regions with rich Buddhist, courtly and craft traditions.','It created conditions for the spectacular artistic and religious cultures that would flourish under the Tang.','Sui_dynasty')
  ]),
  inventions500:curated('Important Inventions 500s','500-599','#8b5cf6',[
    scholar('27 Dec 537','Hagia Sophia is dedicated','Hagia Sophia\'s dome and supporting structure used daring late-antique solutions in brick, mortar and geometry.','It reminds us that invention can be embedded in architecture, materials and the coordination of many specialised crafts.','Hagia_Sophia'),
    scholar('1 Jan 552','Silk production reaches Byzantium','Byzantine silk production developed from technical knowledge and raw materials previously associated with eastern routes.','The episode illustrates how states sought to acquire, protect and scale valuable manufacturing processes.','Byzantine_silk'),
    scholar('1 Jan 589','Sui reunifies China','A reunified administration could coordinate information, labour and infrastructure across a vast territory.','Institutional capacity is often as decisive for technological transformation as a new device.','Sui_dynasty'),
    lateAntiquePeriod('1 Jan 500','1 Jan 600','Watermills and hydraulic knowledge remain widespread','Mills and water-management systems converted flowing water into useful work across many late-antique societies.','These systems show a deep history of renewable power, maintenance and practical engineering before industrial steam.','Watermill')
  ]),

  tech600:curated('Technology in the 600s','600-699','#a78bfa',[
    scholar('1 Jan 605','Sui completes the Grand Canal system','The Sui state expanded and connected canal routes linking northern and southern China.','The waterways moved grain, troops, people and information, becoming one of history\'s most consequential infrastructure systems.','Grand_Canal_(China)',{turning:true}),
    scholar('1 Jan 607','Japanese envoy reaches Sui China','An official Japanese mission arrived at the Sui court, renewing exchange with China.','Diplomacy became a channel for writing, Buddhism, medicine, statecraft and technical knowledge to travel across East Asia.','Japanese_missions_to_Imperial_China'),
    scholar('1 Jan 628','Brahmagupta sets out rules for zero','The Indian mathematician Brahmagupta described arithmetic operations involving zero and negative numbers in the Brahmasphutasiddhanta.','His work was a major step in the development of place-value mathematics later transmitted and transformed across Asia, the Islamic world and Europe.','Brahmagupta'),
    scholar('1 Jan 618','Tang dynasty begins','The Tang dynasty established a durable Chinese imperial order with a capital at Chang\'an.','Tang institutions, craft industries and cosmopolitan connections supported major scientific, artistic and technical developments.','Tang_dynasty')
  ]),
  industrial600:curated('Industrial Advancements in the 600s','600-699','#eab308',[
    lateAntiquePeriod('1 Jan 600','1 Jan 700','Canals, silk workshops and urban crafts grow','States and cities invested in water transport, textiles, metalwork, ceramics and food supply across East Asia, the Mediterranean and West Asia.','These systems connected landscapes to markets and helped states mobilise resources over greater distances.','Medieval_technology'),
    scholar('1 Jan 605','Sui completes the Grand Canal system','The canal system required earthmoving, locks, bridges, labour organisation and continual maintenance.','It provided infrastructure for grain supply and state power while transforming regional economies in China.','Grand_Canal_(China)'),
    scholar('1 Jan 618','Tang dynasty begins','Tang rule joined a vast agricultural base to capital cities, markets and craft production.','Its political stability helped support the ceramics, metalwork, textiles and book culture for which Tang China became renowned.','Tang_dynasty'),
    scholar('1 Jan 650','Byzantine silk weaving becomes a major urban craft','Constantinople developed into a leading centre of silk manufacture using techniques introduced from Asia.','The industry linked skilled workers, imperial demand and high-value international trade.','Byzantine_silk')
  ]),
  economy600:curated('Global Economy 600s','600-699','#06b6d4',[
    lateAntiquePeriod('1 Jan 600','1 Jan 700','New Islamic networks reshape exchange','Arabian, Mediterranean, African and Asian routes were reorganised as new states, faith communities and commercial relationships emerged.','Economic integration brought opportunity and cultural exchange but also conquest, taxation and profound disruptions to existing societies.','Early_Muslim_conquests'),
    scholar('1 Jan 605','Sui completes the Grand Canal system','The canal connected productive regions and supplied northern cities and armies with grain.','It demonstrates how infrastructure can create durable internal markets and reshape the geography of political power.','Grand_Canal_(China)'),
    scholar('16 Jul 622','Muhammad begins the Hijra to Medina','Muhammad and his followers left Mecca for Medina, an event that begins the Islamic calendar.','The new community soon helped create religious, political and commercial networks that connected an enormous area.','Hegira',{turning:true}),
    scholar('1 Jan 641','Arab forces take Egypt','Arab armies took Egypt from Byzantine rule, transforming control of a major Mediterranean and Red Sea crossroads.','Egypt became a key grain, tax and trade centre in the expanding Islamic world.','Muslim_conquest_of_Egypt')
  ]),
  military600:curated('Military Technology 600s','600-699','#ef4444',[
    lateAntiquePeriod('1 Jan 600','1 Jan 700','Byzantine-Sasanian war gives way to Arab conquests','A generation of exhausting imperial war was followed by rapid Arab military expansion across West Asia, North Africa and the eastern Mediterranean.','The political transformation remade administrative systems, faith communities and trade routes, with immense human costs.','Early_Muslim_conquests'),
    scholar('29 Jun 626','Constantinople withstands siege','Byzantine forces repelled a combined Avar and Sasanian threat to Constantinople.','The city\'s walls, naval position and logistics proved decisive, demonstrating the enduring strategic value of fortified capitals.','Siege_of_Constantinople_(626)'),
    scholar('20 Aug 636','Rashidun forces win at Yarmouk','Arab armies defeated a Byzantine force near the Yarmouk River.','The victory opened the way to major changes in the political control of the Levant and the eastern Mediterranean.','Battle_of_Yarmouk',{turning:true}),
    scholar('10 Oct 680','Battle of Karbala','Umayyad forces killed Husayn ibn Ali and his followers at Karbala.','The event became central to Shi\'a memory and illustrates how conflict over succession shaped the early Islamic community.','Battle_of_Karbala')
  ]),
  arts600:curated('The Arts 600s','600-699','#ec4899',[
    lateAntiquePeriod('1 Jan 600','1 Jan 700','Buddhist, Byzantine and early Islamic visual cultures evolve','Architecture, textiles, manuscripts and sacred images responded to new patrons, expanding faith communities and long-distance contact.','The period\'s art cannot be reduced to a story of replacement: artists reworked older forms while inventing new cultural languages.','Late_antique_art'),
    scholar('1 Jan 607','Japanese envoy reaches Sui China','Missions between Japan and China encouraged the movement of Buddhist images, texts, models of government and artistic practices.','Such exchange helped shape the early visual culture of the Japanese archipelago.','Japanese_missions_to_Imperial_China'),
    scholar('1 Jan 650','Byzantine silk weaving becomes a major urban craft','Imperial silk workshops made textiles that carried images, patterns and political messages across long-distance markets.','Textile art was portable, valuable and central to diplomacy as well as fashion.','Byzantine_silk'),
    scholar('1 Jan 691','Dome of the Rock is completed','The Umayyad monument in Jerusalem combined mosaic, epigraphy and a monumental dome around a sacred site.','It is one of the earliest major works of Islamic architecture and an enduring statement of faith and power.','Dome_of_the_Rock')
  ]),
  inventions600:curated('Important Inventions 600s','600-699','#8b5cf6',[
    scholar('1 Jan 605','Sui completes the Grand Canal system','The canal system joined existing waterways into a continent-scale transport network.','It shows invention at the scale of public infrastructure: construction, maintenance and administration working together over centuries.','Grand_Canal_(China)',{turning:true}),
    scholar('1 Jan 628','Brahmagupta sets out rules for zero','Brahmagupta gave formal rules for arithmetic with zero and negative quantities.','His work helped make mathematical notation and calculation more powerful and portable across cultures.','Brahmagupta'),
    scholar('1 Jan 650','Byzantine silk weaving becomes a major urban craft','Silk manufacture combined biological materials, dyes, loom skills and protected technical knowledge.','It demonstrates why valuable innovations are often systems of expertise rather than single isolated objects.','Byzantine_silk'),
    scholar('1 Jan 691','Dome of the Rock is completed','The building used advanced masonry, mosaic and dome construction to create a new architectural landmark.','Its technical and artistic synthesis influenced sacred architecture across the Islamic world.','Dome_of_the_Rock')
  ]),

  tech700:curated('Technology in the 700s','700-799','#a78bfa',[
    lateAntiquePeriod('1 Jan 700','1 Jan 800','Paper and woodblock printing enter new networks','Tang China developed print culture while paper-making knowledge and paper moved west through trade, diplomacy and craft migration.','Information technologies became more durable, portable and reproducible, even though their adoption varied greatly by place and purpose.','History_of_printing_in_East_Asia'),
    scholar('1 Jan 700','Woodblock printing develops in Tang China','Printing emerged in Tang China around the eighth century, initially for religious texts and images.','It created a new way to multiply information and laid foundations for later East Asian book cultures.','Woodblock_printing'),
    scholar('1 Jan 762','Baghdad is founded','The Abbasid caliph al-Mansur founded Baghdad on the Tigris as a new imperial capital.','Its planned location, waterways and institutions helped it become a major centre of scholarship, trade and technical exchange.','Baghdad'),
    scholar('1 Jan 794','Heian-kyo becomes Japan\'s capital','Japan moved its capital to Heian-kyo, present-day Kyoto, on a planned grid.','The new city concentrated administration, craft, religion and court culture, shaping Japanese political and artistic life for centuries.','Heian-ky%C5%8D')
  ]),
  industrial700:curated('Industrial Advancements in the 700s','700-799','#eab308',[
    lateAntiquePeriod('1 Jan 700','1 Jan 800','Paper, urban crafts and textile production expand','Tang and Abbasid cities connected artisans producing paper, books, ceramics, textiles and metalwork to growing markets and governments.','The period demonstrates how cities make innovation durable by concentrating skills, resources and audiences.','Medieval_technology'),
    scholar('1 Jan 700','Woodblock printing develops in Tang China','Early woodblock printing required paper, inks, carved blocks and skilled production.','It joined religious practice to a new craft system for reproducing images and texts.','Woodblock_printing'),
    scholar('1 Jan 762','Baghdad is founded','Baghdad developed as an administrative and commercial centre at a strategic river location.','Its growth drew artisans, merchants and scholars into a city that shaped the economy of the Abbasid world.','Baghdad'),
    scholar('1 Jan 795','Papermaking reaches Baghdad','A paper mill in Baghdad is traditionally dated to the late eighth century, part of paper-making\'s gradual westward spread.','Paper reduced the cost and weight of written material compared with parchment, strengthening administration, scholarship and commerce.','History_of_paper')
  ]),
  economy700:curated('Global Economy 700s','700-799','#06b6d4',[
    lateAntiquePeriod('1 Jan 700','1 Jan 800','Swahili, Saharan, Indian Ocean and Islamic exchange deepen','Merchants and communities connected African coasts and interiors with Arabia, Persia, India, Southeast Asia and China.','These exchanges created wealth and cultural synthesis while involving unequal power, forced labour and competition for routes.','Indian_Ocean_trade'),
    scholar('1 Jan 700','Ghana consolidates West African trade','Ancient Ghana emerged as a major Soninke commercial power in the western Sudan.','Its position in gold and salt exchange made West Africa central to the wider medieval economy.','Ghana_Empire'),
    scholar('1 Jan 711','Umayyad forces enter Iberia','Umayyad armies crossed from North Africa into the Iberian Peninsula, beginning centuries of new political and commercial connections.','Al-Andalus became a major zone of agricultural, urban, scholarly and Mediterranean exchange.','Umayyad_conquest_of_Hispania'),
    scholar('1 Jan 762','Baghdad is founded','Baghdad\'s river location linked the Abbasid state to routes toward the Gulf, Iran, Central Asia and the Mediterranean.','The city became a major market and a hub for the movement of goods, people and ideas.','Baghdad')
  ]),
  military700:curated('Military Technology 700s','700-799','#ef4444',[
    lateAntiquePeriod('1 Jan 700','1 Jan 800','Caliphates, Tang and frontier states compete across Eurasia','Large armies used cavalry, siegecraft, naval forces and fortified cities while seeking control over strategic routes and tax bases.','Military conflict shaped state boundaries and communities, but also created channels for diplomacy, technology and cultural contact.','Medieval_warfare'),
    scholar('1 Jan 711','Umayyad forces enter Iberia','Umayyad forces defeated Visigothic opposition and rapidly took control of much of Iberia.','The campaign changed the political map of western Europe and linked Iberia more closely to North African and Islamic worlds.','Umayyad_conquest_of_Hispania'),
    scholar('15 Aug 717','Byzantium repels Arab siege of Constantinople','The Byzantine capital survived an Umayyad siege through fortifications, naval strength and supply.','Its survival preserved a major imperial centre and checked the immediate expansion of Umayyad power into southeastern Europe.','Siege_of_Constantinople_(717%E2%80%93718)'),
    scholar('10 Oct 732','Franks halt Umayyad raid near Tours','Frankish forces under Charles Martel defeated an Umayyad raiding force near Tours.','The battle was important but later narratives often overstated it as a single event deciding the fate of Europe; historical change was more complex.','Battle_of_Tours'),
    scholar('1 Jan 751','Battle of Talas','Tang and Abbasid-aligned forces fought near the Talas River in Central Asia.','The battle marked a shift in regional power, though claims that it alone transferred papermaking to the Islamic world are too simple.','Battle_of_Talas')
  ]),
  arts700:curated('The Arts 700s','700-799','#ec4899',[
    lateAntiquePeriod('1 Jan 700','1 Jan 800','Tang, Abbasid and South Asian sacred arts flourish','Courts, monasteries and cities supported new forms in manuscript, architecture, calligraphy, textiles and sculpture.','These traditions were shaped by exchange across Asia, Africa and the Mediterranean, not by isolated cultural blocks.','Medieval_art'),
    scholar('1 Jan 700','Woodblock printing develops in Tang China','Early printed Buddhist texts and images joined calligraphy, carving and paper into a new visual medium.','Print made religious and artistic images reproducible while preserving the importance of skilled handwork.','Woodblock_printing'),
    scholar('1 Jan 711','Umayyad forces enter Iberia','The conquest created conditions for the later flourishing of Andalusi architecture, craft and scholarship.','Al-Andalus became an enduring site of cultural contact, conflict and artistic innovation between Mediterranean worlds.','Umayyad_conquest_of_Hispania'),
    scholar('1 Jan 794','Heian-kyo becomes Japan\'s capital','The new capital became the setting for courtly literature, Buddhism, painting, architecture and refined material culture.','Heian culture would develop a distinctive Japanese aesthetic while maintaining deep relationships with continental Asia.','Heian_period')
  ]),
  inventions700:curated('Important Inventions 700s','700-799','#8b5cf6',[
    scholar('1 Jan 700','Woodblock printing develops in Tang China','Woodblocks made it possible to reproduce text and images repeatedly on paper.','It was a foundational information technology, one that changed how religious, literary and practical knowledge could circulate.','Woodblock_printing',{turning:true}),
    scholar('1 Jan 762','Baghdad is founded','Baghdad\'s circular plan, waterways and institutions turned urban design into an instrument of imperial administration.','Cities themselves are technological systems: they coordinate water, movement, labour, knowledge and power.','Baghdad'),
    scholar('1 Jan 795','Papermaking reaches Baghdad','Papermaking spread gradually westward into the Abbasid world; a Baghdad mill is traditionally dated to the late eighth century.','Wider access to paper made written administration, scholarship and commercial records more scalable.','History_of_paper'),
    scholar('1 Jan 794','Heian-kyo becomes Japan\'s capital','The planned capital adapted a Chinese-inspired urban grid to Japanese political and environmental conditions.','It illustrates how urban planning can transmit, modify and stabilise technical knowledge across cultures.','Heian-ky%C5%8D')
  ])
};

Object.assign(timelines,lateAntiqueTimelines);
Object.entries(lateAntiqueTimelines).forEach(([id,timeline])=>{
  const card=document.createElement('button');
  card.className='timeline-card';
  card.dataset.timeline=id;
  card.innerHTML=`<span>${timeline.name}</span><small>${timeline.dates}</small>`;
  card.onclick=()=>openTimeline(id);
  document.querySelector('.library-grid').appendChild(card);
});
