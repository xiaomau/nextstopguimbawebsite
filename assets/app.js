// =========================================================================
// 1. DOWNLOADS CHART LOGIC
// =========================================================================
let downloadsChart;

function fetchDownloads() {
    fetch('/downloads/count.php')
        .then(res => {
            if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
            return res.json();
        })
        .then(data => {
            if (!Array.isArray(data) || data.length === 0) return;

            data.sort((a, b) => a.date.localeCompare(b.date));
            const last7 = data.slice(-7);
            const labels = last7.map(item => item.date);
            const downloads = last7.map(item => Number(item.downloads) || 0);

            const today = new Date().toISOString().slice(0, 10);
            const todayIndex = labels.indexOf(today);
            const backgroundColors = labels.map(date => date === today ? 'rgba(255, 99, 132, 0.8)' : 'rgba(54, 162, 235, 0.8)');
            const borderColors = labels.map(date => date === today ? 'rgba(255, 99, 132, 1)' : 'rgba(54, 162, 235, 1)');

            const total = data.reduce((sum, item) => sum + (Number(item.downloads) || 0), 0);
            const totalElem = document.getElementById('total-downloads');
            if (totalElem) totalElem.textContent = total.toLocaleString();

            const growthToday = todayIndex >= 0 ? downloads[todayIndex] : 0;
            const growthElem = document.getElementById('growth-today');
            if (growthElem) growthElem.textContent = `+${growthToday} Today`;

            const chartCanvas = document.getElementById('downloadsChart');
            if (!chartCanvas || typeof Chart === 'undefined') return;

            const ctx = chartCanvas.getContext('2d');
            if (downloadsChart) {
                downloadsChart.data.labels = labels;
                downloadsChart.data.datasets[0].data = downloads;
                downloadsChart.data.datasets[0].backgroundColor = backgroundColors;
                downloadsChart.data.datasets[0].borderColor = borderColors;
                downloadsChart.update();
            } else {
                downloadsChart = new Chart(ctx, {
                    type: 'bar',
                    data: {
                        labels,
                        datasets: [{
                            label: 'Downloads per Day',
                            data: downloads,
                            backgroundColor: backgroundColors,
                            borderColor: borderColors,
                            borderWidth: 1,
                            borderRadius: 8
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                        scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
                    }
                });
            }
        })
        .catch(err => {
            console.warn('Analytics system offline or pending db sync:', err.message);
        });
}

// =========================================================================
// 2. STATIC DATA STORE
// =========================================================================
const historyData = {
    olshco: {
        title: "The History of OLSHCO",
        image: "assets/old.jpg", 
        text: `
            <h4 class="fw-bold text-success mb-3">OLSHCO THROUGH THE YEARS</h4>
            
            <p>Inspired by the oneness of the Hearts of Jesus and Mary, Rev. Fr. Andrew Corsten, MSC—a Dutch missionary of the Sacred Heart—founded <strong>Our Lady of the Sacred Heart College (OLSHCO)</strong> in 1947. Its Articles of Incorporation were approved by the Securities and Exchange Commission in September 1947.</p>

            <p>OLSHCO is the only Catholic educational institution located within the 1.5-hectare compound of the Catholic Church along Afan Salvador Street, Guimba, Nueva Ecija. It is a non-stock, non-profit institution administered by the Missionaries of the Sacred Heart (MSC), with the assistance of the Franciscan Sisters of the Immaculate Conception (SFIC).</p>

            <p>From its humble beginnings in a single five-room building with sawali walls, OLSHCO steadily expanded—offering government-recognized Grade School (1948), High School (1949), Kindergarten (1958), and later tertiary education.</p>

            <h5 class="fw-bold text-success mt-4 mb-2">Growth and Academic Expansion</h5>
            <p>In 2009, OLSHCO opened its Tertiary Education programs including Education, Hospitality, and Information Technology. Over the years, it expanded further with programs in Office Administration, Criminology, Early Childhood Education, Technical-Vocational Education, and Technology and Livelihood Education.</p>

            <h5 class="fw-bold text-success mt-4 mb-2">Faith, Mission, and Excellence</h5>
            <p>Religion remains at the heart of the curriculum through programs such as Christian Neighborhood Communities (Kriska/DKO), ensuring holistic formation—intellectual, moral, social, and spiritual.</p>

            <hr class="my-4">

            <h4 class="fw-bold text-success mb-3">THE QUEST FOR QUALITY AND EXCELLENCE</h4>

            <p>Our Lady of the Sacred Heart College (OLSHCO) continues to uphold its tradition of developing human integrity and holistic formation. Rooted in Catholic values and the oneness of the Hearts of Jesus and Mary, the institution promotes student-centered learning that nurtures intellectual, physical, social, moral, and spiritual growth.</p>

            <p>OLSHCO has established itself as one of the most prestigious colleges in Nueva Ecija, successfully passing PAASCU accreditation and PEAC re-certification with top scores. As a pioneer school under the Apo Jose Catholic Education System (ACES), it has earned numerous awards and recognitions, guided by faith and devotion to Our Lady of the Sacred Heart.</p>

            <p>The institution responds to modern challenges with programs such as P.A.R.E.N.N.T Academy and CLOUDS, ensuring support for parents and continued learning opportunities. Under strong leadership, including the current President Rev. Fr. Michael J. Grospe, OLSHCO achieved Level 1 PAASCU accreditation in 2022 and ISO 9001:2015 Certification in 2023, maintaining excellence and international standards.</p>

            <p>Celebrating its 75th Founding Anniversary in 2022 with the theme <em>“OLSHCO@75: Catholic, Glorious, Diamond,”</em> the college reaffirms its mission to cultivate graduates who embody Catholic identity, values, and virtues, contributing meaningfully to society, the Church, and the nation.</p>
        `
    },
    church: {
        title: "The History of Saint Evangelist Church",
        image: "assets/church.jpg", 
        text: `
            <p><strong>Republika ng Pilipinas</strong><br>
            <strong>PAMBANSANG KOMISYON PARA SA KULTURA AT MGA SINING</strong></p>

            <p><strong>10.1 HISTORY</strong><br>
            Ang simbahan ng St. John the Evangelist Parish Church ay siyang may model sacristy sa buong Diocese ng San Jose.<br>
            Ang simbahan ng Parokya ni San Juan Ebanghelista ay naitayo noong 1865 at pinamunuan ng mga misyonero, ang Misionero del Sagrado Corazon. At ngayon ay pinamumunuan na ng mga secular na pari.<br>
            Ang Parokya ng San Jan Ebanghelista ay pinangalagaan ng mga Pransiskanong Pari mula pa noong 1865. Noong mga unang panahon ng pagpasok ng siglo, ang mga prayle ay nagtitipon ng mga kabataan sa Convento para sa katesismo at paggawa ng mga ostiya para sa araw na misa. Taong 1878, pinangalanan ang bayan ng San Juan de Guimba bilang parangal sa patrong San Juan Ebanghelista. Noong 1912, unang pagdalaw ng Obispo ng Maynila Lubhang Kgg. Michael J. O' Doherty. (walang dokumento kung bakit siya dumalaw sa Guimba).<br>
            Ang simbahan na itinayo ng mga tagapagtatag ay binuo mula sa kahoy na pinutol mula sa paglilinang kung saan itinayo ang santuwaryo. Ito ay itinayo sa utos ni Don Luis De Ocampo, na nagtatag din ng unang paaralan na pinamumunuan ng mga Espanyol sa kasalukuyang lokasyon ng Guimba West Central School.<br>
            Noong 1937, ang parng MSC ay pumunta sa malalayong hilaga ng Nueva Ecija. Noong si Fr. Anthony Van Ojijk ay nasa Maynila noong 1937 upang dumalo sa International Eucharistic Congress. Nakilala niya si Obispo Cesar Ma. Guerrero ng Diyosesis ng Lingayen, Dagupan. Ang huli ay inimbitahan siya na makita ang Nueva Ecija at inalok siya ng Vicariate na may 8 Parokya. Walang pag-aalinlangan, si Fr. Ay tinanggap ni Ojijk ang alok. Ang mga MSC na itinalaga sa Nueva Ecija ay ginawa ang lahat ng kanilang makakaya. Hindi nagtagal, umunlad ang misyon na ito. Taong 1948, dumating ang mga Madreng Pransiskano ng Imakulada Konsepsyon (SFIC) dito sa Guimba sa pangunguna ni Mother Luthgardi Sonnemans.<br>
            Ang unang simbahan na gawa sa kahoy na itinayo noong unang panahon ng mga Kastila ay pinalitan ng kasalukuyang simbahan na itinayo noong unang bahagi ng Dekada 1960 sa panahon ni Fr. Andrew Cornsten, isang Dutch MSC, na noong 1947 ay nagtatagg din ng katolikong paaralan, ang OUR LADY OF THE SACRED HEART ACADEMY (OLSHA) na ngayon ay OLSHCO (OUR LADY OF THE SACRED HEART COLLEGE).</p>

            <p>Mga naging Kura Paroko at Pari mula sa Panahon ng Kastila hanggang sa Kasalukuyan:<br>
            1865-1866: Don Alfonso Dimayuga<br>
            1866-1868: Don Nicholas Diaz de Santa Romana<br>
            1869-1872: Don Benito Parasio<br>
            1873-1875: Fray Miguel Robin de Celis, OSA<br>
            1876-1878: Don Roman Pilapil<br>
            1879-1881: Fray Juan Cid, OSA<br>
            1882-1887: Fray Manuel Camino<br>
            1888-1891: Fray Sebastian Diaz, OSA</p>

            <p><strong>10.2 HISTORY</strong><br>
            1892-1899: Fray Clemente Ybanez, OSA<br>
            1905-1920: Juan De Ocampo<br>
            1920-April 24, 1922: Tranquilino Manahan<br>
            1922-1925: Pastor Santiago<br>
            March 24, 1927-Dec. 14, 1930: Tomas de Santos<br>
            Feb. 01, 1931-1937: Melchor Gutierrez at Virginio PAayoyo<br>
            Ang unang Paring Missionaries Sagrada de Corazon sa Guimba ay si Fr. Guillermo A. Mees, MSC (1937-1946). Sinundan siya ni Fr. Andrew Cornsten, MSC (1946-1953); Fr. George Hagtgenberg, MSC (1953-1960); Fr. Reinier Glansbeck, MSC (1960-1961); Fr. Pedro Magugat, MSC (1961-1963); Fr. Andrew Cornsten, MSC (1963-1964); Fr. Henry de Hey, MSC (1965-1987), at Fr. Manuel P. Hilario, MSC (1987-1996); Fr. Michael Paradela, MSC (1996-1999); Fr. Florentino de Guzman, MSC (1999-Marso 29, 2000).<br>
            Ang unang Paring Diyosesano ay si Fr. Bonifacio P. Flores (2000-2006), sinundan ni Msgr. Rolando R. Mabutol (2006-2013); Fr. Cesar C. Vergara (2013-2019); Fr. Josix Darwin Tolentino (2019-kasalukuyan).</p>

            <p>PARISH TIMELINE<br>
            1860 – Dumating ang mga unang nandarayuhan mula sa Narvacan, Paoay, Bacarra at iba pang karatig lugar.<br>
            1863 (Batis: internet) Itinayo ang Simbahang Katoliko ng Bayan ng Guimba sa karangalan ng Mahal na Patron San Juan Ebanghelista.<br>
            1865-1866 (Batis: National Library) Nagkaroon ng Unang Kura Paroko si Don Alfonso Dimayuga.<br>
            1878 – Pinangalanan ang bayan ng San Juan de Guimba bilang parangal sa patron na si San Juan Ebanghelista.<br>
            1905 – Ayon sa tala sa libro si Alejo Villa ang unang bininyagan ni P. Roberto de Margarita Santiago.<br>
            Mayo 1, 1905 – Ayon pa rin sa tala si Vicente Neneng at Manuela Mina iginawad sa kanila matrimony.<br>
            1912 – unang pagdalaw ng Obispo ng Maynila Lubhang Kgg. Michael J. O' Doherty, c.<br>
            1913 – (Batis: Kasaysayan ng Guimba) Sa utos ng Komisyon ng Heograpiya ng Pilipinas, nahiwalay ang pangalan ng Guimba sa dating San Juan de Guimba.<br>
            1920-April 24, 1922 Tranquilino Manahan.<br>
            June 1937 Ang pagdating ng mga Misyonerong Pari Missionero de Sagrado Corazon (MSC) sa bayan ng Guimba sa Pangunguna ni P. Guillermo Mees.</p>

            <p><strong>10.3 HISTORY</strong><br>
            1947 – Naitatag ni Fr. Andrew Cornsten ang nag-iisa at kauna-unahang katolikong paaralan, Our Lady of The Sacred Heart Academy (OLSHA).<br>
            1948 – Dumating ang mga madreng Pransiskano ng Imakulada Konsepsyon (SFIC) sa pangunguna ni Mother Luthgardi Sonnemans.<br>
            1950-1960 Sa pagitan ng mga taong ito nabuo at nagkaroon ng iba't ibang Mandated Organizations gaya ng Knights of Columbus, Sambayanang Alagad (JLM), Mother Butler Guild, Catholic Womens League, Cathechists, Daughters of Immaculate International at Apostolado ng Panalangin.<br>
            1961 (Batis) Pinagiba ni Fr. Glansbeck at Fr. Magugat ang lumang simbahan.<br>
            1963-1965 Ipinagpatuloy ang paggiba sa lumang simbahan sa ikalawang pamumuno ni Fr. Cornsten, MSC.<br>
            1996 – Noong 1996 ay ipinatayo ni Padre Manuel P. Hilario, MSC ang Sambuhayan Hall na ngayon ay ang PARISH OFFICE.<br>
            1999 (MARSO) Ang pagdalaw ng Lubhang Kgg. Leo Drona sa parokya at ilang piling barangay chapel ng Parokya.<br>
            1990-2000 Reb. P. Florentino de Guzman, MSC.<br>
            2000 Ika-30 ng Mayo, isinalin ng mga paring Misyonero (MSC) ang Parokya sa Diyosesanong pari. Mayo 30, 2000 – itinalaga si Reb. Padre Bonifacio Flores bilang kauna-unahang Diyosesanong Pari ng Parokya. JUDGE Joselito dela Cruz ang unang itinalagang PPC President.<br>
            2006 – itinalagang Kuro Paroko si Reb. Msgr. Rolando Mabutol bilang ikalawang Diyosesanong pari ng Parokya.<br>
            2007 – July 16, 2007 pumanaw ang PPC President Judge Joselito dela Cruz at humalili ang kaniyang bise president na si Gng. Solita Santos.<br>
            Disyembre 2, 2007 – itinalaga si G. Reynaldo Galapon bilang ikalawang Parish Pastoral Council President.<br>
            2008 – May 18 Bisita Pastoral ng Lubhang Kgg. Mylo Hubert C. Vergara.<br>
            2009 – Buwan ng Abril pinasinayan ang bagong rectory ng mga pari sa pamumuno ni Reb. Padre Richard Benabente, SOLT.<br>
            2009 – Nahirang na Pangulo ng Parish Pastoral Council si Doc. Glicerio Fuellos.<br>
            Sa taong ding ito, itinalaga sina G. at Gng. Renato Santos Sr. bilang mga Hermanos sa Dakilang Kapistahan ni Apo San Juan Ebanghelista.<br>
            Dito rin inilunsad ang Balik handog ang mabuting katiwala.<br>
            2010 – Ginawaran ng Honorary Prelate si Msgr. Rolando Mabutol sa Diyosesis ng San Jose.<br>
            2012 – Ang bisita pastoral ng Lubhang Kgg. C. Mallari, DD. Nob. 41-27, 2012.<br>
            2013 – Buwan ng Mayo naitalaga bilang ikatlong paring Diyosesano ng Parokya ni San Juan Ebanghelista si Reb. Padre Cesar Vergara.<br>
            2014 – June 21 naordinahan bilang Pari sina Rev. Fr. Mitchelle Cinense at Rev. Fr. Richard lagos dito sa Parokya.<br>
            2019 – Pebrero, hinirang si Reb. Padre Josix Darwin Tolentino bilang Kura Paroko ng San Juan kasama si Reb. Padre Ernie Pesimo.</p>

            <p><strong>10.4 HISTORY</strong><br>
            Octubre 5, 2019 – inordenahan si Rev. Padre Fherdie C. Ducut bilang bagong Pari sa Parokya.<br>
            Hallway mula sa Parish office patungong sacristy. Hunyo, Ang bagong Ratablo Cost 4.5M.<br>
            2015 Binasbasan ang Parish Hall sa pangunguna ni Lubhang Kgg. Roberto C. Mallari, Obispo Diyosesis ng San Jose.<br>
            2016 Mga naging proyekto ni Fr. Cesar Parish Pastoral Hall-2013, binasbasan ito noong Abril 2015 linggo ng mabuting Pastol.<br>
            Nov. 2015-Aug. 2016 Covered walk. Left and Right wing ng simbahan kasama ang repainted doors at mga bintana.<br>
            May 2016 2 Hellicopters/ELISI Cost: 960,000.<br>
            Aug.-Dec. 2016 Ang mural painting – ceiling cost 282,028.<br>
            Fatima Grotto Cost: 110,000.<br>
            July 2015-March 2016<br>
            Ang bagong modelong Sacristy Cost: 1,349,167.4<br>
            September 2015-January 2016<br>
            Immaculate Heart of Mary Columbary Garden Cost: 627,446<br>
            2018 Sound system Cost: 520,000.<br>
            November 2016-January 2017 Church Renovation.<br>
            2019 Fr. Josix Darwin Tolentino Abril 7, 2019 binasbasan ang Adoration Chapel.<br>
            2020 Peb. 28-29 Ginanap ang pastoral Planning sa Baguio City.<br>
            Agosto 15 – Binasbasan ng Lubhang Kgg. Roberto C. Mallari, DD. Ang harapang bakod ng simbahan.<br>
            Dis. 13 binasbasan ang PWD CR.<br>
            Set. 8 Binasbasan ang Candelabrum:<br>
            • Mga Imahe ni San Lorenzo Ruiz at San Pedro Calungsod (Donated by: Mrs. Purita Bautista)<br>
            • Pagpapapinta sa kulay ng Retablo ginawang ginto (donated by: Mr. Jojo Andaya)<br>
            • Maringal na Upuan sa Altar<br>
            • Baptistry<br>
            • Paschal Candle Holder<br>
            • Upuan sa left and right wing<br>
            • Lilim ng Immaculate Heart of Mary (donated by: Diogracias Dela Cruz)<br>
            • Caro ni San Juan (Project Hermana Olive Javier at inihingi sa mga piling sponsor)<br>
            • Table (patungan ng mga Santo)<br>
            • Urna ng Poong Nazareno<br>
            • Office of the Parish Priest<br>
            • Office Balik Handog<br>
            • Metal Candle Holder (180,000)</p>
        `
    },
    plaza: {
        title: "Guimba Municipal Plaza",
        image: "assets/plaza.jpg", 
        text: `<p><strong>Guimba Municipal Plaza</strong><br>
        
            • Opisyal na pangalan: GUIMBA MUNICIPAL PLAZA<br>
            • Karaniwang Pangalan: PLAZA<br>
            • Local na Pangalan: Midtown Freedom Park<br>
            • Address: Hay Juliano Street, Sta Veronica, Guimba Nueva Ecija<br>
            • Pag mamay ari: Local Government Unit of Guimba<br><br>
            
            <strong>Background and History</strong><br>
            Itinayo ito noong taong 1939 sa Barangay Sta Veronica, Guimba, Nueva Ecija. Dito idinadaos ang mga cultural events at iba pang events ng Ragragsak Ti Guimba Festival na tinaguriang The Longest Running Festival in the Province of Nueva Ecija. Dito din ginaganap ang Flag Ceremony tuwing Lunes. Dito rin ang lokasyon ng bantayog ni Dr. Jose P. Rizal at ng World War II Monument. Dito din itinayo ang ngayong Guimba Municipality.<br><br>

            <strong>History of Ragragsak Ti Guimba Festival</strong><br>
            <em>By: Rhea Leyva Santos</em><br>
            • Overview: The Guimba Tourism Council was established last November 28, 2001 after the appointment of Rhea Leyva Santos as Tourism Officer by then Mayor Jose Lucius Pocholo M. Dizon. The Tourism Council decided to make the first Guimba Festival, consensually named as Ragragsak Ti Guimba held in 2002. Ragragsak is an Ilocano term which means kasiyahan or merry making. Thus, Ragragsak Ti Guimba means merry making in Guimba. In this first class plus municipality, there is a lot of reasons to celebrate.<br>
            • Schedule & Recognition: Ragragsak Ti Guimba Festival is being held every founding anniversary February 20 until March, harvest time. It became an official Department of Tourism event in the year 2005 during the time of DOT Region III Director Ronaldo Tiotuico, who witnessed the events and gave advice for improvement.<br>
            • Festival Events: Events during the Ragragsak were: parade of carabaos carrying produce of barangays, cultural dance contest, street dancing, parade, beauty pageants, trade fair, sports competition, motor show, marathon, It's a Gay Day, Employees Night, Who's Who in Guimba, Ragragsak Gigs, Battle of the Bands, Job Fair, Medical Dental Mission, cook fest, PAISTARAN, Modern dance, SK Night, Barangay Night, and Panalangin para sa Bayan. Events differ each year.<br>
            • Milestones: The festival continued in the term of Mayor Jose Francis Stevens M. Dizon up to the present administration of Mayor Jose R. Dizon. Ragragsak is now on its 17th year (2018). Thus, Ragragsak ti Guimba is the longest running festival in the province of Nueva Ecija. (Quoted from the former Provincial Tourism Officer presently the DOT Region 3 Director Carolina De Guzman Uy, a Guimbanian). Ragragsak Ti Guimba Festival is a part of our Best Tourism Practices.</p>
        `
    },
    barangaysList: {
        "GUIMBA": {
    img: "assets/logos.jpg",
            history: `
            <p>What is now the first class Municipality of Guimba was once a vast ecological rainforest which was part of the Central Luzon Rainforest during precolonial time, before the arrival of the Spaniards. The area is believed to be inhabited by no permanent communities, rather, it is inhabited by hunter-gatherer societies, mainly Ilongots. Ilongots are an indigenous group residing primarily in the southern Sierra Madre and Caraballo Mountains of Luzon, Philippines. The area was once part of the huge territory that the Empire of Tondo, with its capital in a much forested Manila. In the collapse of the Empire of Tondo after the subjugation of Brunei, the area transitioned into a free zone once again, where hunter-gatherers abounded. The area is also believed to once have been visited by migrating Aetas, Cordillerans, Ilocanos, and Ilongots.</p>

            <p>Before the historic episode of the country, Philippine Revolution of 1898, adventurous settlers from the Ilocos Region had already established their residences in this part of the Central Plain of Luzon, now officially known as Guimba in the Province of Nueva Ecija. That was in 1865.</p>

            <p>The early settlers were mostly religious people from the Ilocos Region. They brought with them wooden relics of saints and among these is St. John who was made the patron saint of the placed. According to an old record found by Guimba's former Parish priest, Rev. Agustin "Gus" Polong, MSC. In 1878, they called the area 'San Juan de Guimba' in honor of the patron saint whose feast day is on December 27. This was a forested area where matured and towering trees covered the place. The settlers cut down trees to avail housing materials. Tree stumps were dug and made into charcoal. Charcoal was to these settlers a source of gold.</p>

            <p>The place was considered a very much suitable area for agriculture. Since then, rice became the primary agricultural crop in the area. Due to this, it became the province of Nueva Ecija's traditional top rice-producing area in the 20th century. Nueva Ecija is the rice granary of the Philippines.</p>

            <p>They discovered the land as excellent source of clay for pottery making. The charcoals were used to heat and harden the clay formed into pots. This hardening process caused by the charcoal fire placed underneath the clay pots in a pit is called by Ilocanos in their native dialect as "gebba".</p>

            <p>Incidentally in the mid 1800's a handful of strangers who were Spanish, dropped at the processing village and asked the natives the name of the village using Spanish language. The natives not understanding the foreign language assumed that they were asked what are they doing. So the natives pointed to the pit and told the Spaniards: "GEBBA". The Spaniards repeated in their a nasalized accent so it sounded "GHUIMBHA".</p>

            <p>On March 13, 1911, the Philippines Commission on Geography officially adopted the name San Juan de Guimba. In 1913, through a resolution approved by then Governor General of the Philippines William Cameron Forbes, it was shortened to "Guimba".</p>

            <p>More and more settlers from the North and South came to Guimba. The late Vicente and Gregorio Dela Cruz from Bustos and Bocaue, Bulacan; the late former Councilor Amando De Guzman from San Miguel, Bulacan stayed in a barangay now known as Barangay San Miguel which is adjacent to Pura, Tarlac.</p>

            <p>More settlers arrived mostly from the towns of Bacarra, Paoay, and Candon in the Ilocos Region. Among the families who came were the Galapons, Mateos, Cudals, Padres, Catabonas, Sawits, Cayogs, Romanos, Silvestres, Capinpuyans, Batangans, Faigals, Ramoses, Sumawangs, and Parairos.</p>

            <p>Guimba was a part of the Province of Tarlac. It was just a barangay with a cabeza as their head. Cabeza de barangay also known as teniente del barrio was a head of a barangay/barrio political unit in the Philippines during the Spanish rule. The office was inherited from the Malayan aristocratic rank of datu after barangays had become tributaries of the Kingdom of the Spains and the Indies. Cabesang Bianong , Flaviano Catabona was their leader then. One of the 64 barangays of Guimba was named after the prominent families Matamis, Catabona, and Sawit - Barangay Macatcatwit.</p>

            <p>Before its formal creation as a town of Nueva Ecija, Guimba was then a part and under the jurisdiction of Aliaga then Licab then Munoz, Nueva Ecija. Talugtug before it became an independent municipality, was first a part of Guimba.</p>

            <p>What would be the town of Guimba was a relatively organized community when the Spanish colonialists arrived and appointed Don Luis De Ocampo as the first Gobernadorcillo followed by Don Pablo Ramos then Anacleto Ramos; Pedro Corpuz; Ciriaco Catabona; Prudencio Batangan; Santiago Cudal; Simon Sawit; Eusebio Tabaquin; Felix Ragamento and Agustin Vigilia.</p>

            <p>With Don Alfonso Faigal as the first Alcalde Mayor in 1911, St. John the Evangelist remained its patron saint. The first municipal hall was also built during this year at Faigal Street.</p>

            <p>A foot bridge was constructed during the administration of the late Agustin Vigilia, Alcalde Mayor (1925-1928). This foot bridge was constructed across the Binituan River leading to the northern barrios like San Andres, Balbalino, Guiset, Baybayabas, Cinense, Nangabulan to barangay Talugtug from the Parairo Street. Later, the bridge was demolished and transferred to the present site north of Faigal St. This was known as Faigal Bridge going to Barangay Cavite then to the municipality of Talugtug. Other infrastructures were put up with the public market and cleared the space for the Municipal Plaza, now the midtown municipal park.</p>

            <p>The Second World War started on September 01, 1939 and lasted until September 2, 1945.</p>

            <p>In 1941, during the Japanese regime, Juan Villamar was appointed Municipal Mayor. During World War II, the Imperial Japanese military forces entered and occupied Guimba in 1942. At daybreak of January 26, to February 15, 1945, advance reconnaissance units of the American troops under the U.S. Army 6th Infantry Division and aided by the local Filipino soldiers of the Philippine Commonwealth Army 2nd, 22nd, 25th and 26th Infantry Division liberated Guimba and, within hours, established outposts nine miles farther to the east along the Licab River and La Paz. Combined U.S. and Philippine Commonwealth military forces liberated the town of Guimba in 1945 and ended World War II.</p>

            <p>In 1963, Dr. Virgilio Calica was the Mayor and it was during his term that a Municipal Hall was constructed at the site of the present municipal hall. In 2004 this building was demolished during the administration of Jose Lucius Pocholo "Bopet" Dizon and the new Municipal Hall was occupied in 2006.</p>

            <p>All succeeding Municipal Mayors and elected officers concentrated their attention on the residents' priority needs like farm-to-market roads; health centers in the barangays; school building; solar dryers; barangays halls; bridges; irrigation pumps.</p>

            <p>In the field of education, a pioneer came and gave attention to higher education. A man from Pilar, Abra has a mission in this town: to establish a private secondary institution. Don Eulogio R. Dizon and his wife the First Lady Councilor of Guimba, Dona Eleuteria R. Dizon founded the Nueva Ecija Institute. They are the parents of the late former Mayor Jose R. Dizon. In 1945 the school was renamed as Corregidor College which produced great alumni of Bachelor of Science in Education, Arts and Commerce.</p>

            <p>In 1947 also, another private school was established. The Our Lady of the Sacred Heart College, the first and only Catholic School in Guimba.</p>

            <p>In later years, several public secondary schools were established.</p>

            <p>Guimba has grown surmountably through the years as evidenced by the levels:</p>
            <p>1992-1994 Fourth Class Municipality (Mayor Cesar Cucio)</p>
            <p>1995-1996 Third Class Municipality (Mayor Nestor Bernardino)</p>
            <p>1997-2005 Second Class Municipality (Mayor Jose Lucius Pocholo M. Dizon)</p>
            <p>2006-present First Class Municipality (Mayor Jose Francis Stevens M. Dizon)</p>

            <p>About infrastructure projects, in 1984-1986, the wooden public market was replaced by a new one made of steel. In 1998-2000 a wet market was constructed. Guimba became a very busy town. In 2018 started the construction of a bypass road to address the traffic situation in the town proper. Since Guimba is also known for joyous events, in addition to the Municipal Auditorium, plaza and Umali Gym, they started building a coliseum in 2021.</p>

            <p>For health services there are three Rural Health Units. In May 2013, the Guimba Community Hospital started its operation. The Guimba Community Hospital, popularly known as Lying-in offers numerous services such as animal bite treatment center; HIV satellite hub; ambulance service; TB DOTS/PMOT CTC (Gene xpert site); Philhealth payment center; Philhealth konsulta provider; level II radiology; secondary clinical laboratory; hospital pharmacy; ultrasound services; 24/7 emergency services; certified BEMONC birthing facility; 24/7 in-patient services; Bioregen Hemodialysis center. Guimba’s rescue team is comprised by the Local Disaster Risk Reduction and Management Office and the Guimba Fire Station.</p>

            <p>The Business Permit and Licensing Office is a One Stop Shop making it convenient for business owners.</p>

            <p>The Local Economic Development and Investment Promotion Office is under the Business Permit and Licensing Office. However, it has a different function that is to help develop the local economy, build a better business opportunity, attract investors and promote the different types of business in the Municipality of Guimba.</p>

            <p>If we will look back in time when Guimba was still a third class municipality and the roads were rough uncemented, there were few businesses and mostly owned by the locals.</p>

            <p>But as it became a second class municipality and the roads were cemented, making business accessible through the farm to market roads, businesses started to flourish until the town became a first class municipality in 2006.</p>

            <p>The business establishments are big contributors to the LGU's income. As public facilities like schools and hospitals and other support facilities were put up, more and more business establishments arose in Guimba. Time came when the Pura, Tarlac-Pangasinan-La Union Expressway/ TPLEX was opened in 2013, the more Guimba became popular as travellers pass by going to and from Metro Manila, Regions 1, 2, and 3. Another gateway is the SCTEX: Guimba-Victoria Tarlac which opened in 2008.</p>

            <p>The Mandate of the Tourism Office is to discover, develop and promote tourism products; preserve culture, heritage and traditions; follow the Department of Tourism standards for tourism establishments.</p>

            <p>All these are being observed in the First Class Plus Municipality of Guimba. AS of now we have eleven types of tourism namely:</p>
            <p>Farm Tourism</p>
            <p>Recreational Tourism</p>
            <p>Historical/Cultural Tourism</p>
            <p>Nature Tourism</p>
            <p>Food Tourism</p>
            <p>Faith Tourism</p>
            <p>Educational Tourism</p>
            <p>Beauty and Wellness Tourism</p>
            <p>Medical Tourism</p>
            <p>Shopping Tourism</p>
            <p>Travel Tourism Industry</p>

            <p>We have ten farm tourism sites which boasts different farm products and activities and promotes Guimba as the Rice Granary of Guimba and Nueva Ecija as the Rice Granary of the Philippines.</p>

            <p>For Recreational Tourism we have the resorts, the MICE venues (Meetings/Incentives/Conferences and Exhibitions); accommodation establishments we have 14 resorts with Municipal Business Permit. We have one DOT Accredited resort.</p>

            <p>For historical/cultural tourism, in 2002 the first festival of Guimba was launched then the Ragsagsak ti Guimba Festival was acclaimed as the "Longest Running Festival in Nueva Ecija. Today we have 20 tangible and intangible cultural properties acknowledged by the National Commission on Culture and the Arts.</p>

            <p>We have discovered the Eight Wonders of Guimba as to the Nature type of Tourism namely:<br>
            Nagpandayan Lake; Tanggal Lake; Felestina Lake; Galapon Lake; Nagcamarinan Lake; Tampac Uno Lake; Partida Dos River/Dam and Narvacan Uno "Waterfalls" / reservoir.</p>

            <p>For gastronomical tourism we have 21 air-conditioned restaurants and 24 al fresco dining and lots of food vendors.</p>

            <p>We have one DOT Accredited restaurant.</p>

            <p>We respect the presence of different religions in Guimba. We have ten different religious sects that thrive together in the community that is frequented now by pilgrims.</p>

            <p>For educational tourism we have private and public schools as well as techvoc schools and farm schools that cater students from different places. We have one DOT Accredited Farm School.</p>

            <p>For beauty and wellness we have salons and spa. We have one DOT Accredited Spa.</p>

            <p>Medical Tourism is also flourishing as investors continually come to do business in Guimba. We have hospitals; specialty clinics; dialysis center; eye and laser center and more to be established to bring accessible medical services to the people of Guimba as well as the neighboring towns and provinces.</p>

            <p>Shopping is fun even in the market; to the different shops around the town proper as well as the pasalubong center wherein our local products are being showcased.</p>

            <p>As for the travel agencies, we have five with Municipal business permit. One DOT Acrredited travel agency. We also have van/cars for hire and air-conditioned buses.</p>

            <p>All these are being promoted at our official Facebook pages: Guimba Tourism; Guimba Local Economic Development and Investment Promotion; Guimba Culture, History and the Arts Council; Tourist Information and Pasalubong Center. We also have pamphlets for the eleven types of tourism. We also have the Guimba Profile and Investors Guide which was created in 2013.</p>

            <p>In 2024, the twelveth type became apparent, the Sports Tourism when Guimba hosted a marathon participated by enthusiasts from all over the country,</p>

            <p>In May 2025 we updated the same day tour and overnight stays itinerary due to the existing tourism sites. Just in time when Guimba hosted the Central Luzon leg of Larga Pilipinas , cycling competition on August 1-3, 2025.</p>

            <p>During the pandemic, businesses were closed but mostly were able to survive and even gained more food establishments and resorts.</p>

            <p>As of May 2025, we have at least 1,480 businesses with Municipal Business Permit.<br>
            The Guimba Profile and Investors Guide was launched in 2013 showcasing the different sectors of Guimba and was used to convince possible investors. It has helped them in doing their feasibility studies on putting up a business here.<br>
            Business establishments are being promoted through social media postings and trade/fiesta fairs.</p>
        `
        },
        "Agcano": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY AGCANO</h4>
                <p class="text-muted fw-bold mb-3">Kap. FAUSTO G. RITEZ</p>
                
                <p>Ang mga magulang na nakatira dito sa baryong ito ay ang siyang naglilinis sa mga lupain. Ang tawag sa ilokano ay <em>“AGUM UMA”</em>. Ang mga palay na itinanim sa lupa ay palay iloko na may bunot, ayon sa isang matandang babae at lalaki na may edad na 93 taong gulang noong taong 1982 na siyang pinagkunan ng kasaysayan nitong baryo.</p>
                
                <p>Ang tawag nila sa mga lupa na ibinibigay ay <em>“CANON”</em>. Sapagkat marami na ang taong nakatira dito kalaunan ay tinawag na itong baryo <strong>AGCANO</strong>. Ngunit hindi pa ito lehitimong baryo sapagkat ito’y hindi pa rehistrado sa gobyerno. Kung kaya’t ito ay sitio pa rin ng baryo Nagpandayan ng Guimba, Nueva Ecija.</p>
                
                <p>Nang naging Punong Bayan si Ginoong Alfonso Faigal noong Setyembre 16, 1928 – Oktubre 15, 1931 ay dinulog ng mga matatanda sa mayor ang Agcano na maging isang baryo. At nang muling umupo sa pagiging Punong Bayan si Ginoong Alfonso Faigal ay naaprobahan na maging baryo ang Agcano at magkaroon ng Tenyente del Barrio at Segunda Tenyente.</p>
                
                <p>Ngayon, ang Barangay Agcano ay paunlad ng paunlad dahil sa pamumuno ng noon ay Barangay Captain Alfredo Garillo Sr., na nagsimulang umupo noong Enero 1968 hanggang 1983.</p>
            ` 
        },
        "Ayos Lomboy": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY AYOS LOMBOY</h4>
                <p class="text-muted fw-bold mb-3">Kap. RICHARD G. SOLIMAN</p>
                
                <p>Noong unang panahon ay may balon na maraming puno ng duhat sa ilokano ay Lomboy at tuwing ilalarawan ang lugar na ito ay doon sa naagusan ng tubig na maraming puno ng duhat. Sa ilokano <em>“idiay adda iti maay-ayosan nga Lomboy”</em>. At mula sa salitang ito, nagmula ang pangalan ng aming barangay, <strong>AYOS LOMBOY</strong>.</p>
                
                <p>Bago sumiklab ang ikalawang digmaang pandaigdig, ang mga unang taong tumira sa Nayon-Ayos Lomboy ay ang mag-anak na Balmores, Estabillo at Soliman na pawang galing sa parte ng Tarlac. Sila ang kauna-unahang tao na tumira sa nayong ito dahil nakita nila ang malawak naupaing ubrang pakinabangan ng mga kamag-anakan nilang kanilang hinikayat. Dumami ang mga taong galing sa parte ng Tarlac.</p>
                
                <p>Sila ay nagtatag ng Tenyente del Baryo at ito ay narehistro rin sa bayan ng Guimba. Ang nangunguna ay ang familia Sagun, Guerero, Ramil, Estabillo at ang pamilya Pagatpatan. Noong taong 1935 humigit kumulang ang populasyon ay mayroon tatlong daan (300).</p>
                
                <p>Noong panahon ng giyera ang mga tao ay nagsialis dahil sa takot kung saan saan sila nagpunta. Marami sa kanilang bumalik sa pinanggalingan.</p>
                
                <p>Noong matapos ang giyera ay marami rin ang bumalik at muling nagtatag ng Kapitan del Bario, na ang pangalan ng Kapitan ay si Geronimo Caspilan, 1952. Iyan ang kasaysayan ng aming barangay at muling natatag hanggang sa ngayon at dumami ang populasyon. Kaya ang barangay Ayos Lomboy ay unti-unting umunlad hanggang sa kasalukuyan sapagkat nagkaroon ng patubig kagaya ng nasabing NIA at natutuwa sila nakatanim ng dalawang anihan sa loob ng isang taon. Kaya ang barangay Ayos Lomboy ay nagkaroon ng paaralan sa pamamagitan ng aming pagkakaisa lalong-lalo na kung sa ikagaganda ng aming barangay. Ito ang kasaysayan ng aming Barangay Ayos Lomboy.</p>
                
                <hr class="my-4">
                
                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>PRUTACIO LIWANAG</strong> — KAPITAN DEL BARIO</li>
                    <li><strong>FRANKLIN BALIOLA</strong> — KAPITAN DEL BARIO</li>
                    <li><strong>DIONISIO LIWANAG Sr.</strong> — KAPITAN DEL BARIO</li>
                    <li><strong>ROMEO CANAWAY</strong> — BARANGAY CAPTAIN</li>
                    <li><strong>ALFONSO MENDOZA</strong> — BARANGAY CAPTAIN</li>
                    <li><strong>LODOVICO GUIEB</strong> — PUNONG BARANGAY</li>
                    <li><strong>ROMEO CANAWAY</strong> — PUNONG BARANGAY</li>
                    <li><strong>RICHARD G. SOLIMAN</strong> — PUNONG BARANGAY</li>
                </ul>
                
                <hr class="my-4">
                
                <h5 class="fw-bold text-success mb-2">MGA KAUGALIAN</h5>
                <p>Nakaugalian na sa tuwing sasapit ang mahal na araw ay nagkakaroon ng pabasa sa aming chapel at nagkakaroon ng toka-toka sa pagpapakain at pameryenda.</p>
                <p>Nakaugalian pa naming na magkaroon ng Flores de Mayo tuwing sasapit ang kapistahan ng aming Barangay. Ginaganap ang Fiesta ng Barangay tuwing sasapit ang buwan ng Mayo. Ang Fiesta ng Patron, Patron Sto. Niño naman ay idinadaos tuwing ika-15 ng Enero.</p>
                
                <hr class="my-4">
                
                <h5 class="fw-bold text-success mb-2">MGA PAGBABAGO SA INFRASTRAKTURA</h5>
                <p>Sa ngayon isang napakaganda at tahimik na pook ang Barangay Ayos Lomboy at ito ay sumasagisag ng natatanging katatagan ng mga mamamayan nito. Sa pangkasalukuyan ay masasabing maunlad na ang barangay sapagkat may paaralan mula Day Care Center hanggang Elementary at Barangay Health Station, at ang kalsada na dati ay lubak-lubak at maputik ngayon ay sementado na pati ang mga interior roads ng aming barangay. At sa Purok 1 ng aming barangay ay kasalukuyan ang pagpapasemento ng kalsada.</p>
            `
        },
        "Bacayao": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY BACAYAO</h4>
                <p class="text-muted fw-bold mb-3">Kap. CONRADO A. DICHOSO</p>
                
                <p>Noong unang panahon, bago natuklasan ang barangay na ito, ito raw ay napakasukal na lugar. Maraming punong kahoy at nagtataasang damo lamang ang mga makikita rito. Ayon sa matatandang kwento, ang kauna-unahang tao na dumating at tumira dito ay galing sa malayong lugar na Ilocos Norte. Sila ay sina <strong>Kabesang Ignacio Natividad</strong> buhat sa Paoay, Ilocos Norte; <strong>Kabesang Teodoro Sindanum</strong> na galing naman sa Batac, Ilocos Norte; at <strong>Tiburcio Sawit</strong> na nagbuhat sa Sarrat, Ilocos Norte. Ang tatlong nabanggit, kasama ang kani-kanilang pamilya, ay nagkatagpo-tagpo sa lugar na ito at sila ang nakapagbigay ng pangalan sa lugar na ito.</p>
                
                <p>Ayon pa rin sa kwento, dito raw sa barangay na ito ay may isang natatangi at kakaibang punong kahoy. Ang puno raw na ito ay napakataas at ubod ng laki. Ang sino mang umakyat sa pinakamataas na sanga ay tanaw niya ang buong kabahayan at ibang paligid ng bayan ng Guimba. Ang pangalan daw ng punong ito ay <strong>Bacayao</strong>.</p>
                
                <p>Ang kagandahan ng pook na ito ay nakakatawag pansin sa ibang pamilya upang dito na tuluyang tumira. Hanggang sa ngayon ay patuloy pa rin ang pagdating ng maraming pamilya rito sa barangay na ito upang dito manirahan.</p>
                
                <p>Sa kasalukuyan, ang Barangay Bacayao ay may 2,956 na populasyon. May 795 na kabahayan, 4 na sementeryo, 2 paaralan, 2 basketball court, 1 motel, 2 construction supply, 2 carwash, 5 welding shop, 5 gasulinahan, 5 motor trade, at 1 Cebuana. Ito ang maikling kasaysayan ng Bacayao.</p>
            `
        },
        "Bagong Barrio": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY BAGONG BARRIO</h4>
                <p class="text-muted fw-bold mb-3">Kap. ROLANDO P. DIAMSAY, Jr.</p>
                
                <p>Noong unang panahon ang rehistradong pangalan ng Brgy. Barrio ay UBBOG dahil sa may bumabalong daw na tubig dito. At nang lumaon, ay dumami na din ang mga kabahayan at populasyon. Dito ay pinalitan nila ang pangalan ng barangay at ito ay tinawag na barangay BAGONG BARRIO.</p>
                
                <p>Masalimuot din ang naging kasaysayan ng Brgy. Bagong Barrio dahil may mga NPA noon dito. Ngunit ng iprinoklama ng Gobyerno ang Amnesty para sa mga NPA na gustong magbalik loob sa Gobyerno ay nagsisuko na ang mga ito at binigyan sila ng pangkabuhayan upang makapag bagong buhay.</p>
                
                <p>At sa ngayon ay payapa nang nabubuhay ang mga mamamayan dito sa Barangay Bagong Barrio.</p>
                
                <p>Ang Piyesta ng Barangay Bagong Barrio ay idinaraos tuwing sasapit ang ika-8 ng Disyembre.</p>
                
                <p>Ang Barangay Bagong Barrio ay may Simbahan, Paaralan, Brgy. Gym, Brgy. Hall at DayCare Center.</p>
            ` 
        },
        "Balbalino": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY BALBALINO</h4>
                <p class="text-muted fw-bold mb-3">Kap. MELECIO B. DELO JR.</p>
                
                <p>Ang Barangay Balbalino ay kinuha sa pangalan ng halamang tumutubo sa tubig na pinaglanan ng mga ILOCANO na “BALBALINO” ang tanim na ito ay tumutubo sa ilalim ng tubig at umaabot sa ibabaw nito. Ito ay tinatawag na “TUKAL” na noon ay sagana sa Barangay kung kaya't dito hinago ang pangalan ng Barangay Balbalino. Ang Barangay Balbalino ay natatag ng kaniyang Barangay Chapel na ang Patron Saint ay si Santa Monica na ginaganap ang kapistahan nito tuwing Agosto 27.</p>
                
                <p>Ang mga dating taong nakatira dito ay nagsimula noong 1918. Halos hindi na matandaan ang mga taong naging unang Tiyente Del Baryo bago dumating ang mga Hapon. Hanggang sa dumating ang mga Amerikano.</p>
            ` 
        },
        "Balingog East": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY BALINGOG EAST</h4>
                <p class="text-muted fw-bold mb-3">Kap. JOSEPHINE R. DOMINGO</p>
                
                <p>Ang Barangay na ito ay nasa gawing timog silangan mula sa bayan ng Guimba, Nueva Ecija at gilid ng Tarlac. Pinangalanang Balingog East ang Barangay na ito dahil sa <em>physical feature</em> at <em>geographical situation</em> nito.</p>
                
                <p>Ayon sa mga unang taong nakatira dito, ang <strong>“BALI”</strong> ay nangangahulugang <em>“VALLEY”</em> sa Ingles, at ang <strong>“NGOG”</strong> naman ay <em>“LOW”</em>. Ang lugar kasi dito ay mababa kaya tinawag na <em>“Low Valley”</em>. Pinagdugtong ang mga ito kaya’t naging <strong>“BALINGOG”</strong>. Palibhasa’y ang lugar na ito ay sa gawing silangan/timog, kaya tinawag itong <strong>BALINGOG EAST</strong>.</p>
                
                <p>Karamihan sa mga taong tumira dito ay galing sa Ilocos Region. Dahil sa hirap ng daan, sila’y nakarating sa Barangay Balingog East sa pamamagitan ng kariton (carts) na hinihila ng kalabaw o baka, at caromatilla na hinihila naman ng kabayo. Ang iba naman ay sa pamamagitan ng paglalakad. Dahil sa sipag, tiyaga, at lakas ng loob ng mga unang tumira dito, ang Balingog East ay napaunlad bilang isang barangay ng Guimba.</p>
                
                <p>Apat na mag-anak o pamilya ang unang tumira dito. Sila ay sina <strong>Gelacio Pascua</strong>, <strong>Cenon Lucas</strong>, <strong>Felipe Rubio</strong>, at <strong>Quitariano Tabangay</strong>. Sila’y dumami at marami na rin ang dumating galing sa iba’t ibang probinsya kagaya ng Pangasinan, Tarlac, Tagalog Region, at pati Visayas at Mindanao. Ilocano ang pangunahing wika ng mga tao dito.</p>
                
                <p>Bukod sa pagsasaka, sila ay nagtatanim din ng mais, mga gulay, at tubo (unas) na ginagawang asukal.</p>
                
                <p>Ipinagdiriwang ang Fiesta ng Barangay tuwing ika-28 at 29 ng buwan ng Abril taon-taon.</p>
            ` 
        },
        "Balingog West": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY BALINGOG WEST</h4>
                <p class="text-muted fw-bold mb-3">Kap. MERLINE G. CINENSE</p>
                
                <p>Noong unang panahon, ang Balingog ay kadawagan. Puro kugon at talahib ang makikita rito at walang mga nakatira, hanggang sa ito ay matuklasan ng mga dayuhang mamamayan at mga karatig-pook na nakakita sa angkop nitong kalupaan para sa pagtatanim ng palay. Nagtayo sila ng mga kubo hanggang sa tuluyan nang nanirahan at nilinis ang lugar. Dumami ang mga nanirahan at ito ay tinawag na <em>“PARANG”</em>, kung saan karamihan sa mga tao ay nanggaling sa Kailokohan (Ilocos).</p>
                
                <p>Dumating ang panahon na napaunlad ang lugar bilang isang ganap na nayon at nagkaroon ng Tenyente del Barrio na si <strong>Tandang Ipe Rubio</strong>. Siya ang nagbansag sa lugar na <strong>“BALI-NGOG”</strong> — mula sa <em>“Bali”</em> (Valley) at <em>“Ngog”</em> (Low). Pinagdugtong ito upang maging <strong>“BALINGOG”</strong> dahil sa mababang kalupaan nito na daanan din ng tubig. Kalaunan, inirehistro ito sa munisipalidad ng Guimba at naging ganap na barangay.</p>
                
                <p>Sa gawing kanluran nito, may ilang pamilya ring nanggaling sa Ilocos na nanirahan bilang isang maliit na nayon. Sa paglipas ng panahon at pag-unlad ng sibilisasyon, ito ay naging <strong>Sitio Balingog</strong>. Ang mga unang pamilyang nanirahan sa sitiong ito ay sina: <strong>Severino Bonilla</strong>, <strong>Menisio Bonilla</strong>, <strong>Segundo Cinense</strong>, <strong>Cesario Simon</strong>, at <strong>Tandang Corpuz</strong>.</p>
                
                <p>Dahil sa kalayuan ng sitio sa sentro ng barangay at kawalan ng mga kalsadang nag-uugnay dito, nagkasundo ang mga mamamayan na ihiwalay na lamang ito upang maging sariling barangay. Ito ang naging dahilan ng paghahati sa dalawa: ang unahang bahagi ay naging <strong>Balingog East</strong>, samantalang ang dating sitio ay naging <strong>Balingog West</strong>.</p>
                
                <p>Ang kauna-unahang Tenyente del Barrio ng Balingog West ay si <strong>Tandang Bero (Severino Bonilla)</strong>, na siyang kauna-unahang namuno at itinuturing na ama ng barangay na ito.</p>
            ` 
        },
        "Banitan": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY BANITAN</h4>
                <p class="text-muted fw-bold mb-3">Kap. CENON C. PINEDA Jr.</p>
                
                <p>Ang Barangay Banitan ay may 3.10 kilometro ang distansya mula sa sentro ng kabayanan kung saan naroon ang Municipal Hall. Nasa silangang (East) bahagi nito ang Barangay Catimon, sa kanlurang (West) bahagi ang Barangay Macatcatuit at Subol, sa hilagang (North) bahagi ang Barangay Bantug, at sa timog (South) naman ang Barangay Balingog East at West.</p>
                
                <p>Ang Barangay Banitan ay sinimulang pamayanan sa pangunguna ng mga Ilocano mula sa San Nicolas, Ilocos Norte. Sila ay kabilang sa malawakang paglilikas noong 1800s upang takasan ang matinding tag-gutom sa Kailokohan at ang sistema ng Tabakalera. Ang mga unang pamilya ay kinabibilangan ng mga Gragasin, Galapon, Dela Cruz, Vilamar, at Coloma. Sinundan ito ng mga Tagalog kagaya ng pamilyang Sarmiento, Cabalar, Francisco, at Ramos mula sa Licab. Noong taong 1923, nagdatingan din ang mga Kapampangan mula sa pamilyang Bautista at Taruc.</p>
                
                <p>Ang mga Kapampangan ay mahilig mamingwit ng palaka tuwing mag-uumpisa ang tag-ulan. Natutunan din ito ng mga Ilocano hanggang sa lumaganap sa buong baryo. Ang tawag dito ng mga Ilocano ay <em>“BANI-IT”</em> (mamingwit ng palaka), at dito raw nagmula ang pangalan ng <strong>BARANGAY BANITAN</strong>. Mayroon ding nagsasabi na ito ay kaugnay sa Banitan Conception. Sa kasalukuyan, ito na ang opisyal at rehistradong pangalan ng barangay.</p>
                
                <p>Ang Kapistahan ng Barangay Banitan ay ipinagdiriwang tuwing ika-8 ng Disyembre.</p>
            ` 
        },
        "Bantug": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BANTUG</h4>
                <p class="text-muted fw-bold mb-3">Kap. ENGRACIO V. CALOSA, JR.</p>
                
                <p>Ang nayon ay isa sa mga naunang barangay na naitatag sa bayan ng Guimba na dating San Juan de Guimba. Ngunit noong Marso 1913 nagmungkahi ang Philippine Commission on Geographical Names na gawin na lamang itong Guimba. Noong Mayo 13, 1913 ay ipinasa ng Gobierno Municipal ang panukalang ang San Juan de Guimba ay tatawagin na lamang na Guimba. Sa taong ding iyon naitatag ang Barangay Bantug.</p>
                
                <p>Sang ayon sa mga matatanda ang barangay ay may napakalawak na lupaing nasasakupan. Ang sakop nito ay umabot mula pa sa Tampac 1 paikot sa Barangay Concepcion na ngayo’y Banitan na ang tawag. Sa katimugang bahagi naman ay ang Barangay Banitari at Balingog East at sa kanluran naman ay ang hangganan ng Macatcatuit. Mangilan – ngilan pa lamang ang mga taong naninirahan noon sa barangay na nagmula sa kalapit na bayan tulad ng San Isidro, Licab at iba pang bayan sa katimugan ng Nueva Ecija. Ang mga sumusunod na naninirahan ay nagmula naman sa lalawigan ng Ilocos. Dahil sa patuloy na pagdagsa ng mga taong nais manirahan sa barangay ang dating sitio ng barangay ay nahiwalay at tinawag na San Roque. Ang sitio sag awing silangan ay tinawag na Cawayan Bugtong.</p>
                
                <p>Lubhang napakaraming makasaysayang pangyayari ang naganap sa nayong ito na naitala maging kasaysayan ng bansa. Isa na nga sa mga kaganapan ito ang Pangalawang Digmaang Pandaigdig. Nagsilbing kampo ng mga sundalong Pilipino ang barangay laban sa mga mananakop na mga Hapones. Nasaksihan at naranasan mismo ng mga naunang taga nayon ang kalupitan at karahasan ng mga Hapones. Ngunit ang mamamayan ng Barangay Bantug sa pamumuno ni Major Germinlano de Leon ay buong giting na lumaban at ipinagtanggol ang mga kabarangay hanggang sa matapos ang digmaan.</p>
                
                <p>Ang kasaysayan ng barangay ay sadyang di – malilimutan dahil na rin sa paslin – saling usapan at pag – uusisa ng bawat henerasyong naninirahan sa barangay. Inalam ang bagay – bagay tungkol sa barangay. Isa na rin sa nais malaman ay kung saan nga ba nagmula at kung paanong tinawag na Bantu gang pangalan ng Barangay.</p>
                
                <p>Gaya nga ng mga kwento mula sa mga matatanda na noon, “ang nayong ito ay magubat na lugar dahil sa napakaraming naglalakihan at mayayabong na mga punong kahoy. Tanging nag dasdas ng kariton at bakas ng mga hayop sa pagitan ng mga puno lamang ang natatanaw” ang kanilang nawika. Isa sa mga naglalakihang punong kahoy ay ang napakalaki at napakataas na punong.</p>
            ` 
        },
        "Bulakid": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BULAKID</h4>
                <p class="text-muted fw-bold mb-3">Kap. ALDRIN DC. URMATAN</p>
                
                <p>Ang bulakid ay nagmula bilang isang barangay, tinawag itong bulakid dahil ito ay kabukiran walang kalsada, walang kuryente, walang mga sasakyan at mahirap ang pinagkukunan ng tubig at umaasa ang mga tao sa tubig ulan at pagpapatayo ng mga bomba. Ang unang naging Kapitan del Barrio sa bulakid ay si Dheso Cabigting, dekada singkwenta at ng mga panahon na iyon ang mga nanirahan dito ay ang mga ni mangilan ngilan lang ang bahay at nakatira dito.</p>
                
                <p>Naging tradisyon dito ang pagdiriwang ng Mahal na Araw, pagkakaroon ng sayawan kapag may kinakasal, pagdiriwang ng Kapistahan tuwing ika – 15 ng Mayo at ang Patron ng magsasaka na si San Isidro Labrador ng Barangay Bulakid at ang lahat ng tradisyon ay ginagawa pa rin hanggang sa kasalukuyan ang mga sumusunod pang Kapitannay sina Lucas Taruc, Jose de Leon, at sa panunungkulan ni Kapitan Ramon Gasmeng Sr. ay naipatayo ang kauna – unahang gusali sa barangay ang Day Care Center, at sa sumunod na panunungkulan ni Kapitan Roberto Manalastas ay naipagawa ang Garabela – Bulakid Road na nauugnay sa highway patungo sa loob ng barangay at naipasemento ang ilang bahagi ng kalsada, at sa panunukulanni Kapitan Cesar de Leon naipatayo ang Barangay Hall, Barangay Health Station at naipagpatuloy na masemento ang lahat ng natirang kalsada ng barangay. Sa kasalukuyan ang barangay Bulakid ay nagkaroon na din ng irigasyon, nawasa, at internet.</p>
                
                <p>Sa kasalukuyan bilang pangangalaga sa barangay nagkakaroon ng paglilinis (clean up drive) na isinasagawa ng mga nanunungkulan tuwing sabado at road clearing na isinasagawa naman ng mga opisyal ng barangay isang beses sa isang buwan. Araw – araw din na may naka duty sa Barangay Hall upang mas mabilis at madaling makapagbigay ng tulong at responde sa pangangailangan ng barangay Bulakid.</p>
            ` 
        },
        "Bunol": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY BUNOL</h4>
                <p class="text-muted fw-bold mb-3">Kap. EDWIN R. AVILLANOZA</p>
                
                <p>Bunol during the 19th century was a thick forest and buri palms were in abundance. These palm trees bore fruits which the early settlers called “buri”, since then the people called the place Bunol which was originated from the fruit of the palms.</p>
                
                <p>The first settlers were the Mateo family, the late Simon Mateo,and his children Valeriano and Dionisio. Simon’s brothers: Matias and Fernando, and another one Roberto Noveno. They migrated from San Nicolas, Ilocos Norte to Victoria Tarlac, and then to this place.</p>
                
                <p>Bunol then was a good hunting ground for wild life especially deers and wild pigs. The early settlers made “caingin” cut down big trees and talahib, making the place clear and suitable for their homes. More settlers was arrived from Ilocos Region via Tarlac and soon the clearing in the area was expanded. Barangay Culong and Cabaruan were once a part of this Barangay as evidence by land titles in these two Barangay declaring Bunol as their location.</p>
                
                <p>After the second world war, Culong and Cabaruan formed into separate Barangay, thereby reducing yhe original territorial area of Bunol, bounded in the North of Barangay Sinulatan, Culong in the South, Cabaruan in the West and Curva in the Municipality of Munoz. It has a physical area of 560 hectares.</p>
            ` 
        },
        "Caballero": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY CABALLERO</h4>
                <p class="text-muted fw-bold mb-3">Kap. LEONARDO DC. GARCIA</p>
                
                <p>Noong unang panahon na ang bansang Pilipinas ay sakop ng dayuhang kastila, may isang munting nayon na dati ay isang masukal at madawang na kung pagmasdan ay halos isa ng masasabing magubat na pook. Ibat-ibang punong kahoy ang tumutubo rito at halos lahat ay tinatawag na “Kabalyero”.</p>
                
                <p>Sa munting gubat na ito ay mayroon nalaki at mataas na punong kabalyero na tumutubo sa gitna ng pook na ito. Noong unang panahon ng paghihimagsik ng mga gerilya ang mga pinuno nito ay dito nagkikita at nagtitipon-tipon at nagpupulong. Mayroon silang tinawag na “Runner” na siyang tagahatid balita sa mga pinunong gerilya. Kapag sinabing kabalyero, alam nan g mga pinuno na may gaganaping pulong o meeting na ang tipanan ay sa malaki at mataas na punong kabalyero sa munting gubat na ito.</p>
                
                <p>Noong lumaya ang ating bansa sa dayuhang kastila, ang pook na iyon ay nanatili na ang tawag ay kabalyero, hanggang dumating at sakupin tayo ng bansang Amerika at ang dating masukal at magubat na pook ay nanatiling pinagalanang Kabalyero.</p>
            ` 
        },
        "Cabaruan": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY CABARUAN</h4>
                <p class="text-muted fw-bold mb-3">Kap. JENNIFER R. ROMANO</p>
                
                <p>Ang Barangay Cabaruan ay dating sitio ng Bunol, Guimba, Nueva Ecija. Ang unang mga naninirahan ay ang pamilya nina Pedro Romano, Carlos Cinense, Fausto Rondon, Benedicto Rondon, Antero Esposo, Patricio Balintag, Dionisio Balintag, Lazaro Frondarina, Cesario Romano at Edmundo Melecotones.</p>
                
                <p>Masukal at kakuhuyan ang dakong ito ng bayan kung kaya’t dito dumadaan ang mga taga bayan papuntang Bunol. Kung may nagtatanong umano kung saan ang daan, ang lagging binabanggit ay “Kabaroanan Nga Uma” na ang ibig sabihin ay “Sa Lupang Bagong Hinawan” at nang lumaon ay tinawag na itong “Cabaruan”.</p>
                
                <p>Ang mga unang namuno sa Sitio Cabaruan ay sina Pedro Romano, Dionisio Balintag at sinundan ni Felomino Melegrito bilang tinyente del barrio kasama si Pedro Ambalina bilang bise o auxiliar.</p>
                
                <p>Taong 1958, pinag – isa at binuo ng PACD ang mga sitio ng Triala, Cabaruan at Culong dahil hindi sapat ang mga mamamayan dito upang makabuo ng isang barangay sapagkat noong panahong iyon upang maging ganap na barangay. Nahalal na Teniente del Barrio si Leonardo Federico.</p>
                
                <p>Taong 1965, naging ganap na barangay ang Cabaruan. Nahalal si Atty. Inocencio Garampil na Punong Bayan at si Rosendo Fabros bilang Kapitan ng Barangay. Ang kanilang panunungkulan ay nagtapos noong pagwawakas ng Martial Law ni dating Pangulong Ferdinand E. Marcos.</p>
                
                <p>Noong 1986, nagtalaga ang PACD ng Officer – in – Charge(OIC) at naitalaga si Mariano R. Melegrito Sr.</p>
                
                <p>Taong 1988, nagkaroon ng halalan at naihalal si Benito R. Melegrito Sr. Pagkatapos ng termino nito, naupo naman bilang Punong Barangay si Silverio Ambalina. Naihalal muli si Benito R. Melegrito Sr. bilang Punong Barangay. Sinundan naman ito ni Marcelo Olvina.</p>
                
                <p>Taong 2018, muling nahalal si Benito R. Melegrito Sr. bilang Punong Barangay at naupo hanggang 2023.</p>
                
                <p>Naihalal naman si Jennifer R. Romano bilang Punong Barangay taong 2023 at kasalukuyang namumuno. Sa kasaysayan ng Barangay Cabaruan, siya ang kauna – unahan at nag – iisang Punong Barangay na babae.</p>
            ` 
        },
        "Caingin Tabing Ilog": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY CAINGIN TABING ILOG</h4>
                <p class="text-muted fw-bold mb-3">Kap. REYNALDO DG. VICTO</p>
                
                <p>Batay sa aming pananaliksik, ang Barangay Caingin Tabing Ilog ay dating tinatawag na <strong>Barrio San Luis</strong> noong unang panahon. Ayon sa mga ninuno, ang lugar na ito ay dating kagubatan at maraming punong-kahoy na nilinis at pinatag lamang ng mga early settlers.</p>
                
                <p>Noong Ikalawang Digmaang Pandaigdig at lumusob ang mga Hapones, pinalitan ang pangalan nito bilang <em>Barrio Caingin Tabing Ilog</em> sapagkat ang pangalang Barrio San Luis ay binabantayan at tinutugis ng mga Hapones sa paniniwalang dito nagtatago ang mga gerilya o tinatawag nilang <em>“Dorobo”</em>.</p>
                
                <p>Sa bisa ng Presidential Decree 557 na ipinalabas noong Setyembre 21, 1976, ang dating Barrio San Luis ay opisyal nang naging <strong>BARANGAY CAINGIN TABING ILOG</strong>.</p>
                
                <p>Tinawag na <strong>“Caingin”</strong> dahil ang mga punong-kahoy ay kinaingin o nilinis ng mga tao, at <strong>“Tabing Ilog”</strong> naman dahil ito ay matatagpuan sa tabi ng <em>Labong River</em>, na siyang pangunahing pinanggagalingan ng tubig na dumadaloy sa mga bukirin.</p>

                <p>Ang mga ninuno ng barangay ay nagbuhat sa mga karatig-barangay at sa kalapit na bayan ng Licab. Sila ay binubuo ng mga pamilyang Ilocano at Tagalog.</p>
                
                <hr class="my-4">
                
                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p class="mb-2">Ang mga naging Capitan del Barrio at Punong Barangay na namuno sa paglipas ng panahon ay sina:</p>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>ANGEL SALVADOR</strong> — CAPITAN DEL BARRIO</li>
                    <li><strong>HERMOGENES FELIPE</strong> — CAPITAN DEL BARRIO</li>
                    <li><strong>FEDERICO LABRADOR</strong> — CAPITAN DEL BARRIO</li>
                    <li><strong>RODOLFO TAYABAS</strong> — BARANGAY CAPTAIN</li>
                    <li><strong>ROMULO CORPUZ</strong> — BARANGAY CAPTAIN</li>
                    <li><strong>ALFREDO ABOGADO</strong> — BARANGAY CAPTAIN</li>
                    <li><strong>CESAR SANTOS</strong> — PUNONG BARANGAY</li>
                    <li><strong>REYNALDO DG. VICTO</strong> — PUNONG BARANGAY (Kasalukuyan)</li>
                </ul>
                
                <hr class="my-4">
                
                <h5 class="fw-bold text-success mb-2">FIESTA AT PATRON</h5>
                <p>Ang Fiesta ng Barangay Caingin Tabing Ilog ay idinadaos tuwing ika-29 ng Abril taon-taon sa karangalan ng kanilang patron na si <strong>St. Margaret</strong>.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">MGA KAUGALIAN</h5>
                <ul>
                    <li>Pagdaraos ng Semana Santa tuwing Mahal na Araw.</li>
                    <li>Pagkakaroon ng Simbang Gabi tuwing sasapit ang Kapaskuhan.</li>
                    <li>Palaro ng Barangay para sa kabataan at pamayanan.</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">INPRASTRAKTURA AT SERBISYO</h5>
                <ul>
                    <li>Pagtatayo ng Multi-Purpose Hall, Basketball Court, at Day Care Center.</li>
                    <li>Sementadong kalsada mula Purok 1 hanggang Purok 3.</li>
                    <li>Pagsasaayos at pagpapaganda ng dating maliit na simbahan.</li>
                    <li>Pagtatag ng mga samahan tulad ng Farmers Association, Senior Citizens, PWD, Damayan ng Barangay, at programang 4Ps para sa mga Indigent Families.</li>
                    <li>Pagpapakarating ng serbisyo ng NAWASA bilang pangunahing pagkukunan ng tubig tuwing tag-araw.</li>
                </ul>
            ` 
        },
        "Calem": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY CALEM</h4>
                <p class="text-muted fw-bold mb-3">Kap. BERNARDO O. GABRIEL</p>
                
                <p>Sa kasaysayan ng Barangay Calem, ayon sa isa sa mga pinakamatandang mamamayan ng Barangay Calem, ang Barangay na ito ay dating sitio ng Barangay Subol. Sa kagustuhan ng maraming mamamayan na makapag sarili, sila ay nagsagawa ng isang pagpupulupong upang ganap na maging Barangay ang Calem kaya hiniling nila na irehistro sa munisipyo ang pagiiging isang Barangay.</p>
                
                <p>Ang mga hindi makakalimutang nagawa ng mga sumusunod na hanggang sa kasalukuyan ay nakikita dito sa aming barangay ay ang pagkakaroon ng kalsada o feeder road na ito ay nagawa noon sa pamumuno ni Barangay Captain Eustaqio Magno. Ang pagkakaroon ng bilaran ng palay o laza sa pamumuno ng naging Barangay Captain Espiridion Padre na ang pondo ay nanggaling sa tao’t taong binibigay ng dating Pangulong Ferdinand E. Marcos Sr. na 5,000 bawat barangay.</p>
                
                <p>Noong panahon ng dating barahgay Captain Gavino Felix Sr. ay binuksan niya ang dating sira sirang gusaling paaralan at pinalitan niya ng isang maayos at konkreto sa tulong ni Mayor Cesar V. Cucio. Sa ngayon ang Barangay Calem ay may kongkretong kalsada na may habang 57 metro sa tulong ni Mayor Jose R. Dizon, sa pamumuno ng Bagong Punong Barangay na si Bernardo O. Gabriel ang Barangay Calem ay napagkalooban ng isang maganda at maayos na gym sa tulong na ibinigay ni Congresswoman Mika Suansing na ngayon ay nagagamit ng Barangay sa mga palaro , pa meeting at iba pang aktibidad sa Barangay. Sa kasalukuyan, makikita ang mga mamamayan ng Barangay Calem kung saan napupunta ang pondo ng Barangay.</p>
            ` 
        },
        "Camiing": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY CAMIING</h4>
                <p class="text-muted fw-bold mb-3">Kap. DAISY MAGANA</p>
                
                <p>Ang Barangay Camiing noon ay isang pook na masukal at magubat. Maraming taga-ibang lugar ang nangangahoy dito, at ang unang taong nangahoy kasama ang kanyang pamilya ay ang nasirang <strong>Turibio Lapurga</strong>.</p>
                
                <p>Isang araw, may mga taong galing sa bayan ng Guimba ang nangahoy dito. Noong nasa gitna na sila ng gubat, isa sa mga matatanda ang nakakita sa mga batang may dala-dalang nagliliwanag na bungang-kahoy. Tinanong niya sa mga bata kung ano ang pangalan nito at sinabi nilang ito ay <em>“Monting”</em>. Humingi ang matanda ng bunga at bumalik sa kanyang mga kasamahan. Nang tanungin siya kung ano ang hawak niyang bunga, sa halip na Monting ay <strong>“CAMIING”</strong> ang kanyang nasabi, at dito nagmula ang pangalan ng lugar.</p>
                
                <p>Noong taong 1925, sa pamumuno ng unang Presidente ng Guimba na si <strong>Ginoong Agustin Vigilia</strong>, ginawang ganap na baryo ang Camiing at nagkaroon ng kauna-unahang Tenyente del Barrio na si <strong>Ginoong Juan Esteban</strong>.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">MGA NINUNO AT PINAGMULAN</h5>
                <p>Ang mga ninunong unang nanirahan sa barangay ay nagmula sa iba't ibang lalawigan:</p>
                <ul class="mb-4">
                    <li><strong>Pamilya Teofilo Abon</strong> — Camiling, Tarlac</li>
                    <li><strong>Pamilya Pagatpatan</strong> — Pura, Tarlac</li>
                    <li><strong>Pamilya Doquilo at Canaway</strong> — Sta. Maria, Ilocos Sur</li>
                    <li><strong>Pamilya Sapla</strong> — Mindanao</li>
                    <li><strong>Pamilya Lajom</strong> — South Cotabato</li>
                </ul>

                <hr class="my-4">
                
                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p class="text-muted small fw-bold mb-2">Former Teniente del Barrio and Punong Barangay:</p>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>JUAN ESTEBAN</strong> — 1910 – 1925</li>
                    <li><strong>FLORENTINO PASCUAL</strong> — 1925 – 1960</li>
                    <li><strong>BONIFACIO SAPIN</strong> — 1960 – 1972</li>
                    <li><strong>TEOFILO ABON</strong> — 1972 – 1975</li>
                    <li><strong>DIONISIO PAGATPATAN</strong> — 1975 – 1980</li>
                    <li><strong>ALFREDO MARZAN</strong> — 1980 – 1987</li>
                    <li><strong>NICOLAS SAPLA</strong> — 1987 – 1989</li>
                    <li><strong>FLORENTINO R. LAJOM</strong> — 1989 – 2002</li>
                    <li><strong>RUBEN L. BAUTISTA</strong> — 2002 – 2013</li>
                    <li><strong>EDUARDO D. CANAWAY</strong> — 2013 – 2018</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">KAUGALIAN AT TRADISYON NOON AT NGAYON</h5>
                <ul class="mb-4">
                    <li><strong>Paggalang:</strong> Patuloy na pagmamano ng mga nakababata sa mga nakatatanda, magulang, at lolo/lola bilang tanda ng respeto.</li>
                    <li><strong>Pamahiin sa Pakikiramay:</strong> Pagpapadasal sa pasiyam, 40 days, at babang luksa. Sa araw ng libing, ang mga nakikipaglibing ay naghuhugas ng pinakuluang dahon at ginagawa ang <em>“tiplak”</em> (pinapalo sa noo ng nakatatanda) upang maiwasan ang pagsakit ng ulo.</li>
                    <li><strong>Pakikipagkapwa:</strong> Tradiyunal na pagtitipon-tipon ng mga kalalakihan kasama ang inuming nakalalasing bilang bahagi ng kwentuhan at samahan.</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">FIESTA AT PATRON</h5>
                <p>Ang Barangay Fiesta ay idinadaos tuwing <strong>ika-12 hanggang ika-15 ng Mayo</strong> kada taon kasabay ng pag-alala sa Patron ng Barangay na si <strong>San Isidro Labrador</strong>.</p>
            ` 
        },
        "Cardinal": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY CARDINAL</h4>
                <p class="text-muted fw-bold mb-3">Kap. ROGELIO V. DELA CRUZ</p>
                
                <p>Noong unang panahon, ang lugar na ito ay napakakapal ng mga punong-kahoy. May munting lugar na malinis sa kalagitnaan nito na siyang pinagtatayoan ng mga bahay ng mga unang nanirahan dito. Karamihan sa mga tao ay galing sa Ilocos Norte sa pangunguna ni <strong>Ginoong Miguel Ponce</strong>, kasama ang <strong>pamilya Dela Cruz</strong> at <strong>pamilya Villamar</strong> na siyang kinikilalang mga tagapagtatag (fundador) ng nasabing lugar.</p>
                
                <p>Sa kanilang pang-araw-araw na gawain, sila ay nagpuputol ng kahoy para sa kanilang pangangailangan at tulong-tulong sa paglilinis ng lupa at pagsasabog ng palay.</p>
                
                <p>Isang araw, may dumating na tatlong lalaki sa lugar na ito na naligaw ng landas papunta sa bayan ng San Juan de Guimba. Ang tatlong lalaki ay kinandili at pinalitaw ng mga mamamayan sa loob ng isang linggo. Marami ang nagtaka kung bakit ang isa sa kanila ay nakasuot ng damit-pari.</p>
                
                <p>Isang umaga, tinipon ng pari ang lahat ng mga naninirahan upang magdaos ng isang misa. Dito nagtaka ang lahat nang sabihin niyang siya ay isang <strong>“Cardinal”</strong> — isang mataas na posisyon sa Simbahang Katoliko — na mayroong misyon sa Bayan ng San Juan de Guimba. Dahil sa pagdaraos ng misa at pagbisita ng nasabing Cardinal, dito kinuha ang pangalan ng baryo na <strong>CARDINAL</strong>, na kalaunang opisyal na inirehistro sa pamahalaan.</p>
            ` 
        },
        "Casongsong": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY CASONGSONG</h4>
                <p class="text-muted fw-bold mb-3">Kap. MARLA A. SEBASTIAN</p>
                
                <p>Ayon sa mga matatanda sa barangay, ang lugar na ito ay dating patag, malawak, at magandang lupain na angkop para sa pagtatanim ng palay, mais, at mga gulay. Ang mga kauna-unahang nanirahan dito ay mga magpipinsan na nanggaling pa sa Ilocos Sur. Nang makitang maganda ang kalupaan, nag-aya pa sila ng kanilang mga kamag-anak mula sa Pangasinan.</p>
                
                <p>Dahil wala pang pangalan ang lugar, pinagpasyahan nilang tawagin itong <strong>CASONGSONG</strong> — mula sa salitang Ilocano na <em>“agkakasinsin nga manangisongsong”</em> na ang ibig sabihin sa Tagalog ay <em>“magpipinsan na mahilig magkayag o mag-aya ng tao”</em>. Ang unang namuno sa komunidad ay si <strong>Ginoong Maximiano Cabatbat</strong>.</p>
                
                <p>Noong matapos ang Pananakop ng mga Hapon, nagkaroon ng kaguluhan sa mga liblib na lugar tulad ng pagnanakaw ng mga alagang hayop (kalabaw, baka, kabayo). Dahil dito, napilitan ang mga residenteng ilipat ang kanilang mga kabahayan malapit sa kalsada at sa kabayanan. Ang nayon ng Casongsong ay nasasakupan noon ng <em>Hacienda Doña Lucia Matias Vda. de Tinio</em> at naging sitio lamang ng Nayon ng Pasong Intsik.</p>
                
                <p>Noong taong 1963, sa ilalim ng pamumuno ni Punong Nayon Florencio Ramos, kasama si Pangalawang Punong Nayon Ignacio Ortiz at Kagawad Emilio Estrada, hiniling nila sa Punong Nayon ng Pasong Intsik na si Ginoong Anacleto Cariaga na gawin nang ganap na nayon ang Casongsong. Sa pamamagitan ng masusing talakayan, naaprubahan ito at noong <strong>1964</strong> ay naging ganap at independent na nayon ang Casongsong.</p>

                <hr class="my-4">
                
                <h5 class="fw-bold text-success mb-3">PAG-UNLAD AT PAMUMUNO</h5>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>ALEJO CAPPAL</strong> — Punong Nayon (1964 – 1967)</li>
                    <li><strong>EMILIO ESTRADA</strong> — Punong Nayon (1968 – 1972)</li>
                </ul>
                
                <p>Sa panunungkulan ni G. Estrada, naipatayo ang Primary School ng Casongsong (Unang Baitang hanggang Ika-apat na Baitang) na may apat na silid-aralan kasama ang Marcos Building. Ang lupang pinagtayuan ay ipinagkaloob ng kanyang mga magulang na sina G. Pastor A. Estrada at Gng. Anacleta C. Balbin, na mga katiwala ng Hacienda Tinio.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">FIESTA AT PATRON</h5>
                <p>Noong Pebrero 7–8, 1970, naganap ang kauna-unahang pamisa at fiesta sa barangay. Sa paglipas ng panahon, inilipat ang pagdiriwang ng Fiesta tuwing <strong>ika-13 ng Disyembre</strong> bilang pagpaparangal sa kanilang patron na si <strong>Sta. Lucia</strong>, na isinasabay rin sa pasasalamat sa panahon ng pag-aani ng palay.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">PAGBABAGO AT MODERNISASYON</h5>
                <p>Sa paglipas ng mga taon, unti-unting umunlad ang barangay: nagkaroon ng kuryente, mga poso at dipwel, simbahan, gilingan ng palay, irigasyon (NIA), at sementadong kalsada patungo sa mga bukirin. Ang mga dating bahay-kubo ay napalitan ng mga konkretong bahay, at ang mga lumang kalesa at kariton ay napalitan ng mga modernong sasakyan at makinaryang pangkabuhayan.</p>
            ` 
        },
        "Catimon": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY CATIMON</h4>
                <p class="text-muted fw-bold mb-3">Kap. LEONARDO A. MARTINEZ</p>
                
                <p>Noong unang panahon, ang Catimon ay isang sitio pa lamang ng Barangay Banitan. Tinawag itong <strong>Catimon</strong> dahil sa napakaraming puno sa lugar na may makakating dahon.</p>
                
                <p>Noong simula, limang pamilya pa lamang ang naninirahan sa limang munting kubo dito: sina <strong>Antonio Gamotea</strong>, <strong>Vicente Espiritu</strong>, <strong>Carlo Magno Fabros</strong>, <strong>Igmejio Domingo</strong>, at <strong>Sony Astrero</strong>. Sa paglipas ng panahon, bumukod ang Catimon upang maging sariling baryo at si Antonio Gamotea ang naging kauna-unahang Tenyente del Barrio.</p>
                
                <p>Umunlad ang baryo sa paglipas ng panahon. Sa panunungkulan ng anak ni Antonio na si <strong>Ignacio Gamotea</strong>, nakipagtulungan siya sa Alkalde ng Bayan ng Guimba upang makapagpatayo ng kauna-unahang paaralan (Grade 1 at Grade 2) at maayos na pansamantalang kalsada. Nang sumunod ang panunungkulan ni <strong>Alipio Bumanlag</strong>, naipagpatuloy ang mga proyekto: naging anim na baitang (complete elementary) ang paaralan, nagkaroon ng elektrisidad, at lalong naipaayos ang mga kalsada.</p>

                <hr class="my-4">
                
                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>ALIPIO BUMANLAG</strong> — 1972 – 1986</li>
                    <li><strong>FAUSTINO GAMOTEA</strong> — 1986 – 1989 (OIC)</li>
                    <li><strong>EFREN BUMANLAG</strong> — 1989 – 1992</li>
                    <li><strong>BENJAMIN LAZARO</strong> — 1992 – 1997</li>
                    <li><strong>EFREN BUMANLAG</strong> — 1997 – 2002</li>
                    <li><strong>BENJAMIN LAZARO</strong> — 2002 – 2005</li>
                    <li><strong>ROBERTA MANZON</strong> — 2005 – 2008</li>
                    <li><strong>ERNESTO MINA</strong> — 2008 – 2023</li>
                    <li><strong>LEONARDO MARTINEZ</strong> — 2023 – Present</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">KAUGALIAN AT TRADISYON</h5>
                <ul class="mb-4">
                    <li>Patuloy na paggunita sa Mahal na Araw sa kabila ng pagkakaiba-iba ng relihiyon.</li>
                    <li>Masayang pagdiriwang ng Pasko at Bagong Taon.</li>
                    <li>Pagmamano bilang paggalang sa mga nakatanda.</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">INPRASTRAKTURA AT SERBISYO</h5>
                <ul>
                    <li>Pagsasemento ng mga pangunahing kalsada sa loob ng barangay.</li>
                    <li>Pagtatayo ng School Gymnasium sa tulong ng Pamahalaang Panlalawigan.</li>
                    <li>Pagtatayo ng Barangay Multi-Purpose Hall.</li>
                </ul>
            ` 
        },
        "Cavite": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY CAVITE</h4>
                <p class="text-muted fw-bold mb-3">Kap. ALFREDO G. ANGEL</p>
                
                <p>Noong unang panahon, ang Cavite ay isang madawag at masukal na lugar. Ito ay daanan ng mga hapon at gerilya noong ikalawang digmaan. Dati-rati ang Barangay na ito ay wala pang pangalan, ngunit isang araw noong panahon ng Hapon ay mayroong isang Dam na tinawag na <em>Kinabite</em>, na gawa ng mga Aleman. Dahil marami na ring tao na naninirahan sa lugar na ito, sila ay bumuo ng pagpupulong at sa ginawa nilang pagpupulong sila ay nagkaisa na tawaging <strong>CAVITE</strong> ang Barangay na ito.</p>
                
                <p>Si Kapitan Berong ang nagparehistro sa gobyerno at nagkaroon ng Land Reform kung saan ang barangay na ito ay nahati-hati sa mga magsasaka. Ang mga naunang Tenyente del Barrio ay sina Pedro Humangos, Fernando Gagarin, Esteban Rigdao, at Feliciano Cordova.</p>
                
                <p>Noong taong 1972, nagkaroon ng halalan at dito ay nahalal si G. Serafio Mata bilang Punong Barangay ng Cavite. Siya pa rin ang nakaupo nang ideklara ang Martial Law, at siya ay nanungkulan mula 1972 hanggang 1986.</p>
                
                <p>Ang Barangay Fiesta ay ipinagdiriwang tuwing ika-13 ng buwan ng Mayo.</p>
            ` 
        },
        "Cawayang Bugtong": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY CAWAYAN BUGTONG</h4>
                <p class="text-muted fw-bold mb-3">Kap. MARCOS G. OBENA</p>
                
                <p>Ang Barangay Cawayan Bugtong ay isang opisyal na barangay na matatagpuan sa bayan ng Guimba, Nueva Ecija. Ang pangalang <strong>“Cawayan”</strong> ay nagmula sa mga puno ng kawayan na napakasagana sa lugar noong unang panahon, habang ang <strong>“Bugtong”</strong> ay idinagdag bilang natatanging pantukoy sa naturang nayon.</p>
                
                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">KASAYSAYAN AT PINAGMULAN</h5>
                <p>Tulad ng maraming baryo sa Guimba, ang Cawayan Bugtong ay nabuo sa pamamagitan ng pagpapalawak ng mga pamayanan ng mga magsasaka noong sinasaka at pinauunlad pa lamang ang malawak na kagubatan at kapatagan ng Nueva Ecija.</p>
                
                <p>Nagsimula ito bilang isang maliit na pamayanan ng mga magsasaka kung saan ang pangunahing kabuhayan ay ang pagtatanim ng palay at iba pang mga pananim sa kapatagan.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">KASALUKUYANG KALAGAYAN</h5>
                <p>Sa paglipas ng panahon, patuloy na lumaki ang populasyon ng Cawayan Bugtong hanggang sa ito ay naging ganap na barangay na may sariling mga institusyong panlipunan, kabilang ang mga paaralang pambata at iba pang pampublikong pasilidad.</p>
            ` 
        },
        "Consuelo": {
            img: "assets/logos.jpg",
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY CONSUELO</h4>
                <p class="text-muted fst-italic">To be uploaded soon...</p>
            `
        },
        "Culong": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY CULONG</h4>
                <p class="text-muted fw-bold mb-3">Kap. DOMINGO D. GARAMPIL</p>
                
                <p>Ang Barangay Culong ay isa lamang sa Sitio ng Barangay Triala noong 1936 hanggang 1953. Noong 1952 ay nilakad ng Puno ng Sitio o Distrito sa Punong Bayan ng Guimba upang mapahiwalay ang Barangay Culong sa Barangay Triala. Nasuri ng Sangguniang Bayan ng Guimba na ang Culong ay may karapatang maging Barangay sapagkat natutugunan noito ang bilang ng pamahayan para maging isang Barangay. Kaya noong 1954 ay idineklara ng Bayan ng Guimba na gawin ng isang Barangay ang Culong.</p>
                
                <p>Bakit tinawag na Culong ang Barangay na ito? Sa kadahilanang ang Culong ay nakalugar sa parang supot o plastic bag na nalinog sa Ilog Baliwag ng dakong Silangan and sa dakong Hilagaan, at sa Timog ay nalinog ng paligid Hacienda Trial at sa Kanluran ay ang Barangay Triala. Kaya kung papasok sa bungad ng Barangay Culong sa kaloob looban nito ay wala kang dadaandang palabas maliban kung babalik kang muli sa pinasukan para makalabas ka sa parang supot o plastic bag, kaya ito tinatawag na Culong.</p>
                
                <p>Ang Barangay Culong ay nagdiriwang ng Barangay Fiesta tuwing ika - 12 hanggang ika – 14 ng buwan ng Abril. Ang Barangay Patron ng Culong ay si San Isidro Labrador, ang Fiesta ng Patron ay nagaganap tuwing sasapit ang ika -15 ng Mayo.</p>
                
                <hr class="my-4">
                
                <h5 class="fw-bold text-success mb-2">MGA KAUGALIAN</h5>
                <p>Nakaugalian nan g Barangay na sa tuwing sasapit ang Mahal na Araw ay nagkakaroon ng pagtitipon ang bawat purok na kung saan dito ay binabasa ang Mahal na Passion n gating Panginoong Hesukristo. Ito ay nagsisimula ng Lunes Santos at matatapos ng Biyernes Santo, bawat pamilya ay may nakatokang araw at oras ng pagdadala ng pagkain sa lugar na kung tawagin ay “kalbaryo”. Ang mga pagkain ito ay pinagsasalu - saluhan ng lahat ng bawat purok.</p>
                
                <hr class="my-4">
                
                <h5 class="fw-bold text-success mb-2">MGA PAGBABAGO SA INFRASTRAKTURA NG BARANGAY</h5>
                <p>Sa pagdaan ng panahon, malaki na ang pinagbago ng barangay, dati ang mga kalsada ay sira sira at napakaputik sa tuwing umuulan, ngunit sa ngayon ay halos lahat ng kalsadang pambarangay ay sementado na, mayroon na ding sariling Barangay Health Station ang Barangay na kung saan doon binabakunahan ang mga bata at nagagamit din ang Center sa mga programang pangkalusugan. Naipagawa na din ang two storey Multi-Purpose Hall, at lahat ng mga kalsada at mga eskinita ay nalagyan na din ng mga street light.</p>
            ` 
        },
        "Escaño": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY ESCAÑO</h4>
                <p class="text-muted fw-bold mb-3">Kap. GODOFREDO F. DALIT</p>
                
                <p>Ang Barangay Escano ay isa sa 64 na Barangay ng Guimba. Ito ay matatagpuan sa Hilagang Kabihasnan ng bayan.</p>
                
                <p>Ang pangalang Escano ay mula sa salitang KULKULABASA, at illang mga mamamayan lamang ang naninirahan dito.</p>
                
                <p>May dumating na Amerikano na nagngangalang KASTANO. Pinangalanang Barangay Kastano ang lugar. Nagmaglaon ay pinagkaisahan ng mga naninirahan dito na tawaging Barangay Escano ang lugar.</p>
            ` 
        },
        "Faigal": {
            img: "assets/logos.jpg",
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY FAIGAL</h4>
                <p class="text-muted fst-italic">To be uploaded soon...</p>
            `
        },
        "Galvan": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY GALVAN</h4>
                <p class="text-muted fw-bold mb-3">Kap. VIRGILIO G. ROSARIO, Sr.</p>
                
                <p>Ang Barangay Galvan ay matatagpuan sa kanluran ng Bayan ng Guimba. Ang lugar na ito ay dating puno ng cogon at mga punong-kahoy na may mga sapang sagana sa mga isda tulad ng dalag at hito.</p>
                
                <p>Noong taong 1920, maraming mamamayan mula sa ibang lugar ang dumating, naglinis ng pook, at nagtayo ng mga kabahayan at sakahan. Nalaman ng mga residente na ang lupain ay pagmamay-ari ni <strong>Ginoong Ernesto Gonzales</strong>, isang maykayang haciendero na pinahintulutan silang magtanim at mag-alaga ng hayop. Ang mga unang pamilya rito ay pinamunuan nina <strong>Jose Aganon</strong>, <strong>Antonio Estabillo</strong>, <strong>Aniceto Viloria</strong>, at <strong>Cornelio Parairo</strong>. Nasundan sila noong 1921 nina <strong>Santiago Yaquitin</strong>, <strong>Maximo Gamboa</strong>, <strong>Modesto Millo</strong>, at <strong>Hipolito Samoy</strong>, pati na si <strong>Teodoro Porlucas</strong> noong 1929.</p>

                <p>Nabili ni <strong>Don Dionisio Galvan</strong> ng Dagupan ang hacienda sa halagang ₱50,000.00. Dito kinuha ang pangalan ng baryo noong taong 1948. Kalaunan, nalipat ang pamamahala kay <em>Mamita</em> ng Cuyapo. Dahil sa pagdami ng tao, nabuo ang dalawang sitio: ang <strong>Mutmuting</strong> at <strong>Otchenta</strong>.</p>
                
                <p>Noong panahon ng kaguluhan dulot ng mga Hukbalahap, naging tagapagtanggol ng mga magsasaka ang PC Commanding Officer na si <strong>Capt. Pabaria</strong>. Ang kabuuang lupang sakahan dito ay umabot sa 200 ektarya, na napapalibutan ng mga barangay ng Manggang Marikit, Partida 1, San Miguel, Lamorito, at San Agustin.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">PAMAMAHALA NG HACIENDA AT PAG-UNLAD</h5>
                <p>Sa panahon ni Don Dionisio Galvan, sina <strong>Ginoong Teodoro Aganon</strong> at <strong>Atty. San Andres</strong> ang naging mga katiwala. Noong 1955, inilipat ang pamamahala kay <strong>Don Buenaventura Guerrero</strong> ng Guimba, at kalaunan ay sinalo ng <strong>Pamilya David</strong> kung saan naging katiwala muli si G. Teodoro Aganon.</p>
                
                <p>Sa ilalim ng Administrasyong Ramon Magsaysay hanggang 1957, ang Sitio Mutmuting ay pinalitan ng pangalang <strong>Mutya</strong> sa tulong ng kawani ng PRRM.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">INPRASTRAKTURA AT IMPRUBMENT</h5>
                <p>Mula sa dating napakaputik na mga kalsada noong unang panahon, ang mga daan sa Barangay Galvan sa kasalukuyan ay ganap nang sementado. Noong taong 1968, nakapagtayo ang barangay ng isang sementado at may bakod na Barangay Plaza na patuloy na nagagamit ng mga kabataan bilang palaruan.</p>
            ` 
        },
        "Guiset": {
            img: "assets/logos.jpg",
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY GUISET</h4>
                <p class="text-muted fst-italic">To be uploaded soon...</p>
            `
        },
        "Lamorito": {
            img: "assets/logos.jpg",
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY LAMORITO</h4>
                <p class="text-muted fst-italic">To be uploaded soon...</p>
            `
        },
        "Lennec": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY LENNEC</h4>
                <p class="text-muted fw-bold mb-3">Kap. MELCHOR E. CABATBAT</p>
                
                <p>Ang Barangay Lennec ay matatagpuan sa hilagang bahagi ng bayan ng Guimba, Nueva Ecija at itinuturing na pinakahuling barangay ng munisipalidad. Noong unang panahon, mangilan-ngilan lamang ang naninirahan dito at ang orihinal na pangalan ng lugar ay <strong>“SAN FRANCISCO”</strong>.</p>
                
                <p>Kalaunan, dinagsa ang lugar ng mga bagong mamamayan mula sa iba't ibang dako. Dahil madalas silang dumating sa oras ng paglubog ng araw — na sa wikang Ilocano ay tinatawag na <em>“LUMLUMNEC TI INIT”</em> — nagpulong ang mga unang residente at nagkaisang palitan ang pangalang San Francisco upang gawing <strong>“LENNEC”</strong>.</p>

                <p>Ang barangay ay nagdaraos ng kanilang taunang Barangay Pasasalamat tuwing <strong>ika-8 ng Disyembre</strong>.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">PAGBABAGO SA INFRASTRAKTURA AT PROGRESO</h5>
                <p>Sa kasalukuyan, marami nang positibong pagbabago at pasilidad ang naipatayo sa Barangay Lennec:</p>
                
                <ul class="mb-4">
                    <li><strong>Ilaw at Kalsada:</strong> May mga street lights at solar lights na sa lahat ng purok at provincial road, at sementado na rin ang mga kanto ng bawat purok.</li>
                    <li><strong>Pampublikong Pasilidad:</strong> May sariling Health Center, Botika ng Barangay, Evacuation Center, Daycare Center, at bagong Multi-Purpose Hall. Mayroon na ring nakalaang Barangay Service vehicle.</li>
                    <li><strong>Mga Proyekto:</strong> Nakatakdang itayo ang isang Gymnasium at Eco-Tourism Park sa Sitio San Felipe at Sitio Bertese.</li>
                    <li><strong>Komersyo at Pamumuhay:</strong> Halos 90% ng mga kabahayan ay gawa na sa semento at may access sa NAWASA. Dumami rin ang mga lokal na negosyo tulad ng mga gasulinahan, agricultural supply, junk shop, at construction supply.</li>
                </ul>
            ` 
        },
        "Macamias": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY MACAMIAS</h4>
                <p class="text-muted fw-bold mb-3">Kap. FORTUNATO P. ALCANTARA JR.</p>
                
                <p>Noong araw, ang Barangay Macamias ay hindi pa rehistradong barangay kundi isang sitio lamang ng Barangay Calem. Dahil mayroong ilog na naghihiwalay sa dalawang lugar at wala pang tulay noon, hindi makadalo ang mga residente sa mga pagpupulong. Dahil dito, napagpasyahan ng mga opisyal na paghiwalayin ang dalawang baryo.</p>
                
                <p>Ang pangalang <strong>“Macamias”</strong> ay hinango mula sa salitang Ilocano na <em>“PAKYAS”</em>, na tumutukoy sa daluyan ng tubig sa naturang lugar.</p>

                <p>Ang mga ninuno ng Barangay Macamias ay nanggaling sa iba't ibang probinsya gaya ng Tarlac, Pangasinan, Bulacan, at mga karatig-bayan ng Guimba.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p class="text-muted small fw-bold mb-2">Mga Naunang Lider at Punong Barangay:</p>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>SERGIO GAGA</strong> — 1920 – 1922</li>
                    <li><strong>AMBROCIO BARNACHEA</strong> — 1922 – 1924</li>
                    <li><strong>AGUSTIN ASTRERO</strong> — 1924 – 1926</li>
                    <li><strong>SOFRONIO VELASCO</strong> — 1926 – 1928</li>
                    <li><strong>FAUSTINO GALINATO</strong> — 1928 – 1930</li>
                    <li><strong>SALVADOR FELIPE, ALEJANDRO VELASCO, RUFINO RAMIREZ, ALEJANDRO GAMIZ</strong></li>
                    <li><strong>ALBERTO GARINO</strong> — 1966 – 1968</li>
                    <li><strong>ONOFRE JOSE SR.</strong> — 1968 – 1982 / 1986 – 1994</li>
                    <li><strong>RICARDO GARINO</strong> — 1982 – 1986</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">FIESTA AT PATRON</h5>
                <p>Ang Barangay Fiesta ay dating ipinagdiriwang tuwing ika-15 ng Disyembre, ngunit inilipat ito sa <strong>ika-21 ng Abril</strong>. Ang pagbabagong ito ay napagkasunduan ng kabarangay upang matapat sa panahon ng anihan sa tag-araw at bilang pasasalamat sa Patron ng Barangay na si <strong>San Pedro Calungsod</strong> para sa masaganang ani.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">KAUGALIAN, TRADISYON AT INPRASTRAKTURA</h5>
                <ul class="mb-4">
                    <li><strong>Kaugalian at Kabuhayan:</strong> Pagtatanim ng palay at pag-aalaga ng mga hayop tulad ng kambing, baka, kalabaw, at baboy.</li>
                    <li><strong>Inprastraktura:</strong> Halos 90% ng mga kalsada sa barangay ay sementado na.</li>
                    <li><strong>Isyu sa Sakahan:</strong> Isa sa mga pangunahing hamon ng barangay ay ang pag-apaw ng Binituan River na nagdudulot ng pagkalubog ng mga pananim.</li>
                </ul>
            ` 
        },
        "Macapabellag": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY MACAPABELLAG</h4>
                <p class="text-muted fw-bold mb-3">Kap. JEFFREY D. CAYOG</p>
                
                <p>Ang Barangay Macapabellag ay isang mistulang kagubatan noong unang panahon. Napakaraming sari – saring punong kahoy na matataas lalo na sa paligid ng ilog. Mangilan – ngilan pa lamang ang mga taong naninirahan sa lugar na ito. Ang tanging pingakakakitaan ng mga tao ay ang pagpupulak ng mga kahoy na panggatong at ginagawang uling para mabenta sa bayan. Hindi gaanong maluwang ang sakahin dito panahong iyon. Tahimik ang lugar na tinaguriang “Roma”, dahil halos ng naninirahan dito ay mga Katoliko.</p>
                
                <p>Ayon sa salaysay ni Lolo Ino, pinakamatandang naninirahan dito,ang Macapabellag ay hango sa mag asawang Mac at Adelag. Ang mag asawang ito bukod sa mababait ay masisipag pa. ang tanging hanapbuhay nila ay ang pagpupulak ng kahoy at pagtitinda ng uling.</p>
                
                <p>Isang araw ay maagang umalis si Mac at nagbilin na isunod na lamang ni Adelag ang kanyang pagkain. Malayo pa si Adelag ay tanaw na niya si Mac at itaas ng punong kahoy na siyang pinupulak. Kitang – kigta niya na unti – unting lumiyad ang bahaging pinupulak ni Mac. Kaya nauna pang bumagsak si Mac kaysa sa kahoy. Napatakbo si Adelag upang saklolohan ang kanyang asawa. Subalit ang isang malaking sanga ay bumagsak pa rin kaya dalawa silang nadaganan at parehong namatay sa lugar na iyon.</p>
                
                <p>Mula noon ay kumalat ang balita tungkol sa nangyari sa dalawa, at mayroong nagmungkahi na pagsamahin ang kanilang pangalan at tinawag na “Macadelag” ang lugar na ito. Hanggang itong lugar ay naging Sitio ng Barangay Cavite, hanggang sa sumapit ang taong 1962. Isang taga Macadelag ang naglakas ng loob na mamuno dito sa Baryong ito ng “ Macapabellag”.</p>
                
                <p>Ang Macapabellag ay nagdiriwang ng Barangay Fiesta tuwing sasapit ang ika – 1 buwan ng Mayo, ang Patron ng Barangay ay si San Juan Evangelista.</p>
                
                <p>Marami na ang naitayong mga istruktura tulad ng Gym, Barangay Hall, Day Care Center, Solar Dryer at iba pa.</p>
            ` 
        },
        "Macatcatuit": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY MACATCATUIT</h4>
                <p class="text-muted fw-bold mb-3">Kap. PATRICIO E. CATABONA JR.</p>
                
                <p>Ang Barangay Macatcatuit ay nasakupan ng Barangay noong 1920’s at ito ay tinawag na Sitio Maranak, and nang lumaon mula sa mga unang apat na pamilya unang nabuo ang pangalang Ma-Cat-Cat-Wit (MA-tamis, CATabon, CATabona at SAwit) ng lumaon ay naging MACATCATUIT.</p>
                
                <p>Ang pamilya ng matamis ay nagmula sa Barangay Bacayao, ang magkapatid na Catabona ay galing di umanoy sa pamilya na mula sa Ilocos at ang pamilya Sawit ay galing rin sa Bacayao.</p>
            ` 
        },
        "Manacsac": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY MANACSAC</h4>
                <p class="text-muted fw-bold mb-3">Kap. ROLANDA L. DOMINGO</p>
                
                <p>Ang Barangay Manacsac ay matatagpuan humigit-kumulang 8 kilometro sa timog ng kabayanan ng Guimba. Noong panahon ng Kastila, ang pangunahing produkto ng lugar ay linga. Habang ang mga magsasaka ay naghihiwalay ng mga binhi sa pamamagitan ng <em>“pagsasagsag”</em>, may dumaang mga sundalong Kastila at tinanong ang pangalan ng lugar. Sa pag-aakalang tinatanong kung ano ang kanilang ginagawa, sumagot ang mga magsasaka ng <em>“NAGSASAGSAG PO”</em>. Mula sa salitang ito, itinala ng mga Kastila ang lugar na <strong>“MANACSAC”</strong>.</p>
                
                <p>Ang mga unang nagtatag at naging lider ng lugar ay sina <strong>Luis Vakilar</strong>, <strong>Abraham Valeroso</strong>, at <strong>Vicente Lanoria</strong>. Hanggang sa kasalukuyan, ang pangalan ni Luis Vakilar ay nakaukit sa kampana ng simbahan sa barangay. Noong 1887, si <strong>Tranquilino Espiritu</strong> ang naging kauna-unahang Tenyente del Baryo.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p class="text-muted small fw-bold mb-2">Mga Naging Lider at Punong Barangay:</p>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>TRANQUILINO ESPIRITU</strong> — 1887 (Unang Tenyente del Barrio)</li>
                    <li><strong>MARTIN VALEROSO & RAYMUNDO NARCISO</strong> — Post-WWII (1952)</li>
                    <li><strong>ESTEBAN VALEROSO, ANATALIO CASTILLO, MELQUIADES LATA</strong></li>
                    <li><strong>VICENTE FERNANDO</strong> — 1972, 1989, 1994</li>
                    <li><strong>CELESTINO FRONDA</strong> — 1986 (OIC matapos ang Snap Election)</li>
                    <li><strong>ENGR. EDUARDO S. CASTILLO</strong> — 1994 – 1997 (OIC) | 1997 – 2010 (Inihalal, 3 Terms)</li>
                    <li><strong>EDUARDO L. VALEROSO</strong> — 2010 – 2018 (2 Terms)</li>
                    <li><strong>ROLANDA L. DOMINGO</strong> — 2018 – Kasalukuyan (Kauna-unahang Babaeng Kapitan)</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">KASAYSAYAN SA PANAHON NG DIGMAAN</h5>
                <p>Noong 1941, sa pagdating ng mga Japanese invaders, ang mga mamamayan ng Manacsac ay lumikas sa mas safe na mga lugar. Noong 1952 lamang sila nagbalik upang muling magtatag ng kanilang pamayanan at pumili ng panibagong pamunuan.</p>
            ` 
        },
        "Maggang Marikit": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY MANGGANG MARIKIT</h4>
                <p class="text-muted fw-bold mb-3">Kap. ROMEO V. GABRIEL</p>
                
                <p>Isang araw, may biyaherong nagtitinda ng asin mula sa Pangasinan at ang kanyang magandang anak na dalaga ang nagpahinga sa lugar na ito. Kumain sila ng mangga, at ang buto nito na itinapon ng dalaga ay pinulot ng isang binatang nagmamanman sa kanila. Itinanim ng binata ang buto at sinabing, <em>“Kapag tumubo ka, pangangalanan kitang Manggang Marikit”</em>, bilang pag-alala sa magandang dilag (ang salitang <em>“marikit”</em> ay nangangahulugang maganda sa Pangasinan). Dito nagmula ang opisyal na pangalan ng barangay.</p>
                
                <p>Ang lugar ay dating sakop ng Hacienda Davis. Nang mabili ni Gonzales ang bahagi nito, nahati ang daanan sa dalawa: ang <strong>Hacienda Gonzales</strong> sa Timog at ang <strong>Davis Enterprises</strong> sa Hilaga.</p>

                <p>Ang mga unang pamilyang nanirahan dito ay sina <strong>Juan Salviejo, Esteban Salonga, Jose Salviejo, at Julian Santiago</strong> na nagmula sa Pura, Tarlac, pati sina <strong>Carlos Vergara at Celso Benitez</strong> mula sa Badoc, Ilocos Norte.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p class="text-muted small fw-bold mb-2">Mga Naging Punong Barangay:</p>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>FELIX SANTOS SR.</strong> — 1968 – 1994</li>
                    <li><strong>ALFREDO TABAGO</strong> — 1994 – 2002</li>
                    <li><strong>CARLOS M. SALVIEJO</strong> — 2002 – 2007</li>
                    <li><strong>JOEY G. SANTIAGO</strong> — 2007 – 2018</li>
                    <li><strong>ROMEO V. GABRIEL</strong> — 2018 – Kasalukuyan</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">MGA KAUGALIAN AT FIESTA</h5>
                <ul class="mb-4">
                    <li><strong>Mahal na Araw:</strong> Nagsisimula ng Lunes Santo hanggang Biyernes Santo, nagtitipon ang bawat purok upang magbasa ng <em>Pasion</em> sa tinatawag na “kalbaryo” kung saan nagpapasalitan ang mga pamilya sa pagdadala ng pagkaing pinagsasaluhan ng lahat.</li>
                    <li><strong>Barangay Fiesta:</strong> Ipinagdiriwang tuwing <strong>ika-14 ng Pebrero</strong>.</li>
                    <li><strong>Fiesta ng Patron (Sto. Rosario):</strong> Ipinagdiriwang tuwing <strong>ika-7 ng Oktubre</strong>.</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">PAGBABAGO SA INFRASTRAKTURA</h5>
                <p>Mula sa dating napakaputik na mga kalsada, halos lahat ng daang pambarangay ay sementado na. Sa ilalim ng pamumuno ni Kap. Romeo V. Gabriel, naipatayo ang sariling <strong>Barangay Health Station</strong>, <strong>Material Recovery Facility (MRF)</strong>, at isang <strong>Two-Story Multi-Purpose Hall</strong> mula sa sariling pondo ng barangay. Kasalukuyan ding ginagawa ang opisina ng Senior Citizen at isang <strong>E-Library</strong> na may mga libreng laptop at printer para sa mga mag-aaral.</p>
            ` 
        },
        "Maturanoc": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY MATURANOC</h4>
                <p class="text-muted fw-bold mb-3">Kap. RAUL C. ROMANO</p>
                
                <p>Nagmula ang pangalan ng barangay sa salitang Ilocano na <em>“MAGMAMANOK”</em>. Noong unang panahon, tatlong maliliit na bahay lamang ang nakatayo sa gitna ng masukal na gubat na ito kung saan naninirahan ang ilang pamilyang Ilocano.</p>
                
                <p>Isang hatinggabi, nagising ang mga residente dahil sa tilaok ng manok. Hinanap nila ang pinagmulan nito ngunit hindi nila matagpuan sa gubat. Sa kanilang pagtatalo ukol sa kaganapan, nabanggit nila ang katagang <strong>“MATURANOC”</strong>, na siyang naging permanenteng pangalan ng barangay mula noon.</p>
                
                <p>Unti-unting naglinis ng pook ang mga mamamayan at gumawa ng sariling daan patungong bayan ng Guimba bago pa man nagkaroon ng National Road. Nagbungkal sila ng lupa upang magtanim ng palay at gulay para sa kanilang ikabubuhay.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p class="text-muted small fw-bold mb-2">Mga Naging Lider at Punong Barangay:</p>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>FRANCISCO ROMANO</strong> — Tenyente del Barrio</li>
                    <li><strong>ALFONSO MALLARI JR.</strong> — Tenyente del Barrio</li>
                    <li><strong>JULIO DUGAY</strong> — Capitan del Barrio (1965 – 1986)</li>
                    <li><strong>JOSE GARCIA</strong> — OIC</li>
                    <li><strong>CONSTANTE BALDO</strong> — Barangay Captain (1997 – 2002)</li>
                    <li><strong>ALBERTO TOLENTINO</strong> — Barangay Captain (2002 – 2007)</li>
                    <li><strong>ZOSIMA ESGUERRA</strong> — Barangay Captain (2011 – 2023)</li>
                    <li><strong>RAUL ROMANO</strong> — Barangay Captain (2023 – Kasalukuyan)</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">KAUGALIAN, FIESTA AT INPRASTRAKTURA</h5>
                <ul class="mb-4">
                    <li><strong>Fiesta at Patron:</strong> Ang Barangay Fiesta at ang Kapistahan ng Patron na <em>Our Lady of Immaculate Conception</em> ay ipinagdiriwang tuwing <strong>ika-8 ng Disyembre</strong>.</li>
                    <li><strong>Mga Kaugalian:</strong> Paggamit ng <em>palakapak</em> tuwing prusisyon sa Biyernes Santo at ang taunang pagdiriwang ng <em>Flores de Mayo</em> tuwing buwan ng Mayo.</li>
                    <li><strong>Inprastraktura:</strong> Pagpapasemento ng mga kalsada sa loob ng barangay, pagpapatayo ng Barangay Hall, at pagkakaroon ng dalawang (2) Gymnasium (isa sa loob ng paaralan at isa para sa barangay).</li>
                </ul>
            ` 
        },
        "Maybubon": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY MAYBUBON</h4>
                <p class="text-muted fw-bold mb-3">Kap. JAIME ALVEZ PIOQUINTO</p>
                
                <p>Dahil sa kalawakan ng kabukiran dito sa barangay Maybubon marami ring mga manananim dito, na sa paghuhukay ng mga tao ng balon o “bulon” sa ilikano sa kabukiran para sa pagpapatubig sa mga pananim ay dito tinawag na MAYBUBON ang barangay Maybubon.</p>
                
                <p>Noong mga unang panahon dito sa barangay, ang nagmamay ari nito ay ang pamilya Pabis, at dumating ang mga kolonyal dito pagkatapos noon ay kinuha ng Land Bank of the Philippines at ito ay ipinamahagi sa mga tao dito sa barangay.</p>
                
                <p>Ang Barangay ng Maybubon ay nagdiriwang ng Barangay Pyesta tuwing sasapit ang ika – 27 at 28 ng buwan ng Abril.</p>
                
                <p>Ang Barangay Patron ng Barangay Maybubon ay si Sta. Lucia, ipinagdiriwang ang Fiesta ng Patron sa tuwing sasapit ang ika – 14 ng buwan ng Disyembre.</p>
                
                <hr class="my-4">
                
                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <table class="table table-bordered text-start">
                    <thead>
                        <tr>
                            <th>TAON</th>
                            <th>PANGALAN</th>
                            <th>POSISYON</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>1992 – 1997</td><td>FERNANDO PAGALING</td><td>BRGY. CAPTAIN</td></tr>
                        <tr><td>1997 – 2002</td><td>ROGELIO D. OLOG</td><td>BRGY. CAPTAIN</td></tr>
                        <tr><td>2002 – 2007</td><td>VIRGILIO M. PIOQUINTO</td><td>BRGY. CAPTAIN</td></tr>
                        <tr><td>2007 – 2012</td><td>ROGELIO D. OLOG</td><td>BRGY. CAPTAIN</td></tr>
                        <tr><td>2012 – 2023</td><td>VIRGILIO M. PIOQUINTO</td><td>BRGY. CAPTAIN</td></tr>
                        <tr><td>2023– PRESENT</td><td>JAIME A. PIOQUINTO</td><td>BRGY. CAPTAIN</td></tr>
                    </tbody>
                </table>
                
                <hr class="my-4">
                
                <h5 class="fw-bold text-success mb-2">MGA KAUGALIAN O TRADISYON</h5>
                <p>Ang mga kaugalian noon at trdisyon na ginagawa noon hanggang ngayon ay ang pagiiging magalang ng mga bata sa mga matatanda. Pagmamano sa mga nakatatanda, pagsasabi ng “po” at “opo”. Ang isa din sa tradisyon noon na hanggang ngayon ay isinasagawa ng buong barangay ay ang pagsapit ng SEMANA SANTA (Holy Week). Nagkakaroon ng kalbaryo ang bawat purok ng barangay. Nagpapasyon o nagbabasa ng dasal ang mga matatanda o bata. Sa naging kasanayan ay nagsisimula ito ng Miyerkules Santo hanggang alas dose ng tanghali ng Biyernes Santo. Nakaugalian din ng barangay na tuwing nagkukulang ng tubig ulan ang mga magsasaka ay nagsasagawa sila ng libot o nagdarasal upang humingi ng biyaya ng tubig sa Panginoon.</p>
            ` 
        },
        "Naglabrahan": {
            img: "assets/logos.jpg",
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY NAGLABRAHAN</h4>
                <p class="text-muted fst-italic">To be uploaded soon...</p>
            `
        },
        "Nagpandayan": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY NAGPANDAYAN</h4>
                <p class="text-muted fw-bold mb-3">Kap. WILLIE E. GUTIERREZ</p>
                
                <p>Taong 1874, ang lugar ng Nagpandayan ay isang malawak at masukal na kagubatan. Unang dumating ang mga taga-Ilocos Norte na sina <strong>Itas Lazatin</strong>, <strong>Joaquin Baldovino</strong>, at ang kanilang mga pamilya upang maglinis ng kagubatan at magbungkal ng lupa para sa kanilang ikabubuhay.</p>
                
                <p>Nagtayo sila ng isang <em>“Pandayan”</em> upang gumawa ng <strong>“Talibong”</strong> — isang uri ng gulok na naging sandata ng mga residente laban sa grupo ng bandidong si Villarobo. Dahil dito, naging bukang-bibig ang pandayan at kalaunan ay tinawag ang lugar na <strong>“NAGPANDAYAN”</strong>.</p>
                
                <p>Nasundan sila ng iba pang pamilya mula Ilocos Norte tulad nina Gregorio Ventura, Andres Ramones, Gregorio Panamilay, Isaac Diego, Esteban Diego, at Modesto Simpliciano na tumulong upang mapalawak pa ang mga bukirin at pamayanan.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">MAHALAGANG TALA SA KASAYSAYAN</h5>
                <ul class="mb-4">
                    <li><strong>Panahon ng Hapones:</strong> Si Angel Esguerra ay hinirang na <em>“Little Mayor”</em> ng Nagpandayan ni Mayor Gil Dizon.</li>
                    <li><strong>1956:</strong> Nabuo at binuksan sa publiko ang kalsada ng Nagpandayan sa pamumuno ni Pangulong Ramon Magsaysay.</li>
                    <li><strong>1958:</strong> Nahalal bilang Konsehal ng Bayan ng Guimba ang taga-Nagpandayan na si Sauro Sulay.</li>
                    <li><strong>Fiesta at Patron:</strong> Ang Barangay Fiesta ay ipinagdiriwang tuwing <strong>ikatlong Linggo ng Abril</strong> para sa Patron ng Barangay na si <strong>San Vicente Ferrer</strong>.</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">MGA PAGBABAGO SA INFRASTRAKTURA AT SERBISYO</h5>
                <ul class="mb-4">
                    <li><strong>Pasilidad at Gusali:</strong> Magandang Barangay Hall na may mga computer, sementadong Gymnasium, at kumpletong Paaralang Elementarya at Mataas na Paaralan (High School).</li>
                    <li><strong>Kalsada at Seguridad:</strong> Konkretong mga kalsada na may mga street lights para sa maliwanag na kapaligiran, pati na rin mga CCTV sa bawat purok.</li>
                    <li><strong>Serbisyo at Transportasyon:</strong> May sariling Ambulansya para sa emerhensya, mga sasakyang panghakot ng basura, at maayos na daluyan ng sapa.</li>
                    <li><strong>Pamamahala:</strong> May mga opisyal na uniporme ang lahat ng nanunungkulan sa barangay bilang pagpapakita ng maayos at propesyonal na paglilingkod.</li>
                </ul>
            ` 
        },
         "Narvacan I": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY NARVACAN I</h4>
                <p class="text-muted fw-bold mb-3">Kap. DANREBB M. BARCELONA</p>
                
                <p>Ang patuloy na pagsisikap ng mga mamamayan nito na maihiwalay bilang isang barangay mula sa Narvacan II ay nagbunga ng kanilang pagkakaisa bilang iisang pamayanan. Sa pag-apruba ng nararapat na awtoridad, ang lugar na binubuo ng hindi hihigit sa 150 kabahayan ay naging isang barangay na tinawag na Narvacan I. Ipinangalan ito mula sa kilalang lugar sa Ilocos Sur kung saan nanirahan nang matagal ang kanilang mga ninuno at mga mamamayan.</p>
                
                <p>Mula noon, nagsimulang magtatag ang Narvacan I ng mga istruktura at samahan upang paunlarin ang diwa ng kasarinlan at pagtitiwala sa sarili, Madali ring nakakakuha ng transportasyon ang mga mamamayan dahil sa maganda nitong lokasyon at topograpiya. Dahil sa matabang lupa, sama-samang lakas-paggawa, at iisang mithiin ng mga mamamayan, nakilala sila bilang mga “masisipag, may pagkakaisa, at maaasahan.”</p>
                
                <p>Ipinagdiriwang ng Narvacan I ang kanilang pista tuwing buwan ng Disyembre bilang paggunita sa kanilang patron na si San Juan de la Cruz.</p>
                
                <p>Sa kasalukuyan, Jumago na ang Narvacan I bilang isang mas malaking barangay na may kabuuang lawak na 1,800,525 metro kuwadrado at populasyong 1,170, na may kabuuang 360 kabahayan. Marami sa mga mamamayan ay propesyonal at nagtatrabaho sa iba’t ibang kumpanya at establisimyento, at ang ilan ay nasa ibang bansa.</p>
                
                <p>Ang mga tao rito ay kabilang sa iba’t ibang relihiyon, at ang karamihan ay nagsasalita ng Tagalog at Ilocano.</p>
            ` 
        },
        "Narvacan II": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY NARVACAN II</h4>
                <p class="text-muted fw-bold mb-3">Kap. GEMMA I. JAVIER</p>
                
                <p>Tinawag ang lugar na <strong>“Narvacan II”</strong> sapagkat ang mga unang naging residente rito ay nanggaling sa bayan ng Narvacan, Ilocos Sur. Si <strong>Tandang Dianong</strong> ang kilalang kauna-unahang nanirahan sa barangay na ito mula sa Ilocos.</p>
                
                <p>Ang tradisyon ng <strong>Pabasa</strong> tuwing Semana Santa ay isa sa mga kaugaliang patuloy na isinasagawa at pinapahalagahan ng mga mamamayan hanggang sa kasalukuyan.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">FIESTA AT PATRON</h5>
                <p>Ang taunang Barangay Fiesta ay idinaraos tuwing <strong>ika-26 hanggang ika-28 ng Abril</strong> bilang pagpaparangal sa Patron ng Barangay na si <strong>San Isidro</strong>.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">INPRASTRAKTURA AT SERBISYO</h5>
                <ul class="mb-4">
                    <li><strong>Semento at Tulay:</strong> Mayroon nang konkretong tulay na nag-uugnay sa barangay, na noong araw ay isang hanging bridge lamang.</li>
                    <li><strong>Pamamahala:</strong> Maayos, maganda, at maaasahan ang serbisyo pampubliko na inilalaan ng mga opisyales ng barangay para sa mga mamamayan.</li>
                </ul>
            ` 
        },
        "Pacac": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY PACAC</h4>
                <p class="text-muted fw-bold mb-3">Kap. CARLITO F. SORIANO</p>
                
                <p>May dalawang bersyon ukol sa pinagmulan ng pangalan ng Barangay Pacac:</p>
                <ul>
                    <li><strong>Unang Bersyon:</strong> Nanggaling sa pangalan ng punong <em>Pacac</em> (tinawag na <em>Antipolo</em> sa Tagalog) na matatagpuan sa masukal na kagubatan noong araw. Ang bunga nito ay ginagawang ulam ng mga naunang residenteng Ilocano.</li>
                    <li><strong>Ikalawang Bersyon:</strong> May isang napakalaking punong Pacac sa bukid malapit sa kalsada patungong Escaño at Yuson. Nagsilbi itong kilalang <em>landmark</em>, terminal ng kalesa, at pahingahan ng mga magsasaka sa tabi ng isang balon. Madalas sabihin ng mga tao, <em>“Apan kami idiay dakkel nga poon ti Pacac”</em> (Pupunta kami sa malaking puno ng Pacac), hanggang sa ito na ang naging pangalan ng baryo.</li>
                </ul>
                
                <p>Ayon sa pananaliksik ni Gng. Caburao, ang tunay na tagapagtatag ng baryo ay si <strong>G. Mateo Antolin</strong> mula sa Sta. Maria, Ilocos Sur. Noong 1922, binili ni <strong>Kapitan Berong Tinio</strong> (isang mayayamang haciendero mula sa Cabanatuan) ang lugar kaya opisyal itong naging baryo. Ang kanyang <em>Engkargado de Hacienda</em> na si <strong>G. Gavino Cabatbat</strong> ang naglinis, nagpaganda sa kabuuan ng pook, at nagpasimula ng piyesta.</p>

                <p>Ang mga orihinal na pamilyang nakadiskubre sa lugar ay sina Mateo Antolin, Lucio Icadious, Severino Catchola, Jose Cabral, Esteban Carbonel, Andres Cabatbat, Rufo Andres, Quintin Centro, Paulino Dayao, at Silvestre Javier.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p class="text-muted small fw-bold mb-2">Mga Naunang Tenyente del Barrio:</p>
                <p class="small text-muted mb-3">Mateo Antolin, Lucio Icadious, Rufo Andres, Esteban Carbonel, Ricardo Roque, Felix Biag, Rufino Paat, Juan Mina, Emilio Tigulo, Alfredo Sawit, Alipio Carbonel, at Leoncio Gabat.</p>

                <p class="text-muted small fw-bold mb-2">Mga Naging Punong Barangay:</p>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>PANTALEON GABAT</strong> — 1964 – 1966</li>
                    <li><strong>ANSELMO MAGBITANG</strong> — 1966 – 1968</li>
                    <li><strong>CONRADO MINA</strong> — 1968 – 1982</li>
                    <li><strong>DANIEL BERNABE</strong> — 1982 – 1986</li>
                    <li><strong>DIVINO MINA</strong> — 1986 – 1992</li>
                    <li><strong>NESTOR ABELLO</strong> — 1992 – 2007</li>
                    <li><strong>CARLITO F. SORIANO</strong> — 2007 – 2013 | 2018 – Kasalukuyan</li>
                    <li><strong>EUGENIA F. GRAGASIN</strong> — 2013 – 2018</li>
                </ul>
            ` 
        },
        "Partida I": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY PARTIDA 1</h4>
                <p class="text-muted fw-bold mb-3">Kap. FERNANDO E. ASTRERO</p>
                
                <p>Noong taong 1970, ang lupa sa haciendang ito ay nabili ni Don Garcia kaya opisyal itong tinawag na <strong>Barangay Partida 1</strong>. Ang mga unang pamilyang nanirahan at nagpasimula sa barangay na ito ay ang mga pamilyang <strong>Asuncion, Cayog, Galo, at Estabillo</strong>.</p>
                
                <p>Ang taunang Barangay Fiesta ay ipinagdiriwang tuwing sumasapit ang buwan ng <strong>Enero</strong>.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">INPRASTRAKTURA AT PASILIDAD</h5>
                <ul class="mb-4">
                    <li><strong>Kalsada:</strong> Noong unang panahon ay baku-bako at hindi madaanan ang mga kalsada, ngunit sa paglipas ng panahon ay halos sementado na ang lahat ng daan sa kasalukuyan.</li>
                    <li><strong>Barangay Plaza:</strong> May sariling sementado at may bakod na plaza na itinatag noong 1970 na patuloy pang pinakikinabangan at nagsisilbing palaruan ng mga kabataan at residente.</li>
                </ul>
            ` 
        },
        "Partida II": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY PARTIDA 2</h4>
                <p class="text-muted fw-bold mb-3">Kap. DANILO M. ORZAME</p>
                
                <p>Bago dumating ang ikalawang digmaang pandaigdig ang pangalan ng pook na ito ay Sitio Nangalisan sakop ng Barangay Partida 1; ang mga unang pamilyang nakatira dito ay sina Gregorio Gallardo, Masimo Alcaide, Cipriano Orzame, Silvestre A. Allera, Sixto Vengco, Dominador Vengco, German Gragasin at Lucio Delim. Karamihan sa mga ito ay buhat sa ibang lugar, sila ay mga mangagawa na naglilinis ng malawak nan a kagubatan. Taniamnan at ginawang bukirin, mga ilan sa kanila ay naglinis ng mga lupain.</p>
                
                <p>Hindi naglaon ang mga ilang naglakbay na nahahanap din ng kanilang titirhan ay dumating dito, karamihan ay mga magsasaka at nag-aalaga ng mga hayop gaya ng kalabaw at baka. Noong taong 1950 humigit kumulang ay naayos ang kalsada at nakapagtayo ng mga poste ng kuryente, nagkaroon ng Elektrisidad sa tulong ng pamahalaan. Ang Municipal Council ay gumawa ng isang resolusyon upang maging barangay, ang dating tinawag na Sitio Nagalisan ay tinatawag na Barangay Partida 2. Noong panahon na iyon at wala ring konsehal.</p>
                
                <hr class="my-4">
                
                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <table class="table table-bordered text-start">
                    <thead>
                        <tr>
                            <th>PUNONG BARANGAY</th>
                            <th>TERMINO/TAON NG PANUNUNGKULAN</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>GREGORIO SANTIAGO</td><td>1946-1949</td></tr>
                        <tr><td>HERMAN GRAGASIN</td><td>1950-1958</td></tr>
                        <tr><td>EUSEBIO CATABONA</td><td>1959-1963</td></tr>
                        <tr><td>SIXTO VENGCO</td><td>1964-1967</td></tr>
                        <tr><td>CIPRIANO P. ORZAME</td><td>1972-1992</td></tr>
                        <tr><td>ABELARDO NEBRE (ACTING)</td><td>1998-2006</td></tr>
                        <tr><td>JIMMY O. DELIM</td><td>2006-2018</td></tr>
                        <tr><td>DANILO M. ORZAME</td><td>2018-PRESENT</td></tr>
                    </tbody>
                </table>
            ` 
        },
        "Pasong Inchik": { 
        img: "assets/logos.jpg", 
        history: `
            <h4 class="fw-bold text-success mb-2">Kasaysayan ng barangay Pasong Inchik</h4>
            
            <p>Noong unang panahon, taong 1890, ang pasong inchik ay isang madawag na lugar at kung tawagin ay KURAL. Mangilan-ngilan ang bahay na nakatirik at kulang kulang sa kabihasnan maliban sa isang bahay kastila na pagaari ng hacienderong kapitan Berong Tinio at ang kanyang asawa na si Doña Bandang ang pangalan, at ganoon din ang isang tindahan ng magasaawng intsik sa paso nang unang tulay sa ilog na ang pangalan ay BINITUAN. Noong taong 1945 nang guluhin ng mga hapones ang bansang Pilipinas. Nadamay ang lahat ng nakatira dito, natatakot ang mga mamamayan, nagsilikas ang mga taga San Jorge at San Vicente sa kani-kanilang mga tirahan, at nagsipag-ebakwit sa mga kabukiran dahil sa takot sa makahayop na asal ng mga Hapones. Taong 1946, hindi nanaig ang bandila ng mga Hapones, dumating ang sandatahang lakas ng Amerika, nagapi ng mga Amerikano ang mga Hapones, at noon ding taong iyon, dahilan sa magasawang intsik sa paso ng tulay ay hindi umalis sa kanilang tahanan ay nadamay na nasawi nang pasabugin ng mga Hapones ang tulay sa Ilog Binituan. At noon na rin nagsimula ang pagsigla ng mga namamaryo sa San Jorge at San Vicente. Nagsipag Baraks ang mga Amerikano nang mayroong kalahating taon sa nasabing Kural. Taong 1947, nagsialis ang mga Amerikano sa bansa na dala ang tagumpay laban sa mga Hapones.</p>
            
            <p>Dahil dito ang mga taga San Jorge at mga taga San Vicente ay hindi na nagsibalik sa naturang baryo, kung hindi ang kanilang ginawa ay nagkaisa dito sa Kural magsipagtayo ng kani-kanilang tahanan, at noon na rin nagsimula ang pagbabago. Unti-unting sumigla ang mga tao at hindi nila malimot ang mag asawang intsik sa paso ng tulay na siyang naging daan upang ang dating isang Kural ay nagging Pasong Inchik at kung tawagin sa ngayon ay Pasong Inchik.</p>
            
            <ul>
                <li>Barangay Pasong Inchik has a land area of 447.42 hectares with the total population of 1,967, it is 2 kilometers away from the town proper of Guimba. It can be reached by tricycle and jeepney.</li>
                <li>Barangay Pasong Inchik celebrates its fiesta every 8<sup>th</sup> day of December as a sign of gratitude for the bounties of the place which includes palay, tomatoe, string beans, squash, santol, upo, and patola.</li>
                <li>In this area of Guimba, its main attraction is their videoke shop, and palay tradings. They still practice old customs and traditions such as pabasa, sinadag, pamamanhikan, and fiesta.</li>
                <li>Some of its barangay facilities are barangay hall, basketball court, multi purpose hall, day care center, plaza, elementary school, and health center.</li>
            </ul>
            
            <p><strong>LAND AREA -</strong> 532.7893 HECTARES</p>
        ` 
        },
        "Saint John District": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY ST. JOHN</h4>
                <p class="text-muted fw-bold mb-3">Kap. LINA CORAZON E. GARAMPIL</p>
                
                <p>Ang kasaysayan ng Barangay St. John ay nakaugnay sa orihinal na pangalan ng bayan na <em>“San Juan de Guimba”</em>, na isinunod sa patron na si <strong>San Juan Evangelista</strong>. Nang hatiin ang kabayanan sa apat na purok dahil sa pagdami ng mamamayan, isa ang San Juan sa mga naitatag na pook na pinamunuan ng Tinyente del Barrio.</p>
                
                <p>Sa pagpapatupad ng Barrio Charter at ng Batas Pambansa Blg. 337, ang purong pook ay naging opisyal na Barangay St. John na may lawak na 23,746 at populasyong 2,027.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p class="text-muted small fw-bold mb-2">Mga Naging Lider at Punong Barangay:</p>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>ELPIDIO ALAS</strong> — 1972 – 1983</li>
                    <li><strong>SANTIAGO PARARUAN SR.</strong> — 1983 – 1986 (OIC)</li>
                    <li><strong>BERNABE MANUEL SR.</strong> — 1986 – 1997</li>
                    <li><strong>PATRICIO ROMANO SR.</strong> — 1997 – 2000</li>
                    <li><strong>MARGARITA M. MAGDURULAN</strong> — 2000 – 2007</li>
                    <li><strong>JEROME CHRISTIAN E. GARAMPIL</strong> — 2010 – 2013</li>
                    <li><strong>ANTONIO D.R. PAGARIGAN</strong> — 2013 – 2017</li>
                    <li><strong>JOSELITO GARAMPIL</strong> — 2017 – 2020</li>
                    <li><strong>GEMMA P. RIMOCAL</strong> — 2020 – 2023</li>
                    <li><strong>LINA CORAZON E. GARAMPIL</strong> — 2023 – Kasalukuyan</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">TRADISYON AT FIESTA</h5>
                <ul class="mb-4">
                    <li><strong>Fiesta at Patron:</strong> Ang Pista ng Barangay at ng Patron na si <strong>San Juan Evangelista</strong> ay ipinagdiriwang tuwing <strong>ika-27 ng Disyembre</strong>.</li>
                    <li><strong>Kaugalian sa Mahal na Araw:</strong> Pagtatayo ng mga <em>kalbaryo</em> sa tatlong purok (Tabaquin, Rico, at Parairo) para sa pagbasa ng Pasyon mula Lunes Santo hanggang Biyernes Santo. Sinusundan ito ng paggawa ng <em>puso-puso</em> tuwing Sabado at ang tanyag na <em>Salubong</em> tuwing Linggo ng Pagkabuhay.</li>
                </ul>
            ` 
        },
                "San Agustin": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY SAN AGUSTIN</h4>
                
                <p>Ayon sa salaysay ng mga taong naunang tumira dito, ang lugar na ito ay napakasukal, maraming mga damo at mga talahib. Subalit dahil sa kanilang kasipagan, unti-unti nilang nilinis ang lugar na ito at ito ay kanilang sininop at pinagyaman. Tinamnan nila ito ng palay at gulay at unti-unti ng umunlad ang lugar na ito. Hanggang dumami na ang mga tumira dito.</p>
                
                <p>May isang pangyayaring walang sinuman ang makapagpapaliwanag kung bakit bumitak ang lupa na may limang daang metro ang haba at may luwang na kalahating metro. Ang lahat ng nakatira dito ay nagtaka sa kanilang nakita at ito marahil sa di inaasahang pangyayari, na sa tanang buhay nila ay noon lamang nangyari, at ang tanong nila sa kanilang sarili ay "bakit nangyari ito" at ang tanging makakasagot sa kanilang katanungan na "bakit" ay ang ating panginoon lamang...</p>
                
                <p>Marami ang nakasaksi sa pangyayari at nakita nila na ang bumitak na lupa ay hugis tao, Ito ay parang isang taong nakaupo. Ito raw ay parang si San Agustin.</p>
                
                <p>Mula noon nagka-isa ang mga taong nakatira dito, na pangalanan ang lugar na ito na San Agustin.</p>
                
                <p>Ang ibang nakasaksi ay nagsilikas na sa iba't-ibang lugar, at karamihan sa kanila ay yumao na at sa ngayon ang Barangay San Agustin ay lumaki na at umunlad.</p>
            ` 
        },
        "San Andres": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY SAN ANDRES</h4>
                <p class="text-muted fw-bold mb-3">Kap. EDDIE A. ASUNCION</p>
                
                <p>Ang Barangay San Andres ay matatagpuan sa hilagang bahagi ng Guimba, mahigit 6 na kilometro mula sa kabayanan. Noong 1924, ang lugar ay masukal na kagubatan. Taong 1930 nang dumating ang unang grupo mula Ilocos Norte sa pamumuno ni <strong>Andres Asuncion</strong>, na pinayuhan ni Ventura Guerero na linisin ang kanlurang bahagi ng lugar. Nasundan ito ng grupo mula Victoria, Tarlac sa pamumuno ni Tomas Mangayayam.</p>
                
                <p>Noong <strong>1932</strong>, opisyal na itinatag ang barangay at ipinangalang <strong>“SAN ANDRES”</strong> bilang pagkilala kay Andres Asuncion sa pangunguna ni Ventura Guerero. Ang lugar ay dating hacienda ng mga Tinio kung saan nagbabayad ang mga magsasaka ng 2 kaban ng palay bawat hektarya bilang buwis. Si <strong>Marcelino Padua</strong> ang naging kauna-unahang guro sa lugar matapos makapagtapos ng pag-aaral.</p>

                <p>Nagsimula ang mabilis na pag-unlad ng barangay nang magawa ang kalsadang nag-uugnay sa Guimba at Talugtug noong 1951.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p class="text-muted small fw-bold mb-2">Mga Naging Lider at Punong Barangay:</p>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>GAUDENCIO ASUNCION & JUANITO GUARIN SR.</strong> — Kapitan del Baryo</li>
                    <li><strong>ADRIANO PADUA, BERNARDINO BAGUISTAN, AGUINALDO MANLAPIG, JOSE PADUA SR.</strong> — Barangay Captains</li>
                    <li><strong>MELITON B. VILORIA</strong> — 1994 – 2007</li>
                    <li><strong>RANDY B. VILORIA</strong> — 2007 – 2008</li>
                    <li><strong>FERNANDO B. ALFONSO</strong> — 2008 – 2010</li>
                    <li><strong>ANGELITO M. GUARIN</strong> — 2010 – 2023</li>
                    <li><strong>EDDIE A. ASUNCION</strong> — 2023 – Kasalukuyan</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">KAUGALIAN, FIESTA AT INPRASTRAKTURA</h5>
                <ul class="mb-4">
                    <li><strong>Fiesta:</strong> Ipinagdiriwang ang Barangay at Patronal Fiesta tuwing <strong>ika-30 ng Nobyembre</strong>.</li>
                    <li><strong>Kaugalian:</strong> Pagtataguyod ng pagbasa ng <em>Pasion</em> mula Lunes Santo hanggang Biyernes Santo sa mga “kalbaryo” ng bawat purok.</li>
                    <li><strong>Pasilidad at Serbisyo:</strong> May sariling Elementary at High School, RHU 3 Health Center, malaking covered court/gym, dalawang Barangay Hall (ang isa ay opisina ng Senior Citizens), at libreng Wi-Fi/computer center sa pamumuno ng SK. Sementado na rin ang mga pangunahing kalsada at interior roads.</li>
                </ul>
            ` 
        },
        "San Bernardino": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY SAN BERNARDINO</h4>
                <p class="text-muted fw-bold mb-3">Kap. FRANCO L. DOMINGO</p>
                
                <p>Ang Barangay San Bernardino ay matatagpuan sa silangang bahagi ng Guimba, humigit-kumulang 8 kilometro ang layo mula sa kabayanan. Dati, ang lugar ay isang madawag na pook na tinawag na <strong>“PARANG”</strong> dahil sa malawak na cogonan, talahiban, at malalaking punongkahoy.</p>
                
                <p>Noong 1910, dumating ang mga unang pamilya upang makipagsapalaran sa pamumuno nina Cipriano Coloma, Juan Pagarigan, Cecilio Lazatin, Tomas Gaspar, Tomas Mangoba, Ciriaco Domingo, Cayetano Corpuz, Hilario Lucero, Bernardino Agdipa, Blas Badua, Grogorio Sawit, at Rufino Lazaro.</p>
                
                <p>Noong Hunyo 1918, sa pamamagitan ng bayanihan, naitayo ang unang paaralan sa kalahating ektaryang lupang donasyon ni Cipriano Coloma. Noong <strong>Marso 1934</strong>, opisyal na pinalitan ng mamamayan ang pangalan ng baryo upang gawing <strong>“SAN BERNARDINO”</strong> bilang pagpaparangal kay <strong>Bernardino Agdipa</strong>, isa sa pinakamatandang nanirahan sa lugar.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p class="text-muted small fw-bold mb-2">Mga Naging Lider at Punong Barangay:</p>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>CIPRIANO COLOMA</strong> — 1918 – 1922 (Tenyente del Baryo)</li>
                    <li><strong>RUFINO LAZATIN</strong> — 1922 – 1926</li>
                    <li><strong>UBALDO GUZMAN</strong> — 1926 – 1932</li>
                    <li><strong>IGNACIO GABRIEL</strong> — 1932 – 1946</li>
                    <li><strong>TEODORICO DOMINGO</strong> — 1946 – 1956</li>
                    <li><strong>CATALINO GASPAR</strong> — 1956 – 1972</li>
                    <li><strong>ALFREDO PAGARIGAN</strong> — 1972 – 1979</li>
                    <li><strong>PIO DOMINGO</strong> — 1982 – 1988</li>
                    <li><strong>VICTORINO GASPAR</strong> — 1988 – 2002</li>
                    <li><strong>MARLON DOMINGO</strong> — 2002 – 2013</li>
                    <li><strong>JESSIE SALVADOR</strong> — 2013 – 2018</li>
                    <li><strong>FRANCO L. DOMINGO</strong> — 2018 – Kasalukuyan</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">FIESTA, PATRON AT INPRASTRAKTURA</h5>
                <ul class="mb-4">
                    <li><strong>Fiesta at Patron:</strong> Ang Kapistahan ng Barangay ay ipinagdiriwang tuwing <strong>Mayo 20</strong> bilang pagpaparangal sa kanilang Patron na si <strong>St. Bernard</strong>.</li>
                    <li><strong>Edukasyon:</strong> Kumpletong paaralan mula Kindergarten hanggang Grade 6 (Elementary) at Grade 7 hanggang Grade 10 (High School), pati na rin air-conditioned Day Care Center.</li>
                    <li><strong>Pasilidad at Serbisyo:</strong> Air-conditioned Barangay Hall, sementadong mga kalsada, solar street lights, CCTV, solar dryer, trompa, simbahan/kapilya, at ang “I Love San Bernardino” marker. Kasalukuyan ding itinatayo ang Gymnasium ng Barangay sa tulong ni Congresswoman Mikaela Angela Suansing.</li>
                </ul>
            ` 
        },
        "San Marcelino": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY SAN MARCELINO</h4>
                <p class="text-muted fw-bold mb-3">Kap. IGMEDIO D. RIRAO</p>
                
                <p>Ang Barangay San Marcelino ay hinango sa pangalan ng may-ari na si DON MARCELINO, nahahati sa dalawang Hacienda ang kabuuan ng makapag-asawa ang dalawang anak na babae na tanging tagapagmana. Hacienda Hector Moreno ang Silangang bahagi at ang Kanlurang bahagi naman ay Hacienda Consuelo Villanueva. Matagal na panahon na pinanguluhan ng mga Haciendero ang lupa na may kasunduan sa mga naglilinis na magsasaka ng 70-30 na hati 70% sa may ari ng lupa 30% naman sa manggagawa sa bukid. Ayon sa mga ninuno ang naglilinis ay pitong katao -lamang na naunang homestead dito.Biglang dumating ang claimant sa lupa na si DON MARCELINO na nagmamay -ari daw sa nilinis ng pitong tao at ginawa silang manggagawa lamng sa lupa. Karamihan sa kanila ay galing sa Ilocos Region at pangasinan at iba pa.</p>
                
                <p>Ang lugar ay pinamahalaan lang ng isang Tenyente del Barrio dahil mangilan -ilan lang ang pamilya na naninirahan sa katauhan ng mapayapang TIMOTEO TABIO, at mga kasamang tagapag-lingkod na sina Lino Villegas, Claudio Diego, Apolinario Quistoria, Adong Bernabe, Islaw Mata at Anong Rapadas. Taong 1936 naitatag na Barrio San Marcelino, ang luwang ng lupa ay 290.3333 sq. meters at 9 kilometers ang layo sa Poblacion ng Bayang Guimba.</p>
                
                <p>Nakaugaliang Ipagngilin ang Mahal na araw, araw ng mga patay, paggalang sa matatanda ang pagmamano, pagsisimba ng mag-anak, tradisyon nandyan pa din ang pagsasaya tuwing bagong taon at pasko . Ang mga ikakasal ay sinusunod pa sa pamamanhikan, magarbong pagdiriwang at handaan.</p>
                
                <p>Ang Fiesta ng Barangay ay nasa proseso pa ng pagpaplano ng mga Opisyales ng Barangay. Wala pang Patron dahil hindi pa tapos ang Chapel ng Barangay at malaki ang pagbabago dahil sa ngayon may mga naipatayo ng mga gusali ng Barangay Hall, Konkretong daan, marami pang dapat ayusin lalo ang Barangay Road sa loob ng barangay na siyang pinagtutuunan ng pansin ng mga namumuno sa aming Barangay.</p>
            ` 
        },
        "San Miguel": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY SAN MIGUEL</h4>
                <p class="text-muted fw-bold mb-3">Kap. RENATO B. BALABA</p>
                
                <p>Ang Barangay San Miguel ay matatagpuan sa kaduluhan ng Guimba, humigit-kumulang 8 kilometro sa lansangang patungo sa Tarlac. Taong 1935 nang dumating sa pook na ito ang mga magsasakang mula sa bayan ng <strong>San Miguel, Bulacan</strong> dahil sa mayamang lupa ng lugar.</p>
                
                <p>Si <strong>G. Amado de Guzman</strong>, na tubo sa San Miguel, Bulacan, kasama ang kaniyang mga kamag-anak ang unang nagtayo ng tirahan at naglinis ng malawak na taniman ng palay. Dahil sa magandang ani, marami pang mga pamilya ang nahikayat na manirahan dito.</p>

                <p>Dahil sa patuloy na pag-unlad ng pook, napagkaisahan ng mga mamamayan sa pamumuno ni G. Amado de Guzman na pangalanang <strong>“SAN MIGUEL”</strong> ang lugar bilang pagkilala sa mga unang migranteng naglinis at nagpaunlad nito.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">FIESTA AT PASILIDAD</h5>
                <ul class="mb-4">
                    <li><strong>Fiesta at Patron:</strong> Ang Pista ng Barangay ay ginaganap tuwing <strong>ika-29 ng Setyembre</strong> na tinatawag na <em>Pista ni Apo San Miguel</em>.</li>
                    <li><strong>Pasilidad:</strong> May sariling pampublikong paaralan para sa kumpletong Elementarya at mayroong malaking Simbahang Katoliko.</li>
                </ul>
            ` 
        },
        "San Rafael": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY SAN RAFAEL</h4>
                <p class="text-muted fw-bold mb-3">Kap. CARLOTA B. STA. ANA</p>
                
                <p>Ang Barangay San Rafael ay isa sa mga agrikultural na barangay na bumubuo sa munisipalidad ng Guimba, matatagpuan malapit sa mga pangunahing daanan tulad ng Cuyapo–Guimba Road.</p>
                
                <p>Nagsimula ang kasaysayan ng lugar noong <strong>Pebrero 20, 1865</strong>, nang dumating ang mga unang migranteng Ilokano upang linisin ang kagubatan at magtanim ng palay sa pook na tinawag noon na <em>“San Juan de Guimba”</em>.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">POPULASYON AT DEMOGRAPIYA</h5>
                <ul class="mb-4">
                    <li><strong>Populasyon:</strong> Ayon sa senso noong taong 2020, ang Barangay San Rafael ay mayroong kabuuang populasyon na <strong>1,623 na katao</strong>.</li>
                </ul>
            ` 
        },
        "San Roque": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY SAN ROQUE</h4>
                <p class="text-muted fw-bold mb-3">Kap. MYRNA J. VILLO</p>
                
                <p>Ang Barangay San Roque ay matatagpuan sa katimugang bahagi ng Guimba, may lawak na humigit-kumulang 200 kilometro parisukat at populasyong nasa 5,000 katao. Noong taong <strong>1865</strong>, dumating ang mga unang pamilya mula Bacarra at Paoay, Ilocos Norte tulad ng mga <strong>Galapon, Padre, Mateo, Capinpuyan, at Cayog</strong>.</p>
                
                <p>Kabilang sa mga naunang nanirahan ang mag-asawang <strong>Jose Padre at Cecilia Villanueva</strong> na nagdala ng imahen ni <strong>San Roque</strong>. Ang kanilang munting altar ay naging dambana ng pananalangin ng mga kapitbahay na madalas gumagaling sa karamdaman. Dahil sa matibay na pananampalataya, napagkasunduan ng mga nakatatanda na piliin si San Roque bilang opisyal na Patron at ipangalan dito ang barangay.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p class="text-muted small fw-bold mb-2">Mga Naging Lider at Punong Barangay:</p>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>DAMASO C. LAPITAN SR.</strong> — 1960 – 1964</li>
                    <li><strong>FLAVIANO B. VILLO</strong> — 1964 – 1972</li>
                    <li><strong>DAMASO C. LAPITAN SR.</strong> — 1972 – 1983</li>
                    <li><strong>CERILO H. ONGAN</strong> — 1983 – 1988</li>
                    <li><strong>CESAR CONDE</strong> — 1988 – 1989</li>
                    <li><strong>DOMINGO P. GALAPON</strong> — 1989 – 1995</li>
                    <li><strong>DAMASO G. LAPITAN JR.</strong> — 1995 – 2007</li>
                    <li><strong>JOSE ARNEL V. GALAPON</strong> — 2007 – 2010</li>
                    <li><strong>NOEL A. GALAPON</strong> — 2010 – 2023</li>
                    <li><strong>MYRNA J. VILLO</strong> — 2023 – Kasalukuyan</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">TRADISYON, FIESTA AT INPRASTRAKTURA</h5>
                <ul class="mb-4">
                    <li><strong>Fiesta at Tradisyon:</strong> Ipinagdiriwang ang Barangay Fiesta tuwing buwan ng <strong>Abril</strong>, at isinasagawa rin ang <em>Flores de Mayo</em> tuwing buwan ng Mayo.</li>
                    <li><strong>Pasilidad at Serbisyo:</strong> Sementadong mga interior roads sa bawat purok, naayos na Barangay Hall, gym sa loob ng paaralan, street lights, Barangay Service vehicle, regular na koleksyon ng basura per purok, at libreng Barangay Certification.</li>
                </ul>
            ` 
        },
        "Sta. Ana": {
            img: "assets/logos.jpg",
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY STA. ANA</h4>
                <p class="text-muted fst-italic">To be uploaded soon...</p>
            `
        },
        "Sta. Cruz": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY STA. CRUZ</h4>
                <p class="text-muted fw-bold mb-3">Kap. DENNIS M. PAGUIA</p>
                
                <p>Noong panahon ng Ikalawang Digmaang Pandaigdig, ang Sta. Cruz ay isang masukal na kagubatan. Dahil sa pagiging tago at malayo nito sa kabayanan, ginawa itong kuta, taguan, at sanayan ng mga kasapi ng <strong>HUKBALAHAP</strong> laban sa mga sundalong Hapones.</p>
                
                <p>Upang matugis ang mga gerilya, nagtayo ng kampo ang mga Hapones sa gitnang bahagi ng Sta. Cruz at nagpagawa ng mga kalsadang pahati at pakrus. Dahil sa hugis ng mga kalsada, tinawag muna ng mga residente ang lugar na <em>“Daang Krus”</em>.</p>

                <p>Hindi naglaon, naging <strong>“Barrio Sta. Cruz”</strong> ang pangalan ng pook matapos diumano makahukay ang mga naninirahan ng isang milagrosong krus na nakakapagpagaling ng maysakit. Ang mga ginawang kalsada ay nakahikayat ng maraming pamilya mula sa Licab, Zaragoza, Aliaga, Isabela, at iba pang bayan upang manirahan dito.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p class="text-muted small fw-bold mb-2">Mga Naging Lider at Punong Barangay:</p>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>EDER DIZON & MENONG GARCIA</strong> — Tinyente del Barrio</li>
                    <li><strong>ERMO MAGALONG</strong> — 1956 – 1960</li>
                    <li><strong>CECILIO SARDIA</strong> — 1960 – 1964</li>
                    <li><strong>APOLINARIO DE GUZMAN</strong> — 1964 – 1986</li>
                    <li><strong>MAXIMO DE GUZMAN</strong> — 1986 – 1987 (OIC)</li>
                    <li><strong>CERIACO DE GUZMAN</strong> — 1987 – 1989 (OIC)</li>
                    <li><strong>JULIUS CEASAR ROMUALDO</strong> — 1989 – 1994</li>
                    <li><strong>ERNESTO DE GUZMAN</strong> — 1994 – 1997</li>
                    <li><strong>FRANCISCO AGUSTIN</strong> — 1997 – 2007</li>
                    <li><strong>BEN T. DE GUZMAN</strong> — 2007 – 2017</li>
                    <li><strong>TEUDOLO R. SINGIT</strong> — 2018 – 2023</li>
                    <li><strong>DENNIS M. PAGUIA</strong> — 2023 – Kasalukuyan</li>
                </ul>
            ` 
        },
        "Sta. Lucia": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY STA. LUCIA</h4>
                <p class="text-muted fw-bold mb-3">Kap. RENATO V. ROMANO</p>
                
                <p>Once upon a time, there was a piece of land considered as forest because a thick underbrushes and trees were only planted in the year 1900, strangers landed over that place, and not long after a rich couple arrived in the name of Don Angel Tinio and Dona Lucia Tinio.</p>
                
                <p>Because this couple was rich and powerful, they made the place as cattle production site and they named the said place as “Nagkuralan”, that was in the year 1920’s.</p>
                
                <p>Few neighbors that the time started cutting trees and cleaned the area for planting rice and vegetables, and again the couple knowing that the area was productive, made the place Hacienda, they named again the place as “Hacienda Tinio”, and finally in the year 1930’s, it became “STA. LUCIA” taken from the name of Dona Lucia Viuda de Tinio.</p>
                
                <p>At the start, Sta. Lucia has only few houses and families living in this Barangay, but later on as years passed, by families from neighboring Barangay’s decided to built a home and stay in this Barangay, and then the resident of Sta. Lucia decided to have their leader known as Barangay Captain. Later on, the late Mayor Severino Bernardino, create a road from Purok – 1 to Purok – 4 which is now the Barangay Road (farm road to market road). That is the beginning of Barangay Sta. Lucia.</p>
                
                <p>Ang Barangay Sta. Lucia ay nagdiriwang taon taon sa tuwing sumasapit ang kaarawan ng mahal na Patron ng Barangay na si Sta. Lucia, tuwing ika – 13 ng Disyembre, Ito ay tinatawag naming Fiesta ng Barangay sa tuwing darating ang araw na ito, ngkakakaroon ng paligsahan at mga palaro.</p>
                
                <p>Sa ngayon, masasabi nating malaki ang ipinagbago ng Sta. Lucia sa pamumuno ni Punong Barangay Renato V. Romano kasama ang lahat ng Sangguniang Barangay. Ang dating maputik at sira sirang daan (farm to market road) na may habang pitong kilometro ay halos sementado na lahat, may 800 meters nalang ang hindi nasesemento.</p>
                
                <p>Ang dating madilim na daan pagdating ng gabi, ngayon ay may mga nakalagay ng mga ilaw at konti nalang at makokompleto na. Nadagdagan narin ng gusali para sa serbisyong kalusugan (Health Center) ng mga naninirahan sa Barangay. Nabuksan na rin ang paaralan (Sta. Lucia Primary School), na dating hindi na nagagamit, sa ngayon ay marami rami na ting mag aaral ang pumapasok dito. May resolusyon na ring naipasa abg Sangguniang Barangay para sa pagpapatayo ng Paaralang Elementarya at may nakalaan ng lote para sa proyektong ito, hinihintay nalang ang approval sa taas. Itto ang katayuan ng Barangay Santa Lucia sa ngayon.</p>
                
                <hr class="my-4">
                
                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p>The first Barangay Captain of Barangay Sta. Lucia is the late Luis Delos Santos, at that time there is a little improvement regarding the situation of the Barangay. After Luis Delos Santos, the second was the late Rolando Bernal, and then followed by the late Melencio Leano, followed by the late Alejandro Bernal, the longest term ever, who was died because of heart attack, and replaced by Carolina Pagaling as OIC, then followed by the late Alvin Libunao, who won after the election, after the death of Alvin Libunao, jerry Leano took the place and won the election, and followed by the active and present and now we call it Punong Barangay, elected Punong Barangay Renato V. Romano.</p>
            ` 
        },
        "Sta. Veronica": { img: "assets/logos.jpg", history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY STA. VERONICA</h4>
                <p class="text-muted fw-bold mb-3">Kap. NOLI DG. DELA CRUZ</p>
                
                <p>Matatagpuan sa hilagang-kanlurang bahagi ng Poblacion ng Guimba, ang Barangay Sta. Veronica ay nabuo matapos ang Liberation noong taong 1946 nang magbalik ang mga mamamayan sa kabayanan at hinati ang lugar sa apat na pangunahing distrito.</p>
                
                <p>Sa panahon ng panunungkulan ni <strong>Lt. Maximiano Cabatbat</strong> bilang Teniente del Barrio, inirekomenda niyang pangalanang <strong>“STA. VERONICA”</strong> ang baryo bilang pagpaparangal sa kaniyang yumaong ina na si <strong>Gng. Veronica Marquez Cabatbat</strong>.</p>

                <p>Mula noong taong <strong>1948</strong>, opisyal nang tinawag na Barangay Sta. Veronica ang pook na ito bilang kabahagi ng sentro ng bayan ng Guimba, Nueva Ecija.</p>
            ` 
        },
        "Sto. Cristo": { img: "assets/logos.jpg", history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY STO. CRISTO</h4>
                <p class="text-muted fw-bold mb-3">Kap. OSCAR M. AGANON</p>
                
                <p>Bago ang Ikalawang Digmaang Pandaigdig, ang pook na ito ay kilala bilang <strong>Sitio Malasin</strong> na bahagi lamang ng Barangay Bacayao. Ang mga unang nanirahan dito ay mga migranteng Ilokano na naglinis ng masukal na kagubatan upang gawing sakahan.</p>
                
                <p>Kabilang sa mga unang pamilya rito ang mga Daguio, Santos, Cardova, Faigal, Cariaga, Tamayo, Mallari, Feliciano, De Guzman, Mateo, Dalusong, Guarin, Villa, at Lumang. Noong dekada '50, nagsimula ang modernisasyon sa pamamagitan ng sementadong kalsada at elektripikasyon mula sa pamahalaan.</p>

                <p>Sa pamamagitan ng resolusyon ng Konseho ng Munisipyo, hinati ang Poblacion sa apat na distrito: Saranay (District 1), St. John (District 2), Sta. Veronica (District 3), at <strong>Sto. Cristo (District 4)</strong>. Ang dating Western Poblacion kasama ang Sitio Malasin ay opisyal nang tinawag na Santo Cristo.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p class="text-muted small fw-bold mb-2">Mga Naging Lider at Punong Barangay:</p>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>MAURO DAGUIO</strong> — 1946 – 1949 (Teniente del Barrio)</li>
                    <li><strong>JOAQUIN CARIAGA</strong> — 1950 – 1959</li>
                    <li><strong>JUAN FELICIANO</strong> — 1959 – 1964</li>
                    <li><strong>FELIX PANTALEON</strong> — 1964 – 1968</li>
                    <li><strong>MANUEL VIOLA</strong> — 1968 – 1971 / 1983 – 1988</li>
                    <li><strong>PEDRO ENRIQUEZ</strong> — 1972 – 1983</li>
                    <li><strong>RUDY COKING</strong> — 1988 – 1992</li>
                    <li><strong>APOLINARIO TAMAYO</strong> — 1992 – 1997</li>
                    <li><strong>NESTOR MEDINA</strong> — 1997 – 2002</li>
                    <li><strong>MAURO PADRE</strong> — 2002 – 2005</li>
                    <li><strong>DOLORES GALAPON</strong> — 2005 – 2007</li>
                    <li><strong>MARCELO DE VERA</strong> — 2007 – 2010</li>
                    <li><strong>JULIUS GREGFORT DG. LUMANG</strong> — 2010 – 2019</li>
                    <li><strong>OSCAR M. AGANON</strong> — 2019 – Kasalukuyan</li>
                </ul>
            ` 
        },
        "Saranay District": {
            img: "assets/logos.jpg",
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY SARANAY DISCTRICT</h4>
                <p class="text-muted fst-italic">To be uploaded soon...</p>
            `
        },
        "Sinulatan": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY SINULATAN</h4>
                <p class="text-muted fw-bold mb-3">Kap. EDGARDO N. RAMIREZ</p>
                
                <p>Ang kasaysayan ng Barangay Sinulatan ay nagpasalin-salin sa bibig ng mga ninuno. Noong unang panahon, kakaunting magsasaka lamang ang naninirahan sa lugar na ito na matatagpuan humigit-kumulang 12 kilometro mula sa kabayanan. Dahil walang kalsada, pilapil lamang ang nagsisilbing daanan ng mga residente lalo na kapag panahon ng tag-ulan.</p>
                
                <p>Ayon sa kwento, may isang naligaw na Hapones sa lugar na humingi ng tulong sa pamamagitan ng pagsulat sa papel gamit ang lapis. Paglipas ng ilang araw matapos siyang matulungang makauwi, ang pangunahing residenteng tumulong sa kaniya ay nakatanggap ng isang liham na walang lagda.</p>

                <p>Mula noon, tinawag ng mga tao ang lugar na <em>“sinulatan ng hapon”</em>. Upang mas maikli at madaling banggitin, opisyal itong tinawag na <strong>“SINULATAN”</strong> na taglay pa rin ng barangay hanggang sa kasalukuyan.</p>
            ` 
        },
        "Subol": { 
            img: "assets/logos.jpg", 
            history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY SUBOL</h4>
                <p class="text-muted fw-bold mb-3">Kap. JIMMY G. NATIVIDAD</p>
                
                <p>Noong panahon taong 1886 ay sakop pa ng mga kastila ang barrio Cibol at ang baryong ito ay may sumisibol na tubig sa mababang bahagi nito at ito ay masagana sa mga pagkain tulad ng suso, mga kuhol at punong kahoy.</p>
                
                <p>At sa sumunod na mga panahon, taong 1960 ay nagbago ang pangalan ng Baryong ito hindi na Cibol kundi ginawang Subol at dahil dito ay may tumayong namuno sa baryong ito at sila’y tinawag na Tenyente at Oksiliary at sila ang nagpabago sa baryong ito.</p>
                
                <p>Noont taong 1983 hanggang 1985 ay ganap nang nagbago at naging Barangay Subol at dahil dito may tinawag ng opisyal ng Barangay at ito ay ang Kapitan, Konsehal, Tresurero at ang sekretaryo ng Barangay.</p>
                
                <p>Hanggang sa ngayon ay patuloy ang pag – asenso ng Barangay Subol. Ang mga kalsada ay sementado na, may mga sasakyan, paaralan at mga simbahan na rin para sa iba’t – ibang relihiyon. At dumami na rin ang pupulasyon at nakakarating na rin ang mga nurse at midwife na nagbibigay bakuna sa mga bata.</p>
                
                <p>Ang Barangay Subol ay nagdiriwang ng Barangay Fiesta tuwing ika – 25 ng Nobyembre, at Patron ng Barangay ay si Santa Catalina.</p>
                
                <p>Sa ngayon patuloy ang pag – unlad at pag – asenso ng Barangay Subol.</p>
            ` 
        },
        "Tampac I": { img: "assets/logos.jpg", history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY TAMPAC I</h4>
                <p class="text-muted fw-bold mb-3">Kap. BEN G. RUFLO</p>
                
                <p>Noong unang panahon, ang Tampac I ay mistulang isang isla na napapalibutan ng mga masukal na sapa at talahiban. Dahil sa kaputian ng mga bulaklak ng talahib na mukhang bulak, unang tinawag ng mga lumang nanirahan ang lugar na <strong>“Bulak”</strong>.</p>
                
                <p>Dahil sa likas na yaman ng pook sa pagsasaka at pangingisda, dumarami ang pamilyang dumayo rito. Naging kaugalian ng mga residente ang mag-organisa ng mga paligsahan tulad ng <em>bunong braso</em> sa isang munting entablado kung saan ang nagwawagi ay itinuturing na <strong>“tampuk”</strong> o pambato ng nayon.</p>

                <p>Noong <strong>1953</strong>, sa pamumuno ni <strong>Ginoong Celino Olanio</strong> bilang Kabesa de Barangay, opisyal na pinalitan ang pangalan ng lugar at ginawang <strong>“TAMPAC I”</strong> na hinango sa salitang <em>tampuk</em>.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p class="text-muted small fw-bold mb-2">Mga Naging Lider at Punong Barangay:</p>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>CELINO OLANIO</strong> — 1953 (Kabesa de Barangay)</li>
                    <li><strong>JOSE VICENTE</strong> — 1960 (Tenyente del Barrio)</li>
                    <li><strong>RODOLFO CAPINPUYAN</strong> — 1962 – 1989 (Barangay Captain)</li>
                    <li><strong>EFREN FLAMENO</strong> — 1989 (Punong Barangay)</li>
                    <li><strong>BEN G. RUFLO</strong> — Kasalukuyan (Punong Barangay)</li>
                </ul>
            ` 
        },
        "Tampac II - III": { img: "assets/logos.jpg", history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY TAMPAC II - III</h4>
                <p class="text-muted fw-bold mb-3">Kap. SATURNINO S. PANGILINAN</p>
                
                <p>Ang Barangay Tampac II – III ay matatagpuan sa timog bahagi ng Guimba, humigit-kumulang 6 na kilometro mula sa kabayanan. May kabuuang lawak ito na <strong>340.3247 ektarya</strong> (kung saan 233.7345 ektarya ay sakahan) at may populasyon na <strong>1,196 na katao</strong>.</p>
                
                <p>Ayon sa kasaysayan, ang mga unang nanirahan dito ay nagmula sa Rehiyon ng Ilocos. Sa kabila ng mga nagdaang bagyo at baha na nakapinsala sa mga karatig-pook, nanatiling ligtas ang pananim sa lugar na ito dahil sa mataas nitong lokasyon. Dahil dito, ipinangalan ang barangay sa salitang <strong>“Tampac”</strong>, na nagmula sa <em>“tambak”</em> o <em>mataas na lugar</em>.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">PASILIDAD AT SERBISYO</h5>
                <ul class="mb-4">
                    <li><strong>Edukasyon at Pananampalataya:</strong> May sariling Paaralang Elementarya, Day Care Center, Kapilya ng Katoliko, at Kapilya ng Iglesia ng Dios.</li>
                    <li><strong>Kalusugan:</strong> Sa gitna ng barangay matatagpuan ang Barangay Health Station (BHS) na nagsisilbi sa limang karatig-barangay (Sta. Cruz, San Bernardino, Tampac I, at Cardinal) sa pangangalaga ng kanilang midwife.</li>
                    <li><strong>Iba pang Pasilidad:</strong> May basketball court na ginagamit ding solar dryer para sa mga produktong agrikultural.</li>
                </ul>
            ` 
        },
        "Triala": { img: "assets/logos.jpg", history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY TRIALA</h4>
                <p class="text-muted fw-bold mb-3">Kap. EDWIN D. LIBUNAO</p>
                
                <p>Ang pangalan ng <strong>Barangay Triala</strong> ay nagmula sa pinagsamang pangalan ng magkapatid na <strong>Donya Trining at Donya Ala</strong>, ang mga anak ng may-ari ng makasaysayang mansyon sa barangay. Si <strong>Kapitan Berong</strong>, o mas kilala bilang si <strong>Col. Casimiro Tinio</strong>, ay naglingkod nang mahabang panahon sa pook na ito.</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">TRADISYON, FIESTA AT PASILIDAD</h5>
                <ul class="mb-4">
                    <li><strong>Fiesta at Patron:</strong> Ipinagdiriwang ang Kapistahan ng Barangay tuwing <strong>Mayo 3 hanggang 5</strong> bilang pagpaparangal sa kanilang Patron, ang <em>Our Lady of the Sacred Heart of Jesus</em>.</li>
                    <li><strong>Kaugalian:</strong> Patuloy na isinasagawa ng mamamayan ang paggunita sa Mahal na Araw sa pamamagitan ng <em>Senakulo</em>, pati na rin ang tradisyunal na pagdiriwang ng Pasko.</li>
                    <li><strong>Inprastraktura:</strong> May sementadong mga kalsada, Simbahan, Paaralan, Barangay Gym, Barangay Hall, at Barangay Health Center.</li>
                </ul>
            ` 
        },
        "Yuson": { img: "assets/logos.jpg", history: `
                <h4 class="fw-bold text-success mb-2">KASAYSAYAN NG BARANGAY YUZON</h4>
                <p class="text-muted fw-bold mb-3">Kap. RENATO S. CONCEPCION, Sr.</p>
                
                <p>Ang Barangay Yuzon ay dating sitio lamang ng Barangay Escano. Nang mahati-hati ang mga malalawak na hacienda (Hacienda de Santos, Gonzales, Davis, Ilagan, at Galvan Estate), ang mga magsasakang Ilokano ay lumipat sa bahaging ito upang mapalapit sa kanilang mga sakahan.</p>
                
                <p>Ipinangalan ang barangay sa apelyido ng isang <em>katiwala</em> ng Hacienda Gonzales. Gitnang bahagi ng dekada '60 nang opisyal itong maitatag bilang nagsasariling barangay ng Guimba sa pagsisikap nina Ginoong Carlos Felipe at Ginoong Alfredo Facunla. Matatagpuan ito sa hangganan ng mga bayan ng Cuyapo, Nampicuan, at Ramos (Tarlac).</p>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-3">POLITICAL HISTORY</h5>
                <p class="text-muted small fw-bold mb-2">Mga Naging Lider at Punong Barangay:</p>
                <ul class="list-unstyled mb-4" style="line-height: 1.8;">
                    <li><strong>JUAN PAGATPATAN</strong> — Unang Ama ng Barangay</li>
                    <li><strong>CARLOS FELIPE</strong> — Punong Barangay</li>
                    <li><strong>ALFREDO FACUNLA</strong> — Punong Barangay (Panahon ng Martial Law)</li>
                    <li><strong>FORTUNATO CABATBAT</strong> — 1982 – 1989</li>
                    <li><strong>CARLITO CASTRO</strong> — Punong Barangay (Nagpasimula ng concrete pavement, tulay, at nagkaloob ng lupa para sa Barangay Hall)</li>
                    <li><strong>RENATO S. CONCEPCION, Sr.</strong> — Kasalukuyang Punong Barangay</li>
                </ul>

                <hr class="my-4">

                <h5 class="fw-bold text-success mb-2">KULTURA AT SERBISYO</h5>
                <ul class="mb-4">
                    <li><strong>Fiesta at Patron:</strong> Ipinagdiriwang ang Kapistahan ng Barangay tuwing <strong>Disyembre</strong> bilang pagpaparangal sa <em>Holy Family</em>.</li>
                    <li><strong>Tradisyon:</strong> May pagsasayaw kapag may ikakasal at mga palaro tuwing Mahal na Araw.</li>
                    <li><strong>Kasalukuyang Gawain:</strong> May lingguhang clean-up drive at araw-araw na duty sa Barangay Hall para sa mabilis na pagtugon sa pangangailangan ng mamamayan.</li>
                </ul>
            ` 
        },
    } 
};

