/* 1-99 and 100s: the first two Common Era centuries.  The calendar has no
   year zero; all early dates use the same human-readable format as later decks. */
const earlyCommonPeriod=(date,endDate,title,what,why,wiki,options={})=>({...scholar(date,title,what,why,wiki,options),endDate});

const earlyCommonTimelines={
  tech1:curated('Technology in 1-99','1-99','#a78bfa',[
    earlyCommonPeriod('1 Jan 1','1 Jan 100','Roads, ships and writing connect major powers','Roman, Parthian, Kushan, Han and many smaller societies maintained transport, navigation, craft and written-administrative systems across Afro-Eurasia.','Technical exchange depended on sailors, caravans, artisans and local communities; no empire controlled these networks alone.','Trade_between_the_Romans_and_the_Empires_of_Asia'),
    scholar('1 Jan 43','Rome invades Britain','Roman forces under Claudius began the conquest of southern Britain.','The campaign extended Roman roads, towns, mining and administrative systems, while profoundly disrupting local societies.','Roman_conquest_of_Britain'),
    scholar('1 Jan 60','Buddhist image-making flourishes in Gandhara','Buddhist sites in Gandhara increasingly used sculpture to represent the Buddha and Buddhist narratives.','The art combined local, Central Asian and Mediterranean visual languages, showing how religious ideas travelled through connected cultural worlds.','Gandharan_Buddhist_texts'),
    scholar('1 Jan 80','Colosseum opens in Rome','The Flavian Amphitheatre opened as a vast venue for public spectacles in Rome.','Its concrete, stone, vaults and crowd-management systems make it a landmark of Roman engineering and urban design.','Colosseum')
  ]),
  industrial1:curated('Industrial Advancements in 1-99','1-99','#eab308',[
    earlyCommonPeriod('1 Jan 1','1 Jan 100','Ports, mines and workshops serve expanding markets','Trade between the Mediterranean, Africa, Arabia, South Asia, Southeast Asia and China supported ceramics, glass, metals, textiles and food production.','Ancient industry depended on highly skilled labour and long supply chains, often sustained through imperial taxation and coercion.','Ancient_economy'),
    scholar('1 Jan 43','Rome invades Britain','Roman rule intensified extraction of minerals, agriculture, roads and town building in parts of Britain.','The conquest shows how military power could reorganise land, labour and material production.','Roman_conquest_of_Britain'),
    earlyCommonPeriod('1 Jan 50','1 Jan 200','Indo-Roman trade reaches a high point','Ships using monsoon winds linked Red Sea ports with western and southern India, carrying luxury goods and bulk commodities.','The trade drew on the expertise of Indian, Arabian, African and Mediterranean sailors and merchants rather than being a one-way Roman enterprise.','Indo-Roman_trade'),
    scholar('1 Jan 80','Colosseum opens in Rome','The amphitheatre required quarrying, concrete, iron fittings, brickmaking and a large coordinated workforce.','It makes visible the immense industrial capacity and unequal social order behind monumental public architecture.','Colosseum')
  ]),
  economy1:curated('Global Economy 1-99','1-99','#06b6d4',[
    earlyCommonPeriod('1 Jan 1','1 Jan 100','Maritime and overland trade interlinks Afro-Eurasia','Roman, Parthian, Kushan and Han spheres were connected through many intermediary ports, caravan towns and maritime communities.','Trade moved goods, beliefs and artistic forms, but it also rested on unequal power and often included enslaved people.','Trade_between_the_Romans_and_the_Empires_of_Asia'),
    scholar('1 Jan 40','Trung sisters lead a revolt in Vietnam','Trung Trac and Trung Nhi briefly established an independent rule against Han control in northern Vietnam.','The revolt highlights local agency in a region tied to Chinese administration and wider Southeast Asian trade networks.','Trung_sisters'),
    earlyCommonPeriod('1 Jan 50','1 Jan 200','Indo-Roman trade reaches a high point','Archaeology in India and Sri Lanka records Roman coins, glass and pottery alongside Indian goods moving through the Indian Ocean.','The evidence shows a multi-centred maritime economy in which South Asian producers and merchants were indispensable.','Indo-Roman_trade'),
    scholar('1 Jan 80','Colosseum opens in Rome','Rome\'s monumental building programme depended on taxes, rents, grain supply and the labour of an empire.','It shows how elite display and urban consumption were tied to the wider political economy of Roman rule.','Colosseum')
  ]),
  military1:curated('Military Technology in 1-99','1-99','#ef4444',[
    earlyCommonPeriod('1 Jan 1','1 Jan 100','Imperial armies defend and expand contested frontiers','Roman, Han and other states used roads, cavalry, forts, naval power and supply systems to project authority across diverse borderlands.','Military technology was embedded in administration and extraction, and its effects were borne most heavily by frontier communities.','Roman_army'),
    scholar('9 Sep 9','Germanic coalition defeats Rome at Teutoburg','Forces led by Arminius destroyed three Roman legions in the Teutoburg Forest.','The defeat ended Rome\'s immediate plans to expand east of the Rhine and revealed the limits of imperial military power.','Battle_of_the_Teutoburg_Forest',{turning:true}),
    scholar('1 Jan 43','Rome invades Britain','Roman armies crossed the Channel and began a decades-long conquest of parts of Britain.','The campaign illustrates amphibious logistics, forts, roads and the violent integration of a new province.','Roman_conquest_of_Britain'),
    scholar('1 Jan 66','First Jewish-Roman War begins','A revolt in Judaea led to a major Roman campaign and the destruction of the Second Temple in 70.','The war profoundly reshaped Jewish history and demonstrates the brutality of imperial counterinsurgency.','First_Jewish%E2%80%93Roman_War')
  ]),
  arts1:curated('The Arts in 1-99','1-99','#ec4899',[
    earlyCommonPeriod('1 Jan 1','1 Jan 100','Buddhist, Roman and Central Asian visual cultures interact','Artistic traditions travelled with pilgrims, merchants, armies and courts, generating distinctive local combinations rather than a single shared style.','The first century is a reminder that artistic exchange is often most vivid at crossroads such as Gandhara and the Indian Ocean.','Gandhara'),
    scholar('1 Jan 60','Buddhist image-making flourishes in Gandhara','Sculptors in Gandhara began to embellish Buddhist sites with narrative reliefs and images.','Their work helped establish visual forms that would travel across Central, South and East Asia with Buddhism.','Gandhara'),
    scholar('1 Jan 79','Vesuvius buries Pompeii','The eruption of Vesuvius buried Pompeii and nearby settlements under ash.','The preserved buildings, wall paintings and objects give exceptional evidence for ordinary and elite Roman visual culture.','Eruption_of_Mount_Vesuvius_in_79_AD'),
    scholar('1 Jan 80','Colosseum opens in Rome','The amphitheatre joined architecture, sculpture, spectacle and imperial ritual in the heart of Rome.','It demonstrates how art and public entertainment could serve political legitimacy in an ancient capital.','Colosseum')
  ]),
  inventions1:curated('Important Inventions in 1-99','1-99','#8b5cf6',[
    earlyCommonPeriod('1 Jan 1','1 Jan 100','Monsoon navigation sustains Indian Ocean exchange','Sailors used seasonal wind knowledge, ship design and port expertise to cross the Indian Ocean.','Navigation is a collective technology: it rests on accumulated environmental knowledge shared across many communities.','Indian_Ocean_trade'),
    scholar('1 Jan 60','Buddhist image-making flourishes in Gandhara','Gandharan workshops adapted stone carving, iconography and narrative composition to new Buddhist settings.','The innovation lies in translation across cultures: artistic tools and religious ideas became new visual languages together.','Gandhara'),
    scholar('1 Jan 79','Vesuvius buries Pompeii','Pompeii preserves Roman water systems, ovens, mills, pigments, glass and building methods as they were used before the eruption.','The site provides unusually direct evidence of the material technologies sustaining an ancient town.','Pompeii'),
    scholar('1 Jan 80','Colosseum opens in Rome','The Colosseum used arches, vaults, concrete and a sophisticated circulation plan to move very large crowds.','It remains a classic example of how structural engineering and public design can operate together at metropolitan scale.','Colosseum')
  ]),

  tech100:curated('Technology in the 100s','100-199','#a78bfa',[
    scholar('1 Jan 105','Cai Lun improves paper-making','Cai Lun, an official at the Han court, is traditionally credited with improving a process for making paper from bark, hemp and cloth waste.','Paper became a light, versatile medium for administration, books and art; its later spread would transform information cultures far beyond China.','Cai_Lun',{turning:true}),
    scholar('1 Jan 132','Zhang Heng presents a seismoscope','The Han scholar Zhang Heng described a device designed to indicate the direction of distant earthquakes.','Whether or not every later reconstruction matches the original, the account demonstrates serious early interest in measuring natural phenomena instrumentally.','Zhang_Heng'),
    scholar('1 Jan 150','Ptolemy synthesises ancient geography','Claudius Ptolemy compiled geographical knowledge into a coordinate-based account of the known world.','The work shaped mapmaking for centuries while also revealing the limits and biases of information available to ancient scholars.','Geography_(Ptolemy)'),
    earlyCommonPeriod('1 Jan 100','1 Jan 200','Paper and book cultures spread through Han China','Paper increasingly replaced heavier bamboo, wood and silk for writing in China.','A more flexible writing material helped make administration, scholarship and literary culture easier to sustain and reproduce.','History_of_paper')
  ]),
  industrial100:curated('Industrial Advancements in the 100s','100-199','#eab308',[
    earlyCommonPeriod('1 Jan 100','1 Jan 200','Mines, mints, paper and workshops serve imperial economies','Roman, Han, Kushan and many local economies coordinated extractive work, craft production, markets and long-distance movement.','Their output relied on skilled workers and complex supply chains, frequently structured by state power and exploitation.','Ancient_economy'),
    scholar('1 Jan 105','Cai Lun improves paper-making','Improved paper-making used accessible fibres and practical workshop techniques to produce a useful writing material.','The process connected materials, skilled labour and information production in a way that would reshape later book cultures.','Cai_Lun'),
    scholar('18 May 113','Trajan\'s Column is dedicated','The column commemorating Trajan\'s Dacian campaigns was erected in Rome using enormous blocks of marble and intricate carved relief.','It represents the quarrying, transport, engineering and artistic labour required by monumental imperial construction.','Trajan%27s_Column'),
    earlyCommonPeriod('1 Jan 100','1 Jan 200','Indo-Roman trade reaches a high point','Maritime routes carried South Asian goods, Roman coin and Mediterranean materials through a complex Indian Ocean economy.','Workshops in India and Southeast Asia transformed imported raw materials into local products, making the exchange genuinely multi-directional.','Indo-Roman_trade')
  ]),
  economy100:curated('Global Economy 100s','100-199','#06b6d4',[
    earlyCommonPeriod('1 Jan 100','1 Jan 200','Indian Ocean and Silk Road exchange remain multi-centred','Caravans and ships joined Roman, Parthian, Kushan, Han and Southeast Asian markets through intermediaries and local communities.','No simple east-west trade route existed: commercial networks were plural, adaptive and shaped by the people who worked within them.','Trade_between_the_Romans_and_the_Empires_of_Asia'),
    scholar('1 Jan 105','Cai Lun improves paper-making','Paper production made written records lighter and more practical for an expanding Han administration.','Information materials affect economic life by reducing the cost of accounting, correspondence and recordkeeping.','Cai_Lun'),
    scholar('1 Jan 117','Roman Empire reaches its greatest territorial extent','After Trajan\'s eastern conquests, Roman territory reached its conventional maximum extent.','The expansion stretched military and fiscal systems, revealing that economic reach and political control do not always grow together sustainably.','Roman_Empire'),
    scholar('1 Jan 166','Han record describes envoys from Da Qin','A Han source records envoys arriving from a realm called Da Qin, generally associated with the Roman world.','The episode is a useful reminder of long-distance awareness, while the exact identity and route of the mission remain debated.','Roman%E2%80%93Chinese_relations')
  ]),
  military100:curated('Military Technology in the 100s','100-199','#ef4444',[
    earlyCommonPeriod('1 Jan 101','1 Jan 106','Trajan\'s Dacian Wars','Roman armies fought two major campaigns against Dacia, employing legions, auxiliaries, engineering and a bridge across the Danube.','The wars yielded wealth and territory for Rome but also show the destructive relationship between conquest, extraction and imperial prestige.','Trajan%27s_Dacian_Wars'),
    scholar('1 Jan 117','Roman Empire reaches its greatest territorial extent','Trajan\'s campaigns briefly carried Roman rule to its largest conventional boundaries.','The subsequent retreat from some eastern conquests revealed the logistical and political limits of holding distant territory.','Roman_Empire'),
    scholar('1 Jan 132','Bar Kokhba revolt begins','A major Jewish uprising against Roman rule began in Judaea and was violently suppressed by 135.','The revolt had devastating human consequences and permanently altered the region\'s demographic and political landscape.','Bar_Kokhba_revolt'),
    scholar('1 Jan 166','Marcomannic Wars begin','Rome fought prolonged wars against several peoples along the Danube frontier.','The conflict exposed pressure on Roman borders, manpower and finances during a period also marked by epidemic disease.','Marcomannic_Wars')
  ]),
  arts100:curated('The Arts in the 100s','100-199','#ec4899',[
    earlyCommonPeriod('1 Jan 100','1 Jan 200','Kushan, Roman and Han arts shape durable visual traditions','Courts, cities and religious communities sponsored sculpture, monuments, painting and crafted objects across a connected but diverse world.','This century\'s art is a record of local creativity as much as imperial power and long-distance contact.','Ancient_art'),
    scholar('18 May 113','Trajan\'s Column is dedicated','The column\'s continuous relief narrates Rome\'s Dacian campaigns through a carefully choreographed visual sequence.','It remains a striking example of state art using narrative, architecture and public space to construct imperial memory.','Trajan%27s_Column'),
    scholar('1 Jan 129','Kanishka patronises Buddhist culture','Under the Kushan ruler Kanishka, Buddhist institutions and Gandharan art flourished across northwestern South Asia.','Buddhist image-making became a powerful vehicle for ideas moving between South, Central and East Asia.','Kanishka'),
    scholar('1 Jan 150','Ptolemy synthesises ancient geography','Ptolemy\'s work made geographic knowledge into a structured textual and visual project.','Maps and geographical writing are cultural artefacts: they organise space, power and imagination as well as routes.','Geography_(Ptolemy)')
  ]),
  inventions100:curated('Important Inventions in the 100s','100-199','#8b5cf6',[
    scholar('1 Jan 105','Cai Lun improves paper-making','Cai Lun\'s improved process used plant fibres and cloth waste to make paper more practical for many uses.','Paper transformed the material basis for writing, drawing, bureaucracy and learning in China and, eventually, far beyond it.','Cai_Lun',{turning:true}),
    scholar('1 Jan 132','Zhang Heng presents a seismoscope','Zhang Heng described a device that signalled the direction of an earthquake too distant to be felt locally.','The seismoscope embodies an enduring scientific goal: using instruments to make otherwise invisible events legible.','Zhang_Heng'),
    scholar('1 Jan 150','Ptolemy synthesises ancient geography','Ptolemy applied coordinates and mathematical reasoning to a compilation of geographic information.','It became one of the most influential attempts to model the world through data, calculation and visual representation.','Geography_(Ptolemy)'),
    scholar('18 May 113','Trajan\'s Column is dedicated','The monument combined structural engineering with an unprecedented spiral narrative carved in marble.','It is a powerful reminder that invention can emerge from the integration of materials, mathematics, design and skilled labour.','Trajan%27s_Column')
  ])
};

Object.assign(timelines,earlyCommonTimelines);
Object.entries(earlyCommonTimelines).forEach(([id,timeline])=>{
  const card=document.createElement('button');
  card.className='timeline-card';
  card.dataset.timeline=id;
  card.innerHTML=`<span>${timeline.name}</span><small>${timeline.dates}</small>`;
  card.onclick=()=>openTimeline(id);
  document.querySelector('.library-grid').appendChild(card);
});
