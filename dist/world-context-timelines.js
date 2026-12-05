/* Cross-disciplinary timelines are intentionally selective.  They privilege
   changes in institutions, knowledge and lived experience over a catalogue of
   every battle, launch or treaty. */
const contextTimelines={
  space:curated('Space Exploration','1957–2025','#38bdf8',[
    scholar('4 Oct 1957','Sputnik launched','The Soviet Union placed Sputnik 1, the first artificial satellite, into orbit.','It began the space age and turned rocketry, communications and scientific observation into arenas of Cold War competition.','Sputnik_1',{turning:true}),
    scholar('12 Apr 1961','Yuri Gagarin orbits Earth','Vostok 1 carried Yuri Gagarin on the first human spaceflight.','Human spaceflight became a new measure of national capability and a powerful symbol of scientific ambition.','Vostok_1'),
    scholar('20 Jul 1969','Apollo 11 lands on the Moon','Neil Armstrong and Buzz Aldrin landed Apollo 11’s Lunar Module, while Michael Collins remained in lunar orbit.','It demonstrated the scale of coordinated scientific, industrial and human effort possible in the space race.','Apollo_11',{turning:true}),
    scholar('24 Apr 1990','Hubble Space Telescope launches','The Hubble Space Telescope was launched into orbit, later repaired and upgraded by astronauts.','Observations beyond Earth’s atmosphere transformed work on galaxies, stellar life cycles and the expanding universe.','Hubble_Space_Telescope'),
    scholar('20 Nov 1998','International Space Station assembly begins','The first ISS module, Zarya, was launched to begin the station’s assembly.','The ISS made long-duration international cooperation in orbit a sustained scientific reality.','International_Space_Station'),
    scholar('14 Jan 2005','Huygens lands on Titan','The Huygens probe descended to Saturn’s moon Titan after travelling with the Cassini mission.','It returned the first images from the surface of a world in the outer Solar System.','Huygens_(spacecraft)'),
    scholar('6 Aug 2012','Curiosity lands on Mars','NASA’s Curiosity rover completed a precision “sky crane” landing in Gale Crater.','Its findings strengthened evidence that ancient Mars once had conditions capable of supporting microbial life.','Curiosity_(rover)'),
    scholar('12 Nov 2014','Philae reaches a comet','ESA’s Philae lander touched down on comet 67P/Churyumov–Gerasimenko.','The mission extended in-situ exploration to a small, ancient body that may preserve clues to the early Solar System.','Philae_(spacecraft)'),
    scholar('30 May 2020','Crew Dragon carries astronauts to orbit','SpaceX’s Crew Dragon launched two NASA astronauts to the ISS.','It restored US crew-launch capability from American soil and marked a new phase of commercial human spaceflight.','SpaceX_Demo-2'),
    scholar('25 Dec 2021','James Webb Space Telescope launches','The James Webb Space Telescope launched to observe the universe mainly in infrared light.','Its location and instruments opened new ways to study early galaxies, exoplanets and star formation.','James_Webb_Space_Telescope'),
    scholar('16 Nov 2022','Artemis I begins lunar return programme','NASA launched the uncrewed Artemis I mission around the Moon.','It tested systems intended to support renewed human lunar exploration and longer-term missions beyond Earth orbit.','Artemis_1')
  ]),
  climate:curated('Climate & Environmental Change','1962–2025','#34d399',[
    scholar('27 Sep 1962','Silent Spring is published','Rachel Carson’s Silent Spring drew public attention to the ecological and health effects of indiscriminate pesticide use.','It helped energise modern environmentalism and strengthened the case for regulating pollution.','Silent_Spring'),
    scholar('22 Apr 1970','First Earth Day','Millions of people in the United States participated in the first Earth Day.','Environmental concern became a mass public and political movement rather than a specialist interest.','Earth_Day'),
    scholar('5 Jun 1972','Stockholm Conference opens','The UN Conference on the Human Environment brought environmental questions onto the international diplomatic agenda.','It helped establish environmental protection as a shared global responsibility.','United_Nations_Conference_on_the_Human_Environment'),
    scholar('9 May 1992','UN climate convention is adopted','States adopted the United Nations Framework Convention on Climate Change, later opened for signature at Rio.','It created the durable framework for international climate negotiations.','United_Nations_Framework_Convention_on_Climate_Change',{turning:true}),
    scholar('11 Dec 1997','Kyoto Protocol is adopted','Parties agreed the Kyoto Protocol, setting binding emission targets for many industrialised countries.','It was the first major attempt to turn climate diplomacy into quantified commitments.','Kyoto_Protocol'),
    scholar('16 Feb 2005','Kyoto Protocol enters into force','The Kyoto Protocol became legally effective after reaching its ratification threshold.','It tested emissions accounting, carbon markets and international compliance mechanisms.','Kyoto_Protocol'),
    scholar('12 Dec 2015','Paris Agreement is adopted','195 parties adopted the Paris Agreement, aiming to keep warming well below 2°C while pursuing 1.5°C.','It brought almost every country into a common framework of nationally determined climate action.','Paris_Agreement',{turning:true}),
    scholar('8 Oct 2018','IPCC report on 1.5°C is released','The IPCC explained the sharply different risks between 1.5°C and 2°C of warming and the scale of emissions cuts required.','The report gave scientific clarity to the 1.5°C goal and energised climate advocacy.','Special_Report_on_Global_Warming_of_1.5_%C2%B0C'),
    scholar('13 Dec 2023','COP28 calls for transition away from fossil fuels','The UAE Consensus called on countries to contribute to transitioning away from fossil fuels in energy systems.','The wording marked a significant, though contested, step in explicitly naming fossil fuels in climate diplomacy.','2023_United_Nations_Climate_Change_Conference')
  ]),
  civil:curated('Civil Rights & Social Movements','1947–2025','#f472b6',[
    scholar('15 Aug 1947','India gains independence','India became independent from British rule amid partition and mass displacement.','It was a pivotal moment in the global dismantling of European empires and in debates about self-determination.','Indian_independence'),
    scholar('10 Dec 1948','Universal Declaration of Human Rights is adopted','The UN General Assembly proclaimed the Universal Declaration of Human Rights in Paris.','It supplied a shared moral and legal language that inspired later rights treaties and movements.','Universal_Declaration_of_Human_Rights',{turning:true}),
    scholar('17 May 1954','Brown v. Board of Education is decided','The US Supreme Court ruled that racial segregation in public schools was unconstitutional.','The decision became a legal and moral landmark of the US civil-rights movement.','Brown_v._Board_of_Education'),
    scholar('1 Dec 1955','Rosa Parks is arrested','Rosa Parks was arrested in Montgomery, Alabama, after refusing to give up her bus seat to a white passenger.','The Montgomery bus boycott turned local organising into a major national civil-rights campaign.','Rosa_Parks'),
    scholar('21 Mar 1960','Sharpeville massacre','South African police killed protesters demonstrating against pass laws at Sharpeville.','The killings intensified international condemnation of apartheid and reshaped resistance inside South Africa.','Sharpeville_massacre'),
    scholar('28 Aug 1963','March on Washington','Hundreds of thousands gathered in Washington, DC, for jobs and freedom; Martin Luther King Jr. delivered “I Have a Dream.”','The march helped build support for landmark US civil-rights legislation.','March_on_Washington_for_Jobs_and_Freedom'),
    scholar('2 Jul 1964','US Civil Rights Act is signed','The Civil Rights Act prohibited discrimination in public accommodations, employment and federally funded programmes.','It gave federal law a central role in dismantling legal segregation.','Civil_Rights_Act_of_1964'),
    scholar('28 Jun 1969','Stonewall uprising begins','Patrons and community members resisted a police raid at the Stonewall Inn in New York City.','Stonewall became a powerful catalyst and symbol for modern LGBTQ+ organising.','Stonewall_riots'),
    scholar('11 Feb 1990','Nelson Mandela is released','Nelson Mandela was released after 27 years in prison.','His release accelerated negotiations that ended apartheid and led to democratic elections in South Africa.','Nelson_Mandela',{turning:true}),
    scholar('26 Jun 2015','Same-sex marriage is recognised across the United States','The Supreme Court’s Obergefell v. Hodges decision required states to license and recognise same-sex marriages.','It marked a major legal milestone in a wider international movement for LGBTQ+ equality.','Obergefell_v._Hodges'),
    scholar('15 Oct 2017','#MeToo becomes a global movement','Tarana Burke’s earlier phrase spread globally after a social-media call to share experiences of sexual harassment and assault.','It altered public discussion of power, workplace conduct, gender and accountability.','MeToo_movement'),
    scholar('25 May 2020','Global protests follow George Floyd’s murder','The killing of George Floyd by a Minneapolis police officer prompted demonstrations against racism and police violence around the world.','The protests renewed global debate about structural racism, policing and historical memory.','George_Floyd_protests')
  ]),
  australia:curated('Australian History','1788–2025','#f59e0b',[
    scholar('26 Jan 1788','British colonisation begins at Sydney Cove','The First Fleet arrived at Port Jackson and British colonisation began without the consent of the continent’s First Peoples.','The event began a profound and continuing history of dispossession, resistance, survival and adaptation.','First_Fleet',{context:'Aboriginal and Torres Strait Islander peoples have lived on and cared for Country for tens of thousands of years; this timeline marks the beginning of British colonisation, not the beginning of Australian history.'}),
    scholar('3 Dec 1854','Eureka Stockade','Gold miners at Ballarat clashed with colonial troops after protests over licensing, representation and policing.','Eureka became an enduring symbol in arguments about democracy, rights and the Australian political tradition.','Eureka_Rebellion'),
    scholar('1 Jan 1901','Federation','The six British colonies united as the Commonwealth of Australia.','Federation created a national parliament and constitution, while leaving major exclusions and inequalities unresolved.','Federation_of_Australia',{turning:true}),
    scholar('25 Apr 1915','Gallipoli landings','Australian and New Zealand forces landed on the Gallipoli peninsula during the First World War.','The campaign’s losses and memory became central to the Anzac tradition, though it is only one part of Australia’s wartime history.','Gallipoli_campaign'),
    scholar('27 May 1967','1967 referendum','More than 90% of voters supported constitutional changes concerning Aboriginal and Torres Strait Islander peoples.','It enabled the Commonwealth to make laws regarding First Nations peoples and removed a discriminatory census exclusion; it did not itself grant the vote.','1967_Australian_referendum',{turning:true}),
    scholar('11 Nov 1975','Whitlam government is dismissed','Governor-General John Kerr dismissed Prime Minister Gough Whitlam’s government during a parliamentary deadlock.','The dismissal remains a defining constitutional controversy about reserve powers and democratic legitimacy.','1975_Australian_constitutional_crisis'),
    scholar('3 Jun 1992','Mabo decision recognises native title','The High Court rejected terra nullius and recognised native title in the Mabo case.','The decision changed Australian property law and affirmed the continuing legal connection of First Nations peoples to Country.','Mabo_v_Queensland_(No_2)',{turning:true}),
    scholar('13 Feb 2008','National Apology to the Stolen Generations','Prime Minister Kevin Rudd apologised in Parliament to Aboriginal and Torres Strait Islander peoples, especially the Stolen Generations.','The apology was an important act of recognition and a milestone in national reconciliation, though it did not settle all questions of justice and repair.','Apology_to_Australia%27s_Indigenous_peoples'),
    scholar('26 May 2017','Uluru Statement from the Heart','First Nations delegates issued the Uluru Statement after the National Constitutional Convention.','It called for a constitutionally enshrined First Nations Voice and a Makarrata Commission for agreement-making and truth-telling.','Uluru_Statement_from_the_Heart'),
    scholar('14 Oct 2023','Voice referendum is defeated','Australians voted against a proposed constitutional Aboriginal and Torres Strait Islander Voice.','The result made clear that the questions raised by the Uluru Statement—recognition, representation and truth-telling—remain central national issues.','2023_Australian_Indigenous_Voice_referendum')
  ]),
  health:curated('Global Health & Pandemics','1796–2025','#a78bfa',[
    scholar('14 May 1796','First smallpox vaccination is demonstrated','Edward Jenner tested vaccination using cowpox material to protect against smallpox.','Vaccination became one of public health’s most powerful tools, eventually enabling smallpox eradication.','Edward_Jenner'),
    scholar('7 Apr 1948','World Health Organization is founded','The World Health Organization came into being as the UN’s specialised health agency.','It provided a permanent forum for international health standards, surveillance and cooperation.','World_Health_Organization'),
    scholar('12 Apr 1955','Salk polio vaccine is declared safe and effective','Results of the large US polio-vaccine field trial were announced.','Mass vaccination dramatically reduced a disease that had paralysed and killed children around the world.','Polio_vaccine'),
    scholar('8 May 1980','Smallpox is declared eradicated','The World Health Assembly declared smallpox eradicated after a global vaccination and surveillance campaign.','It remains the only human infectious disease eradicated worldwide, proving what coordinated public health can achieve.','Smallpox',{turning:true}),
    scholar('5 Jun 1981','First official report of AIDS appears','A US public-health report described unusual cases of pneumonia in previously healthy young men, an early marker of the AIDS epidemic.','The epidemic exposed inequalities in health, stigma and access to treatment while spurring global activism and research.','HIV/AIDS'),
    scholar('12 Mar 2003','WHO issues SARS global alert','The World Health Organization issued a global alert about severe acute respiratory syndrome.','SARS demonstrated both the speed of modern outbreak spread and the value of international reporting, tracing and public-health coordination.','Severe_acute_respiratory_syndrome'),
    scholar('11 Jun 2009','H1N1 influenza pandemic is declared','WHO announced that the 2009 H1N1 outbreak had reached pandemic phase 6.','It tested post-SARS preparedness and showed that influenza surveillance must be global.','2009_swine_flu_pandemic'),
    scholar('8 Aug 2014','Ebola emergency is declared','WHO declared the West African Ebola outbreak a Public Health Emergency of International Concern.','The crisis highlighted how weak health systems, delayed response and distrust can amplify an outbreak.','Western_African_Ebola_virus_epidemic'),
    scholar('1 Feb 2016','Zika emergency is declared','WHO declared clusters of microcephaly and other neurological disorders associated with Zika a global health emergency.','The outbreak drew attention to vector-borne disease, reproductive health and the links between surveillance and uncertainty.','Zika_virus_epidemic'),
    scholar('30 Jan 2020','COVID-19 is declared a global health emergency','WHO declared the novel coronavirus outbreak a Public Health Emergency of International Concern.','The event set in motion an unprecedented global public-health, social and economic response.','COVID-19_pandemic',{turning:true}),
    scholar('8 Dec 2020','First mass COVID-19 vaccination begins','The United Kingdom administered the first authorised Pfizer–BioNTech COVID-19 vaccine outside a clinical trial.','The rollout demonstrated the potential of mRNA platforms while exposing stark inequalities in global vaccine access.','COVID-19_vaccination_in_the_United_Kingdom')
  ]),
  conflicts:curated('Global Wars & Conflicts','1904–2025','#fb7185',[
    scholar('8 Feb 1904','Russo-Japanese War begins','Japan attacked Russian forces at Port Arthur, beginning a war over influence in Manchuria and Korea.','Japan’s victory challenged assumptions about European imperial power and reshaped East Asian politics.','Russo-Japanese_War'),
    scholar('28 Jul 1914','World War I','A conflict that began in Europe drew in empires and societies across the world.','It transformed states, borders, political movements and international order.','World_War_I',{turning:true}),
    scholar('1 Sep 1939','World War II','Germany’s invasion of Poland began a global war fought across Europe, Asia, Africa and the oceans.','The conflict, genocide and its aftermath remade international institutions and accelerated decolonisation.','World_War_II',{turning:true}),
    scholar('25 Jun 1950','Korean War begins','North Korean forces crossed the 38th parallel into South Korea, prompting UN and later Chinese intervention.','The war entrenched Cold War division in East Asia and ended in an armistice rather than a peace treaty.','Korean_War'),
    scholar('1 Nov 1955','Vietnam War','A long conflict in Vietnam involved Vietnamese forces, the United States and regional actors.','It became a defining Cold War war, with immense human cost and lasting effects across Southeast Asia and US politics.','Vietnam_War'),
    scholar('5 Jun 1967','Six-Day War','Israel fought Egypt, Jordan and Syria in a six-day conflict.','The war redrew territorial control and deeply shaped the continuing Israeli–Palestinian and wider regional conflict.','Six-Day_War'),
    scholar('22 Sep 1980','Iran–Iraq War begins','Iraq invaded Iran, beginning an eight-year war of attrition.','The conflict caused enormous casualties, affected Gulf security and involved chemical warfare and international arms flows.','Iran%E2%80%93Iraq_War'),
    scholar('2 Aug 1990','Iraq invades Kuwait','Iraq invaded and occupied Kuwait, leading to a US-led coalition response authorised by the UN.','The 1991 Gulf War demonstrated a new post-Cold War coalition order while leaving regional tensions unresolved.','Gulf_War'),
    scholar('6 Apr 1994','Genocide against the Tutsi begins in Rwanda','Mass killings began after the plane carrying Rwanda’s president was shot down.','The genocide exposed catastrophic failures of prevention and international response, and remains central to debates on atrocity prevention.','Rwandan_genocide'),
    scholar('11 Sep 2001','September 11 attacks','Al-Qaeda attacks in the United States killed nearly 3,000 people.','They reshaped global security policy and were followed by wars, surveillance expansion and new forms of political violence.','September_11_attacks',{turning:true}),
    scholar('7 Oct 2001','War in Afghanistan begins','A US-led coalition began military operations against the Taliban after the September 11 attacks.','The conflict became a two-decade war, illustrating the difficulty of translating military intervention into stable political outcomes.','War_in_Afghanistan_(2001%E2%80%932021)'),
    scholar('20 Mar 2003','Iraq War begins','A US-led coalition invaded Iraq and overthrew Saddam Hussein’s government.','The invasion destabilised Iraq and had far-reaching consequences for regional politics, displacement and later conflict.','Iraq_War'),
    scholar('15 Mar 2011','Syrian uprising begins','Protests against the Syrian government became an armed and internationalised conflict.','The war produced a vast humanitarian crisis, mass displacement and intervention by multiple outside powers.','Syrian_civil_war'),
    scholar('24 Feb 2022','Russia invades Ukraine','Russia launched a full-scale invasion of Ukraine.','The war caused immense human suffering and reshaped European security, energy markets and global diplomatic alignments.','Russian_invasion_of_Ukraine',{turning:true}),
    scholar('7 Oct 2023','Hamas-led attack and war in Gaza begin','Hamas-led fighters attacked Israel; Israel’s subsequent military campaign in Gaza created a devastating humanitarian crisis.','The conflict intensified an already long-running regional struggle and prompted worldwide debate over security, civilian protection and international law.','2023_Hamas-led_attack_on_Israel',{turning:true})
  ])
};

