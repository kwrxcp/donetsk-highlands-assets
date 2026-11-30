(function() {
  'use strict';

  window.FACTS_DB = window.FACTS_DB || {};
  window.FACTS_DB.cities = window.FACTS_DB.cities || {};

  Object.assign(window.FACTS_DB.cities, {
    mariupol: {
      brand: {
        uk: 'АРХІВ МАРІУПОЛЯ',
        en: 'MARIUPOL ARCHIVE',
        pl: 'ARCHIWUM MARIUPOLA',
        bg: 'АРХИВ НА МАРИУПОЛ'
      },
      slogan: {
        uk: 'ДОСЛІДЖУЙ МАРІУПОЛЬ ЗАРАЗ',
        en: 'EXPLORE MARIUPOL NOW',
        pl: 'ODKRYWAJ MARIUPOL TERAZ',
        bg: 'ИЗСЛЕДВАЙ МАРИУПОЛ СЕГА'
      },
      label: {
        uk: 'ЦІКАВИЙ ФАКТ ПРО МАРІУПОЛЬ',
        en: 'FACT ABOUT MARIUPOL',
        pl: 'CIEKAWOSTKA O MARIUPOLU',
        bg: 'ИНТЕРЕСЕН ФАКТ ЗА МАРИУПОЛ'
      },
      facts: {
        uk: [
          "У місті було реалізовано туристичний маршрут із бронзових міні-скульптур архітектора Нільсена, встановлених із кроком у 250 метрів.",
          "Маріуполь заснований у 1778–1780 роках митрополитом Ігнатієм, який вивів православних греків-переселенців із Кримського ханства.",
          "Маріупольський морський торговельний порт є найбільшим і найглибоководнішим портовим комплексом на Азовському морі.",
          "У Маріуполі народився та провів ранні роки видатний художник-пейзажист Архип Іванович Куїнджі.",
          "Архітектурний вигляд центральної частини міста визначали два 11-поверхові будинки зі шпилями (1953 р.) у стилі сталінського ампіру видатного архітектора.",
          "Водопровідна мережа Нільсена протяжністю 21 км, запущена 3 липня 1910 року, до 1911 року обслуговувала 30 тисяч жителів (дві третини населення).",
          "Маріупольський обласний драматичний театр, збудований у 1960 році, був найважливішим культурним осередком півдня регіону.",
          "Маріуполь виступає головним культурним осередком збереження мов та традицій приазовських греків (румеїв та урумів).",
          "У періоди воєнних конфліктів (включаючи події 1943 та 2022 років) підземні фортифікації металургійних заводів та масивні стіни вежі слугували укриттям для тисяч містян."
        ],
        en: [
          "The city featured a walking route of bronze miniature sculptures by architect Nielsen spaced every 250 meters.",
          "Mariupol was founded in 1778–1780 by Metropolitan Ignatius, who led Orthodox Greek settlers out of the Crimean Khanate.",
          "Mariupol Commercial Sea Port is the largest and deepest port complex on the Sea of Azov.",
          "Renowned landscape painter Arkhip Kuindzhi was born and spent his early years in Mariupol.",
          "The architectural look of the city center was shaped by two 11-story buildings with spires (1953) in the Stalinist Empire style.",
          "The 21 km Nielsen water supply network, launched on July 3, 1910, served 30,000 residents — two-thirds of the population — by 1911.",
          "Mariupol Academic Regional Drama Theatre, built in 1960, was the most important cultural venue in the south of the region.",
          "Mariupol serves as the main cultural hub preserving the languages and traditions of Azov Greeks (Rumei and Urum).",
          "During wartime conflicts (including 1943 and 2022), underground fortifications at steel plants and massive tower walls sheltered thousands of residents."
        ],
        pl: [
          "W mieście powstał szlak turystyczny z brązowych minirzeźb architekta Nielsena rozmieszczonych co 250 metrów.",
          "Mariupol założono w latach 1778–1780 za sprawą metropolity Ignacego, który wyprowadził prawosławnych Greków z Chanatu Krymskiego.",
          "Port morski w Mariupolu to największy i najgłębszy kompleks portowy na Morzu Azowskim.",
          "W Mariupolu urodził się i spędził wczesne lata wybitny malarz pejzażysta Archip Kuindżi.",
          "Wygląd architektoniczny centrum miasta kształtowały dwa 11-piętrowe budynki ze szpicami (1953) w stylu socrealistycznego klasycyzmu.",
          "Sieć wodociągowa Nielsena o długości 21 km, uruchomiona 3 lipca 1910 roku, już w 1911 roku obsługiwała 30 tysięcy mieszkańców (dwie trzecie ludności).",
          "Obwodowy Teatr Dramatyczny w Mariupolu, zbudowany w 1960 roku, był najważniejszym ośrodkiem kulturalnym południa regionu.",
          "Mariupol jest głównym ośrodkiem pielęgnowania języków i tradycji Greków azowskich (Rumejów i Urumów).",
          "Podczas konfliktów zbrojnych (w tym w 1943 i 2022 roku) podziemne fortyfikacje zakładów hutniczych oraz grube mury chroniły tysiące mieszkańców."
        ],
        bg: [
          "В града бе създаден туристически маршрут от бронзови минискулптури на архитект Нилсен, разположени през 250 метра.",
          "Мариупол е основан през 1778–1780 г. от митрополит Игнатий, който извежда православни гърци преселници от Кримското ханство.",
          "Морското търговско пристанище на Мариупол е най-големият и най-дълбоководен пристанищен комплекс в Азовско море.",
          "В Мариупол е роден и прекарва ранните си години бележитият художник пейзажист Архип Куинджи.",
          "Архитектурният облик на центъра се определя от две 11-етажни сгради със шпилове (1953 г.) в стил сталински ампир.",
          "Водопроводната мрежа на Нилсен с дължина 21 км, пусната на 3 юли 1910 г., до 1911 г. обслужва 30 хиляди жители (две трети от населението).",
          "Мариуполският областен драматичен театър, построен през 1960 г., е най-важният културен център в южната част на региона.",
          "Мариупол е основен културен център за съхраняване на езиците и традициите на приазовските гърци (румеи и уруми).",
          "По време на военни конфликти (включително през 1943 и 2022 г.) подземните укрепления на металургичните заводи и масивните стени приютяват хиляди жители."
        ]
      }
    },

    pokrovsk: {
      brand: {
        uk: 'АРХІВ ПОКРОВСЬКА',
        en: 'POKROVSK ARCHIVE',
        pl: 'ARCHIWUM POKROWSKA',
        bg: 'АРХИВ НА ПОКРОВСК'
      },
      slogan: {
        uk: 'ДОСЛІДЖУЙ ПОКРОВСЬК ЗАРАЗ',
        en: 'EXPLORE POKROVSK NOW',
        pl: 'ODKRYWAJ POKROWSK TERAZ',
        bg: 'ИЗСЛЕДВАЙ ПОКРОВСК СЕГА'
      },
      label: {
        uk: 'ЦІКАВИЙ ФАКТ ПРО ПОКРОВСЬК',
        en: 'FACT ABOUT POKROVSK',
        pl: 'CIEKAWOSTKA O POKROWSKU',
        bg: 'ИНТЕРЕСЕН ФАКТ ЗА ПОКРОВСК'
      },
      facts: {
        uk: [
          "У Гришиному (Покровську) з 1904 по 1908 рік жив і працював видатний композитор Микола Леонтович, автор всесвітньо відомої обробки пісні «Щедрик» (Carol of the Bells).",
          "На станції Гришине Леонтович організував один із перших хорів із робітників-залізничників та місцевої молоді.",
          "Іменем Леонтовича в Покровську названо дитячу музичну школу, одну з центральних вулиць, а з 2017 року засновано міську премію його імені.",
          "Залізничний вузол Покровська історично з'єднував Донецький вугільний басейн із Дніпровським промисловим регіоном та центральною Україною.",
          "На межі XIX та XX століть село Гришине було великим ярмарковим центром, що спеціалізувався на торгівлі зерном та великою рогатою худобою.",
          "Після 2014 року до Покровська було евакуйовано Донецький національний технічний університет (ДонНТУ) — найстаріший вищий технічний навчальний заклад регіону.",
          "У міському сквері встановлено бронзовий пам'ятник Миколі Леонтовичу, що зображує композитора в період його роботи над хоровими партитурами.",
          "Головна рекреаційна зона Покровська — парк «Ювілейний» — пройшла масштабну реконструкцію та стала однією з найсучасніших паркових локацій краю.",
          "Залізничний вокзал Покровська зберіг елементи цегляної еклектичної архітектури кінця XIX століття.",
          "Покровськ відомий своїми спортивними школами з регбі, настільного тенісу та східних єдиноборств, які виховали призерів європейських першостей."
        ],
        en: [
          "In Hryshyne (Pokrovsk), from 1904 to 1908, renowned composer Mykola Leontovych — creator of the world-famous arrangement 'Shchedryk' (Carol of the Bells) — lived and worked.",
          "At Hryshyne station, Leontovych organized one of the first choirs made up of railway workers and local youth.",
          "Pokrovsk's children's music school and a central street are named after Leontovych, and since 2017 the city has awarded an annual prize in his name.",
          "The Pokrovsk railway junction historically linked the Donets coal basin with the Dnipro industrial region and central Ukraine.",
          "At the turn of the 19th and 20th centuries, the village of Hryshyne was a major fair center specializing in grain and cattle trade.",
          "After 2014, Donetsk National Technical University (DonNTU) — the oldest technical university in the region — was relocated to Pokrovsk.",
          "A bronze monument to Mykola Leontovych stands in the city park, depicting him during his work on choral scores.",
          "Pokrovsk's main recreation area, Yuvileinyi Park, underwent major renovation and became one of the most modern park spaces in the region.",
          "Pokrovsk's railway station preserved elements of late-19th-century eclectic brick architecture.",
          "Pokrovsk is known for its sports schools in rugby, table tennis, and martial arts that have trained European championship medalists."
        ],
        pl: [
          "W Hryszynem (Pokrowsku) w latach 1904–1908 mieszkał i tworzył wybitny kompozytor Mykoła Łeontowycz, autor słynnego opracowania „Szczedryka” (Carol of the Bells).",
          "Na stacji Hryszyn Łeontowycz założył jeden z pierwszych chórów złożony z kolejarzy i miejscowej młodzieży.",
          "Imię Łeontowycza noszą w Pokrowsku dziecięca szkoła muzyczna oraz jedna z głównych ulic, a od 2017 roku przyznawana jest nagroda miejska jego imienia.",
          "Węzeł kolejowy w Pokrowsku historycznie łączył Zagłębie Donieckie z okręgiem przemysłowym nad Dnieprem oraz centralną Ukrainą.",
          "Na przełomie XIX i XX wieku wieś Hryszyn była dużym ośrodkiem jarmarcznym, słynącym z handlu zbożem i bydłem.",
          "Po 2014 roku do Pokrowska ewakuowano Doniecki Narodowy Uniwersytet Techniczny (DonNTU) — najstarszą uczelnię techniczną regionu.",
          "W miejskim skwerze stoi brązowy pomnik Mykoły Łeontowycza, przedstawiający kompozytora podczas pracy nad partyturami chóralnymi.",
          "Główna strefa rekreacyjna Pokrowska — park „Juwilejnyj” — przeszła gruntowną modernizację i stała się jedną z najnowocześniejszych przestrzeni parkowych w okolicy.",
          "Dworzec kolejowy w Pokrowsku zachował elementy eklektycznej architektury ceglanej z końca XIX wieku.",
          "Pokrowsk słynie ze szkół sportowych rugby, tenisa stołowego i sztuk walki, które wychowały medalistów mistrzostw Europy."
        ],
        bg: [
          "В Гришине (Покровск) от 1904 до 1908 г. живее и работи бележитият композитор Микола Леонтович, автор на световноизвестната обработка на „Шчедрик“ (Carol of the Bells).",
          "На гара Гришине Леонтович създава един от първите хорове от железопътни работници и местна младеж.",
          "На името на Леонтович в Покровск са наречени детско музикално училище и централна улица, а от 2017 г. е учредена и градска награда на негово име.",
          "Железопътният възел на Покровск исторически е свързвал Донецкия въглищен басейн с Днипърския индустриален район и централна Украйна.",
          "На границата между XIX и XX век село Гришине е голям пазарен център с търговия на зърно и едър рогат добитък.",
          "След 2014 г. в Покровск е евакуиран Донецкият национален технически университет (ДонНТУ) — най-старото висше техническо училище в региона.",
          "В градския сквер е поставен бронзов паметник на Микола Леонтович, изобразяващ композитора при работата му по хорови партитури.",
          "Основната зона за отдих в Покровск — парк „Юбилейний“ — преминава мащабно обновяване и се превръща в едно от най-модерните паркови пространства в края.",
          "Железопътната гара в Покровск е запазила елементи от тухлената еклектична архитектура от края на XIX век.",
          "Покровск е известен със спортните си школи по ръгби, тенис на маса и бойни изкуства, възпитали медалисти от европейски първенства."
        ]
      }
    },

    kramatorsk: {
      brand: {
        uk: 'АРХІВ КРАМАТОРСЬКА',
        en: 'KRAMATORSK ARCHIVE',
        pl: 'ARCHIWUM KRAMATORSKA',
        bg: 'АРХИВ НА КРАМАТОРСК'
      },
      slogan: {
        uk: 'ДОСЛІДЖУЙ КРАМАТОРСЬК ЗАРАЗ',
        en: 'EXPLORE KRAMATORSK NOW',
        pl: 'ODKRYWAJ KRAMATORSK TERAZ',
        bg: 'ИЗСЛЕДВАЙ КРАМАТОРСК СЕГА'
      },
      label: {
        uk: 'ЦІКАВИЙ ФАКТ ПРО КРАМАТОРСЬК',
        en: 'FACT ABOUT KRAMATORSK',
        pl: 'CIEKAWOSTKA O KRAMATORSKU',
        bg: 'ИНТЕРЕСЕН ФАКТ ЗА КРАМАТОРСК'
      },
      facts: {
        uk: [
          "Розвиток міста розпочався у 1868 році з будівництва напівстанції Краматорська на Курсько-Харківсько-Азовській залізниці.",
          "Новокраматорський машинобудівний завод (НКМЗ), закладання якого відбулося 8 жовтня 1929 року за участю керівника будівництва Івана Кирилкіна, став одним із найбільших заводів важкого машинобудування у світі.",
          "У межах міста розташований Краматорський регіональний ландшафтний парк, який охороняє унікальні крейдяні гори та петрофітні степові рослинні угруповання.",
          "Наприкінці XX — на початку XXI століття Краматорськ сформувався як один із найбільших центрів ювелірного виробництва, де зосереджені десятки профільних підприємств.",
          "У період з 2014 року Краматорськ виконував функції тимчасового адміністративного центру Донецької області.",
          "Окрім НКМЗ, у місті функціонує Старокраматорський машинобудівний завод (СКМЗ), який веде свою історію від заводу, заснованого наприкінці XIX століття німецьким підприємцем Конрадом Гампером.",
          "Місто розділене річкою Казенний Торець, водні ресурси якої історично забезпечували роботу перших машинобудівних та ливарних цехів."
        ],
        en: [
          "The city's growth began in 1868 with the construction of the Kramatorska railway siding on the Kursk–Kharkiv–Azov line.",
          "Novokramatorskyi Mashynobudivnyi Zavod (NKMZ), ground for which was broken on October 8, 1929, under construction chief Ivan Kyrylkyn, became one of the largest heavy engineering plants in the world.",
          "Within the city lies the Kramatorsk Regional Landscape Park, protecting unique chalk hills and petrophytic steppe plant communities.",
          "In the late 20th and early 21st centuries, Kramatorsk became one of Ukraine's largest jewelry manufacturing centers, home to dozens of specialized enterprises.",
          "From 2014 onward, Kramatorsk served as the temporary administrative center of the Donetsk region.",
          "Alongside NKMZ operates the Starokramatorskyi Machine-Building Plant (SKMZ), tracing its roots to a works founded in the late 19th century by German entrepreneur Konrad Hamper.",
          "The city is divided by the Kazennyi Torets River, whose waters historically powered the first machine-building and foundry workshops."
        ],
        pl: [
          "Rozwój miasta rozpoczął się w 1868 roku od budowy mijanki Kramatorska na linii kolejowej Kursk–Charków–Morze Azowskie.",
          "Nowokramatorskie Zakłady Budowy Maszyn (NKMZ), których budowę rozpoczęto 8 października 1929 roku pod kierownictwem Iwana Kyryłkyna, stały się jednym z największych zakładów ciężkiego przemysłu maszynowego na świecie.",
          "W granicach miasta położony jest Kramatorski Regionalny Park Krajobrazowy, chroniący unikalne wzgórza kredowe i naskalne zbiorowiska stepowe.",
          "Na przełomie XX i XXI wieku Kramatorsk ukształtował się jako jeden z największych ośrodków jubilerskich Ukrainy, skupiający dziesiątki wyspecjalizowanych zakładów.",
          "Od 2014 roku Kramatorsk pełnił funkcję tymczasowego centrum administracyjnego obwodu donieckiego.",
          "Obok NKMZ działa Starokramatorski Zakład Budowy Maszyn (SKMZ), wywodzący się z fabryki założonej pod koniec XIX wieku przez niemieckiego przedsiębiorcę Konrada Hampera.",
          "Miasto dzieli rzeka Kazenny Toreć, której zasoby wodne historycznie zasilały pierwsze warsztaty mechaniczne i odlewnie."
        ],
        bg: [
          "Развитието на града започва през 1868 г. със строителството на спирка Краматорска по железопътната линия Курск–Харков–Азовско море.",
          "Новокраматорският машиностроителен завод (НКМЗ), чието начало е поставено на 8 октомври 1929 г. с участието на ръководителя на строежа Иван Кирилкин, се превръща в един от най-големите заводи за тежко машиностроене в света.",
          "В границите на града се намира Краматорският регионален ландшафтен парк, който опазва уникални кредиеви хълмове и петрофитни степни растителни съобщества.",
          "В края на XX и началото на XXI век Краматорск се утвърждава като един от най-големите центрове за бижутерско производство в Украйна с десетки специализирани предприятия.",
          "От 2014 г. Краматорск изпълнява функциите на временен административен център на Донецка област.",
          "Освен НКМЗ в града функционира и Старокраматорският машиностроителен завод (СКМЗ), чиято история започва от завод, основан в края на XIX век от германския предприемач Конрад Хампер.",
          "Градът е разделен от река Казенни Торец, чиито водни ресурси исторически са осигурявали работата на първите машиностроителни и леярни цехове."
        ]
      }
    },

    lyman: {
      brand: {
        uk: 'АРХІВ ЛИМАНА',
        en: 'LYMAN ARCHIVE',
        pl: 'ARCHIWUM ŁYMANA',
        bg: 'АРХИВ НА ЛИМАН'
      },
      slogan: {
        uk: 'ДОСЛІДЖУЙ ЛИМАН ЗАРАЗ',
        en: 'EXPLORE LYMAN NOW',
        pl: 'ODKRYWAJ ŁYMAN TERAZ',
        bg: 'ИЗСЛЕДВАЙ ЛИМАН СЕГА'
      },
      label: {
        uk: 'ЦІКАВИЙ ФАКТ ПРО ЛИМАН',
        en: 'FACT ABOUT LYMAN',
        pl: 'CIEKAWOSTKA O ŁYMANIE',
        bg: 'ИНТЕРЕСЕН ФАКТ ЗА ЛИМАН'
      },
      facts: {
        uk: [
          "У XVII столітті неподалік річки Сіверський Донець служилі люди з Торської фортеці заснували козацьку слободу для захисту рубежів від набігів татар.",
          "В офіційних документах Ізюмського повіту слобода Лиман уперше згадується під 1667 роком.",
          "Поселення отримало ім'я від навколишніх заплавних озер і стариць, які місцеві жителі називали лиманами.",
          "Популярний рекреаційний об'єкт «Блакитні озера» утворився на місці піщаних кар'єрів, які розроблялися з 1951 року і згодом були затоплені чистими джерельними водами.",
          "Станція Лиман є одним із найважливіших сортувальних вузлів сходу України, через який проходила значна частина залізничних потоків Донбасу.",
          "У 1923 році станція Лиман-1 була перейменована на Красний Лиман, у 1938 році поселення отримало статус міста, а в 2016 році місту повернули історичну назву Лиман.",
          "У Лиманському районі функціонувало велике звірогосподарство з вирощування норки, що поставляло високоякісне хутро.",
          "Вода Блакитних озер відрізняється високою прозорістю, а піщане дно кар'єрів перешкоджає замуленню та заростанню водоростями.",
          "Лиманщина володіє найбільшим масивом соснових і змішаних лісів у східній частині України, що створює унікальний оздоровчий мікроклімат.",
          "У Лиманському районі функціонувало понад 80 аграрних підприємств, а інкубаторно-птахівнича станція регулярно брала участь у загальнодержавних виставках.",
          "Лиман є центром лісогосподарської науки та практики, на базі якого проводяться роботи з лісовідновлення в басейні Сіверського Дінця."
        ],
        en: [
          "In the 17th century, near the Siverskyi Donets River, service people from the Tor fortress founded a Cossack sloboda to guard the frontier against Tatar raids.",
          "In official records of the Izium county, the sloboda of Lyman is first mentioned in 1667.",
          "The settlement got its name from nearby floodplain lakes and oxbows that locals called lymany.",
          "The popular recreation area 'Blue Lakes' formed on the site of sand quarries worked since 1951 and later filled with clear spring water.",
          "Lyman station is one of the most important marshalling hubs in eastern Ukraine, handling a large share of Donbas rail traffic.",
          "In 1923, the Lyman-1 station was renamed Krasnyi Lyman; in 1938 the settlement received city status, and in 2016 it regained its historical name, Lyman.",
          "The Lyman district operated a large mink fur farm supplying high-quality pelts.",
          "The water of the Blue Lakes is remarkably clear, and the sandy quarry beds prevent silting and excessive algae growth.",
          "The Lyman area holds the largest tract of pine and mixed forests in eastern Ukraine, creating a distinctive health-promoting microclimate.",
          "Over 80 agricultural enterprises operated in the Lyman district, and a local poultry-breeding station regularly took part in national exhibitions.",
          "Lyman is a center of forestry science and practice hosting reforestation work across the Siverskyi Donets basin."
        ],
        pl: [
          "W XVII wieku w pobliżu rzeki Doniec służebni ludzie z twierdzy Tor założyli kozacką słobodę, by strzec granic przed najazdami tatarskimi.",
          "W oficjalnych dokumentach powiatu iziumskiego słoboda Łyman po raz pierwszy pojawia się pod rokiem 1667.",
          "Osada zawdzięcza nazwę pobliskim jeziorom zalewowym i starorzeczom, które miejscowi nazywali łymanami.",
          "Popularny kompleks wypoczynkowy „Błękitne Jeziora” powstał w miejscu wyrobisk piasku eksploatowanych od 1951 roku i później wypełnionych czystą wodą źródlaną.",
          "Stacja Łyman to jeden z najważniejszych węzłów rozrządowych we wschodniej Ukrainie, przez który przechodziła duża część przewozów kolejowych Donbasu.",
          "W 1923 roku stację Łyman-1 przemianowano na Krasnyj Łyman, w 1938 roku osada uzyskała status miasta, a w 2016 roku przywrócono jej historyczną nazwę Łyman.",
          "W rejonie łymańskim działała duża fermowa hodowla norek dostarczająca wysokogatunkowe futra.",
          "Woda w Błękitnych Jeziorach wyróżnia się wysoką przejrzystością, a piaszczyste dno wyrobisk ogranicza zamulanie i zarastanie glonami.",
          "Ziemia łymańska obejmuje największy kompleks lasów sosnowych i mieszanych we wschodniej Ukrainie, tworząc sprzyjający zdrowiu mikroklimat.",
          "W rejonie łymańskim działało ponad 80 przedsiębiorstw rolnych, a stacja wylęgowo-drobiarska regularnie brała udział w ogólnokrajowych wystawach.",
          "Łyman jest ośrodkiem nauki i praktyki leśnej, gdzie prowadzone są prace zalesieniowe w dorzeczu Dońca."
        ],
        bg: [
          "През XVII век край река Северски Донец служили хора от крепостта Тор основават казашка слобода, за да пазят границите от татарски набези.",
          "В официални документи на Изюмски уезд слободата Лиман се споменава за първи път през 1667 г.",
          "Селището получава името си от околните разливни езера и старици, наричани от местните лимани.",
          "Популярната зона за отдих „Сините езера“ се образува на мястото на пясъчни кариери, разработвани от 1951 г. и по-късно напълнени с чиста изворна вода.",
          "Гара Лиман е един от най-важните разпределителни възли в Източна Украйна, през който е преминавала значителна част от железопътния поток на Донбас.",
          "През 1923 г. гара Лиман-1 е преименувана на Красни Лиман, през 1938 г. селището получава статут на град, а през 2016 г. му е върнато историческото име Лиман.",
          "В Лиманския район е функционирало голямо зверовъдно стопанство за отглеждане на норки с висококачествени кожи.",
          "Водата на Сините езера се отличава с висока прозрачност, а пясъчното дъно на кариерите възпрепятства затлачването и обрастването с водорасли.",
          "Лиманският край притежава най-големия масив от борови и смесени гори в Източна Украйна, създаващ благоприятен за здравето микроклимат.",
          "В Лиманския район са работили над 80 земеделски предприятия, а птицевъдна станция редовно е участвала в общонационални изложби.",
          "Лиман е център на лесовъдската наука и практика, където се провеждат дейности по залесяване във водосбора на Северски Донец."
        ]
      }
    },

    soledar: {
      brand: {
        uk: 'АРХІВ СОЛЕДАРА',
        en: 'SOLEDAR ARCHIVE',
        pl: 'ARCHIWUM SOŁEDARU',
        bg: 'АРХИВ НА СОЛЕДАР'
      },
      slogan: {
        uk: 'ДОСЛІДЖУЙ СОЛЕДАР ЗАРАЗ',
        en: 'EXPLORE SOLEDAR NOW',
        pl: 'ODKRYWAJ SOŁEDAR TERAZ',
        bg: 'ИЗСЛЕДВАЙ СОЛЕДАР СЕГА'
      },
      label: {
        uk: 'ЦІКАВИЙ ФАКТ ПРО СОЛЕДАР',
        en: 'FACT ABOUT SOLEDAR',
        pl: 'CIEKAWOSTKA O SOŁEDARZE',
        bg: 'ИНТЕРЕСЕН ФАКТ ЗА СОЛЕДАР'
      },
      facts: {
        uk: [
          "За понад 140 років промислової експлуатації соляних родовищ Соледара вилучено менше 1% від розвіданих запасів.",
          "Державне підприємство «Артемсіль» займало площу понад 50 кв. км і забезпечувало до 96% потреби України в солі, експортуючи продукцію у десятки країн світу.",
          "У 2003 році в підземній виробці «Камера 41-біс» (розмірами 14×30×750 м) відбувся перший в історії політ на підземній тепловій повітроплавальній кулі «хоппер».",
          "У 2004 році в соляній шахті на глибині близько 300 метрів відбувся міжнародний фестиваль класичної музики за участю симфонічного оркестру.",
          "На глибині 300 метрів функціонував санаторій «Соляна симфонія» для спелеотерапії хворих на бронхіальну астму, хронічні бронхіти та алергію.",
          "У галереях шахт вирубано скульптури із солі, соляний бар, спортивні майданчики та функціонуючий підземний православний храм.",
          "У Соледарі розташований єдиний у регіоні ботанічний заказник з вирощування сріблястих та блакитних ялин.",
          "У 2016 році в соляній шахті було встановлено рекорд України з дефіле військового духового оркестру на максимальній глибині.",
          "Повітря у соляних шахтах зберігає постійну температуру +15 °C, характеризується природною стерильністю, відсутністю алергенів та насиченістю мікрочастинками солі."
        ],
        en: [
          "Over more than 140 years of industrial salt mining in Soledar, less than 1% of explored reserves have been extracted.",
          "State enterprise 'Artemsil' covered over 50 sq. km, supplied up to 96% of Ukraine's salt demand, and exported products to dozens of countries.",
          "In 2003, the underground chamber 'Kamera 41-bis' (14×30×750 m) hosted the first-ever flight of an underground hopper hot-air balloon.",
          "In 2004, a salt mine at a depth of about 300 meters hosted an international classical music festival featuring a symphony orchestra.",
          "At a depth of 300 meters operated the 'Salt Symphony' sanatorium providing speleotherapy for bronchial asthma, chronic bronchitis, and allergies.",
          "Salt sculptures, a salt bar, sports courts, and an active underground Orthodox church were carved inside the mine galleries.",
          "Soledar is home to the region's only botanical reserve dedicated to growing silver and blue spruces.",
          "In 2016, a Ukrainian record was set in a salt mine for a military brass band march at maximum depth.",
          "Air inside the salt mines stays at a constant +15 °C and is naturally sterile, free of allergens, and rich in fine salt particles."
        ],
        pl: [
          "W ciągu ponad 140 lat przemysłowej eksploatacji złóż soli w Sołedarze wydobyto mniej niż 1% rozpoznanych zasobów.",
          "Przedsiębiorstwo państwowe „Artemsil” zajmowało ponad 50 km², pokrywało do 96% zapotrzebowania Ukrainy na sól i eksportowało ją do dziesiątek krajów.",
          "W 2003 roku w podziemnym wyrobisku „Komora 41-bis” (14×30×750 m) odbył się pierwszy w historii podziemny lot balonu na ogrzane powietrze typu hopper.",
          "W 2004 roku w kopalni soli na głębokości około 300 metrów odbył się międzynarodowy festiwal muzyki klasycznej z udziałem orkiestry symfonicznej.",
          "Na głębokości 300 metrów działało sanatorium „Solna Symfonia” prowadzące speleoterapię dla osób z astmą oskrzelową, przewlekłym zapaleniem oskrzeli i alergiami.",
          "W solnych galeriach wykuto rzeźby z soli, solny bar, boiska sportowe oraz działającą podziemną cerkiew prawosławną.",
          "W Sołedarze znajduje się jedyny w regionie rezerwat botaniczny uprawy świerków srebrzystych i błękitnych.",
          "W 2016 roku w kopalni soli ustanowiono rekord Ukrainy w przemarszu wojskowej orkiestry dętej na rekordowej głębokości.",
          "Powietrze w kopalniach soli utrzymuje stałą temperaturę +15 °C, cechuje się naturalną sterylnością, brakiem alergenów i zawartością mikrocząsteczek soli."
        ],
        bg: [
          "За над 140 години промишлен добив на сол в Соледар са извлечени по-малко от 1% от проучените запаси.",
          "Държавното предприятие „Артемсил“ заема площ над 50 кв. км, задоволява до 96% от нуждите на Украйна от сол и изнася продукция за десетки държави.",
          "През 2003 г. в подземната камера „Камера 41-бис“ (14×30×750 м) се състои първият в историята подземен полет с топъл въздушен балон тип „хопър“.",
          "През 2004 г. в солна мина на дълбочина около 300 метра се провежда международен фестивал за класическа музика със симфоничен оркестър.",
          "На дълбочина 300 метра е функционирал санаториумът „Солна симфония“ за спелеотерапия при бронхиална астма, хронични бронхити и алергии.",
          "В солните галерии са изсечени скулптури от сол, солен бар, спортни игрища и действащ подземен православен храм.",
          "В Соледар се намира единственият в региона ботанически резерват за отглеждане на сребристи и сини смърчове.",
          "През 2016 г. в солна мина е поставен рекорд на Украйна за дефиле на военен духов оркестър на максимална дълбочина.",
          "Въздухът в солните мини поддържа постоянна температура +15 °C, естествено стерилен е, без алергени и е наситен с микрочастици сол."
        ]
      }
    },

    svyatogirsk: {
      brand: {
        uk: 'АРХІВ СВЯТОГІРСЬКА',
        en: 'SVYATOGIRSK ARCHIVE',
        pl: 'ARCHIWUM ŚWIĘTOGÓRSKA',
        bg: 'АРХИВ НА СВЯТОГОРСК'
      },
      slogan: {
        uk: 'ДОСЛІДЖУЙ СВЯТОГІРСЬК ЗАРАЗ',
        en: 'EXPLORE SVYATOGIRSK NOW',
        pl: 'ODKRYWAJ ŚWIĘTOGÓRSK TERAZ',
        bg: 'ИЗСЛЕДВАЙ СВЯТОГОРСК СЕГА'
      },
      label: {
        uk: 'ЦІКАВИЙ ФАКТ ПРО СВЯТОГІРСЬК',
        en: 'FACT ABOUT SVYATOGIRSK',
        pl: 'CIEKAWOSTKA O ŚWIĘTOGÓRSKU',
        bg: 'ИНТЕРЕСЕН ФАКТ ЗА СВЯТОГОРСК'
      },
      facts: {
        uk: [
          "Місцевість «Святі Гори» вперше згадується у 1526 році у записках австрійського дипломата Сигізмунда фон Герберштейна.",
          "На правому крейдяному березі Сіверського Дінця розташований стародавній монастир, перша офіційна згадка про який датується 1624 роком; у 2004 році обитель отримала статус Лаври.",
          "Найдавніша частина монастиря представлена підземним печерним комплексом протяжністю понад 800 метрів, вирубаним у товщі крейдяної скелі ченцями в XI—XVI століттях.",
          "На вершині крейдяної гори піднімається 28-метровий пам'ятник революціонеру Артему (Ф. Сергєєву) масою понад 800 тонн, зведений у 1927 році без засобів механізації.",
          "Скульптура роботи Івана Кавалерідзе визнана найбільшим у Європі пам'ятником у стилі кубізму; у 2023 році її перейменовано на Пам'ятник авторства І. П. Кавалерідзе та номіновано до списку Всесвітньої спадщини ЮНЕСКО.",
          "Поселення виникло як слобода Банне (від потьомкінських купалень), з 1964 року іменувалося містом Слов'яногірськ, а в 2003 році перейменовано на Святогірськ.",
          "На екостежці «Дубовий гай» зростає дуб-патріарх заввишки 29 метрів, із діаметром стовбура близько 2 метрів та обхватом 6,3 метра.",
          "На місці зруйнованого під час війни скиту Святого Арсенія зведено дерев'яний Всіхсвятський скит, обнесений палісадом, який є зразком стародавнього дерев'яного зодчества.",
          "Головною святинею монастиря є Святогірська ікона Божої Матері, написана афонським ченцем у XIX столітті.",
          "У 1788 році Катерина II закрила монастир, а його землі передала у володіння князю Григорію Потьомкіну-Таврійському, який збудував тут палац і купальні.",
          "Місто з усіх боків оточене національним природним парком «Святі Гори», що зберігає реліктові бори сосни крейдяної.",
          "За мальовничий рельєф, що поєднує крейдяні кручі, соснові бори та вигини річки Сіверський Донець, Святогірськ ще в XIX столітті отримав назву «Донецька Швейцарія»."
        ],
        en: [
          "The 'Holy Mountains' area was first mentioned in 1526 in the notes of Austrian diplomat Sigismund von Herberstein.",
          "On the right chalk bank of the Siverskyi Donets stands an ancient monastery first officially recorded in 1624, which gained Lavra status in 2004.",
          "The oldest part of the monastery is an underground cave complex over 800 meters long, carved into chalk rock by monks between the 11th and 16th centuries.",
          "Atop a chalk hill rises a 28-meter monument weighing over 800 tons, built in 1927 without mechanized equipment.",
          "Designed by Ivan Kavaleridze, the sculpture is recognized as Europe's largest Cubist monument; in 2023 it was renamed after Ivan Kavaleridze and nominated for UNESCO World Heritage status.",
          "The settlement began as the sloboda of Banne (named after Potemkin's baths), was called Slovianohirsk from 1964, and was renamed Sviatohirsk in 2003.",
          "Along the 'Oak Grove' eco-trail grows a patriarch oak 29 meters tall, about 2 meters in trunk diameter, and 6.3 meters in girth.",
          "Where St. Arsenius Hermitage was destroyed during war, a wooden All Saints Hermitage enclosed by a palisade was built in traditional wooden architecture.",
          "The monastery's chief venerated icon is the Sviatohirsk Icon of the Mother of God, painted by an Athos monk in the 19th century.",
          "In 1788, Catherine II closed the monastery and granted its lands to Prince Grigory Potemkin-Tavrichesky, who built a palace and baths there.",
          "The town is surrounded on all sides by Sviati Hory National Nature Park, preserving relict chalk-pine forests.",
          "For its picturesque scenery combining chalk cliffs, pine woods, and bends of the Siverskyi Donets, Sviatohirsk was nicknamed 'Donetsk Switzerland' as early as the 19th century."
        ],
        pl: [
          "Okolica „Świętych Gór” po raz pierwszy pojawia się w 1526 roku w zapiskach austriackiego dyplomaty Zygmunta Herbersteina.",
          "Na prawym, kredowym brzegu Dońca stoi dawny klasztor po raz pierwszy wzmiankowany urzędowo w 1624 roku, który w 2004 roku otrzymał status Ławry.",
          "Najstarszą część klasztoru stanowi podziemny zespół pieczar o długości ponad 800 metrów, wykuty w skale kredowej przez mnichów w XI–XVI wieku.",
          "Na szczycie wzgórza kredowego wznosi się 28-metrowy pomnik o masie ponad 800 ton, wzniesiony w 1927 roku bez użycia ciężkiego sprzętu mechanicznego.",
          "Rzeźba autorstwa Iwana Kawaleridzego uznawana jest za największy w Europie pomnik w stylu kubizmu; w 2023 roku zmieniono jej nazwę na Pomnik autorstwa I. P. Kawaleridzego i zgłoszono ją do wpisu na listę UNESCO.",
          "Osada powstała jako słoboda Banne (od kąpielisk Potiomkina), od 1964 roku nosiła nazwę Słowianohirśk, a w 2003 roku przemianowano ją na Świętogórsk.",
          "Na ścieżce ekologicznej „Dąbrowa” rośnie dąb-patriarcha o wysokości 29 metrów, średnicy pnia około 2 metrów i obwodzie 6,3 metra.",
          "W miejscu zniszczonego podczas wojny skitu św. Arseniusza wzniesiono drewniany skit Wszystkich Świętych otoczony palisadą, nawiązujący do dawnej architektury drewnianej.",
          "Główną świętością klasztoru jest Świętogórska Ikona Matki Bożej, namalowana przez mnicha ze Świętej Góry Athos w XIX wieku.",
          "W 1788 roku Katarzyna II zamknęła klasztor, a jego dobra przekazała księciu Grigorijowi Potiomkinowi-Tauryckiemu, który wzniósł tu pałac i łaźnie.",
          "Miasto ze wszystkich stron otacza Park Narodowy „Święte Góry”, chroniący reliktowe bory sosny kredowej.",
          "Za malowniczy krajobraz łączący kredowe urwiska, bory sosnowe i zakola Dońca Świętogórsk już w XIX wieku zyskał miano „Donieckiej Szwajcarii”."
        ],
        bg: [
          "Местността „Святи гори“ се споменава за първи път през 1526 г. в записките на австрийския дипломат Сигизмунд фон Херберщайн.",
          "На десния кредиев бряг на Северски Донец се намира древен манастир, първо официално споменат през 1624 г., който през 2004 г. получава статут на Лавра.",
          "Най-старата част на манастира е подземен пещерен комплекс с дължина над 800 метра, издълбан в кредиевата скала от монаси през XI–XVI век.",
          "На върха на кредиевия хълм се издига 28-метров паметник с тегло над 800 тона, издигнат през 1927 г. без механизация.",
          "Скулптурата на Иван Кавалеридзе е призната за най-големия паметник в стил кубизъм в Европа; през 2023 г. е преименувана на Паметник с авторство на И. П. Кавалеридзе и е номинирана за Списъка на световното наследство на ЮНЕСКО.",
          "Селището възниква като слобода Бане (от Потьомкиновите къпални), от 1964 г. се нарича Славяногорск, а през 2003 г. е преименувано на Святогорск.",
          "По екопътеката „Дъбова горичка“ расте дъб патриарх с височина 29 метра, диаметър на ствола около 2 метра и обиколка 6,3 метра.",
          "На мястото на разрушения по време на война скит „Свети Арсений“ е изграден дървеният скит „Вси светии“, ограден с палисад, като образец на старата дървена архитектура.",
          "Главната светиня на манастира е Святогорската икона на Божията Майка, изписана от атонски монах през XIX век.",
          "През 1788 г. Екатерина II закрива манастира и предава земите му на княз Григорий Потьомкин-Таврически, който построява тук дворец и къпални.",
          "Градът е заобиколен от всички страни от Националния природен парк „Святи гори“, съхраняващ реликтни борови гори от кредиев бор.",
          "Заради живописния си релеф, съчетаващ кредиеви склонове, борови гори и завои на Северски Донец, Святогорск още през XIX век получава прозвището „Донецка Швейцария“."
        ]
      }
    },

    novoazovsk: {
      brand: {
        uk: 'АРХІВ НОВОАЗОВСЬКА',
        en: 'NOVOAZOVSK ARCHIVE',
        pl: 'ARCHIWUM NOWOAZOWSKA',
        bg: 'АРХИВ НА НОВОАЗОВСК'
      },
      slogan: {
        uk: 'ДОСЛІДЖУЙ НОВОАЗОВСЬК ЗАРАЗ',
        en: 'EXPLORE NOVOAZOVSK NOW',
        pl: 'ODKRYWAJ NOWOAZOWSK TERAZ',
        bg: 'ИЗСЛЕДВАЙ НОВОАЗОВСК СЕГА'
      },
      label: {
        uk: 'ЦІКАВИЙ ФАКТ ПРО НОВОАЗОВСЬК',
        en: 'FACT ABOUT NOVOAZOVSK',
        pl: 'CIEKAWOSTKA O NOWOAZOWSKU',
        bg: 'ИНТЕРЕСЕН ФАКТ ЗА НОВОАЗОВСК'
      },
      facts: {
        uk: [
          "Місто заснували у 1849 році донські козаки як станицю Новомиколаївську — назву їй дали на честь новозбудованого храму Святого Миколая.",
          "За свою історію місто тричі змінювало назву — від заснування до 1923 року воно було станицею Новомиколаївською, з 1923 по 1958 рік носило радянську назву Будьоннівка, а в травні 1958 року отримало сучасну назву Новоазовськ.",
          "Завдяки розташуванню на перетині морських і сухопутних шляхів у 1870–1880-х роках станиця перетворилася на потужний перевалочний пункт, де активно торгували житом, худобою, рибою та сіллю.",
          "Прибережні землі навколо міста входять до Національного природного парку «Меотида» — назву парк отримав від давньогрецького імені Азовського моря, що в перекладі означає «годувальниця».",
          "Поблизу Новоазовська (біля села Безіменне) ще у 1998 році запустили першу чергу Новоазовської ВЕС — одного з перших великих вітроенергетичних комплексів на узбережжі Азовського моря.",
          "Якщо в 1859 році в станиці Новомиколаївській налічувалося лише 128 дворів і 885 мешканців, то напередодні Першої світової війни у 1914 році населення зросло майже вдев'ятеро — до 7 900 осіб, а в містечку вже працювали три цегельні заводи та поштово-телеграфна контора.",
          "Попри швидкий розвиток, офіційний статус міста районного підпорядкування Новоазовськ отримав лише 1 грудня 1966 року — до того він встиг побувати козацькою станицею та селищем міського типу (з 1938 року).",
          "Рибальство завжди було однією з головних галузей краю, а створений тут у 1930 році рибрадгосп «Україна» став одним із найбільших рибопромислових підприємств усього північного узбережжя Азовського моря.",
          "Новоазовськ розташований на міжнародній автотрасі E58 усього за 10 кілометрів від державного кордону України, де діяв один із ключових прикордонних пунктів пропуску на півдні Донеччини."
        ],
        en: [
          "The town was founded in 1849 by Don Cossacks as the stanitsa of Novomykolaivska, named after a newly built church of St. Nicholas.",
          "During its history, the town changed its name three times: from founding until 1923 it was Novomykolaivska, from 1923 to 1958 it bore the Soviet name Budonnovka, and in May 1958 it received its current name, Novoazovsk.",
          "Positioned where sea and overland routes met, the stanitsa became a major transshipment hub in the 1870s–1880s for trading rye, livestock, fish, and salt.",
          "Coastal lands around the town belong to Meotyda National Nature Park, named after the ancient Greek name of the Sea of Azov, meaning 'provider' or 'nourisher'.",
          "Near Novoazovsk (by the village of Bezimenne), the first stage of the Novoazovsk wind farm launched in 1998 as one of the first large wind complexes on the Sea of Azov coast.",
          "While Novomykolaivska had just 128 households and 885 residents in 1859, by 1914 on the eve of WWI its population had grown nearly ninefold to 7,900, with three brickworks and a post-and-telegraph office operating.",
          "Despite rapid growth, Novoazovsk received official district-level city status only on December 1, 1966, having previously been a Cossack stanitsa and an urban-type settlement (from 1938).",
          "Fishing was always a core local industry, and the 'Ukraina' fishing state farm established here in 1930 became one of the largest fishing enterprises on the entire northern Sea of Azov coast.",
          "Novoazovsk lies along international highway E58 just 10 kilometers from Ukraine's state border, where one of the key border crossings in the southern Donetsk region operated."
        ],
        pl: [
          "Miasto założyli w 1849 roku Kozacy dońscy jako stanicę Nowomykołajiwśka — nazwę nadano na cześć nowo wybudowanej cerkwi św. Mikołaja.",
          "W swoich dziejach miasto trzykrotnie zmieniało nazwę: od założenia do 1923 roku była to Nowomykołajiwśka, w latach 1923–1958 nosiła sowiecką nazwę Budonnowka, a w maju 1958 roku przyjęła obecną nazwę Nowoazowsk.",
          "Dzięki położeniu na styku szlaków morskich i lądowych w latach 70. i 80. XIX wieku stanica stała się ważnym punktem przeładunkowym, gdzie handlowano żytem, bydłem, rybami i solą.",
          "Nadmorskie tereny wokół miasta wchodzą w skład Parku Narodowego „Meotyda” — nazwę zaczerpnięto od starogreckiej nazwy Morza Azowskiego, oznaczającej „żywicielkę”.",
          "W pobliżu Nowoazowska (koło wsi Bezimenne) już w 1998 roku uruchomiono pierwszy etap farmy wiatrowej w Nowoazowsku — jednego z pierwszych dużych kompleksów wiatrowych nad Morzem Azowskim.",
          "Gdy w 1859 roku w stanicy Nowomykołajiwskiej było zaledwie 128 zagród i 885 mieszkańców, to w 1914 roku, przed I wojną światową, liczba ludności wzrosła prawie dziewięciokrotnie — do 7 900 osób, a na miejscu działały trzy cegielnie oraz urząd pocztowo-telegraficzny.",
          "Mimo szybkiego rozwoju oficjalny status miasta Nowoazowsk otrzymał dopiero 1 grudnia 1966 roku — wcześniej był stanicą kozacką oraz osiedlem typu miejskiego (od 1938 roku).",
          "Rybołówstwo zawsze było jedną z głównych gałęzi gospodarki okolicy, a utworzony tu w 1930 roku sowchoz rybacki „Ukraina” stał się jednym z największych przedsiębiorstw rybnych północnego wybrzeża Morza Azowskiego.",
          "Nowoazowsk leży przy międzynarodowej trasie E58 zaledwie 10 kilometrów od granicy państwowej Ukrainy, gdzie funkcjonowało jedno z głównych przejść granicznych na południu obwodu donieckiego."
        ],
        bg: [
          "Градът е основан през 1849 г. от донски казаци като станица Новомиколаивска — назована в чест на новопостроения храм „Свети Николай“.",
          "През историята си градът сменя името си три пъти: от основаването до 1923 г. е Новомиколаивска, от 1923 до 1958 г. носи съветското име Будьоновка, а през май 1958 г. получава днешното си име Новоазовск.",
          "Благодарение на разположението си на кръстопътя на морски и сухопътни пътища през 70-те и 80-те години на XIX век станицата се превръща в голям претоварен пункт за търговия с ръж, добитък, риба и сол.",
          "Крайбрежните земи около града влизат в Националния природен парк „Меотида“ — името идва от старогръцкото название на Азовско море, означаващо „хранителка“.",
          "Край Новоазовск (до село Безименне) още през 1998 г. е пуснат първият етап на Новоазовския вятърен парк — един от първите големи ветроенергийни комплекси по брега на Азовско море.",
          "Ако през 1859 г. в станица Новомиколаивска има едва 128 двора и 885 жители, то през 1914 г., в навечерието на Първата световна война, населението нараства почти девет пъти — до 7 900 души, а в селището работят три тухларни и пощенско-телеграфна станция.",
          "Въпреки бързото развитие официален статут на град Новоазовск получава едва на 1 декември 1966 г. — преди това е бил казашка станица и селище от градски тип (от 1938 г.).",
          "Риболовът винаги е бил основен отрасъл в района, а създаденият тук през 1930 г. рибостопански совхоз „Украйна“ става едно от най-големите рибопреработвателни предприятия по цялото северно крайбрежие на Азовско море.",
          "Новоазовск се намира на международния път E58 само на 10 километра от държавната граница на Украйна, където е действал един от ключовите гранични пунктове в южната част на Донецка област."
        ]
      }
    },

    avdiivka: {
      brand: {
        uk: 'АРХІВ АВДІЇВКИ',
        en: 'AVDIIVKA ARCHIVE',
        pl: 'ARCHIWUM AWDIIWKI',
        bg: 'АРХИВ НА АВДIIВКА'
      },
      slogan: {
        uk: 'ДОСЛІДЖУЙ АВДІЇВКУ ЗАРАЗ',
        en: 'EXPLORE AVDIIVKA NOW',
        pl: 'ODKRYWAJ AWDIIWKĘ TERAZ',
        bg: 'ИЗСЛЕДВАЙ АВДIIВКА СЕГА'
      },
      label: {
        uk: 'ЦІКАВИЙ ФАКТ ПРО АВДІЇВКУ',
        en: 'FACT ABOUT AVDIIVKA',
        pl: 'CIEKAWOSTKA O AWDIIWCE',
        bg: 'ИНТЕРЕСЕН ФАКТ ЗА АВДIIВКА'
      },
      facts: {
        uk: [
          "Запущений у 1963 році Авдіївський коксохімічний завод (АКХЗ) був найбільшим у Європі — до війни на ньому працювало близько 7 тисяч містян, а сам завод забезпечував до 80% надходжень до бюджету міста та опалював житлові квартали теплом від коксового газу.",
          "У 1930-х роках на околиці міста розпочали промисловий видобуток піску, внаслідок чого на місці численних джерел утворився величезний кар'єр із білосніжними берегами та прозорою блакитною водою, який місцеві жителі прозвали «Мальдівами».",
          "У 2016–2021 роках в Авдіївці з'явилася унікальна галерея вуличного мистецтва просто неба (близько 15 стінописів), найвідомішим із яких став портрет місцевої вчительки української мови Марини Марченко роботи австралійського художника Гвідо ван Хелтена.",
          "Попри близькість до фронту, з 2018 року в місті щорічно проводили молодіжний мистецький фестиваль «Авдіївка ФМ», а ще раніше тут сформувався потужний місцевий рок-рух, з якого вийшов відомий український музикант Стас Корольов (учасник авдіївського гурту «Казус Белі»).",
          "На околицях Авдіївки в одному з давніх курганів археологи виявили кам'яну половецьку скульптуру («бабу»), що підтверджує перебування на цих землях кочових племен задовго до заснування козацьких зимівників.",
          "Історично Авдіївка розкинулася на п'яти пагорбах (як Рим — на семи), а на південь від неї бере початок річка Кальміус, що несе свої води до Азовського моря.",
          "На відміну від багатьох поселень регіону, селяни Авдіївки ніколи не знали кріпацтва — село вважалося державним («казенним»), а першими його жителями в середині XVIII століття стали переселенці та втікачі з Чернігівської, Полтавської, Курської та Воронезької губерній.",
          "За народним переказом, при заснуванні слободи розмір земельного наділу визначався відстанню, яку селянин міг пробігти на одному подиху, безперервно вигукуючи «а-а-а» — так перевіряли фізичну витривалість для обробітку землі.",
          "Централізоване водопостачання в Авдіївці запрацювало ще у 1892 році — тоді для потреб залізниці ввели в експлуатацію водозбірну галерею «бруклінські колодязі», напірний трубопровід та водонапірну вежу.",
          "Сучасне місто утворилося лише у 1956 році внаслідок злиття двох окремих селищ — Авдіївки Першої (Старої Авдіївки) та Авдіївки Другої (селища «Хімік»)."
        ],
        en: [
          "Launched in 1963, the Avdiivka Coke and Chemical Plant (AKKhZ) was the largest in Europe; before the war it employed around 7,000 locals, provided up to 80% of city budget revenues, and heated residential quarters with coke-gas heat.",
          "In the 1930s, industrial sand quarrying began on the town's outskirts, turning numerous springs into a vast quarry with snow-white banks and clear turquoise water nicknamed the 'Maldives' by locals.",
          "In 2016–2021, an open-air street art gallery of about 15 murals emerged in Avdiivka, most famously a portrait of local Ukrainian-language teacher Maryna Marchenko by Australian artist Guido van Helten.",
          "Despite proximity to the front line, from 2018 the city annually hosted the youth arts festival 'Avdiivka FM', following a strong local rock scene that produced Ukrainian musician Stas Koroliov (of the Avdiivka band 'Kazus Beli').",
          "Near Avdiivka, archaeologists uncovered a Cuman (Polovtsian) stone sculpture ('baba') in an ancient burial mound, confirming nomadic presence long before Cossack winter camps.",
          "Historically spread across five hills, Avdiivka sits just north of the headwaters of the Kalmius River, which flows south toward the Sea of Azov.",
          "Unlike many settlements in the region, Avdiivka's peasants never experienced serfdom — the village was state-owned ('kazenne'), first settled in the mid-18th century by migrants and runaways from Chernihiv, Poltava, Kursk, and Voronezh governorates.",
          "According to local folklore, when the sloboda was founded, a settler's land plot was measured by how far they could run on a single breath while shouting 'a-a-a' continuously to test stamina for farming.",
          "Centralized water supply in Avdiivka began as early as 1892, when a collector gallery called 'Brooklyn Wells', a pressure pipeline, and a water tower were built for railway needs.",
          "The modern city formed only in 1956 by merging two separate settlements: Avdiivka I (Old Avdiivka) and Avdiivka II (the 'Khimik' settlement)."
        ],
        pl: [
          "Uruchomione w 1963 roku Koksochemiczne Zakłady w Awdijiwce (AKChZ) były największym tego typu przedsiębiorstwem w Europie — przed wojną zatrudniały około 7 tysięcy mieszkańców, dawały do 80% dochodów budżetu miasta i ogrzewały osiedla ciepłem z gazu koksowniczego.",
          "W latach 30. XX wieku na obrzeżach miasta rozpoczęto przemysłowe wydobycie piasku, w wyniku czego w miejscu licznych źródeł powstało rozległe wyrobisko o śnieżnobiałych brzegach i przejrzystej błękitnej wodzie, nazywane przez mieszkańców „Malediwami”.",
          "W latach 2016–2021 w Awdijiwce powstała plenerowa galeria sztuki ulicznej (około 15 murali), z których najsłynniejszy to portret miejscowej nauczycielki języka ukraińskiego Maryny Marczenko autorstwa australijskiego artysty Guido van Heltena.",
          "Mimo bliskości linii frontu od 2018 roku odbywał się tu coroczny młodzieżowy festiwal artystyczny „Awdijiwka FM”, a wcześniej rozwinęła się silna scena rockowa, z której wywodzi się muzyk Stas Korolow (członek awdijiwskiego zespołu „Kazus Beli”).",
          "W okolicach Awdijiwki w jednym z dawnych kurhanów archeolodzy odkryli połowiecką rzeźbę kamienną („babę”), co potwierdza obecność ludów koczowniczych na długo przed powstaniem kozackich zimowników.",
          "Historycznie Awdijiwka rozłożyła się na pięciu wzgórzach, a na południe od niej bierze początek rzeka Kalmius, płynąca ku Morzu Azowskiemu.",
          "W odróżnieniu od wielu osad regionu chłopi w Awdijiwce nigdy nie podlegali pańszczyźnie — wieś była państwowa („skarbowa”), a jej pierwszymi mieszkańcami w połowie XVIII wieku byli osadnicy i zbiegowie z guberni czernihowskiej, połtawskiej, kurskiej i woroneskiej.",
          "Według miejscowej legendy przy zakładaniu słobody wielkość działki zależała od tego, jak daleko osadnik potrafił przebiec na jednym tchu, nieprzerwanie wykrzykując „a-a-a” — sprawdzano tak wytrzymałość do pracy na roli.",
          "Zcentralizowane wodociągi zaczęły działać w Awdijiwce już w 1892 roku, gdy na potrzeby kolei uruchomiono galerię ujęciową „studnie brooklińskie”, rurociąg tłoczny i wieżę ciśnień.",
          "Współczesne miasto powstało dopiero w 1956 roku z połączenia dwóch odrębnych osad: Awdijiwki Pierwszej (Starej Awdijiwki) oraz Awdijiwki Drugiej (osiedla „Chimik”)."
        ],
        bg: [
          "Пуснатият през 1963 г. Авдеевски коксохимически завод (АКХЗ) е най-големият в Европа — преди войната в него работят около 7 хиляди жители, осигурява до 80% от приходите в градския бюджет и отоплява кварталите с топлина от коксовия газ.",
          "През 30-те години на XX век край града започва промишлен добив на пясък, при който на мястото на множество извори се образува обширна кариера със снежнобели брегове и бистра тюркоазена вода, наричана от местните „Малдивите“.",
          "През 2016–2021 г. в Авдеевка се появява галерия за улично изкуство на открито с около 15 стенописа, най-известният от които е портретът на местната учителка по украински език Марина Марченко от австралийския художник Гуидо ван Хелтен.",
          "Въпреки близостта до фронтовата линия от 2018 г. в града ежегодно се провежда младежкият арт фестивал „Авдеевка ФМ“, а по-рано тук се оформя силна рок сцена, от която излиза музикантът Стас Корольов (от местната група „Казус Бели“).",
          "Край Авдеевка в древна могила археолози откриват каменна куманска статуя („баба“), което потвърждава присъствието на номади много преди появата на казашките зимовници.",
          "Исторически Авдеевка е разположена върху пет хълма, а на юг от нея извира река Калмиус, която тече към Азовско море.",
          "За разлика от много селища в региона селяните в Авдеевка никога не са били крепостни — селото е било държавно („казенно“), а първите му жители в средата на XVIII век са преселници и бегълци от Черниговска, Полтавска, Курска и Воронежка губерния.",
          "Според народно предание при основаването на слободата размерът на нивата се определял от разстоянието, което човек може да пробяга на един дъх, викайки непрекъснато „а-а-а“ — така се проверявала физическата издръжливост за земеделски труд.",
          "Централизирано водоснабдяване в Авдеевка започва да действа още през 1892 г., когато за нуждите на железницата са въведени в експлоатация водосборна галерия „бруклински кладенци“, напорен водопровод и водонапорна кула.",
          "Съвременният град се образува едва през 1956 г. чрез сливането на две отделни селища — Авдеевка Първа (Стара Авдеевка) и Авдеевка Втора (селище „Химик“)."
        ]
      }
    }
  });

  Object.keys(window.FACTS_DB.cities).forEach(function(slug) {
    if (!window.FACTS_DB[slug]) {
      window.FACTS_DB[slug] = window.FACTS_DB.cities[slug];
    }
  });
})();