// =========================================================================
// 3. GLOBAL ROUTING FUNCTIONS
// =========================================================================
window.openHistory = function (type) {
    const displayWindow = document.getElementById('history-content-display');
    const target = document.getElementById('dynamic-content-target');
    if (!target || typeof historyData === 'undefined') return;

    if (displayWindow) displayWindow.classList.remove('hidden');
    target.innerHTML = '';

    const pageKey = type.trim().toLowerCase();

    if (pageKey === 'olshco' || pageKey === 'church' || pageKey === 'plaza') {
        const data = historyData[pageKey];
        if (!data) return;
        target.innerHTML = `
            <div class="standard-history-view text-center text-md-start p-2">
                <h2 class="fw-bold mb-3" style="color: #198754;">${data.title}</h2>
                <div class="text-center my-3 w-100">
                    <img src="${data.image}" alt="${data.title}" class="img-fluid rounded shadow-sm w-100" style="height: auto; display: block;" onerror="this.src='https://placehold.co/600x400?text=Image+Not+Found'">
                </div>
                <div class="history-text mt-3 text-muted" style="line-height: 1.8; font-size: 16px;">${data.text}</div>
            </div>
        `;
    } else if (pageKey === 'barangays') {
        const barangayNames = Object.keys(historyData.barangaysList || {});
        if (barangayNames.length === 0) {
            target.innerHTML = `<div class="alert alert-warning text-center">No barangay records found.</div>`;
            return;
        }

        const initialBarangay = barangayNames[0];

        target.innerHTML = `
            <h2 class="fw-bold mb-4 text-center text-md-start" style="color: #198754;">The History of 64 Barangays in Guimba</h2>
            <div class="row g-4">
                <div class="col-md-4">
                    <div id="brgy-buttons-container" class="brgy-sidebar shadow-sm"></div>
                </div>
                <div class="col-md-8">
                    <div id="brgy-info-panel" class="p-4 border rounded shadow-sm">
                        <h3 id="brgy-title" class="fw-bold mb-3" style="color: #198754;">${initialBarangay}</h3>
                        <div class="mb-3 text-center w-100">
                            <img id="brgy-img" src="${historyData.barangaysList[initialBarangay].img}" alt="${initialBarangay}" class="img-fluid rounded shadow-sm w-100" style="height: auto; display: block; cursor: zoom-in;" onclick="window.open(this.src, '_blank')" onerror="this.src='https://placehold.co/600x400?text=Image+Not+Found'">
                        </div>
                        <div id="brgy-text" class="text-muted mb-0" style="line-height: 1.7; font-size: 15px;">${historyData.barangaysList[initialBarangay].history}</div>
                    </div>
                </div>
            </div>
        `;

        const btnContainer = document.getElementById('brgy-buttons-container');
        if (btnContainer) {
            barangayNames.forEach((bName, index) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = `brgy-list-btn ${index === 0 ? 'active' : ''}`;
                btn.textContent = bName;
                btn.addEventListener('click', () => window.switchBarangayView(bName, btn));
                btnContainer.appendChild(btn);
            });
        }
    }

    if (displayWindow) {
        setTimeout(() => displayWindow.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }
};

