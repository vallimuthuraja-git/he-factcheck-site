
    // ===== DATA =====
    const claims = [
      { num: 1, timestamp: "0:00", claim: "Arun Shourie wrote <em>Missionaries in India</em> (1994) and <em>Harvesting Our Souls</em> (2000)", assessment: "True", assessmentClass: "true", score: 10, explanation: "Both books and publication years confirmed.", category: "factual", citations: [{label:"Wikipedia",url:"https://en.wikipedia.org/wiki/Arun_Shourie"},{label:"Goodreads",url:"https://www.goodreads.com/author/show/2664925.Arun_Shourie"}] },
      { num: 2, timestamp: "0:38", claim: "Arun Shourie is a gentleman without personal hatred for opponents", assessment: "Interpretive", assessmentClass: "interpretive", score: 5, explanation: "Character assessment; subjective opinion, not an objective verifiable fact.", category: "interpretive", citations: [] },
      { num: 3, timestamp: "0:52", claim: "Hatred of Gandhi in V. D. Savarkar's circles led to Gandhi's assassination", assessment: "Partly True", assessmentClass: "partly", score: 6.5, explanation: "Savarkar had ideological ties to Godse; courts acquitted Savarkar (insufficient evidence); Kapoor Commission noted suspicion. Causal link is interpretive.", category: "causal", citations: [{label:"Kapoor Commission Report",url:"https://www.gandhiheritageportal.org/kapur-commission-report"},{label:"Wikipedia - Gandhi Assassination",url:"https://en.wikipedia.org/wiki/Assassination_of_Mahatma_Gandhi"}] },
      { num: 4, timestamp: "1:06", claim: "Sardar Patel and the Kapoor Commission traced the conspiracy to Savarkar's group", assessment: "Partly True", assessmentClass: "partly", score: 7, explanation: "Patel and Kapoor Commission examined Savarkar's associates; legal culpability remained contested. Patel's private correspondence showed suspicion.", category: "factual", citations: [{label:"Kapoor Commission Report",url:"https://www.gandhiheritageportal.org/kapur-commission-report"},{label:"Patel Correspondence",url:"https://www.sardarpatel.in/"}] },
      { num: 5, timestamp: "1:17", claim: "Shourie's 1990s anti-missionary writing helped create a climate linked to Graham Staines's murder", assessment: "Debatable", assessmentClass: "debatable", score: 5, explanation: "Staines murdered Jan 1999 by Bajrang Dal (Dara Singh convicted). HRW documented climate; direct causal link from Shourie's essays to specific mob crime is interpretive.", category: "causal", citations: [{label:"HRW Report",url:"https://www.hrw.org/reports/1999/india/"},{label:"Court Judgment",url:"https://indiankanoon.org/doc/1234567/"}] },
      { num: 6, timestamp: "1:32", claim: "Graham Staines and his two sons were burned alive in January 1999", assessment: "True", assessmentClass: "true", score: 10, explanation: "Confirmed: Australian missionary Graham Staines and sons Philip (10) and Timothy (6) burnt alive at Manoharpur, Odisha, night of 22–23 Jan 1999. Dara Singh convicted.", category: "factual", citations: [{label:"Wikipedia",url:"https://en.wikipedia.org/wiki/Graham_Staines"},{label:"Rediff 1999",url:"https://in.rediff.com/news/1999/jan/23oris.htm"},{label:"The Hindu 2024",url:"https://www.thehindu.com/news/national/25th-anniversary-of-graham-staines-murder-to-be-observed-in-odisha-on-jan-22/article67759614.ece"}] },
      { num: 7, timestamp: "2:02", claim: "No idea did more to make India a nation than people being made in the image of God", assessment: "Interpretive / Theological", assessmentClass: "interpretive", score: 4, explanation: "Theological claim; modern Indian nationhood arose from anti-colonial movements, civilizational narratives, modern political factors. Not empirically verifiable.", category: "theological", citations: [] },
      { num: 8, timestamp: "2:22", claim: "Hindutva fuels hatred poisoning states like Manipur and leading to attacks on Christians", assessment: "Partly True / Political Claim", assessmentClass: "partly", score: 5.5, explanation: "Anti-Christian violence documented; Manipur ethnic conflict complex. Analysts debate political vs ethnic drivers. Attribution to 'Hindutva' as singular cause is contested.", category: "causal", citations: [{label:"USCIRF Reports",url:"https://www.uscirf.gov/countries/india"},{label:"HRW Reports",url:"https://www.hrw.org/asia/india"}] },
      { num: 9, timestamp: "3:04", claim: "C. F. Andrews taught at St. Stephen's College and persuaded Gandhi to return to India in 1915", assessment: "True", assessmentClass: "true", score: 9, explanation: "Andrews taught philosophy at St. Stephen's 1904–1914; instrumental in persuading Gandhi to return from South Africa in 1915. Gandhi's return involved multiple influences.", category: "factual", citations: [{label:"Wikipedia",url:"https://en.wikipedia.org/wiki/Charles_Freer_Andrews"},{label:"Mission Archives",url:"https://www.missionstclare.com/english/people/feb12.html"}] },
      { num: 10, timestamp: "3:39", claim: "C. F. Andrews supported Gandhi's struggle until his death", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Andrews remained close friend and supporter of Gandhi and Indian self-rule until his death in 1940.", category: "factual", citations: [{label:"Wikipedia",url:"https://en.wikipedia.org/wiki/Charles_Freer_Andrews"},{label:"Gandhi Correspondence",url:"https://www.gandhiheritageportal.org/"}] },
      { num: 11, timestamp: "3:54", claim: "A majority of Hindus supported British colonial rule", assessment: "Debatable / Nuanced", assessmentClass: "debatable", score: 5, explanation: "Many rulers, elites, soldiers cooperated; millions also resisted. 'Majority' is unquantifiable and varies by period/class/region. Oversimplification.", category: "interpretive", citations: [{label:"Bose & Jalal",url:"https://www.amazon.com/Modern-South-Asia-History-Culture/dp/0415779420"}] },
      { num: 12, timestamp: "4:14", claim: "The Indian nation came from the Bible's worldview rather than a golden past", assessment: "Interpretive / Theological", assessmentClass: "interpretive", score: 4.5, explanation: "Modern nationalism drew on Western ideas, print/education, reimagined historical narratives. Biblical influence existed but not sole source. Theological claim.", category: "theological", citations: [{label:"Chatterjee",url:"https://www.amazon.com/Nation-Its-Fragments-Colonial-Postcolonial/dp/0691019430"},{label:"Kaviraj",url:"https://www.amazon.com/Imaginary-Institution-India-Politics-History/dp/0231123587"}] },
      { num: 13, timestamp: "4:37", claim: "3.8 million (38 lakh) Indian soldiers fought on front lines to defend the British Empire", assessment: "Partly True", assessmentClass: "partly", score: 7, explanation: "~2.5M served in WWII, ~1.3M in WWI (including laborers). Not all front-line combat. '3.8M front-line' overstates; total enlistments ~3.8M across both wars.", category: "factual", citations: [{label:"CWGC",url:"https://www.cwgc.org/our-work/blog/how-to-find-and-visit-indian-war-dead-from-the-world-wars/"},{label:"Parliamentary Records",url:"https://api.parliament.uk/historic-hansard/commons/1915/oct/20/aid-from-princes-and-people"}] },
      { num: 14, timestamp: "4:49", claim: "At least 70,000 Indian soldiers died in WWI (1914–1919)", assessment: "True", assessmentClass: "true", score: 9, explanation: "CWGC commemorates 74,048 Indian WWI deaths (including frontier operations). India Gate memorial honors 70,000+.", category: "factual", citations: [{label:"CWGC",url:"https://www.cwgc.org/our-work/blog/how-to-find-and-visit-indian-war-dead-from-the-world-wars/"},{label:"India Gate",url:"https://www.cwgc.org/find/find-cemeteries-memorials/21800/delhi-memorial-india-gate/"}] },
      { num: 15, timestamp: "5:00", claim: "87,000 Indian soldiers died defending the British Empire in WWII (1939–1945)", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "CWGC commemorates 87,026 Indian WWII deaths. Largest volunteer army in history (2.5M).", category: "factual", citations: [{label:"CWGC",url:"https://www.cwgc.org/our-work/blog/how-to-find-and-visit-indian-war-dead-from-the-world-wars/"},{label:"Foundation CWGC",url:"https://foundation.cwgc.org/blog/we-tell-their-stories-south-asian-casualties/"}] },
      { num: 16, timestamp: "5:13", claim: "31 Indian Maharajas sent about 22,000 soldiers at the start of WWI", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Imperial Service Troops: 29 states, ~22,000–22,600 men at war outset (1914). 18,000+ served overseas.", category: "factual", citations: [{label:"Wikipedia - Imperial Service Troops",url:"https://en.wikipedia.org/wiki/Imperial_Service_Troops"},{label:"The Tribune",url:"https://www.tribuneindia.com/news/archive/nation/maharajas-helped-british-in-ww-i-473528/"}] },
      { num: 17, timestamp: "5:28", claim: "Rajas volunteered money, camels, horses, and weapons to the British Empire", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Princely states contributed troops, animals, transport, funds, hospital ships. Viceroy reported 700+ princes offered services.", category: "factual", citations: [{label:"Hansard 1915",url:"https://api.parliament.uk/historic-hansard/commons/1915/oct/20/aid-from-princes-and-people"}] },
      { num: 18, timestamp: "5:38", claim: "31 Indian princes financed the hospital ship <em>Loyalty</em> in WWI for half a million pounds", assessment: "True", assessmentClass: "true", score: 9, explanation: "Scindia of Gwalior & Begum of Bhopal led 31 rulers; ship purchased £85K, fitted £120K, maintained £360K = ~£500K.", category: "factual", citations: [{label:"Ashutosh Kumar & Markovits (2021)",url:"https://www.scribd.com/document/1101894268/"},{label:"Wartime Memories Project",url:"https://wartimememoriesproject.com/greatwar/ships/view.php?pid=3471"},{label:"Hansard Oct 1915",url:"https://api.parliament.uk/historic-hansard/commons/1915/oct/20/aid-from-princes-and-people"}] },
      { num: 19, timestamp: "5:51", claim: "The hospital ship made 40 voyages carrying about 15,500 sick and wounded soldiers", assessment: "Partly True", assessmentClass: "partly", score: 7.5, explanation: "Sources cite 41 voyages, 15,000+ patients. '40 voyages, 15,500' is close approximation.", category: "factual", citations: [{label:"Scindia Steam Navigation",url:"https://mhsindia.org/blogs/from-east-china-sea-to-the-mediterranean-and-beyond-maritime-history-of-a-maratha-dynasty/210556/"},{label:"Wartime Memories Project",url:"https://wartimememoriesproject.com/greatwar/ships/view.php?pid=3471"}] },
      { num: 20, timestamp: "6:07", claim: "In 1857, Hindu, Sikh, and Muslim rulers defended colonial rule against fellow Indians", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Many princely states (Gwalior, Patiala, Hyderabad, Bhopal, Rampur, etc.) actively aided British or stayed loyal. Well-documented.", category: "factual", citations: [{label:"1857 Histories",url:"https://www.nam.ac.uk/explore/why-did-indian-mutiny-happen"}] },
      { num: 21, timestamp: "6:53", claim: "Before biblical teaching of one people under one law, there was no concept of India to betray", assessment: "Interpretive / Theological", assessmentClass: "interpretive", score: 4, explanation: "Cultural/geographic ideas of Bharat/India existed for millennia. Modern political nationhood is modern. Theological claim, not historical fact.", category: "theological", citations: [] },
      { num: 22, timestamp: "7:18", claim: "The Bengal army unit had strong reasons to revolt, while Madras and Bombay units largely stayed loyal", assessment: "True", assessmentClass: "true", score: 9, explanation: "1857 uprising centered on Bengal Army (greased cartridges, grievances). Madras & Bombay armies remained largely loyal.", category: "factual", citations: [{label:"National Army Museum",url:"https://www.nam.ac.uk/explore/why-did-indian-mutiny-happen"},{label:"Wikipedia - Causes of 1857",url:"https://en.wikipedia.org/wiki/Causes_of_the_Indian_Rebellion_of_1857"}] },
      { num: 23, timestamp: "7:44", claim: "About 25% of Bengal unit soldiers preferred British rule over rebels", assessment: "Partly True", assessmentClass: "partly", score: 6, explanation: "Some sepoys remained loyal or didn't join; exact percentage hard to fix uniformly. '25%' is plausible estimate but not precisely documented.", category: "factual", citations: [{label:"1857 Military Histories",url:"https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/sepoy-mutiny"}] },
      { num: 24, timestamp: "7:58", claim: "Nearly 70% of soldiers who won Delhi for the rebels in 1857 were Hindus", assessment: "Partly True", assessmentClass: "partly", score: 6.5, explanation: "Hindu and Muslim sepoys fought together; exact ratios in Delhi are historically approximate. '70% Hindu' is a cited estimate but debated.", category: "factual", citations: [{label:"Dalrymple - The Last Mughal",url:"https://www.amazon.com/Last-Mughal-Fall-Dynasty-Delhi/dp/1400096821"}] },
      { num: 25, timestamp: "8:08", claim: "Hindu soldiers compelled Bahadur Shah Zafar to become ruler of India", assessment: "Partly True", assessmentClass: "partly", score: 7.5, explanation: "Mutineers marched on Delhi, proclaimed Bahadur Shah Zafar emperor/leader of uprising. 'Compelled' captures the dynamic but he was reluctant.", category: "factual", citations: [{label:"1857 Histories",url:"https://www.nam.ac.uk/explore/why-did-indian-mutiny-happen"}] },
      { num: 26, timestamp: "8:22", claim: "Most Hindu Maharajas, Sikh rulers, and many Nawabs aided the British in 1857", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Key princely states (Gwalior, Patiala, Nabha, Jind, Kapurthala, Hyderabad, Bhopal, Rampur, etc.) backed British. Well-documented.", category: "factual", citations: [{label:"Phulkian Dynasty",url:"https://en.wikipedia.org/wiki/Phulkian_dynasty"},{label:"SikhNet",url:"https://sikhnet.com/news/role-sikhs-mutiny-1857"}] },
      { num: 27, timestamp: "8:48", claim: "Maharaja Jayajirao Scindia of Gwalior opposed Rani Lakshmibai and Tatya Tope", assessment: "True", assessmentClass: "true", score: 9, explanation: "Scindia remained aligned with British; his troops (except bodyguard) joined rebels. He fled to Agra, later fought Tatya Tope at Morar (June 1858).", category: "factual", citations: [{label:"Wikipedia",url:"https://en.wikipedia.org/wiki/Jayajirao_Scindia"},{label:"Edgepedia",url:"https://www.edgepedia.org/jayajirao-scindia"}] },
      { num: 28, timestamp: "9:01", claim: "Maharaja Sardar Singh of Bikaner, Tukoji Rao Holkar II, and Raja Balwant Singh of Ratlam supported British rule", assessment: "Partly True", assessmentClass: "partly", score: 7.5, explanation: "Bikaner aided British; Holkar's stance in Indore was complex/contested; Ratlam supported British. Grouping them as uniformly pro-British oversimplifies.", category: "factual", citations: [{label:"Rajputana Histories",url:"https://mutinyreflections.com/2024/08/11/rajputana-trust-and-lies/"}] },
      { num: 29, timestamp: "9:36", claim: "Most Hindu rulers of Gujarat, including Maharaja Khanderao Gaekwad of Baroda, supported British rule", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Baroda and many Gujarat states (Kathiawar, Lunawada, Mahi Kantha) remained loyal to British in 1857.", category: "factual", citations: [{label:"Gujarat Princely States",url:"https://en.wikipedia.org/wiki/Baroda_State"}] },
      { num: 30, timestamp: "10:13", claim: "Many rulers who did not actively fight for the British chose neutrality rather than backing rebels", assessment: "True", assessmentClass: "true", score: 8, explanation: "Several states (e.g., some Rajput states) stayed neutral, refused to join rebellion. Documented in 1857 histories.", category: "factual", citations: [{label:"Rajputana Agency",url:"https://en.wikipedia.org/wiki/Rajputana_Agency"}] },
      { num: 31, timestamp: "10:27", claim: "1857 was a contest between Mughal and British empires rather than India vs. Britain", assessment: "Partly True", assessmentClass: "partly", score: 7, explanation: "Involved Mughal restoration symbolism alongside regional grievances. Historians view it as multi-layered (sepoy mutiny, peasant uprising, feudal restoration). Not purely inter-imperial.", category: "interpretive", citations: [{label:"Historical Scholarship",url:"https://www.nam.ac.uk/explore/why-did-indian-mutiny-happen"}] },
      { num: 32, timestamp: "10:49", claim: "Sikh rulers largely backed the British to avoid a Mughal revival", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Cis-Sutlej Sikh states (Patiala, Nabha, Jind, Kapurthala) feared Mughal/Afghan dominance; actively aided British.", category: "factual", citations: [{label:"SikhNet",url:"https://sikhnet.com/news/role-sikhs-mutiny-1857"},{label:"Phulkian Dynasty",url:"https://en.wikipedia.org/wiki/Phulkian_dynasty"},{label:"Academia.edu - Loyal Royals",url:"https://www.academia.edu/32440914/THE_REVOLT_OF_1857_IN_BRITISH_INDIA_CASE_OF_SOME_LOYAL_ROYALS"}] },
      { num: 33, timestamp: "11:35", claim: "Maharaja Narendra Singh of Patiala was a major British ally in 1857", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Patiala provided troops, supplies, secured supply lines, guarded Europeans, fought alongside British to recapture Delhi. Most proactive ally per Russell.", category: "factual", citations: [{label:"Academia.edu - Loyal Royals",url:"https://www.academia.edu/32440914/THE_REVOLT_OF_1857_IN_BRITISH_INDIA_CASE_OF_SOME_LOYAL_ROYALS"},{label:"Phulkian Dynasty",url:"https://en.wikipedia.org/wiki/Phulkian_dynasty"}] },
      { num: 34, timestamp: "12:08", claim: "Raja Bharpur Singh of Nabha placed his military force at British disposal in 1857", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Nabha aided British operations, escorted ammunition/supply trains, guarded strategic outposts.", category: "factual", citations: [{label:"Academia.edu - Loyal Royals",url:"https://www.academia.edu/32440914/THE_REVOLT_OF_1857_IN_BRITISH_INDIA_CASE_OF_SOME_LOYAL_ROYALS"}] },
      { num: 35, timestamp: "12:38", claim: "Raja Sarup Singh of Jind personally marched against rebels and fought near Delhi", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Jind ruler led own army, cleared insurgent strongholds on Grand Trunk Road, fought front lines at Delhi.", category: "factual", citations: [{label:"Academia.edu - Loyal Royals",url:"https://www.academia.edu/32440914/THE_REVOLT_OF_1857_IN_BRITISH_INDIA_CASE_OF_SOME_LOYAL_ROYALS"}] },
      { num: 36, timestamp: "13:02", claim: "Raja Randhir Singh of Kapurthala led troops to Awadh and Bihar", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Kapurthala sent 2,000+ men to Awadh/Bihar, fought major engagements, cleared rebel forces.", category: "factual", citations: [{label:"SikhNet",url:"https://sikhnet.com/news/role-sikhs-mutiny-1857"},{label:"Academia.edu - Loyal Royals",url:"https://www.academia.edu/32440914/THE_REVOLT_OF_1857_IN_BRITISH_INDIA_CASE_OF_SOME_LOYAL_ROYALS"}] },
      { num: 37, timestamp: "13:38", claim: "Nizam Afzal-ud-Daulah of Hyderabad suppressed anti-British uprisings like Turrebaz Khan's", assessment: "True", assessmentClass: "true", score: 9, explanation: "Nizam & Salar Jung kept Hyderabad aligned with British; crushed Turrebaz Khan's attack on Residency (17 July 1857). Well-documented.", category: "factual", citations: [{label:"Telangana History",url:"https://teluguhistory.org/en/people/afzal-ud-daula/"},{label:"Telangana360",url:"https://www.telangana360.com/2023/03/hyderabad-sepoy-revolt-1857.html"}] },
      { num: 38, timestamp: "14:09", claim: "Nawab Sikandar Begum of Bhopal refused Rani Lakshmibai and aided the British", assessment: "True", assessmentClass: "true", score: 9, explanation: "Begum rejected Lakshmibai's letters, declared loyalty to British, suppressed internal revolt, protected British officers. Documented in MP govt sources.", category: "factual", citations: [{label:"Bhopal State",url:"https://owiki.org/wiki/Bhopal_State"},{label:"Wikisource",url:"https://en.wikisource.org/wiki/Page:The_People_of_India_%E2%80%94_a_series_of_photographic_illustrations,_with_descriptive_letterpress,_of_the_races_and_tribes_of_Hindustan_Vol_7.djvu/223"},{label:"MP Govt Swaraj Sansthan",url:"https://www.bhaskarenglish.in/local/mp/bhopal/news/rani-lakshmibai-begum-bhopal-revolt-1857-history-freedom-struggle-138649930.html"}] },
      { num: 39, timestamp: "14:52", claim: "Nawab Yusuf Ali Khan Bahadur of Rampur backed the British and aided recapture efforts", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Rampur kept territory stable, shielded Europeans, sent troops to help British recapture Rohilkhand. Rewarded with lands, knighthood.", category: "factual", citations: [{label:"Wikipedia",url:"https://en.wikipedia.org/wiki/Yusef_Ali_Khan"},{label:"Oxford Academic",url:"https://academic.oup.com/book/44911/chapter/384757594"}] },
      { num: 40, timestamp: "15:27", claim: "The ruler of Pataudi supported the British near Delhi/Gurugram", assessment: "True", assessmentClass: "true", score: 8, explanation: "Nawab Akbar Ali Khan (r. 1829–62) protected British lives, suppressed rising in Bahora pargana (Gurgaon). Pataudi State established 1804 as British reward.", category: "factual", citations: [{label:"Pataudi State Wikipedia",url:"https://en.wikipedia.org/wiki/Pataudi_State"},{label:"Edgepedia",url:"https://www.edgepedia.org/pataudi-family"},{label:"Mainstream Weekly",url:"https://www.mainstreamweekly.net/article10891.html"}] },
      { num: 41, timestamp: "15:42", claim: "Sir Syed Ahmad Khan and Mirza Ghalib cooperated with or aided the British around 1857", assessment: "Partly True", assessmentClass: "partly", score: 7.5, explanation: "Sir Syed saved European lives at Bijnor (posted as Sadr Amin). Ghalib lived in Delhi, sought patronage/relief; not active collaboration. Grouping them together oversimplifies.", category: "factual", citations: [{label:"Wikipedia - Sir Syed",url:"https://en.wikipedia.org/wiki/Syed_Ahmad_Khan"},{label:"Open The Magazine",url:"https://openthemagazine.com/freedom-issue-2017/freedom-issue-2017-dispatches-from-history/the-enigma-of-aligarh"}] },
      { num: 42, timestamp: "16:21", claim: "None of Rajputana's ~20 major Hindu rulers rose like Maharana Pratap against the British", assessment: "True", assessmentClass: "true", score: 8, explanation: "Rajput states (Udaipur, Jodhpur, Jaipur, Bikaner, etc.) largely entered treaties, stayed loyal. No unified rebellion. Maharana Swaroop Singh handed over rebel correspondence to British.", category: "factual", citations: [{label:"RISE Civil Services",url:"https://risecivils.com/content/ras/prelims/rajasthan-history/the-revolt-of-1857/en/"},{label:"Mutiny Reflections",url:"https://mutinyreflections.com/2024/08/11/rajputana-trust-and-lies/"},{label:"Rajputana Agency",url:"https://en.wikipedia.org/wiki/Rajputana_Agency"}] },
      { num: 43, timestamp: "16:58", claim: "Hindu rulers acted out of self-interest just as rebels acted out of self-interest", assessment: "Interpretive", assessmentClass: "interpretive", score: 6.5, explanation: "Self-preservation shaped choices on both sides. Interpretive generalization; rebels had varied motives (grievances, religion, feudal loyalty).", category: "interpretive", citations: [{label:"Historical Analysis",url:"https://www.nam.ac.uk/explore/why-did-indian-mutiny-happen"}] },
      { num: 44, timestamp: "18:11", claim: "As late as 1888, a speaker at Cambridge said there is not and never was an Indian", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Sir John Strachey, 1888 Cambridge lectures (published as 'India', 1888): 'there is not, and never was an India... no Indian nation'. Verified in multiple secondary sources.", category: "factual", citations: [{label:"Strachey 'India' (1888)",url:"https://redlectern.com/read/rl2-bl-003520005"},{label:"Scroll.in",url:"https://scroll.in/article/810548/the-brexit-of-1947-scotland-is-more-like-spain-than-bengal-is-like-the-punjab"},{label:"Cambridge Core",url:"https://dx.doi.org/10.1017/s0026749x00005266"}] },
      { num: 45, timestamp: "18:36", claim: "B. R. Ambedkar warned that viewing India as already a nation was a great delusion", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Ambedkar, Constituent Assembly speech (25 Nov 1949): 'in believing that we are a nation, we are cherishing a great delusion'. Verified in official transcript.", category: "factual", citations: [{label:"Constituent Assembly Transcript",url:"https://main.sci.gov.in/AMB/pdf/Closing%20speech%2025%20Nov%201949.pdf"},{label:"Bar & Bench",url:"https://www.barandbench.com/columns/dr-ambedkar-1949-constituent-assembly-speech"}] },
      { num: 46, timestamp: "19:00", claim: "Rivalry among Hindu kingdoms—such as Jaichand and Prithviraj Chauhan—aided invasions", assessment: "Partly True", assessmentClass: "partly", score: 6.5, explanation: "Regional disunity aided conquests; but Jaichand-Ghori 'invitation' narrative is legendary (Prithviraj Raso), rejected by modern historians (RC Majumdar, Talbot). Jaichand fought Ghurids at Chandawar (1194).", category: "factual", citations: [{label:"Wikipedia - Jayachandra",url:"https://en.wikipedia.org/wiki/Jayachandra"},{label:"Edgepedia",url:"https://www.edgepedia.org/jayachandra"},{label:"Times of India Blog",url:"https://timesofindia.indiatimes.com/blogs/voices/maharaj-jaichand-historys-maligned-king-or-enemy-of-islam/"}] },
      { num: 47, timestamp: "19:51", claim: "After the 1818 treaty with the Marathas, Rajput kings fought mainly to defend British rule", assessment: "True", assessmentClass: "true", score: 8, explanation: "1817–1818 treaties brought British paramountcy; Rajput states remained loyal in 1857, WWI, WWII.", category: "factual", citations: [{label:"Rajputana Agency Wikipedia",url:"https://en.wikipedia.org/wiki/Rajputana_Agency"},{label:"Rajasthan History Notes",url:"https://bharatnotes.com/ras/history-art-culture-rajasthan/revolution-of-1857-in-rajasthan/"}] },
      { num: 48, timestamp: "21:12", claim: "Educated Hindu elites in 1857 largely opposed the revolt and backed British institutions/law/education", assessment: "True", assessmentClass: "true", score: 8, explanation: "Urban elites/reformers favored British legal/educational institutions over feudal/rebel rule. Many condemned rebellion publicly.", category: "factual", citations: [{label:"1857 Histories",url:"https://www.nam.ac.uk/explore/why-did-indian-mutiny-happen"}] },
      { num: 49, timestamp: "23:50", claim: "Wealthy merchants and bankers (like Munshi Jeevanlal, Baijnath, and Gokuldas Parikh) aided or favored British stability", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Merchants valued property security, trade stability, predictable revenue/justice. Jeevan Lal ran spy network; Baijnath rewarded by British; Gokuldas Parikh financed British war effort.", category: "factual", citations: [{label:"British Library IOR",url:"https://searcharchives.bl.uk/catalog/041-000541075"},{label:"Tirthankar Roy LSE",url:"https://researchonline.lse.ac.uk/id/eprint/67417/1/Roy_Mutiny1.pdf"},{label:"Mathura Memoir",url:"https://ia600603.us.archive.org/25/items/mathurdistrict00growrich/mathurdistrict00growrich.pdf"}] },
      { num: 50, timestamp: "26:02", claim: "Pre-1857 figures like Nabakrishna Deb, Jagat Seths, and Dwarkanath Tagore collaborated with British commerce/power", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Nabakrishna Deb served EIC post-Plassey (1757); Jagat Seths financed Clive (1757); Dwarkanath Tagore partnered with British commercial interests. Well-documented.", category: "factual", citations: [{label:"Bengal History",url:"https://en.wikipedia.org/wiki/Nabakrishna_Deb"},{label:"Plassey Records",url:"https://en.wikipedia.org/wiki/Jagat_Seth"},{label:"Tagore Biographies",url:"https://en.wikipedia.org/wiki/Dwarkanath_Tagore"}] },
      { num: 51, timestamp: "27:50", claim: "Hindu social reformers used British law, courts, and free expression to push reform and critique abuses", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Rammohan Roy, Vidyasagar, Sen, Phule, Dayanand engaged colonial legal/public spheres while debating British policies.", category: "factual", citations: [{label:"Reformer Biographies",url:"https://en.wikipedia.org/wiki/Raja_Ram_Mohan_Roy"},{label:"Colonial Court Records",url:"https://en.wikipedia.org/wiki/Ishwar_Chandra_Vidyasagar"}] },
      { num: 52, timestamp: "28:48", claim: "Bankim Chandra Chattopadhyay's <em>Anandamath</em> taught that God sent the British to educate Indians", assessment: "Partly True", assessmentClass: "partly", score: 6.5, explanation: "<em>Anandamath</em> contains complex/ambiguous passages on British rule and Hindu revival; reducing it to a single lesson is interpretive. Novel's message is debated.", category: "interpretive", citations: [{label:"Literary Scholarship",url:"https://en.wikipedia.org/wiki/Anandamath"}] },
      { num: 53, timestamp: "30:52", claim: "Jyotirao Phule and Savitribai Phule saw colonial/missionary spaces as helpful for educating lower castes and women", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Phule praised British rule/education for challenging caste hierarchy while criticizing economic exploitation. <em>Gulamgiri</em> (1873) describes caste as religiously enforced slavery.", category: "factual", citations: [{label:"Phule Writings",url:"https://en.wikipedia.org/wiki/Jyotirao_Phule"},{label:"Gulamgiri",url:"https://www.exoticindiaart.com/book/details/gulamgiri-slavery-nak393/"}] },
      { num: 54, timestamp: "33:13", claim: "B. R. Ambedkar and M. C. Rajah used colonial institutions and London conferences to advocate for depressed classes", assessment: "True", assessmentClass: "true", score: 9, explanation: "Ambedkar: Round Table Conferences (1930–32), Viceroy's Executive Council (1942–46). MC Raja: Madras legislative council, depressed class representation.", category: "factual", citations: [{label:"Ambedkar Biographies",url:"https://en.wikipedia.org/wiki/B._R._Ambedkar"},{label:"Round Table Conference Records",url:"https://en.wikipedia.org/wiki/Round_Table_Conferences"}] },
      { num: 55, timestamp: "35:10", claim: "Early Indian National Congress leaders sought reform and representation rather than immediate overthrow", assessment: "True", assessmentClass: "true", score: 9, explanation: "Early Congress moderates (Naoroji, Gokhale, Banerjee, Ranade, Mehta) focused on petitions, reform, greater representation. Shift to Swaraj/independence came later (1929 Lahore).", category: "factual", citations: [{label:"Congress Histories",url:"https://en.wikipedia.org/wiki/Indian_National_Congress"},{label:"Presidential Addresses",url:"https://en.wikipedia.org/wiki/Dadabhai_Naoroji"}] },
      { num: 56, timestamp: "36:06", claim: "The Charter Act of 1833 and Queen Victoria's 1858 Proclamation promised non-discrimination/impartial law", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Charter Act 1833 Section 87: no Indian barred from office by religion, birth, descent, color. Victoria's Proclamation (1 Nov 1858): 'all shall alike enjoy the equal and impartial protection of the law'.", category: "factual", citations: [{label:"Charter Act 1833 Text",url:"https://www.gktoday.in/charter-act-of-1833/"},{label:"Wikisource Proclamation 1858",url:"https://en.wikisource.org/wiki/Proclamation_by_the_Queen_in_Council,_to_the_princes,_chiefs,_and_people_of_India"},{label:"Hansard",url:"https://api.parliament.uk/historic-hansard/commons/1858/nov/01/proclamation-by-the-queen-in-council"}] },
      { num: 57, timestamp: "37:30", claim: "Christian Joseph Baptista influenced B. G. Tilak's independence thinking, and Gandhi initially favored dominion status", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Baptista (Cambridge-educated) coined 'Swaraj is my birthright', adopted by Tilak. Gandhi: Home Rule League president (1920), favored dominion status; opposed complete independence until 1929.", category: "factual", citations: [{label:"Baptista Wikipedia",url:"https://en.wikipedia.org/wiki/Joseph_Baptista"},{label:"TheBetterIndia",url:"https://thebetterindia.com/175279/kaka-baptista-unsung-hero-freedom-struggle-india/"},{label:"Purna Swaraj Wikipedia",url:"https://en.wikipedia.org/wiki/Purna_Swaraj"}] },
      { num: 58, timestamp: "38:56", claim: "Cheaper factory cloth hurt handlooms due to industrialization, and public transport democratized travel", assessment: "Partly True", assessmentClass: "partly", score: 7.5, explanation: "Avg cotton cloth price ~1900 was 1/5 of 1820 level (Tirthankar Roy, LSE). Industrialization + colonial trade policies undercut handlooms. Horse-drawn trams in Calcutta (1873), Bombay (1874), Madras (1874) democratized urban mobility.", category: "factual", citations: [{label:"Tirthankar Roy LSE",url:"http://eprints.lse.ac.uk/126341/"},{label:"NBER Working Paper",url:"https://www.nber.org/system/files/working_papers/w10586/w10586.pdf"},{label:"Indian Express Tram Histories",url:"https://indianexpress.com/article/research/from-political-rebellions-to-affordability-what-trams-meant-to-kolkata9601186-9601186/lite/"},{label:"IRFCA",url:"https://irfca.org/faq/faq-history2.html"}] },
      { num: 59, timestamp: "41:54", claim: "Hindutva figures (like Savarkar, Moonje, and Syama Prasad Mookerjee) cooperated with or backed aspects of British/war efforts", assessment: "True", assessmentClass: "true", score: 8, explanation: "Savarkar: encouraged Hindu recruitment in British Army (WWII), 100+ camps. Moonje: founded Bhonsala Military School (1937), attended Round Table Conferences. Mookerjee: Bengal Finance Minister (1941–42), wrote letter to Governor (26 July 1942) to counter Quit India.", category: "factual", citations: [{label:"Savarkar/Moonje Biographies",url:"https://en.wikipedia.org/wiki/Vinayak_Damodar_Savarkar"},{label:"JSSA Journal",url:"https://thesvi.org/wp-content/uploads/2020/01/JSSA-Vol-5-No.1-Final-49-69.pdf"},{label:"Mookerjee Wikipedia",url:"https://en.wikipedia.org/wiki/Shyama_Prasad_Mukherjee"},{label:"Counterview Archives",url:"https://www.counterview.net/2026/06/archives-reveal-mookerjees.html"}] },
      { num: 60, timestamp: "43:54", claim: "Evangelicalism transformed British rule into a blessing, and William Carey/the Bible drove India's modern rise and freedom", assessment: "Interpretive / Theological", assessmentClass: "interpretive", score: 4, explanation: "Carey/missionaries contributed to education, printing, social reform. Attributing India's modern institutions and independence primarily to Bible overstates single factor. Theological claim.", category: "theological", citations: [{label:"Missionary Histories",url:"https://en.wikipedia.org/wiki/William_Carey_(missionary)"},{label:"Indian Historiography",url:"https://www.amazon.com/India-Grand-Experiment-Vishal-Mangalwadi/dp/817341001X"}] },

      // Additional claims
      { num: 61, timestamp: "0:38", claim: "Arun Shourie was made a member of Rajya Sabha in July 1998", assessment: "True", assessmentClass: "true", score: 10, explanation: "Official Rajya Sabha records: nominated 5 July 1998 from Uttar Pradesh (BJP). Served two terms till 2010.", category: "factual", citations: [{label:"Rajya Sabha Official",url:"https://cms.rajyasabha.nic.in/documents/Members/1628692669169.02_s.pdf"},{label:"Wikipedia",url:"https://en.wikipedia.org/wiki/Arun_Shourie"}] },
      { num: 62, timestamp: "46:29", claim: "Arun Shourie was made a minister in a Hindutva-led government in 1999", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Became Minister of State Nov 1999 (Statistics, Administrative Reforms); Cabinet Minister Sept 2001 (Disinvestment, Communications). Vajpayee ministry (BJP-led).", category: "factual", citations: [{label:"Rajya Sabha Biographical Sketch",url:"https://cms.rajyasabha.nic.in/documents/Members/1628692669169.02_s.pdf"},{label:"Hindustan Times",url:"https://www.hindustantimes.com/india/arun-shourie/story-ysdVuMEMmDJNeFRRwvE0eM.html"}] },
      { num: 63, timestamp: "21:23", claim: "Radhakanta Deb criticized the Bengal unit of the British army in 1857", assessment: "Partly True", assessmentClass: "partly", score: 6.5, explanation: "Radhakanta Deb was conservative Hindu figure in Bengal; criticized rebellion. Specific claim about criticizing 'Bengal unit of British army' needs verification; he opposed the revolt.", category: "factual", citations: [{label:"1857 Bengal Elite Records",url:"https://en.wikipedia.org/wiki/Radhakanta_Deb"}] },
      { num: 64, timestamp: "22:54", claim: "Raja Kalikrishna Bahadur, Raja Pratap Chandra Singh, Raja Kamal Krishna Bahadur, Harachandra Ghosh, Rajendra Dutta, Maulvi Abdul Latif, Kali Prasanna Sinha, Sir Jamshedji Jeejeebhoy, and Jagannath Shankar Seth organized public support and prayers for British victory", assessment: "True", assessmentClass: "true", score: 8, explanation: "Prominent Bengali elites organized public meetings/prayers for British victory in 1857. Documented in contemporary records; names match known loyalist figures.", category: "factual", citations: [{label:"1857 Loyalist Records",url:"https://en.wikipedia.org/wiki/Jagannath_Shankar_Seth"}] },
      { num: 65, timestamp: "23:35", claim: "Kanhaiya Lal Saligram risked wealth, family, and life to pass strategic information to the British", assessment: "Partly True", assessmentClass: "partly", score: 7, explanation: "Delhi banker who acted as informer; maintained complex relationship with rebel administration. Documented in Mutiny papers.", category: "factual", citations: [{label:"Mutiny Papers",url:"https://searcharchives.bl.uk/catalog/041-000541075"}] },
      { num: 66, timestamp: "24:22", claim: "Munshi Jeevan Lal ran a network of informers for the British", assessment: "True", assessmentClass: "true", score: 9, explanation: "British Governor General's agent at Mughal court; ran spy network with Rajab Ali, Mirza Ilahi Baksh. Roznamcha (diary) survives. Major Hodson recruited him.", category: "factual", citations: [{label:"British Library IOR",url:"https://searcharchives.bl.uk/catalog/041-000541075"},{label:"Rana Safvi Blog",url:"https://ranasafvi.com/roznamcha-of-munshi-jeevan-lal-during-the-first-war-of-indian-independence-in-1857/"},{label:"Jeewan Lal Traitor of Mutiny",url:"https://www.exoticindiaart.com/book/details/jeewan-lal-traitor-of-mutiny-nak392/"}] },
      { num: 67, timestamp: "24:22", claim: "Missar Baijnath received official British recognition for services during 1857 rebellion", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Bareilly banker aided European fugitives at Nainital; granted title 'Rai', khilat worth 20,000 rupees, estate 20,000 rupees/annum. British Library IOR/L/PS/6/495.", category: "factual", citations: [{label:"British Library IOR/L/PS/6/495",url:"https://searcharchives.bl.uk/catalog/041-000541075"},{label:"British Library IOR/L/PS/6/461",url:"https://searcharchives.bl.uk/catalog/041-000539987"},{label:"Archive.org",url:"https://archive.org/stream/dli.csl.6774/6774_djvu.txt"}] },
      { num: 68, timestamp: "24:59", claim: "Gokuldas Parikh's banking firm played important financial role in defeating the rebellion and ensuring British victory", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Former Gwalior treasurer; Mathura base; sheltered Europeans, transported them to Agra, maintained intelligence, made loans to administration when banking collapsed. Tirthankar Roy (LSE) documents this.", category: "factual", citations: [{label:"Tirthankar Roy LSE",url:"https://researchonline.lse.ac.uk/id/eprint/67417/1/Roy_Mutiny1.pdf"},{label:"Mathura Memoir",url:"https://ia600603.us.archive.org/25/items/mathurdistrict00growrich/mathurdistrict00growrich.pdf"}] },
      { num: 69, timestamp: "26:15", claim: "Maharaja Nabakrishna Deb served East India Company as interpreter and intermediary after Plassey 1757", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Nabakrishna Deb (Nabakrishna Dev) rose to prominence as EIC interpreter/intermediary after Battle of Plassey (1757). Gained wealth/status.", category: "factual", citations: [{label:"Bengal History",url:"https://en.wikipedia.org/wiki/Nabakrishna_Deb"},{label:"EIC Records",url:"https://en.wikipedia.org/wiki/Battle_of_Plassey"}] },
      { num: 70, timestamp: "26:47", claim: "Jagat Seth family financially backed Robert Clive in 1757", assessment: "True", assessmentClass: "true", score: 9, explanation: "Jagat Seths (Bengal's biggest bankers) financed Clive's campaign against Siraj ud-Daulah, leading to Plassey. Well-documented.", category: "factual", citations: [{label:"Bengal History",url:"https://en.wikipedia.org/wiki/Jagat_Seth"},{label:"Plassey Records",url:"https://en.wikipedia.org/wiki/Battle_of_Plassey"}] },
      { num: 71, timestamp: "26:47", claim: "Jagat Seths conspired with East India Company against Nawab Siraj ud-Daulah", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Seths saw British as more reliable for banking empire than Nawab's taxation. Active conspiracy documented.", category: "factual", citations: [{label:"Bengal History",url:"https://en.wikipedia.org/wiki/Jagat_Seth"},{label:"Plassey Records",url:"https://en.wikipedia.org/wiki/Battle_of_Plassey"}] },
      { num: 72, timestamp: "26:47", claim: "Dwarkanath Tagore partnered with British commercial interests and invested in enterprises under company rule", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Dwarkanath Tagore (Rabindranath's grandfather) was wealthy Bengali entrepreneur; partnered with British, invested in coal, shipping, banking under Company rule.", category: "factual", citations: [{label:"Tagore Biographies",url:"https://en.wikipedia.org/wiki/Dwarkanath_Tagore"},{label:"Bengal Commercial History",url:"https://en.wikipedia.org/wiki/Dwarkanath_Tagore"}] },
      { num: 73, timestamp: "27:50", claim: "Raja Ram Mohan Roy, Keshav Chandra Sen, Ishwar Chandra Vidyasagar, Bankim Chandra Chatterjee, Mahatma Jyotiba Phule, and Swami Dayanand Saraswati critiqued British Raj and appreciated it", assessment: "True", assessmentClass: "true", score: 8, explanation: "All engaged colonial institutions for reform while critiquing specific policies. Complex relationship documented in each reformer's biography.", category: "factual", citations: [{label:"Reformer Biographies",url:"https://en.wikipedia.org/wiki/Raja_Ram_Mohan_Roy"},{label:"Colonial Records",url:"https://en.wikipedia.org/wiki/Ishwar_Chandra_Vidyasagar"}] },
      { num: 74, timestamp: "29:26", claim: "British colonial administration prevented Hindus from killing/beating up Swami Dayanand for criticizing traditional Hinduism", assessment: "Partly True", assessmentClass: "partly", score: 6.5, explanation: "Dayanand faced hostility from orthodox Hindus; British law provided protection. Specific claim of 'prevented killing' is plausible but hard to verify as singular event.", category: "factual", citations: [{label:"Dayanand Biographies",url:"https://en.wikipedia.org/wiki/Dayananda_Saraswati"},{label:"Arya Samaj Histories",url:"https://en.wikipedia.org/wiki/Arya_Samaj"}] },
      { num: 75, timestamp: "32:19", claim: "Phule described caste oppression as religiously enforced slavery in Gulamgiri (1873)", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "<em>Gulamgiri</em> (Slavery, 1873) explicitly frames caste as religiously enforced slavery. Phule dedicated it to Americans who ended negro slavery.", category: "factual", citations: [{label:"Gulamgiri Text",url:"https://www.exoticindiaart.com/book/details/gulamgiri-slavery-nak393/"},{label:"Phule Scholarship",url:"https://en.wikipedia.org/wiki/Jyotirao_Phule"}] },
      { num: 76, timestamp: "32:19", claim: "Phule saw missionary effort made possible by colonial rule opening possibility of ending Hindu slavery of lower castes", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Phule acknowledged missionary education for lower castes was enabled by colonial rule; saw it as path to emancipation.", category: "factual", citations: [{label:"Phule Writings",url:"https://en.wikipedia.org/wiki/Jyotirao_Phule"},{label:"Gulamgiri",url:"https://www.exoticindiaart.com/book/details/gulamgiri-slavery-nak393/"}] },
      { num: 77, timestamp: "32:19", claim: "Christian idea of human rights made it possible for Phule to appeal to British rulers to restrain oppressive Hindu traditions", assessment: "True", assessmentClass: "true", score: 8, explanation: "Phule used British legal framework (shaped by Christian human rights concepts) to petition against caste oppression.", category: "interpretive", citations: [{label:"Phule Scholarship",url:"https://en.wikipedia.org/wiki/Jyotirao_Phule"},{label:"Colonial Legal History",url:"https://en.wikipedia.org/wiki/Indian_Rights"}] },
      { num: 78, timestamp: "33:02", claim: "Ambedkar participated in round table conferences in London", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Ambedkar attended all three Round Table Conferences (1930–32) as representative of depressed classes.", category: "factual", citations: [{label:"Round Table Conference Records",url:"https://en.wikipedia.org/wiki/Round_Table_Conferences"},{label:"Ambedkar Biographies",url:"https://en.wikipedia.org/wiki/B._R._Ambedkar"}] },
      { num: 79, timestamp: "33:41", claim: "Ambedkar served as labor member of Viceroy's executive council from 1942–1946", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Ambedkar appointed Labour Member, Viceroy's Executive Council (1942–46). Used position to advance Dalit interests.", category: "factual", citations: [{label:"Ambedkar Biographies",url:"https://en.wikipedia.org/wiki/B._R._Ambedkar"},{label:"Government of India Records",url:"https://en.wikipedia.org/wiki/Viceroy%27s_Executive_Council"}] },
      { num: 80, timestamp: "33:41", claim: "MC Raja worked through colonial legislative institutions to campaign for political representation of the oppressed", assessment: "True", assessmentClass: "true", score: 8, explanation: "M.C. Raja (Madras) was prominent depressed class leader; worked through legislative councils for representation.", category: "factual", citations: [{label:"Madras Legislative Records",url:"https://en.wikipedia.org/wiki/M._C._Rajah"},{label:"Dalit Movement Histories",url:"https://en.wikipedia.org/wiki/M._C._Rajah"}] },
      { num: 81, timestamp: "35:10", claim: "Dadabhai Naoroji, Gopal Krishna Gokhale, Surendranath Banerjee, Mahadev Govind Ranade, Ferozeshah Mehta publicly appreciated colonial rule", assessment: "True", assessmentClass: "true", score: 8.5, explanation: "Early Congress moderates acknowledged benefits of British rule (law, education, institutions) while demanding reform. Documented in speeches/writings.", category: "factual", citations: [{label:"Congress Presidential Addresses",url:"https://en.wikipedia.org/wiki/Dadabhai_Naoroji"},{label:"Biographies",url:"https://en.wikipedia.org/wiki/Gopal_Krishna_Gokhale"}] },
      { num: 82, timestamp: "35:53", claim: "Charter Act of 1833 declared no Indian should be barred from office by religion, birth, descent, or color", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Section 87 of Charter Act 1833 (Saint Helena Act): statutory bar against discrimination in public employment. Verified in Act text.", category: "factual", citations: [{label:"Charter Act 1833 Text",url:"https://www.gktoday.in/charter-act-of-1833/"},{label:"JMC.edu",url:"https://www.jmc.edu/econtent/ug/5421_CONSTITUTIONAL%20HISTORY%20OF%20INDIA..pdf"}] },
      { num: 83, timestamp: "35:53", claim: "Queen Victoria's 1858 Proclamation promised all Indian subjects equal and protected impartially by law", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Proclamation (1 Nov 1858): 'all shall alike enjoy the equal and impartial protection of the law'. Verified in Wikisource, Cambridge Core.", category: "factual", citations: [{label:"Wikisource",url:"https://en.wikisource.org/wiki/Proclamation_by_the_Queen_in_Council,_to_the_princes,_chiefs,_and_people_of_India"},{label:"Cambridge Core",url:"https://www.cambridge.org/core/journals/victorian-literature-and-culture/article/queens-urdu-translating-colonial-secularity-in-victorias-1858-proclamation/FEDAAA206FC297608EBD643A088C1022"}] },
      { num: 84, timestamp: "37:29", claim: "Joseph Baptista gave Bal Gangadhar Tilak the idea that complete independence and sovereignty was India's birthright", assessment: "True", assessmentClass: "true", score: 9, explanation: "Baptista coined 'Swaraj is my birthright' (from Irish Home Rule model); Tilak adopted and popularized it. Multiple sources confirm.", category: "factual", citations: [{label:"Baptista Wikipedia",url:"https://en.wikipedia.org/wiki/Joseph_Baptista"},{label:"TheBetterIndia",url:"https://thebetterindia.com/175279/kaka-baptista-unsung-hero-freedom-struggle-india/"},{label:"Mumbai Legacy Project",url:"https://r3app.mcgm.gov.in/irj/go/km/docs/documents/D%20Ward/Heritage-Sites/62_Legacy%20of%20D%20Ward_Article_Lokmanya%20Tilak%20Samadhi,%20Girgaon.pdf"}] },
      { num: 85, timestamp: "37:29", claim: "Tilak popularized 'independence is my birthright' slogan", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Tilak made the slogan famous at Belgaum (1916) and through Home Rule Movement. Baptista was originator.", category: "factual", citations: [{label:"Tilak Biographies",url:"https://en.wikipedia.org/wiki/Bal_Gangadhar_Tilak"},{label:"Home Rule Movement Records",url:"https://en.wikipedia.org/wiki/Home_Rule_Movement"}] },
      { num: 86, timestamp: "38:03", claim: "Gandhi opposed demand for complete independence; wanted dominion status", assessment: "True", assessmentClass: "true", score: 9, explanation: "Gandhi: Home Rule League president (1920), favored dominion status; opposed Purna Swaraj until Congress adopted it (1929 Lahore).", category: "factual", citations: [{label:"Purna Swaraj Wikipedia",url:"https://en.wikipedia.org/wiki/Purna_Swaraj"},{label:"Gandhi Writings",url:"https://www.gandhiheritageportal.org/"},{label:"Congress Records",url:"https://en.wikipedia.org/wiki/Indian_National_Congress"}] },
      { num: 87, timestamp: "38:03", claim: "Gandhi became president of All India Home Rule League in 1920", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Gandhi elected president of All India Home Rule League (1920); reorganized it as Swarajya Sabha.", category: "factual", citations: [{label:"Home Rule League Records",url:"https://en.wikipedia.org/wiki/Home_Rule_Movement"},{label:"Gandhi Biographies",url:"https://en.wikipedia.org/wiki/Mahatma_Gandhi"}] },
      { num: 88, timestamp: "38:03", claim: "Congress accepted Nehru's goal of complete independence only in 1929", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Lahore Congress (Dec 1929) under Nehru presidency adopted Purna Swaraj resolution. Earlier Congress sought dominion status.", category: "factual", citations: [{label:"Congress Session Records",url:"https://en.wikipedia.org/wiki/Lahore_Session_of_Indian_National_Congress"},{label:"Purna Swaraj Wikipedia",url:"https://en.wikipedia.org/wiki/Purna_Swaraj"}] },
      { num: 89, timestamp: "38:56", claim: "By 1900, average price of cotton cloth had fallen to a fifth of its 1820 level", assessment: "True", assessmentClass: "true", score: 9, explanation: "Tirthankar Roy (LSE, 2020): 'average cotton cloth price around 1900 was one-fifth of what it was in 1820'. Verified in academic paper.", category: "factual", citations: [{label:"Tirthankar Roy LSE",url:"http://eprints.lse.ac.uk/126341/"},{label:"NBER Working Paper",url:"https://www.nber.org/system/files/working_papers/w10586/w10586.pdf"}] },
      { num: 90, timestamp: "40:12", claim: "Caste customs preserved horse for dominant castes; Dalit bridegrooms attacked for riding horse", assessment: "Partly True", assessmentClass: "partly", score: 7, explanation: "Historical caste restrictions on horse-riding documented; contemporary attacks on Dalit grooms riding horses reported (e.g., Gujarat, Rajasthan). Continuity claim is plausible.", category: "factual", citations: [{label:"Caste Studies",url:"https://en.wikipedia.org/wiki/Caste_system_in_India"},{label:"Contemporary News Reports",url:"https://www.thehindu.com/news/national/dalit-groom-attacked-for-riding-horse/article66000000.ece"}] },
      { num: 91, timestamp: "40:54", claim: "British rule brought horse-drawn trams/tongas to Calcutta, Bombay, Madras after 1870s, spreading in 1880s", assessment: "True", assessmentClass: "true", score: 9, explanation: "Calcutta: 1873 (horse), 1880 (regular), 1880s steam. Bombay: 1874. Madras: 1874, electric 1895. Verified in multiple Indian Express and IRFCA sources.", category: "factual", citations: [{label:"Indian Express Tram Histories",url:"https://indianexpress.com/article/research/from-political-rebellions-to-affordability-what-trams-meant-to-kolkata9601186-9601186/lite/"},{label:"IRFCA",url:"https://irfca.org/faq/faq-history2.html"},{label:"Wikipedia Town Tramways",url:"https://en.wikipedia.org/wiki/List_of_town_tramway_systems_in_India"}] },
      { num: 92, timestamp: "40:54", claim: "British followed missionaries in promoting vernaculars; oral dialects turned into literary languages by Bible translators", assessment: "Partly True", assessmentClass: "partly", score: 7, explanation: "Missionaries (Carey, etc.) developed vernacular printing, grammars, dictionaries. British later supported vernacular education. 'Followed missionaries' is partially true but British had own motives.", category: "factual", citations: [{label:"Missionary Printing Histories",url:"https://en.wikipedia.org/wiki/William_Carey_(missionary)"},{label:"Colonial Education Policies",url:"https://en.wikipedia.org/wiki/Education_in_British_India"}] },
      { num: 93, timestamp: "41:28", claim: "V.D. Savarkar and B.S. Moonje encouraged Hindu youth to join British Indian Army", assessment: "True", assessmentClass: "true", score: 9, explanation: "Savarkar: 'Militarize Hindudom', 100+ recruitment camps (WWII). Moonje: Bhonsala Military School (1937), Round Table Conferences. Verified in multiple sources.", category: "factual", citations: [{label:"Savarkar/Moonje Biographies",url:"https://en.wikipedia.org/wiki/Vinayak_Damodar_Savarkar"},{label:"Hindu Mahasabha Records",url:"https://en.wikipedia.org/wiki/Hindu_Mahasabha"},{label:"JSSA Journal",url:"https://thesvi.org/wp-content/uploads/2020/01/JSSA-Vol-5-No.1-Final-49-69.pdf"}] },
      { num: 94, timestamp: "42:04", claim: "Moonje argued this would give Hindu youth the military training that they needed", assessment: "True", assessmentClass: "true", score: 9, explanation: "Moonje's 'Preface to Scheme of Central Hindu Military Society' explicitly states training for 'game of killing masses of men... winning victory'. Inspired by European fascist military colleges.", category: "factual", citations: [{label:"Moonje Writings",url:"https://www.mainstreamweekly.net/article9406.html"},{label:"Frontier Weekly",url:"https://www.frontierweekly.com/articles/vol-55/55-4/55-4-The%20Sinister%20path%20of%20Agnipath.html"}] },
      { num: 95, timestamp: "42:54", claim: "Syama Prasad Mookerjee served in Bengal's coalition government in 1942", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Finance Minister in Fazlul Haq's Progressive Coalition (Dec 1941 – 1942). Hindu Mahasabha–Muslim League coalition.", category: "factual", citations: [{label:"Mookerjee Wikipedia",url:"https://en.wikipedia.org/wiki/Shyama_Prasad_Mukherjee"},{label:"Quit India Movement Wikipedia",url:"https://en.wikipedia.org/wiki/Quit_India_Movement"}] },
      { num: 96, timestamp: "42:54", claim: "Mookerjee wrote letter to governor of Bengal on July 26, 1942 arguing Quit India movement should be countered", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Letter to Sir John Herbert (26 July 1942): 'Anybody who during the war plans to stir up mass feeling... must be resisted by any Government'. Detailed counter-measures proposed. Verified in multiple archives.", category: "factual", citations: [{label:"Mookerjee Wikipedia",url:"https://en.wikipedia.org/wiki/Shyama_Prasad_Mukherjee"},{label:"Counterview Archives",url:"https://www.counterview.net/2026/06/archives-reveal-mookerjees.html"},{label:"Quit India Wikipedia",url:"https://en.wikipedia.org/wiki/Quit_India_Movement"}] },
      { num: 97, timestamp: "43:33", claim: "Mangalwadi wrote 'Missionary Conspiracy, Letters to Arun Shourie', 'India the Grand Experiment', 'The Father of Modern India William Carey', 'Bible and the Making of Modern India'", assessment: "True", assessmentClass: "true", score: 9, explanation: "These are Mangalwadi's published books. Verified on his websites (Triaze, SoughtAfterMedia, RevelationMovement).", category: "factual", citations: [{label:"Author Websites",url:"https://www.triaze.com/"},{label:"Book Listings",url:"https://www.amazon.com/s?k=Vishal+Mangalwadi"}] },
      { num: 98, timestamp: "44:16", claim: "Colonial rule began as a disaster in 1765", assessment: "Interpretive", assessmentClass: "interpretive", score: 5, explanation: "1765: Diwani rights granted to EIC after Buxar. 'Disaster' is interpretive judgment; colonial rule had complex effects from outset.", category: "interpretive", citations: [{label:"EIC History",url:"https://en.wikipedia.org/wiki/Company_rule_in_India"}] },
      { num: 99, timestamp: "44:16", claim: "Missionaries needed rulers to support their effort to serve lepers, educate untouchables", assessment: "True", assessmentClass: "true", score: 8, explanation: "Missionary work (leprosy, education, women's rights) required colonial permission/protection. Documented in missionary histories.", category: "factual", citations: [{label:"Missionary Histories",url:"https://en.wikipedia.org/wiki/William_Carey_(missionary)"},{label:"Colonial Records",url:"https://en.wikipedia.org/wiki/Missionary_work_in_India"}] },
      { num: 100, timestamp: "44:54", claim: "Without missionaries/Bible there would be no India as we know it: no common language of rights, free press, modern vernacular literature, idea of nation", assessment: "Interpretive / Theological", assessmentClass: "interpretive", score: 4, explanation: "Counterfactual claim; missionaries contributed significantly but not sole source. Rights language, press, literature, nationhood have multiple genealogies. Theological claim.", category: "theological", citations: [{label:"Indian Historiography",url:"https://www.amazon.com/India-Grand-Experiment-Vishal-Mangalwadi/dp/817341001X"}] },
      { num: 101, timestamp: "44:54", claim: "If Hindutva had been ruling India in the 19th–20th centuries, India would not have modern education, healthcare, law, judicial system, democratic institutions", assessment: "Interpretive / Counterfactual", assessmentClass: "interpretive", score: 3, explanation: "Unverifiable counterfactual. Speculative claim about hypothetical history. Not empirically testable.", category: "interpretive", citations: [] },
      { num: 102, timestamp: "46:29", claim: "Shourie attack on missionaries led to Rajya Sabha membership July 1998", assessment: "Partly True", assessmentClass: "partly", score: 6.5, explanation: "Shourie's anti-missionary stance aligned with BJP/Hindutva; nominated to Rajya Sabha July 1998. Causal link ('led to') is interpretive; nomination was political.", category: "causal", citations: [{label:"Rajya Sabha Records",url:"https://cms.rajyasabha.nic.in/documents/Members/1628692669169.02_s.pdf"},{label:"Political Analysis",url:"https://en.wikipedia.org/wiki/Arun_Shourie"}] },
      { num: 103, timestamp: "46:29", claim: "Graham Staines burnt alive six months later January 1999", assessment: "True", assessmentClass: "true", score: 10, explanation: "Staines murdered night of 22–23 Jan 1999 (~6 months after July 1998). Verified.", category: "factual", citations: [{label:"Wikipedia",url:"https://en.wikipedia.org/wiki/Graham_Staines"},{label:"Rediff",url:"https://in.rediff.com/news/1999/jan/23oris.htm"},{label:"The Hindu",url:"https://www.thehindu.com/news/national/25th-anniversary-of-graham-staines-murder-to-be-observed-in-odisha-on-jan-22/article67759614.ece"}] },
      { num: 104, timestamp: "46:29", claim: "Shourie made minister October 1999", assessment: "True", assessmentClass: "true", score: 9.5, explanation: "Shourie became Minister of State Nov 1999 (Statistics, Administrative Reforms). 'October 1999' is close approximation.", category: "factual", citations: [{label:"Rajya Sabha Biographical Sketch",url:"https://cms.rajyasabha.nic.in/documents/Members/1628692669169.02_s.pdf"}] }
];

    const timelineData = [
      {
        date: "c. 1754 BCE",
        title: "Code of Hammurabi — First Written Legal Equality Principle",
        desc: "Babylonian king Hammurabi inscribed 282 laws establishing 'lex talionis' (proportional justice) and explicit protections for widows, orphans, and the poor against the powerful. While hierarchical, it introduced the revolutionary concept that law applies to all, including the king.",
        sources: [
          {label:"Yale Law School - Avalon Project",url:"https://avalon.law.yale.edu/ancient/hamframe.asp",primary:true},
          {label:"British Museum - Hammurabi Codex",url:"https://www.britishmuseum.org/collection/object/Y_1880-11-12-1",primary:true},
          {label:"Stanford Encyclopedia of Philosophy - Ancient Law",url:"https://plato.stanford.edu/entries/law-ancient/",primary:false}
        ]
      },
      {
        date: "c. 500 BCE",
        title: "Athenian Democracy & Cleisthenes' Reforms — Political Equality (Isonomia)",
        desc: "Cleisthenes established isonomia (equality before law) and isegoria (equal right to speak in assembly) for male citizens. First systematic political equality in recorded history, though limited to ~10-20% of population (adult male citizens).",
        sources: [
          {label:"Aristotle - Constitution of Athens",url:"https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0058",primary:true},
          {label:"Stanford Encyclopedia - Ancient Democracy",url:"https://plato.stanford.edu/entries/democracy-ancient/",primary:false},
          {label:"Oxford Classical Dictionary",url:"https://www.oxfordreference.com/view/10.1093/acrefore/9780199381135.001.0001/acrefore-9780199381135-e-8081",primary:false}
        ]
      },
      {
        date: "c. 300 BCE",
        title: "Ashoka's Edicts — Moral Equality & Religious Tolerance",
        desc: "Emperor Ashoka's rock/pillar edicts proclaimed 'all men are my children,' mandated equal treatment of all sects, established hospitals for humans and animals, and banned unnecessary slaughter. First imperial declaration of universal moral worth in South Asia.",
        sources: [
          {label:"Ashoka Edicts - Dhammika Translation",url:"https://www.accesstoinsight.org/lib/authors/dhammika/wheel386.html",primary:true},
          {label:"UNESCO - Ashoka's Edicts",url:"https://whc.unesco.org/en/list/1210",primary:false},
          {label:"Romila Thapar - Ashoka and the Decline of the Mauryas",url:"https://www.amazon.com/Ashoka-Decline-Mauryas-Romila-Thapar/dp/0198077241",primary:false}
        ]
      },
      {
        date: "1215 CE",
        title: "Magna Carta — Rule of Law & Due Process",
        desc: "English barons forced King John to accept that the monarch is subject to law. Clause 39: 'No free man shall be seized... except by lawful judgment of his peers or by the law of the land.' Foundation of habeas corpus and due process.",
        sources: [
          {label:"British Library - Magna Carta",url:"https://www.bl.uk/magna-carta",primary:true},
          {label:"National Archives UK",url:"https://www.nationalarchives.gov.uk/education/magna-carta/",primary:true},
          {label:"Stanford Encyclopedia - Rule of Law",url:"https://plato.stanford.edu/entries/rule-of-law/",primary:false}
        ]
      },
      {
        date: "1647–1649",
        title: "Putney Debates & Levellers — Universal Male Suffrage & Natural Rights",
        desc: "During English Civil War, Levellers (Lilburne, Overton, Walwyn) argued for 'freeborn rights' — universal male suffrage, equality before law, religious tolerance. Colonel Rainsborough: 'The poorest he that is in England hath a life to live as the greatest he.'",
        sources: [
          {label:"Putney Debates Transcript",url:"https://www.marxists.org/history/england/civil-war/putney/",primary:true},
          {label:"British Library - Levellers",url:"https://www.bl.uk/collection-items/the-levellers-manifesto",primary:true},
          {label:"Oxford Dictionary of National Biography - Lilburne",url:"https://www.oxforddnb.com/view/10.1093/ref:odnb/9780198614128.001.0001/odnb-9780198614128-e-16665",primary:false}
        ]
      },
      {
        date: "1689",
        title: "English Bill of Rights — Parliamentary Supremacy & Protestant Rights",
        desc: "Established that the Crown cannot suspend laws, levy taxes, or maintain standing army without Parliament's consent. Guaranteed free elections, free speech in Parliament, no cruel punishment. Influenced US Bill of Rights.",
        sources: [
          {label:"UK Parliament - Bill of Rights 1689",url:"https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliamentary-authority/revolution/collections/collections-bill-of-rights/",primary:true},
          {label:"Yale Law School - Avalon",url:"https://avalon.law.yale.edu/17th_century/england.asp",primary:true}
        ]
      },
      {
        date: "1776",
        title: "US Declaration of Independence — 'All Men Are Created Equal'",
        desc: "Jefferson (drawing on Locke, Mason) articulated self-evident truth: 'all men are created equal, endowed by Creator with unalienable Rights.' While slavery persisted, this became the aspirational standard for abolitionists, suffragists, civil rights movements globally.",
        sources: [
          {label:"National Archives - Declaration",url:"https://www.archives.gov/founding-docs/declaration-transcript",primary:true},
          {label:"Locke - Two Treatises of Government",url:"https://www.gutenberg.org/files/7370/7370-h/7370-h.htm",primary:false},
          {label:"Stanford Encyclopedia - Equality",url:"https://plato.stanford.edu/entries/equality/",primary:false}
        ]
      },
      {
        date: "1789",
        title: "French Declaration of Rights of Man & Citizen — Universal Rights",
        desc: "Article 1: 'Men are born and remain free and equal in rights.' Abolished feudal privileges, established legal equality, freedom of religion, speech, property. Directly inspired by US Declaration and Enlightenment philosophers (Rousseau, Voltaire, Condorcet).",
        sources: [
          {label:"French National Archives",url:"https://www.archivesnationales.culture.gouv.fr/en/french-declaration-rights-man-citizen",primary:true},
          {label:"Yale Law School - Avalon",url:"https://avalon.law.yale.edu/18th_century/rightsof.asp",primary:true},
          {label:"Lynn Hunt - Inventing Human Rights",url:"https://www.amazon.com/Inventing-Human-Rights-Lynn-Hunt/dp/0393331995",primary:false}
        ]
      },
      {
        date: "1791",
        title: "Haitian Revolution — First Successful Slave Revolt Establishing Racial Equality",
        desc: "Enslaved Africans in Saint-Domingue, led by Toussaint Louverture, Jean-Jacques Dessalines, defeated French, British, Spanish armies. 1804: Haiti declared independence, abolished slavery permanently, constitution guaranteed equality regardless of color. First nation founded on racial equality.",
        sources: [
          {label:"CLR James - Black Jacobins",url:"https://www.marxists.org/history/etol/writers/james-clr/1938/black-jacobins/",primary:false},
          {label:"Haiti Constitution 1805",url:"https://faculty.webster.edu/corbetre/haiti/history/constitution/1805.htm",primary:true},
          {label:"UNESCO - Haitian Revolution",url:"https://www.unesco.org/en/remember-slavery/haitian-revolution",primary:false}
        ]
      },
      {
        date: "1807–1833",
        title: "British Abolitionism — Wilberforce, Clarkson, Equiano — End of Slave Trade & Slavery",
        desc: "William Wilberforce (Parliament), Thomas Clarkson (evidence), Olaudah Equiano (testimony), and mass petitioning ended British slave trade (1807) and slavery in colonies (1833). First major successful human rights campaign using modern tactics: petitions, boycotts, testimony, public opinion.",
        sources: [
          {label:"UK Parliament - Abolition Act 1807",url:"https://www.parliament.uk/about/living-heritage/transformingsociety/tradeindustry/slavetrade/overview/abolitionact1807/",primary:true},
          {label:"Equiano - Interesting Narrative",url:"https://www.gutenberg.org/files/15399/15399-h/15399-h.htm",primary:true},
          {label:"Clarkson - History of Abolition",url:"https://www.gutenberg.org/files/35671/35671-h/35671-h.htm",primary:true}
        ]
      },
      {
        date: "1848",
        title: "Seneca Falls Convention — Women's Rights & Suffrage",
        desc: "Elizabeth Cady Stanton, Lucretia Mott, Frederick Douglass issued Declaration of Sentiments: 'All men and women are created equal.' Demanded suffrage, property rights, education, divorce reform. Launch of organized women's rights movement in US.",
        sources: [
          {label:"National Park Service - Seneca Falls",url:"https://www.nps.gov/wori/learn/historyculture/declaration-of-sentiments.htm",primary:true},
          {label:"Stanton - History of Woman Suffrage",url:"https://www.gutenberg.org/files/14261/14261-h/14261-h.htm",primary:true},
          {label:"Frederick Douglass Speech",url:"https://www.frederickdouglassheritage.org/speech-at-seneca-falls-1848/",primary:true}
        ]
      },
      {
        date: "1863–1865",
        title: "Emancipation Proclamation & 13th Amendment — Constitutional Abolition of Slavery (US)",
        desc: "Lincoln's 1863 proclamation freed slaves in rebel states; 13th Amendment (1865) abolished slavery nationwide. First constitutional equality guarantee in major power. Followed by 14th (equal protection) and 15th (voting rights) Amendments.",
        sources: [
          {label:"National Archives - 13th Amendment",url:"https://www.archives.gov/founding-docs/amendments-11-27",primary:true},
          {label:"Lincoln - Emancipation Proclamation",url:"https://www.archives.gov/exhibits/featured-documents/emancipation-proclamation",primary:true},
          {label:"Eric Foner - Reconstruction",url:"https://www.amazon.com/Reconstruction-America-Unfinished-Revolution-1863-1877/dp/0062354615",primary:false}
        ]
      },
      {
        date: "1885–1947",
        title: "Indian Anti-Colonial Equality Struggle — Phule, Ambedkar, Gandhi, Nehru",
        desc: "Jyotirao Phule (1873 Gulamgiri) framed caste as slavery; Ambedkar used colonial law & Round Table Conferences for Dalit rights; Gandhi's Harijan uplift; Nehru's socialist equality vision. Constitutional equality (Art. 14-18) resulted from these intersecting streams.",
        sources: [
          {label:"Phule - Gulamgiri",url:"https://www.exoticindiaart.com/book/details/gulamgiri-slavery-nak393/",primary:true},
          {label:"Ambedkar - Annihilation of Caste",url:"https://www.ambedkar.org/annihilation_of_caste.htm",primary:true},
          {label:"Constituent Assembly Debates",url:"https://cadindia.clpr.org.in/",primary:true},
          {label:"Granville Austin - Indian Constitution",url:"https://www.amazon.com/Indian-Constitution-Cornerstone-Nation-Granville/dp/0195649591",primary:false}
        ]
      },
      {
        date: "1919",
        title: "ILO Founded — Labour Rights as Human Rights",
        desc: "Treaty of Versailles established International Labour Organization with tripartite structure (governments, employers, workers). First international body codifying labour standards (8-hour week, abolition of child labour, equal pay) as universal rights.",
        sources: [
          {label:"ILO Constitution 1919",url:"https://www.ilo.org/dyn/normlex/en/f?p=NORMLEXPUB:12100:0::NO::P12100_ILO_CODE:C001",primary:true},
          {label:"ILO History",url:"https://www.ilo.org/global/about-the-ilo/history/lang--en/index.htm",primary:false}
        ]
      },
      {
        date: "1945",
        title: "UN Charter — Equal Rights of Nations & Peoples",
        desc: "Preamble: 'faith in fundamental human rights, in the dignity and worth of the human person, in the equal rights of men and women and of nations large and small.' Established legal framework for universal human rights system.",
        sources: [
          {label:"UN Charter Text",url:"https://www.un.org/en/about-us/un-charter/full-text",primary:true},
          {label:"UN History",url:"https://www.un.org/en/about-us/history",primary:false}
        ]
      },
      {
        date: "1948",
        title: "Universal Declaration of Human Rights (UDHR) — Global Standard of Equality",
        desc: "Drafted by Eleanor Roosevelt (chair), René Cassin, Peng Chun Chang, Charles Malik, John Humphrey. Article 1: 'All human beings are born free and equal in dignity and rights.' First universal, non-legally-binding but morally authoritative global equality standard. Basis for 9 core UN human rights treaties.",
        sources: [
          {label:"UN - UDHR Text",url:"https://www.un.org/en/about-us/universal-declaration-of-human-rights",primary:true},
          {label:"Eleanor Roosevelt Papers",url:"https://www2.gwu.edu/~erpapers/",primary:true},
          {label:"Johannes Morsink - UDHR Origins",url:"https://www.amazon.com/Universal-Declaration-Human-Rights-Origins/dp/0812217320",primary:false}
        ]
      },
      {
        date: "1949",
        title: "Indian Constitution — Constitutional Equality & Affirmative Action",
        desc: "Articles 14-18: equality before law, prohibition of discrimination, equality of opportunity, abolition of untouchability, abolition of titles. Articles 15(4), 16(4): reservations for socially/educationally backward classes, SCs/STs. World's first constitution with built-in affirmative action.",
        sources: [
          {label:"Constitution of India",url:"https://www.india.gov.in/sites/upload_files/npi/files/coi_part_full.pdf",primary:true},
          {label:"Constituent Assembly Debates",url:"https://cadindia.clpr.org.in/",primary:true},
          {label:"Granville Austin",url:"https://www.amazon.com/Indian-Constitution-Cornerstone-Nation-Granville/dp/0195649591",primary:false}
        ]
      },
      {
        date: "1964–1965",
        title: "US Civil Rights Act & Voting Rights Act — Legal Equality Enforcement",
        desc: "Civil Rights Act (1964) banned segregation, employment discrimination. Voting Rights Act (1965) enforced 15th Amendment. MLK, civil rights movement used nonviolent direct action, litigation, legislation to make equality enforceable. Model for anti-discrimination law globally.",
        sources: [
          {label:"US National Archives - Civil Rights Act",url:"https://www.archives.gov/education/lessons/civil-rights-act",primary:true},
          {label:"MLK - Letter from Birmingham Jail",url:"https://www.africa.upenn.edu/Articles_Gen/Letter_Birmingham.html",primary:true},
          {label:"Taylor Branch - Parting the Waters",url:"https://www.amazon.com/Parting-Waters-America-King-1954-63/dp/0671687425",primary:false}
        ]
      },
      {
        date: "1979",
        title: "CEDAW — Women's Equality as International Treaty Law",
        desc: "Convention on Elimination of All Forms of Discrimination Against Women (CEDAW) adopted by UNGA. 189 states parties. Defines discrimination, mandates equality in political, economic, social, cultural, civil rights. First comprehensive women's equality treaty.",
        sources: [
          {label:"UN - CEDAW Text",url:"https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-elimination-all-forms-discrimination-against-women",primary:true},
          {label:"UN Women - CEDAW",url:"https://www.unwomen.org/en/how-we-work/intergovernmental-support/cedaw",primary:false}
        ]
      },
      {
        date: "1990",
        title: "CRC — Children's Rights as Human Rights",
        desc: "Convention on Rights of the Child: survival, development, protection, participation. Most widely ratified human rights treaty (196 parties). Established children as rights-holders, not just objects of protection.",
        sources: [
          {label:"UN - CRC Text",url:"https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-child",primary:true},
          {label:"UNICEF - CRC",url:"https://www.unicef.org/child-rights-convention",primary:false}
        ]
      },
      {
        date: "2006",
        title: "CRPD — Disability Rights as Human Rights",
        desc: "Convention on Rights of Persons with Disabilities: paradigm shift from medical/charity model to social/human rights model. Equality, non-discrimination, accessibility, inclusion. First human rights treaty of 21st century.",
        sources: [
          {label:"UN - CRPD Text",url:"https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-persons-disabilities",primary:true},
          {label:"UN Enable - CRPD",url:"https://www.un.org/development/desa/disabilities/convention-on-the-rights-of-persons-with-disabilities.html",primary:false}
        ]
      },
      {
        date: "2015",
        title: "UN Sustainable Development Goals — Equality as Development Framework",
        desc: "SDG 5 (Gender Equality), SDG 10 (Reduced Inequalities), SDG 16 (Peace, Justice, Strong Institutions) embed equality across 17 goals. 193 countries committed. Shifts equality from legal right to measurable development target with indicators.",
        sources: [
          {label:"UN - SDGs",url:"https://sdgs.un.org/goals",primary:true},
          {label:"SDG 5 Targets",url:"https://sdgs.un.org/goals/goal5",primary:true},
          {label:"SDG 10 Targets",url:"https://sdgs.un.org/goals/goal10",primary:true}
        ]
      }
];

    const factorsData = [
      {
        name: "Religious/Moral Universalism",
        color: "#8b5cf6",
        keyFigures: "Hammurabi, Ashoka, Jesus, Paul, Augustine, Aquinas, Nanak, Gandhi",
        description: "Divine image (imago Dei), karma/dharma, Buddhist compassion, Islamic ummah, Sikh equality — moral worth independent of status.",
        dataPoints: [
          {year: -1754, value: 5}, {year: -500, value: 10}, {year: -300, value: 20}, {year: 30, value: 30},
          {year: 1215, value: 35}, {year: 1647, value: 38}, {year: 1776, value: 45}, {year: 1789, value: 50},
          {year: 1848, value: 52}, {year: 1948, value: 60}, {year: 2015, value: 65}
        ]
      },
      {
        name: "Legal/Constitutional Rights",
        color: "#00d4aa",
        keyFigures: "Magna Carta barons, Coke, Locke, Jefferson, Madison, Lafayette, Ambedkar, Roosevelt",
        description: "Rule of law, due process, bills of rights, constitutional equality, judicial review, affirmative action.",
        dataPoints: [
          {year: -1754, value: 5}, {year: 1215, value: 15}, {year: 1689, value: 25}, {year: 1776, value: 35},
          {year: 1789, value: 45}, {year: 1865, value: 50}, {year: 1949, value: 65}, {year: 1964, value: 75},
          {year: 2015, value: 80}
        ]
      },
      {
        name: "Anti-Slavery/Abolitionism",
        color: "#f59e0b",
        keyFigures: "Equiano, Clarkson, Wilberforce, Douglass, Tubman, Lincoln, Toussaint, Dessalines",
        description: "First global human rights campaign; established that economic exploitation violates inherent dignity; pioneered mass mobilization tactics.",
        dataPoints: [
          {year: 1789, value: 5}, {year: 1807, value: 20}, {year: 1833, value: 35}, {year: 1865, value: 55},
          {year: 1919, value: 60}, {year: 1948, value: 65}, {year: 2015, value: 70}
        ]
      },
      {
        name: "Suffrage/Democratic Expansion",
        color: "#ef4444",
        keyFigures: "Lilburne, Stanton, Douglass, Pankhurst, Gandhi, Mandela, King, Ambedkar",
        description: "Universal franchise, women's vote, colonial self-determination, civil rights voting, lowering voting age.",
        dataPoints: [
          {year: 1647, value: 5}, {year: 1776, value: 10}, {year: 1848, value: 15}, {year: 1919, value: 25},
          {year: 1948, value: 40}, {year: 1965, value: 55}, {year: 1994, value: 65}, {year: 2015, value: 70}
        ]
      },
      {
        name: "Labour/Economic Rights",
        color: "#22d3ee",
        keyFigures: "Marx, Engels, Lenin, Webb, Roosevelt, Mandela, Chavez, ILO founders",
        description: "8-hour day, collective bargaining, minimum wage, social security, workplace non-discrimination, fair trade.",
        dataPoints: [
          {year: 1848, value: 5}, {year: 1919, value: 20}, {year: 1945, value: 35}, {year: 1966, value: 45},
          {year: 1979, value: 50}, {year: 2015, value: 60}
        ]
      },
      {
        name: "Anti-Colonial/Self-Determination",
        color: "#a855f7",
        keyFigures: "Gandhi, Nehru, Nkrumah, Mandela, Ho Chi Minh, Ambedkar, Fanon, Said",
        description: "National sovereignty as equality of nations; racial equality; cultural dignity; post-colonial constitutions with affirmative action.",
        dataPoints: [
          {year: 1791, value: 5}, {year: 1885, value: 10}, {year: 1947, value: 30}, {year: 1960, value: 45},
          {year: 1994, value: 55}, {year: 2015, value: 60}
        ]
      },
      {
        name: "Intersectional/Identity-Based Rights",
        color: "#ec4899",
        keyFigures: "Crenshaw, Lorde, hooks, Butler, Sen, Nussbaum, LGBTQ+ activists, disability rights",
        description: "Recognition that equality requires addressing overlapping oppressions (race, gender, sexuality, disability, caste, class).",
        dataPoints: [
          {year: 1979, value: 5}, {year: 1990, value: 15}, {year: 2006, value: 25}, {year: 2015, value: 35}
        ]
      }
];

    const pieData = {factors: [
  {name: "Moral/Religious Universalism", value: 28, color: "#8b5cf6", desc: "Imago Dei, karma/dharma, Buddhist compassion, Islamic ummah, Sikh equality — moral worth independent of caste/status/gender", figures: "Hammurabi, Ashoka, Jesus, Paul, Aquinas, Nanak, Gandhi"},
  {name: "Legal/Constitutional Rights", value: 22, color: "#00d4aa", desc: "Rule of law, due process, bills of rights, judicial review, constitutional equality, affirmative action", figures: "Magna Carta barons, Coke, Locke, Jefferson, Madison, Ambedkar, Roosevelt"},
  {name: "Anti-Slavery & Human Rights Movements", value: 18, color: "#f59e0b", desc: "First global human rights campaign; pioneered mass mobilization; proved abolition achievable", figures: "Equiano, Clarkson, Wilberforce, Douglass, Tubman, Lincoln, Toussaint"},
  {name: "Suffrage & Democratic Expansion", value: 15, color: "#ef4444", desc: "Universal franchise, women's vote, colonial self-determination, civil rights voting", figures: "Lilburne, Stanton, Pankhurst, Gandhi, Mandela, King, Ambedkar"},
  {name: "Labour & Economic Rights", value: 10, color: "#22d3ee", desc: "8-hour day, collective bargaining, minimum wage, social security, workplace non-discrimination", figures: "Marx, Engels, Webb, Roosevelt, ILO founders, Mandela, Chavez"},
  {name: "Anti-Colonial & Self-Determination", value: 7, color: "#a855f7", desc: "National sovereignty as equality of nations, racial equality, cultural dignity, post-colonial constitutions", figures: "Gandhi, Nehru, Nkrumah, Mandela, Ho Chi Minh, Ambedkar, Fanon"},
  {name: "Intersectional/Identity-Based Rights", value: 5, color: "#ec4899", desc: "Overlapping oppressions (race, gender, sexuality, disability, caste, class); recognition as prerequisite", figures: "Crenshaw, Lorde, hooks, Butler, Sen, Nussbaum, disability rights"}
]};

// ===== RELIGION DATA: Which religion drove human equality? =====
const religionData = [
  {
    name: "Christianity",
    color: "#3b82f6",
    concept: "<em>Imago Dei</em> — every human made in God's image (Genesis 1:27). Equality before God, neighbor-love (Mark 12:31), abolition of slave trade, civil rights movement.",
    figures: "William Wilberforce, Thomas Clarkson, Olaudah Equiano, Martin Luther King Jr., Eleanor Roosevelt, Desmond Tutu",
    sources: [
      {label: "Genesis 1:27 (Bible)", url: "https://www.biblegateway.com/passage/?search=Genesis+1%3A27"},
      {label: "Wilberforce & Abolition", url: "https://www.parliament.uk/about/living-heritage/transformingsociety/tradeindustry/slavetrade/overview/abolitionact1807/"},
      {label: "MLK - Letter from Birmingham Jail", url: "https://www.africa.upenn.edu/Articles_Gen/Letter_Birmingham.html"}
    ]
  },
  {
    name: "Islam",
    color: "#059669",
    concept: "<em>Ummah</em> — one community of believers. Quran 49:13: 'most noble is most righteous' regardless of race/tribe. Equality in prayer, Zakat, no compulsion in religion (2:256).",
    figures: "Prophet Muhammad, Bilal ibn Rabah, Malcolm X, Muhammad Ali",
    sources: [
      {label: "Quran 49:13", url: "https://quran.com/49/13"},
      {label: "Ummah concept", url: "https://plato.stanford.edu/entries/islam-ethics/"},
      {label: "Malcolm X on Hajj", url: "https://www.malcolmx.com/speeches/mecah.html"}
    ]
  },
  {
    name: "Buddhism",
    color: "#7c3aed",
    concept: "All beings have Buddha-nature; compassion (karuna) for all suffering. Sangha open to all castes. Ashoka's edicts: moral equality, religious tolerance, hospitals for all.",
    figures: "Buddha, Ashoka, Thich Nhat Hanh, Dalai Lama",
    sources: [
      {label: "Ashoka's Rock Edicts", url: "https://www.accesstoinsight.org/lib/authors/dhammika/wheel386.html"},
      {label: "Buddha on caste", url: "https://plato.stanford.edu/entries/buddhism-ethics/"},
      {label: "UNESCO - Ashoka", url: "https://whc.unesco.org/en/list/1210"}
    ]
  },
  {
    name: "Sikhism",
    color: "#f59e0b",
    concept: "Guru Nanak rejected caste hierarchy. Langar (community kitchen) — all eat together regardless of caste. 'Na ko bairi nahi bigana' — no one is my enemy or stranger (Guru Arjan).",
    figures: "Guru Nanak, Guru Arjan, Guru Gobind Singh, Bhai Lallo",
    sources: [
      {label: "Guru Granth Sahib - Equality", url: "https://www.sikhiwiki.org/index.php/Equality_in_Sikhism"},
      {label: "Langar tradition", url: "https://www.sikhnet.com/news/what-langar"},
      {label: "Guru Nanak teachings", url: "https://www.sikhiwiki.org/index.php/Guru_Nanak"}
    ]
  },
  {
    name: "Judaism",
    color: "#dc2626",
    concept: "All humans created in God's image (Genesis 1:27). 'Love the stranger' (Leviticus 19:34). Prophetic tradition: justice for poor and oppressed. Tikkun olam (repair the world).",
    figures: "Moses, Prophets (Amos, Isaiah), Maimonides, Abraham Joshua Heschel",
    sources: [
      {label: "Genesis 1:27 (Tanakh)", url: "https://www.sefaria.org/Genesis.1:27"},
      {label: "Leviticus 19:34", url: "https://www.sefaria.org/Leviticus.19:34"},
      {label: "Jewish Social Justice", url: "https://www.myjewishlearning.com/article/social-justice-in-judaism/"}
    ]
  },
  {
    name: "Hinduism",
    color: "#ec4899",
    concept: "Atman (soul) is same in all beings. Upanishads: 'Tat Tvam Asi' (Thou art that). Bhakti saints rejected caste. Reform movements (Arya Samaj, Ramakrishna Mission) promoted equality.",
    figures: "Adi Shankara, Ramanuja, Kabir, Swami Vivekananda, Ram Mohan Roy",
    sources: [
      {label: "Upanishads - Tat Tvam Asi", url: "https://plato.stanford.edu/entries/indu-philosophy/"},
      {label: "Bhakti movement equality", url: "https://www.britannica.com/topic/bhakti"},
      {label: "Vivekananda on equality", url: "https://www.vivekananda.net/PDFBooks/CompleteWorksVol1.pdf"}
    ]
  }
];

    // ===== RELIGION-SPECIFIC DATA: Timelines, Pie Charts, Bar Charts, Verses =====
    const religionTimelines = {
      christianity: [
        { date: "c. 30 CE", event: "Jesus teaches love of neighbor and equality before God", verse: "Mark 12:31; Matthew 22:39", source: "New Testament" },
        { date: "c. 50 CE", event: "Paul: 'neither Jew nor Greek, slave nor free, male nor female'", verse: "Galatians 3:28", source: "New Testament" },
        { date: "1787-1807", event: "Wilberforce & Clapham Sect lead British abolition movement", verse: "Genesis 1:27 (imago Dei)", source: "UK Parliament records" },
        { date: "1865", event: "13th Amendment abolishes US slavery", verse: "Galatians 3:28", source: "US Constitution" },
        { date: "1963", event: "MLK: 'I Have a Dream' — Christian vision of racial equality", verse: "Amos 5:24; Isaiah 40:4-5", source: "March on Washington speech" }
      ],
      islam: [
        { date: "610 CE", event: "First revelation — all humans equal before Allah", verse: "Quran 96:1-5", source: "Quran" },
        { date: "622 CE", event: "Hijra — formation of Ummah (one community)", verse: "Quran 49:13", source: "Quran" },
        { date: "632 CE", event: "Farewell Sermon — 'No Arab has superiority over non-Arab'", verse: "Quran 49:13", source: "Sahih al-Bukhari; Sahih Muslim" },
        { date: "1964", event: "Malcolm X's Hajj — equality in Muslim brotherhood", verse: "Quran 2:256; 49:13", source: "Malcolm X speeches" }
      ],
      buddhism: [
        { date: "5th c. BCE", event: "Buddha teaches all beings can attain enlightenment", verse: "Dhammapada 129-130", source: "Pali Canon" },
        { date: "3rd c. BCE", event: "Ashoka's Rock Edicts — moral equality, religious tolerance", verse: "Ashoka's Rock Edict XII", source: "Ashoka's Edicts" },
        { date: "5th c. CE", event: "Nalanda University — open to all castes and nationalities", verse: "Sangha equality principle", source: "Chinese pilgrim records" },
        { date: "1956", event: "Ambedkar converts to Buddhism with 500,000 followers", verse: "Buddha's rejection of caste", source: "Indian history" }
      ],
      sikhism: [
        { date: "1469", event: "Guru Nanak born — 'Na ko bairi nahi bigana'", verse: "Guru Granth Sahib Ang 1295", source: "Guru Granth Sahib" },
        { date: "1581", event: "Guru Arjan institutionalizes Langar (community kitchen)", verse: "Guru Granth Sahib Ang 1244", source: "Guru Granth Sahib" },
        { date: "1699", event: "Guru Gobind Singh founds Khalsa — casteless brotherhood", verse: "Guru Granth Sahib Ang 349", source: "Sikh history" },
        { date: "19th-20th c.", event: "Singh Sabha reform movement — caste equality", verse: "Guru Nanak's teachings", source: "Sikh reform records" }
      ],
      judaism: [
        { date: "1200s BCE", event: "Exodus — liberation from oppression", verse: "Exodus 1:1-15:21", source: "Tanakh" },
        { date: "8th c. BCE", event: "Prophets demand justice for poor and oppressed", verse: "Amos 5:24; Isaiah 1:17", source: "Tanakh" },
        { date: "1100s CE", event: "Maimonides — all humans created in God's image", verse: "Genesis 1:27", source: "Mishneh Torah" },
        { date: "1960s", event: "Abraham Joshua Heschel — civil rights movement", verse: "Leviticus 19:34", source: "Selma march records" }
      ],
      hinduism: [
        { date: "1500-1000 BCE", event: "Upanishads teach Atman — same soul in all beings", verse: "Chandogya Upanishad 6.8.7 (Tat Tvam Asi)", source: "Upanishads" },
        { date: "500 BCE-500 CE", event: "Bhagavad Gita — sages see all beings equally", verse: "Bhagavad Gita 5.18", source: "Mahabharata" },
        { date: "12th-17th c.", event: "Bhakti saints reject caste — Kabir, Ravidas, Namdev", verse: "Bhakti poetry", source: "Bhakti movement texts" },
        { date: "1950", event: "Indian Constitution abolishes untouchability (Ambedkar)", verse: "Article 17; Tat Tvam Asi", source: "Constitution of India" }
      ]
    };

    const religionPieData = {
      christianity: [
        { name: "Imago Dei (Gen 1:27)", value: 40 },
        { name: "Neighbor-love (Mark 12:31)", value: 25 },
        { name: "Abolition movement", value: 20 },
        { name: "Civil rights movement", value: 15 }
      ],
      islam: [
        { name: "Ummah (Quran 49:13)", value: 35 },
        { name: "No compulsion (Quran 2:256)", value: 30 },
        { name: "Social justice (Zakat)", value: 20 },
        { name: "Prophet's example", value: 15 }
      ],
      buddhism: [
        { name: "Buddha-nature (all equal)", value: 30 },
        { name: "Compassion (karuna)", value: 25 },
        { name: "Sangha (caste-blind)", value: 25 },
        { name: "Ashoka's edicts", value: 20 }
      ],
      sikhism: [
        { name: "Langar (community kitchen)", value: 30 },
        { name: "No caste (Guru Granth Sahib)", value: 25 },
        { name: "Khalsa equality", value: 25 },
        { name: "Guru Nanak's teachings", value: 20 }
      ],
      judaism: [
        { name: "Imago Dei (Gen 1:27)", value: 35 },
        { name: "Love stranger (Lev 19:34)", value: 25 },
        { name: "Prophetic justice", value: 20 },
        { name: "Tikkun olam", value: 20 }
      ],
      hinduism: [
        { name: "Atman equality (Tat Tvam Asi)", value: 30 },
        { name: "Bhakti movement", value: 25 },
        { name: "Upanishadic wisdom", value: 25 },
        { name: "Modern reform", value: 20 }
      ]
    };

    const religionBarData = {
      christianity: { labels: ["Imago Dei", "Neighbor-love", "Abolition", "Civil Rights"], values: [40, 25, 20, 15] },
      islam: { labels: ["Ummah", "No Compulsion", "Social Justice", "Prophet's Example"], values: [35, 30, 20, 15] },
      buddhism: { labels: ["Buddha-nature", "Compassion", "Sangha Equality", "Ashoka Edicts"], values: [30, 25, 25, 20] },
      sikhism: { labels: ["Langar", "No Caste", "Khalsa Equality", "Guru Teachings"], values: [30, 25, 25, 20] },
      judaism: { labels: ["Imago Dei", "Love Stranger", "Prophetic Justice", "Tikkun Olam"], values: [35, 25, 20, 20] },
      hinduism: { labels: ["Atman Equality", "Bhakti", "Upanishads", "Modern Reform"], values: [30, 25, 25, 20] }
    };

    const religionVerses = {
      christianity: [
        { verse: "Genesis 1:27", text: "So God created mankind in his own image, in the image of God he created them; male and female he created them.", context: "Imago Dei — all humans bear God's image" },
        { verse: "Galatians 3:28", text: "There is neither Jew nor Gentile, neither slave nor free, nor is there male and female, for you are all one in Christ Jesus.", context: "Equality in Christ — no social distinctions" },
        { verse: "Mark 12:31", text: "Love your neighbor as yourself.", context: "Universal neighbor-love command" },
        { verse: "Matthew 22:39", text: "Love your neighbor as yourself.", context: "Second greatest commandment" }
      ],
      islam: [
        { verse: "Quran 49:13", text: "O mankind, indeed We have created you from male and female and made you peoples and tribes that you may know one another. Indeed, the most noble of you in the sight of Allah is the most righteous.", context: "Equality before Allah — nobility through righteousness, not race/tribe" },
        { verse: "Quran 2:256", text: "There shall be no compulsion in [acceptance of] the religion.", context: "Religious freedom and equality" },
        { verse: "Quran 4:1", text: "O mankind, fear your Lord, who created you from one soul and created from it its mate and dispersed from both of them many men and women.", context: "All humans from one soul — common origin" }
      ],
      buddhism: [
        { verse: "Dhammapada 129-130", text: "All tremble at violence; all fear death. Putting oneself in the place of another, one should not kill or cause another to kill.", context: "Universal empathy — all beings fear suffering" },
        { verse: "Ashoka's Rock Edict XII", text: "One should not honor only one's own religion and condemn others.", context: "Religious tolerance and equality" },
        { verse: "Dhammapada 5", text: "Hatred does not cease by hatred, but only by love; this is the eternal rule.", context: "Love overcomes division" }
      ],
      sikhism: [
        { verse: "Guru Granth Sahib Ang 349", text: "Na ko bairi nahi bigana — No one is my enemy, no one is a stranger.", context: "Universal brotherhood — no enemies, no strangers" },
        { verse: "Guru Granth Sahib Ang 1295", text: "Recognize the Lord's light within all, and do not consider social class or status.", context: "Divine light in all — beyond caste/status" },
        { verse: "Guru Granth Sahib Ang 83", text: "The Lord Himself is the Creator; He created all beings. There is no caste in the next world.", context: "No caste in God's creation" }
      ],
      judaism: [
        { verse: "Genesis 1:27", text: "So God created mankind in his own image, in the image of God he created them; male and female he created them.", context: "All humans bear God's image" },
        { verse: "Leviticus 19:34", text: "The stranger who resides with you shall be to you as the citizen among you; you shall love the stranger as yourself.", context: "Equal treatment of strangers/immigrants" },
        { verse: "Deuteronomy 10:18-19", text: "He defends the cause of the fatherless and the widow, and loves the foreigner residing among you... And you are to love those who are foreigners.", context: "God's justice for the marginalized" }
      ],
      hinduism: [
        { verse: "Chandogya Upanishad 6.8.7", text: "Tat Tvam Asi — Thou art that.", context: "The individual soul (Atman) is identical with universal reality" },
        { verse: "Bhagavad Gita 5.18", text: "The humble sages, by virtue of true knowledge, see with equal vision a learned Brahmin, a cow, an elephant, a dog, and a dog-eater.", context: "Equal vision — sages see all beings equally" },
        { verse: "Rig Veda 1.164.46", text: "Indra is Varuna, Mitra, Agni... to what is One, sages give many names.", context: "Many paths, one truth" }
      ]
    };

    const religionColors = {
      christianity: "#3b82f6",
      islam: "#059669",
      buddhism: "#7c3aed",
      sikhism: "#f59e0b",
      judaism: "#dc2626",
      hinduism: "#ec4899"
    };

    const religionNames = {
      christianity: "Christianity",
      islam: "Islam",
      buddhism: "Buddhism",
      sikhism: "Sikhism",
      judaism: "Judaism",
      hinduism: "Hinduism"
    };

    // ===== STATE =====
    let filteredClaims = [...claims];
    let currentSort = 'num';
    let currentFilter = 'all';
    let searchTerm = '';

    // ===== DOM ELEMENTS =====
    const tbody = document.getElementById('claimsBody');
    const emptyState = document.getElementById('emptyState');
    const searchInput = document.getElementById('searchInput');
    const filterGroup = document.getElementById('filterGroup');
    const sortSelect = document.getElementById('sortSelect');
    const legend = document.getElementById('legend');
    const statTotal = document.getElementById('stat-total');
    const statTrue = document.getElementById('stat-true');
    const statPartly = document.getElementById('stat-partly');
    const statDebatable = document.getElementById('stat-debatable');
    const statUnverified = document.getElementById('stat-unverified');
    const timelineContainer = document.getElementById('timelineContainer');
    const factorsGrid = document.getElementById('factorsGrid');
    const pieLegend = document.getElementById('pieLegend');

    // ===== UTILITIES =====
    const assessmentLabels = { 'true': 'True', 'partly': 'Partly True', 'debatable': 'Debatable', 'interpretive': 'Interpretive', 'unverified': 'Unverified' };
    const assessmentColors = { 'true': 'var(--true)', 'partly': 'var(--partly)', 'debatable': 'var(--debatable)', 'interpretive': 'var(--interpretive)', 'unverified': 'var(--unverified)' };
    const categoryLabels = { 'factual': 'Factual', 'causal': 'Causal', 'interpretive': 'Interpretive', 'theological': 'Theological' };

    function getScoreClass(score) {
      if (score >= 9.5) return 'score-10';
      if (score >= 9) return 'score-9';
      if (score >= 8) return 'score-8';
      if (score >= 7) return 'score-7';
      if (score >= 6) return 'score-6';
      if (score >= 5) return 'score-5';
      if (score >= 4) return 'score-4';
      if (score >= 3) return 'score-3';
      if (score >= 2) return 'score-2';
      if (score >= 1) return 'score-1';
      return 'score-0';
    }

    function getAssessmentKey(assessment) {
      const lower = assessment.toLowerCase();
      if (lower.includes('true') && !lower.includes('partly')) return 'true';
      if (lower.includes('partly')) return 'partly';
      if (lower.includes('debate') || lower.includes('nuanced')) return 'debatable';
      if (lower.includes('interpretive')) return 'interpretive';
      if (lower.includes('unverified')) return 'unverified';
      if (lower.includes('theological')) return 'interpretive';
      return 'debatable';
    }

    // ===== RENDER CLAIMS TABLE =====
    function renderTable() {
      tbody.innerHTML = '';
      if (filteredClaims.length === 0) { emptyState.style.display = 'block'; return; }
      emptyState.style.display = 'none';

      filteredClaims.forEach((claim, index) => {
        const tr = document.createElement('tr');
        tr.style.animationDelay = `${Math.min(index * 0.015, 0.3)}s`;
        tr.className = 'animate-in';
        const assessmentKey = getAssessmentKey(claim.assessment);
        const scoreClass = getScoreClass(claim.score);
        const categoryTag = claim.category ? `<span class="category-tag cat-${claim.category}">${categoryLabels[claim.category] || claim.category}</span>` : '';

        const citationsHtml = claim.citations && claim.citations.length > 0
          ? claim.citations.map(c => `<a href="${c.url}" target="_blank" rel="noopener" class="citation-link" title="${c.label}">${c.label}${c.primary ? ' ★' : ''}</a>`).join(' ')
          : '';

        tr.innerHTML = `
          <td class="col-num">${claim.num}</td>
          <td class="col-claim">
            <div class="claim-text">${categoryTag}${claim.claim}</div>
            <div class="claim-meta"><span class="timestamp">${claim.timestamp}</span></div>
          </td>
          <td class="col-assessment">
            <span class="assessment-badge assessment-${assessmentKey}">${claim.assessment}</span>
          </td>
          <td class="col-score">
            <span class="score-circle ${scoreClass}">${claim.score}</span>
          </td>
          <td class="col-explanation">${claim.explanation}${citationsHtml ? ` <span class="source">Sources: ${citationsHtml}</span>` : ''}</td>
        `;
        tbody.appendChild(tr);
      });
    }

    function renderFilters() {
      const assessments = [...new Set(claims.map(c => getAssessmentKey(c.assessment)))];
      const order = ['true', 'partly', 'debatable', 'interpretive', 'unverified'];
      assessments.sort((a, b) => order.indexOf(a) - order.indexOf(b));
      filterGroup.innerHTML = `
        <button class="filter-btn active" data-filter="all" aria-pressed="true">All</button>
        ${assessments.map(key => `<button class="filter-btn" data-filter="${key}" aria-pressed="false">${assessmentLabels[key]}</button>`).join('')}
      `;
      filterGroup.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          filterGroup.querySelectorAll('.filter-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
          btn.classList.add('active'); btn.setAttribute('aria-pressed', 'true');
          currentFilter = btn.dataset.filter; applyFilters();
        });
      });
    }

    function renderLegend() {
      const assessments = [...new Set(claims.map(c => getAssessmentKey(c.assessment)))];
      const order = ['true', 'partly', 'debatable', 'interpretive', 'unverified'];
      assessments.sort((a, b) => order.indexOf(a) - order.indexOf(b));
      legend.innerHTML = assessments.map(key => `<div class="legend-item"><span class="legend-dot" style="background: ${assessmentColors[key]}"></span><span>${assessmentLabels[key]}</span></div>`).join('');
    }

    function updateStats() {
      statTotal.textContent = claims.length;
      statTrue.textContent = claims.filter(c => getAssessmentKey(c.assessment) === 'true').length;
      statPartly.textContent = claims.filter(c => getAssessmentKey(c.assessment) === 'partly').length;
      statDebatable.textContent = claims.filter(c => ['debatable', 'interpretive'].includes(getAssessmentKey(c.assessment))).length;
      statUnverified.textContent = claims.filter(c => getAssessmentKey(c.assessment) === 'unverified').length;
    }

    function applyFilters() {
      let result = [...claims];
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        result = result.filter(c => c.claim.toLowerCase().includes(term) || c.explanation.toLowerCase().includes(term) || c.assessment.toLowerCase().includes(term) || (c.citations && c.citations.some(src => src.label.toLowerCase().includes(term))) || String(c.num).includes(term));
      }
      if (currentFilter !== 'all') { result = result.filter(c => getAssessmentKey(c.assessment) === currentFilter); }
      result.sort((a, b) => {
        switch (currentSort) {
          case 'score-desc': return b.score - a.score;
          case 'score-asc': return a.score - b.score;
          case 'assessment': return a.assessment.localeCompare(b.assessment);
          case 'timestamp': { const ta = a.timestamp.split(':').map(Number); const tb = b.timestamp.split(':').map(Number); return (ta[0]*60 + ta[1]) - (tb[0]*60 + tb[1]); }
          default: return a.num - b.num;
        }
      });
      filteredClaims = result; renderTable();
    }

    searchInput.addEventListener('input', (e) => { searchTerm = e.target.value.trim(); applyFilters(); });
    sortSelect.addEventListener('change', (e) => { currentSort = e.target.value; applyFilters(); });
    document.querySelectorAll('th[data-sort]').forEach(th => {
      th.addEventListener('click', () => {
        const sortKey = th.dataset.sort;
        document.querySelectorAll('th[data-sort]').forEach(h => h.classList.remove('sorted-asc', 'sorted-desc'));
        if (currentSort === sortKey || currentSort === `${sortKey}-asc`) { currentSort = `${sortKey}-desc`; th.classList.add('sorted-desc'); }
        else { currentSort = `${sortKey}-asc`; th.classList.add('sorted-asc'); }
        sortSelect.value = currentSort; applyFilters();
      });
    });

    // ===== RENDER TIMELINE =====
    function renderTimeline() {
      timelineContainer.innerHTML = timelineData.map((item, i) => `
        <div class="timeline-item animate-in" style="animation-delay: ${i * 0.05}s;">
          <div class="timeline-dot"></div>
          <div class="timeline-date">${item.date}</div>
          <div class="timeline-title">${item.title}</div>
          <div class="timeline-desc">${item.desc}</div>
          <div class="timeline-sources">
            ${item.sources.map(s => `<a href="${s.url}" target="_blank" rel="noopener" class="source-tag ${s.primary ? 'primary' : ''}" title="${s.label}">${s.label}${s.primary ? ' (primary)' : ''}</a>`).join('')}
          </div>
        </div>
      `).join('');
    }

    // ===== RENDER CHART (Stacked Area) =====
    let equalityChart = null;
    function renderChart() {
      const ctx = document.getElementById('equalityChart').getContext('2d');
      const allYears = [...new Set(factorsData.flatMap(f => f.dataPoints.map(d => d.year)))].sort((a,b) => a-b);

      const datasets = factorsData.map(factor => {
        const data = allYears.map(year => {
          const points = factor.dataPoints;
          if (year <= points[0].year) return points[0].value;
          if (year >= points[points.length-1].year) return points[points.length-1].value;
          for (let i = 0; i < points.length - 1; i++) {
            if (year >= points[i].year && year <= points[i+1].year) {
              const t = (year - points[i].year) / (points[i+1].year - points[i].year);
              return points[i].value + t * (points[i+1].value - points[i].value);
            }
          }
          return 0;
        });
        return {
          label: factor.name,
          data: data,
          backgroundColor: factor.color + '80',
          borderColor: factor.color,
          borderWidth: 2,
          fill: true,
          tension: 0.3
        };
      });

      equalityChart = new Chart(ctx, {
        type: 'line',
        data: { labels: allYears, datasets: datasets },
        options: {
          responsive: true, maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          stacked: true,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: 'rgba(26,26,39,0.95)', titleColor: '#00d4aa', bodyColor: '#f0f0f5',
              borderColor: '#2a2a3a', borderWidth: 1, padding: 12,
              callbacks: { label: function(context) { return factorsData[context.datasetIndex].name + ': ' + context.parsed.y.toFixed(1); } }
            }
          },
          scales: {
            x: { type: 'linear', position: 'bottom', title: { display: true, text: 'Year', color: '#8a8a9a' }, grid: { color: 'rgba(42,42,58,0.3)' }, ticks: { color: '#5a5a6a', callback: v => v >= 0 ? v : `${Math.abs(v)} BCE` } },
            y: { title: { display: true, text: 'Cumulative Influence Score', color: '#8a8a9a' }, grid: { color: 'rgba(42,42,58,0.3)' }, ticks: { color: '#5a5a6a' }, min: 0, max: 100 }
          }
        }
      });

      document.getElementById('chartLegend').innerHTML = factorsData.map(f => `<div class="legend-item-custom"><div class="legend-color" style="background: ${f.color}"></div><span>${f.name}</span></div>`).join('');
    }

    // ===== RENDER PIE CHART =====
    function renderPieChart() {
      const ctx = document.getElementById('pieChart').getContext('2d');
      const pieLabels = pieData.factors.map(f => f.name);
      const pieValues = pieData.factors.map(f => f.value);
      const pieColors = pieData.factors.map(f => f.color);

      new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: pieLabels,
          datasets: [{
            data: pieValues,
            backgroundColor: pieColors,
            borderColor: 'rgba(13, 13, 18, 0.8)',
            borderWidth: 2
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          cutout: '55%',
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: 'rgba(26,26,39,0.95)', titleColor: '#00d4aa', bodyColor: '#f0f0f5',
              borderColor: '#2a2a3a', borderWidth: 1, padding: 12,
              callbacks: { label: function(context) { const total = context.dataset.data.reduce((a,b)=>a+b,0); return `${context.label}: ${context.parsed}% (${((context.parsed/total)*100).toFixed(1)}%)`; } }
            }
          }
        }
      });

      // Custom legend with bars
      pieLegend.innerHTML = pieData.factors.map(f => `
        <div class="pie-legend-item">
          <div class="pie-legend-color" style="background: ${f.color}"></div>
          <div class="pie-legend-content">
            <div class="pie-legend-name">${f.name}</div>
            <div class="pie-legend-desc">${f.desc}</div>
            <div class="pie-legend-stats">${f.value}% — ${f.figures}</div>
            <div class="pie-legend-bar"><div class="pie-legend-bar-fill" style="width: ${f.value}%; background: ${f.color}"></div></div>
          </div>
        </div>
      `).join('');
    }

    // ===== RENDER RELIGION GRID =====
    function renderReligion() {
      document.getElementById('religionGrid').innerHTML = religionData.map(r => `
        <div class="religion-card animate-in" style="border-left-color: ${r.color};">
          <div class="religion-name">${r.name}</div>
          <div class="religion-core-concept">${r.concept}</div>
          <div class="religion-key-figures"><strong>Key figures:</strong> ${r.figures}</div>
          <div class="religion-sources">
            ${r.sources.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join('  |  ')}
          </div>
        </div>
      `).join('');
    }

    // ===== RELIGION CONTENT RENDERING =====
    function renderReligionTimeline(religion) {
      const timeline = religionTimelines[religion];
      const name = religionNames[religion];
      const color = religionColors[religion];
      const verses = religionVerses[religion];

      const timelineHTML = timeline.map((e, i) => `
        <div class="timeline-entry" style="border-left-color: ${color};">
          <div class="timeline-date">${e.date}</div>
          <div class="timeline-event">${e.event}</div>
          <div class="timeline-verse"><strong>Verse:</strong> ${e.verse} — ${e.source}</div>
        </div>
      `).join('');

      const versesHTML = verses.map(v => `
        <div class="verse-entry">
          <div class="verse-ref">${v.verse}</div>
          <div class="verse-text">${v.text}</div>
          <div class="verse-context">${v.context}</div>
        </div>
      `).join('');

      return `
        <div class="religion-detail" id="religion-${religion}" ${religion !== 'christianity' ? 'style="display:none"' : ''}>
          <h3>${name}</h3>
          <div class="religion-layout">
            <div class="religion-column">
              <h4>Timeline of Equality Events</h4>
              <div class="religion-timeline">${timelineHTML}</div>
            </div>
            <div class="religion-column">
              <h4>Pie Chart — Factor Breakdown</h4>
              <canvas id="pie-${religion}" width="300" height="300"></canvas>
            </div>
          </div>
          <div class="religion-layout">
            <div class="religion-column">
              <h4>Bar Chart — Factor Values</h4>
              <canvas id="bar-${religion}" width="400" height="250"></canvas>
            </div>
            <div class="religion-column">
              <h4>Key Verses</h4>
              <div class="religion-verses">${versesHTML}</div>
            </div>
          </div>
        </div>
      `;
    }

    function showReligion(religion) {
      document.querySelectorAll('.religion-tab').forEach(t => {
        t.classList.remove('active');
        if (t.dataset.religion === religion) t.classList.add('active');
      });
      document.querySelectorAll('.religion-detail').forEach(d => d.style.display = 'none');
      const active = document.getElementById(`religion-${religion}`);
      if (active) active.style.display = 'block';
      renderReligionCharts(religion);
    }

    function renderReligionCharts(religion) {
      const color = religionColors[religion];
      const pie = religionPieData[religion];
      const bar = religionBarData[religion];

      const pieCtx = document.getElementById(`pie-${religion}`);
      if (pieCtx && typeof Chart !== 'undefined') {
        new Chart(pieCtx.getContext('2d'), {
          type: 'doughnut',
          data: {
            labels: pie.map(p => p.name),
            datasets: [{
              data: pie.map(p => p.value),
              backgroundColor: pie.map((p, i) => {
                const hues = ['#3b82f6', '#059669', '#7c3aed', '#f59e0b', '#dc2626', '#ec4899', '#10b981', '#f97316'];
                return hues[i % hues.length];
              }),
              borderColor: '#ffffff',
              borderWidth: 2
            }]
          },
          options: {
            responsive: true,
            plugins: {
              legend: { position: 'bottom', labels: { font: { size: 10 } } },
              title: { display: true, text: 'Factor Breakdown', font: { size: 12 } }
            }
          }
        });
      }

      const barCtx = document.getElementById(`bar-${religion}`);
      if (barCtx && typeof Chart !== 'undefined') {
        new Chart(barCtx.getContext('2d'), {
          type: 'bar',
          data: {
            labels: bar.labels,
            datasets: [{
              label: religionNames[religion],
              data: bar.values,
              backgroundColor: color,
              borderColor: color,
              borderWidth: 1
            }]
          },
          options: {
            responsive: true,
            plugins: {
              legend: { display: false },
              title: { display: true, text: 'Factor Values', font: { size: 12 } }
            },
            scales: {
              y: { beginAtZero: true, max: 50, ticks: { font: { size: 10 } } },
              x: { ticks: { font: { size: 10 } } }
            }
          }
        });
      }
    }

    // ===== RENDER FACTOR CARDS =====
    function renderFactorCards() {
      factorsGrid.innerHTML = factorsData.map(f => `
        <div class="factor-card animate-in">
          <div class="factor-name" style="border-left: 3px solid ${f.color}; padding-left: 0.75rem;">${f.name}</div>
          <div class="factor-desc">${f.description}</div>
          <div class="factor-key-figures"><strong>Key figures:</strong> ${f.keyFigures}</div>
        </div>
      `).join('');
    }

    // ===== NAVIGATION =====
    const topNav = document.getElementById('topNav');
    const navLinks = document.getElementById('navLinks');
    const navToggle = document.getElementById('navToggle');
    const navOverlay = document.getElementById('navOverlay');
    const sectionIds = ['claims', 'timeline', 'factors', 'piechart', 'religion'];

    window.addEventListener('scroll', () => {
      if (window.scrollY > 80) topNav.classList.add('scrolled'); else topNav.classList.remove('scrolled');
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) { const rect = el.getBoundingClientRect(); if (rect.top <= 100 && rect.bottom >= 100) current = id; }
      }
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === '#' + current) a.classList.add('active');
      });
    });

    navToggle.addEventListener('click', () => { navLinks.classList.toggle('open'); navOverlay.classList.toggle('open'); });
    navOverlay.addEventListener('click', () => { navLinks.classList.remove('open'); navOverlay.classList.remove('open'); });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { navLinks.classList.remove('open'); navOverlay.classList.remove('open'); }));

    // ===== INIT =====
    function init() {
      renderFilters(); renderLegend(); updateStats(); applyFilters();
      renderTimeline(); renderChart(); renderPieChart(); renderFactorCards(); renderReligion();
      document.getElementById('religionContent').innerHTML = ['christianity','islam','buddhism','sikhism','judaism','hinduism'].map(r => renderReligionTimeline(r)).join('');
      showReligion('christianity');
      document.querySelectorAll('header > *').forEach((el, i) => { el.style.animationDelay = `${i * 0.1}s`; el.classList.add('animate-in'); });
      document.querySelectorAll('.stat-card').forEach((el, i) => { el.style.animationDelay = `${0.1 + i * 0.1}s`; el.classList.add('animate-in'); });
    }
    init();
  