Object.assign(timelines,contextTimelines);
Object.entries(contextTimelines).forEach(([id,timeline])=>{
  const card=document.createElement('button');
  card.className='timeline-card';
  card.dataset.timeline=id;
  card.innerHTML=`<span>${timeline.name}</span><small>${timeline.dates}</small>`;
  card.onclick=()=>openTimeline(id);
  document.querySelector('.library-grid').appendChild(card);
});

Object.assign(rangeMonths,{
  'International Space Station era':337,
  'Climate diplomacy era':457,
  'Global energy transition':132,
  'Apartheid era':552,
  'HIV/AIDS pandemic':528,
  'COVID-19 global emergency':40,
  'Russo-Japanese War begins':19,
  'World War I':52,
  'World War II':72,
  'Korean War begins':37,
  'Vietnam War':234,
  'Iran–Iraq War begins':96,
  'War in Afghanistan begins':238,
  'Iraq War begins':105,
  'Syrian uprising begins':189,
  'Russia invades Ukraine':58,
  'Hamas-led attack and war in Gaza begin':38
});

/* Long-running systems and conflicts are shown as bars. */
timelines.space.events.push(scholar('20 Nov 1998','International Space Station era','Astronauts and cosmonauts have lived and worked continuously aboard the ISS since 2000.','The station represents a long-running experiment in international scientific cooperation in orbit.','International_Space_Station'));
timelines.climate.events.push(scholar('1 Nov 1988','Climate diplomacy era','Scientific assessment, public advocacy and international negotiation became sustained responses to human-driven climate change.','The era links evidence, policy, energy choices, justice and adaptation across generations.','Intergovernmental_Panel_on_Climate_Change'));
timelines.climate.events.push(scholar('12 Dec 2015','Global energy transition','Governments, firms and communities accelerated investment in renewable power, storage, electrification and efficiency.','The transition is uneven and contested, but it is reshaping industry, infrastructure and geopolitics.','Energy_transition'));
timelines.civil.events.push(scholar('4 Jun 1948','Apartheid era','South Africa’s National Party began formalising racial segregation under apartheid.','Resistance inside and outside South Africa made apartheid one of the defining human-rights struggles of the twentieth century.','Apartheid'));
timelines.health.events.push(scholar('5 Jun 1981','HIV/AIDS pandemic','HIV/AIDS became a global pandemic affecting communities on every continent.','Activism, research and access to antiretroviral treatment transformed outcomes, but inequalities persist.','HIV/AIDS'));
timelines.health.events.push(scholar('30 Jan 2020','COVID-19 global emergency','The COVID-19 crisis combined a pandemic with extraordinary pressure on health systems, economies and everyday life.','It revealed the value of public-health capacity and the costs of unequal access to care, information and vaccines.','COVID-19_pandemic'));

/* Preserve one visual event when a shared milestone is merged across subjects. */
const canonicalContextEvents={
  'Sputnik launched':'1957-10-04|sputnik',
  'Paris Agreement is adopted':'2015-12-12|paris-agreement',
  'Gallipoli landings':'1915-04-25|gallipoli',
  'World War I':'1914-07-28|world-war-i',
  'World War II':'1939-09-01|world-war-ii',
  'Russia invades Ukraine':'2022-02-24|russia-ukraine-2022',
  'Full-scale war in Ukraine accelerates drone innovation':'2022-02-24|russia-ukraine-2022',
  'First mass COVID-19 vaccination begins':'2020-12-08|mrna-vaccination'
};
Object.values(timelines).forEach(timeline=>timeline.events.forEach(event=>{
  if(canonicalContextEvents[event.title])event.overlapKey=canonicalContextEvents[event.title];
}));