window.switchBarangayView = function (name, element) {
    document.querySelectorAll('.brgy-list-btn').forEach(btn => btn.classList.remove('active'));
    if (element) element.classList.add('active');

    const data = historyData?.barangaysList?.[name];
    if (!data) return;

    const titleElem = document.getElementById('brgy-title');
    const imgElem   = document.getElementById('brgy-img');
    const textElem  = document.getElementById('brgy-text');

    if (titleElem) titleElem.innerText = name;
    if (imgElem) {
        imgElem.src = data.img;
        imgElem.alt = name;
        imgElem.onclick = () => window.open(imgElem.src, '_blank');
    }
    if (textElem) textElem.innerHTML = data.history;
};

window.closeHistory = function () {
    const displayWindow = document.getElementById('history-content-display');
    if (displayWindow) displayWindow.classList.add('hidden');
};

// =========================================================================
// 4. INITIALIZATION, VIDEO PAUSE, THEME & HISTORY SHOWCASE
// =========================================================================
document.addEventListener('DOMContentLoaded', function () {
    fetchDownloads();
    setInterval(fetchDownloads, 30000);

    const routeToken = document.getElementById('router-page-type');
    if (routeToken) {
        const pageValue = routeToken.value.trim().toLowerCase();
        if (pageValue !== 'home' && pageValue !== '') {
            window.openHistory(pageValue);
            return;
        }
    }

    const buttonMap = {
        'btn-history-olshco': 'olshco',
        'btn-history-church': 'church',
        'btn-history-plaza': 'plaza',
        'btn-history-barangays': 'barangays'
    };
    Object.entries(buttonMap).forEach(([id, key]) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', () => window.openHistory(key));
    });

    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        video.addEventListener('play', function () {
            videos.forEach(other => {
                if (other !== video) other.pause();
            });
        });
    });

    const nsgReveals = document.querySelectorAll('.nsg-reveal');
    if (nsgReveals.length > 0 && 'IntersectionObserver' in window) {
        const nsgObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const staggerDelay = (Array.from(nsgReveals).indexOf(el) % 4) * 90;
                    el.style.transitionDelay = `${staggerDelay}ms`;
                    el.classList.add('is-visible');
                    obs.unobserve(el);
                }
            });
        }, { threshold: 0.12 });

        nsgReveals.forEach(el => nsgObserver.observe(el));
    } else {
        nsgReveals.forEach(el => el.classList.add('is-visible'));
    }

    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeToggleIcon = document.getElementById('themeToggleIcon');

    function syncThemeIcon(theme) {
        if (themeToggleIcon) themeToggleIcon.textContent = theme === 'dark' ? '☀' : '☾';
    }

    syncThemeIcon(document.documentElement.getAttribute('data-theme') || 'dark');

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function () {
            const current = document.documentElement.getAttribute('data-theme') || 'dark';
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            try { localStorage.setItem('nsg_theme', next); } catch (e) {}
            syncThemeIcon(next);
        });
    }

    const splitItems = [
        {
            id: 'olshco',
            img: 'assets/olscho.jpeg',
            tag: 'INSTITUTION',
            name: 'Our Lady of the Sacred Heart College of Guimba',
            meta: 'Guimba, Nueva Ecija • Educational Heritage',
            badgePrimary: 'OLSHCO',
            badgeSecondary: 'EDUCATIONAL HERITAGE',
            stat1Num: '1/4',
            stat1Label: 'Heritage Topic',
            stat2Num: 'OLSHCO',
            stat2Label: 'School Archive',
            stat3Num: 'GUIMBA',
            stat3Label: 'Nueva Ecija',
            heading: 'ACADEMIC ROOTS AND COMMUNITY LEGACY.',
            desc: 'Trace the historical milestones and lasting educational contribution of OLSHCO in Guimba. Click the photo to read the full history.',
            url: 'index.php?page=olshco'
        },
        {
            id: 'church',
            img: 'assets/church.jpg',
            tag: 'LANDMARK',
            name: 'St. John the Evangelist Parish Church',
            meta: 'Guimba, Nueva Ecija • Faith & Heritage',
            badgePrimary: 'PARISH',
            badgeSecondary: 'FAITH & ARCHITECTURE',
            stat1Num: '2/4',
            stat1Label: 'Heritage Topic',
            stat2Num: 'PARISH',
            stat2Label: 'Sacred Landmark',
            stat3Num: 'GUIMBA',
            stat3Label: 'Nueva Ecija',
            heading: 'FAITH AND ARCHITECTURE THROUGH THE YEARS.',
            desc: 'Discover the historical background and enduring presence of Saint Evangelist Church in town. Click the photo to explore its story.',
            url: 'index.php?page=church'
        },
        {
            id: 'plaza',
            img: 'assets/plaza.jpg',
            tag: 'CIVIC SPACE',
            name: 'Guimba Municipal Plaza',
            meta: 'Guimba, Nueva Ecija • Public Square',
            badgePrimary: 'CIVIC SPACE',
            badgeSecondary: 'TOWN SQUARE',
            stat1Num: '3/4',
            stat1Label: 'Heritage Topic',
            stat2Num: 'PLAZA',
            stat2Label: 'Civic Hub',
            stat3Num: 'GUIMBA',
            stat3Label: 'Town Center',
            heading: 'THE HEART OF GATHERINGS AND TOWN LIFE.',
            desc: 'Explore how Guimba Plaza has served as a central civic space and community landmark. Click the photo to view its history.',
            url: 'index.php?page=plaza'
        },
        {
            id: 'barangays',
            img: 'assets/guimba.jpg',
            tag: '64 BARANGAYS',
            name: 'Municipality of Guimba & Its Barangays',
            meta: 'North Nueva Ecija • Local History',
            badgePrimary: '64 BARANGAYS',
            badgeSecondary: 'LOCAL ARCHIVE',
            stat1Num: '4/4',
            stat1Label: 'Heritage Topic',
            stat2Num: '64',
            stat2Label: 'Barangays',
            stat3Num: '1',
            stat3Label: 'Municipality',
            heading: 'EVERY BARANGAY CARRIES LOCAL MEMORY.',
            desc: 'Browse documented origins, stories, and profiles across Guimba and its 64 barangays. Click the photo to open the barangay records.',
            url: 'index.php?page=barangays'
        }
    ];

    const splitImg = document.getElementById('nsgSplitImage');
    const splitPhotoTrigger = document.getElementById('nsgSplitPhotoTrigger');
    const splitTag = document.getElementById('nsgSplitTag');
    const splitName = document.getElementById('nsgSplitName');
    const splitMeta = document.getElementById('nsgSplitMeta');
    const splitBadgePrimary = document.getElementById('nsgSplitBadgePrimary');
    const splitBadgeSecondary = document.getElementById('nsgSplitBadgeSecondary');
    const splitStat1Num = document.getElementById('nsgStatNum1');
    const splitStat1Label = document.getElementById('nsgStatLabel1');
    const splitStat2Num = document.getElementById('nsgStatNum2');
    const splitStat2Label = document.getElementById('nsgStatLabel2');
    const splitStat3Num = document.getElementById('nsgStatNum3');
    const splitStat3Label = document.getElementById('nsgStatLabel3');
    const splitHeading = document.getElementById('nsgSplitHeading');
    const splitDesc = document.getElementById('nsgSplitDesc');

    if (splitImg && splitPhotoTrigger) {
        splitItems.forEach(item => {
            const preload = new Image();
            preload.src = item.img;
        });

        const progressWrap = document.createElement('div');
        progressWrap.className = 'nsg-split-progress';
        const progressBar = document.createElement('div');
        progressBar.className = 'nsg-split-progress-bar';
        progressWrap.appendChild(progressBar);
        splitPhotoTrigger.appendChild(progressWrap);

        const hintPill = document.createElement('span');
        hintPill.className = 'nsg-swipe-hint';
        hintPill.textContent = 'Swipe or Tap to Read →';
        splitPhotoTrigger.appendChild(hintPill);

        const editorialTargets = [splitHeading, splitDesc].filter(Boolean);
        editorialTargets.forEach(el => el.classList.add('nsg-editorial-animate'));

        let stepIdx = 0;
        let autoTimer = null;
        let swapTimeout = null;
        let pointerStartX = 0;
        let wasSwiped = false;
        const AUTO_DELAY = 5500;
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        function resetProgressBar(animate) {
            progressBar.style.transition = 'none';
            progressBar.style.width = '0%';
            if (!animate || prefersReduced) return;
            void progressBar.offsetWidth;
            progressBar.style.transition = `width ${AUTO_DELAY}ms linear`;
            progressBar.style.width = '100%';
        }

        function stopAutoAdvance() {
            if (autoTimer) {
                clearInterval(autoTimer);
                autoTimer = null;
            }
            resetProgressBar(false);
        }

        function startAutoAdvance() {
            if (prefersReduced) return;
            stopAutoAdvance();
            resetProgressBar(true);
            autoTimer = setInterval(() => renderSplitStep(stepIdx + 1, false), AUTO_DELAY);
        }

        function openSelectedHistory() {
            const current = splitItems[stepIdx];
            if (current && current.url) window.location.href = current.url;
        }

        function applyContent(item) {
            splitImg.src = item.img;
            splitImg.alt = `${item.name} — Swipe or tap to view history`;
            if (splitTag) splitTag.textContent = item.tag;
            if (splitName) splitName.textContent = item.name;
            if (splitMeta) splitMeta.textContent = item.meta;
            if (splitBadgePrimary) splitBadgePrimary.textContent = item.badgePrimary;
            if (splitBadgeSecondary) splitBadgeSecondary.textContent = item.badgeSecondary;
            if (splitStat1Num) splitStat1Num.textContent = item.stat1Num;
            if (splitStat1Label) splitStat1Label.textContent = item.stat1Label;
            if (splitStat2Num) splitStat2Num.textContent = item.stat2Num;
            if (splitStat2Label) splitStat2Label.textContent = item.stat2Label;
            if (splitStat3Num) splitStat3Num.textContent = item.stat3Num;
            if (splitStat3Label) splitStat3Label.textContent = item.stat3Label;
            if (splitHeading) splitHeading.textContent = item.heading;
            if (splitDesc) splitDesc.textContent = item.desc;
        }

        function renderSplitStep(index, userInitiated = false, immediate = false) {
            stepIdx = ((index % splitItems.length) + splitItems.length) % splitItems.length;
            const item = splitItems[stepIdx];
            if (!item) return;

            if (userInitiated) stopAutoAdvance();
            else resetProgressBar(true);

            if (immediate || prefersReduced) {
                applyContent(item);
                splitPhotoTrigger.classList.add('is-settled');
                return;
            }

            clearTimeout(swapTimeout);
            splitPhotoTrigger.classList.remove('is-settled');
            splitPhotoTrigger.classList.add('is-transitioning');
            editorialTargets.forEach(el => el.classList.add('is-updating'));

            swapTimeout = setTimeout(() => {
                applyContent(item);
                void splitImg.offsetWidth;
                splitPhotoTrigger.classList.remove('is-transitioning', 'is-swiping-left', 'is-swiping-right');
                splitPhotoTrigger.classList.add('is-settled');
                editorialTargets.forEach(el => el.classList.remove('is-updating'));
            }, 220);
        }

        renderSplitStep(0, false, true);
        startAutoAdvance();

        splitPhotoTrigger.addEventListener('pointerdown', e => {
            pointerStartX = e.clientX;
            wasSwiped = false;
        });

        splitPhotoTrigger.addEventListener('pointermove', e => {
            if (!pointerStartX) return;
            const deltaX = e.clientX - pointerStartX;
            if (Math.abs(deltaX) > 20) {
                splitPhotoTrigger.classList.toggle('is-swiping-left', deltaX < 0);
                splitPhotoTrigger.classList.toggle('is-swiping-right', deltaX > 0);
            }
        });

        splitPhotoTrigger.addEventListener('pointerup', e => {
            const deltaX = e.clientX - pointerStartX;
            pointerStartX = 0;
            splitPhotoTrigger.classList.remove('is-swiping-left', 'is-swiping-right');
            if (Math.abs(deltaX) > 45) {
                wasSwiped = true;
                renderSplitStep(deltaX < 0 ? stepIdx + 1 : stepIdx - 1, true);
            }
        });

        splitPhotoTrigger.addEventListener('pointercancel', () => {
            pointerStartX = 0;
            splitPhotoTrigger.classList.remove('is-swiping-left', 'is-swiping-right');
        });

        splitPhotoTrigger.addEventListener('click', () => {
            if (wasSwiped) { wasSwiped = false; return; }
            openSelectedHistory();
        });

        splitPhotoTrigger.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openSelectedHistory();
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                renderSplitStep(stepIdx - 1, true);
            } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                renderSplitStep(stepIdx + 1, true);
            }
        });

        splitPhotoTrigger.addEventListener('mouseenter', stopAutoAdvance);
    }
});