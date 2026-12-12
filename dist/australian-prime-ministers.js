/* One dot records every change of prime minister from Federation onward. */
const australianPrimeMinisterEvent=(date,name,why,wiki)=>scholar(
  date,
  `${name} becomes prime minister`,
  `${name} was sworn in as Australia's prime minister.`,
  why,
  wiki
);

timelines.auspm={
  name:'Australian Prime Ministers',
  dates:'1901-2025',
  color:'#f59e0b',
  events:[
    australianPrimeMinisterEvent('1 Jan 1901','Edmund Barton','As the first prime minister after Federation, Barton led the new Commonwealth while its parliament, public service and High Court took shape.','Edmund_Barton'),
    australianPrimeMinisterEvent('24 Sep 1903','Alfred Deakin','Deakin became the leading advocate of the early Commonwealth’s protectionist and nation-building program.','Alfred_Deakin'),
    australianPrimeMinisterEvent('27 Apr 1904','Chris Watson','Watson led the first federal Labor government, an early test of Labor’s capacity to govern nationally.','Chris_Watson'),
    australianPrimeMinisterEvent('18 Aug 1904','George Reid','Reid’s short Free Trade government showed the unstable parliamentary alliances of the first decade after Federation.','George_Reid_(Australian_politician)'),
    australianPrimeMinisterEvent('5 Jul 1905','Alfred Deakin','Deakin returned to office and helped consolidate key Commonwealth institutions and its approach to protection and social policy.','Alfred_Deakin'),
    australianPrimeMinisterEvent('13 Nov 1908','Andrew Fisher','Fisher’s Labor government made social welfare, defence and national development central federal responsibilities.','Andrew_Fisher'),
    australianPrimeMinisterEvent('2 Jun 1909','Alfred Deakin','Deakin’s third ministry followed the Fusion of anti-Labor forces, a major step toward the modern Labor-versus-non-Labor party alignment.','Alfred_Deakin'),
    australianPrimeMinisterEvent('29 Apr 1910','Andrew Fisher','Fisher returned with Australia’s first federal Labor majority government and advanced national institutions before the First World War.','Andrew_Fisher'),
    australianPrimeMinisterEvent('24 Jun 1913','Joseph Cook','Cook’s Liberal government called the double-dissolution election of 1914, deepening conflict between the two houses of parliament.','Joseph_Cook'),
    australianPrimeMinisterEvent('17 Sep 1914','Andrew Fisher','Fisher resumed office shortly after the outbreak of the First World War, committing Australia to the imperial war effort.','Andrew_Fisher'),
    australianPrimeMinisterEvent('27 Oct 1915','Billy Hughes','Hughes led Australia through most of the First World War; the conscription referendums split Labor and reshaped national politics.','Billy_Hughes'),
    australianPrimeMinisterEvent('9 Feb 1923','Stanley Bruce','Bruce pursued postwar development and industrial reform, but conflict over arbitration helped trigger his 1929 defeat.','Stanley_Bruce'),
    australianPrimeMinisterEvent('22 Oct 1929','James Scullin','Scullin took office days before the Wall Street Crash, leaving his government to confront the onset of the Great Depression in Australia.','James_Scullin'),
    australianPrimeMinisterEvent('6 Jan 1932','Joseph Lyons','Lyons led the United Australia Party during recovery from the Depression and began a long period of conservative-led government.','Joseph_Lyons'),
    australianPrimeMinisterEvent('7 Apr 1939','Earle Page','Page served briefly as caretaker after Lyons’s death while the governing coalition chose its next leader.','Earle_Page'),
    australianPrimeMinisterEvent('26 Apr 1939','Robert Menzies','Menzies first entered office on the eve of the Second World War, when wartime leadership transformed Australian politics.','Robert_Menzies'),
    australianPrimeMinisterEvent('29 Aug 1941','Arthur Fadden','Fadden led a short Country Party ministry after Menzies resigned; it soon lost the confidence of the House of Representatives.','Arthur_Fadden'),
    australianPrimeMinisterEvent('7 Oct 1941','John Curtin','Curtin led Australia through the Pacific War and forged a closer wartime relationship with the United States.','John_Curtin'),
    australianPrimeMinisterEvent('6 Jul 1945','Frank Forde','Forde served as caretaker for eight days after Curtin’s death, the shortest prime-ministerial term in Australian history.','Frank_Forde'),
    australianPrimeMinisterEvent('13 Jul 1945','Ben Chifley','Chifley directed postwar reconstruction, expanded immigration and promoted major national-development projects.','Ben_Chifley'),
    australianPrimeMinisterEvent('19 Dec 1949','Robert Menzies','Menzies returned to office and became Australia’s longest-serving prime minister, presiding over postwar growth, Cold War alliances and expanding higher education.','Robert_Menzies'),
    australianPrimeMinisterEvent('26 Jan 1966','Harold Holt','Holt succeeded Menzies during a period marked by the Vietnam War, decimal currency and changing immigration policy.','Harold_Holt'),
    australianPrimeMinisterEvent('19 Dec 1967','John McEwen','McEwen became caretaker after Holt’s disappearance and used his Country Party leadership to shape the Coalition succession.','John_McEwen'),
    australianPrimeMinisterEvent('10 Jan 1968','John Gorton','Gorton pursued a more independent and centralised style of government amid debates over Vietnam and Australian industry.','John_Gorton'),
    australianPrimeMinisterEvent('10 Mar 1971','William McMahon','McMahon led a divided Coalition government as pressure grew for reform over Vietnam, wages and social policy.','William_McMahon'),
    australianPrimeMinisterEvent('5 Dec 1972','Gough Whitlam','Whitlam’s government launched an ambitious reform agenda; its dismissal in 1975 remains a defining constitutional controversy.','Gough_Whitlam'),
    australianPrimeMinisterEvent('11 Nov 1975','Malcolm Fraser','Fraser’s Coalition government followed the 1975 constitutional crisis and steered Australia through a new conservative political era.','Malcolm_Fraser'),
    australianPrimeMinisterEvent('11 Mar 1983','Bob Hawke','Hawke’s government combined the Prices and Incomes Accord with major economic deregulation and social-policy reform.','Bob_Hawke'),
    australianPrimeMinisterEvent('20 Dec 1991','Paul Keating','Keating deepened economic reform and made engagement with Asia, reconciliation and the republic central national debates.','Paul_Keating'),
    australianPrimeMinisterEvent('11 Mar 1996','John Howard','Howard formed a Liberal-National Coalition government after the 1996 election.','John_Howard'),
    australianPrimeMinisterEvent('3 Dec 2007','Kevin Rudd','Rudd led Labor to victory after eleven years of Coalition government, just as the global financial crisis approached.','Kevin_Rudd'),
    australianPrimeMinisterEvent('24 Jun 2010','Julia Gillard','Gillard became Australia’s first woman prime minister and subsequently led a minority government.','Julia_Gillard'),
    australianPrimeMinisterEvent('27 Jun 2013','Kevin Rudd','Rudd returned after regaining the Labor leadership, illustrating the intense instability of federal politics in 2007-13.','Kevin_Rudd'),
    australianPrimeMinisterEvent('18 Sep 2013','Tony Abbott','Abbott led the Coalition to government after the 2013 election, ending six years of Labor government.','Tony_Abbott'),
    australianPrimeMinisterEvent('15 Sep 2015','Malcolm Turnbull','Turnbull replaced Abbott after a Liberal leadership ballot, another mid-term change of prime minister.','Malcolm_Turnbull'),
    australianPrimeMinisterEvent('24 Aug 2018','Scott Morrison','Morrison became prime minister after a Liberal party-room ballot and led the Coalition through the COVID-19 pandemic.','Scott_Morrison'),
    australianPrimeMinisterEvent('23 May 2022','Anthony Albanese','Albanese was sworn in after Labor won the 2022 federal election, returning Labor to government.','Anthony_Albanese')
  ]
};

const australianPrimeMinistersCard=document.querySelector('.timeline-card[data-timeline="auspm"]');
if(australianPrimeMinistersCard) australianPrimeMinistersCard.querySelector('small').textContent=timelines.auspm.dates;
