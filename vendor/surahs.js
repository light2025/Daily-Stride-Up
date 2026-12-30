// The 114 surahs: name|meaning|Arabic name|ayahs. MADANI lists the ones revealed in Madinah.
const MADANI=[2,3,4,5,8,9,13,22,24,33,47,48,49,55,57,58,59,60,61,62,63,64,65,66,76,98,99,110];
const SURAHS=`Al-Fatihah|The Opening|الفاتحة|7
Al-Baqarah|The Cow|البقرة|286
Ali 'Imran|The Family of Imran|آل عمران|200
An-Nisa|The Women|النساء|176
Al-Ma'idah|The Table|المائدة|120
Al-An'am|The Cattle|الأنعام|165
Al-A'raf|The Heights|الأعراف|206
Al-Anfal|The Spoils of War|الأنفال|75
At-Tawbah|The Repentance|التوبة|129
Yunus|Jonah|يونس|109
Hud|Hud|هود|123
Yusuf|Joseph|يوسف|111
Ar-Ra'd|The Thunder|الرعد|43
Ibrahim|Abraham|إبراهيم|52
Al-Hijr|The Rocky Valley|الحجر|99
An-Nahl|The Bee|النحل|128
Al-Isra|The Night Journey|الإسراء|111
Al-Kahf|The Cave|الكهف|110
Maryam|Mary|مريم|98
Ta-Ha|Ta-Ha|طه|135
Al-Anbiya|The Prophets|الأنبياء|112
Al-Hajj|The Pilgrimage|الحج|78
Al-Mu'minun|The Believers|المؤمنون|118
An-Nur|The Light|النور|64
Al-Furqan|The Criterion|الفرقان|77
Ash-Shu'ara|The Poets|الشعراء|227
An-Naml|The Ants|النمل|93
Al-Qasas|The Stories|القصص|88
Al-'Ankabut|The Spider|العنكبوت|69
Ar-Rum|The Romans|الروم|60
Luqman|Luqman|لقمان|34
As-Sajdah|The Prostration|السجدة|30
Al-Ahzab|The Confederates|الأحزاب|73
Saba|Sheba|سبأ|54
Fatir|The Originator|فاطر|45
Ya-Sin|Ya-Sin|يس|83
As-Saffat|Those in Ranks|الصافات|182
Sad|The Letter Sad|ص|88
Az-Zumar|The Groups|الزمر|75
Ghafir|The Forgiver|غافر|85
Fussilat|Explained in Detail|فصلت|54
Ash-Shura|The Consultation|الشورى|53
Az-Zukhruf|The Gold Ornaments|الزخرف|89
Ad-Dukhan|The Smoke|الدخان|59
Al-Jathiyah|The Kneeling|الجاثية|37
Al-Ahqaf|The Sand Dunes|الأحقاف|35
Muhammad|Muhammad|محمد|38
Al-Fath|The Victory|الفتح|29
Al-Hujurat|The Rooms|الحجرات|18
Qaf|The Letter Qaf|ق|45
Adh-Dhariyat|The Scattering Winds|الذاريات|60
At-Tur|The Mount|الطور|49
An-Najm|The Star|النجم|62
Al-Qamar|The Moon|القمر|55
Ar-Rahman|The Most Merciful|الرحمن|78
Al-Waqi'ah|The Inevitable|الواقعة|96
Al-Hadid|The Iron|الحديد|29
Al-Mujadila|The Pleading Woman|المجادلة|22
Al-Hashr|The Gathering|الحشر|24
Al-Mumtahanah|The Woman Examined|الممتحنة|13
As-Saff|The Ranks|الصف|14
Al-Jumu'ah|Friday|الجمعة|11
Al-Munafiqun|The Hypocrites|المنافقون|11
At-Taghabun|The Mutual Loss|التغابن|18
At-Talaq|The Divorce|الطلاق|12
At-Tahrim|The Prohibition|التحريم|12
Al-Mulk|The Sovereignty|الملك|30
Al-Qalam|The Pen|القلم|52
Al-Haqqah|The Reality|الحاقة|52
Al-Ma'arij|The Ways of Ascent|المعارج|44
Nuh|Noah|نوح|28
Al-Jinn|The Jinn|الجن|28
Al-Muzzammil|The Wrapped One|المزمل|20
Al-Muddaththir|The Cloaked One|المدثر|56
Al-Qiyamah|The Resurrection|القيامة|40
Al-Insan|Man|الإنسان|31
Al-Mursalat|Those Sent Forth|المرسلات|50
An-Naba|The News|النبأ|40
An-Nazi'at|Those Who Pull Out|النازعات|46
'Abasa|He Frowned|عبس|42
At-Takwir|The Folding Up|التكوير|29
Al-Infitar|The Splitting|الانفطار|19
Al-Mutaffifin|Those Who Give Less|المطففين|36
Al-Inshiqaq|The Splitting Open|الانشقاق|25
Al-Buruj|The Great Stars|البروج|22
At-Tariq|The Night Star|الطارق|17
Al-A'la|The Most High|الأعلى|19
Al-Ghashiyah|The Overwhelming|الغاشية|26
Al-Fajr|The Dawn|الفجر|30
Al-Balad|The City|البلد|20
Ash-Shams|The Sun|الشمس|15
Al-Layl|The Night|الليل|21
Ad-Duha|The Morning Light|الضحى|11
Ash-Sharh|The Relief|الشرح|8
At-Tin|The Fig|التين|8
Al-'Alaq|The Clinging Clot|العلق|19
Al-Qadr|The Night of Decree|القدر|5
Al-Bayyinah|The Clear Proof|البينة|8
Az-Zalzalah|The Earthquake|الزلزلة|8
Al-'Adiyat|The Charging Horses|العاديات|11
Al-Qari'ah|The Striking Hour|القارعة|11
At-Takathur|Competing for More|التكاثر|8
Al-'Asr|Time|العصر|3
Al-Humazah|The Slanderer|الهمزة|9
Al-Fil|The Elephant|الفيل|5
Quraysh|Quraysh|قريش|4
Al-Ma'un|Small Kindnesses|الماعون|7
Al-Kawthar|Abundance|الكوثر|3
Al-Kafirun|The Disbelievers|الكافرون|6
An-Nasr|The Help|النصر|3
Al-Masad|The Palm Fiber|المسد|5
Al-Ikhlas|Sincerity|الإخلاص|4
Al-Falaq|The Daybreak|الفلق|5
An-Nas|Mankind|الناس|6`.split('\n').map((l,i)=>{const [name,en,ar,n]=l.split('|');return{s:i+1,name,en,ar,n:+n,madani:MADANI.includes(i+1)}});
// The 30 parahs, each named after the words it opens with: surah|ayah|name|Arabic name. Starts follow the South Asian Mushaf,
// which begins a few parahs (4, 7, 11, 14, 20, 21, 23) an ayah or more away from the Madinah one.
const PARAHS=`1|1|Alif Lam Meem|الم
2|142|Sayaqool|سيقول
2|253|Tilkal Rusul|تلك الرسل
3|92|Lan Tana Loo|لن تنالوا
4|24|Wal Mohsanat|والمحصنات
4|148|La Yuhibbullah|لا يحب الله
5|83|Wa Iza Samiu|وإذا سمعوا
6|111|Wa Lau Annana|ولو أننا
7|88|Qalal Malao|قال الملأ
8|41|Wa A'lamu|واعلموا
9|94|Yatazeroon|يعتذرون
11|6|Wa Mamin Dabbah|وما من دابة
12|53|Wa Ma Ubrioo|وما أبرئ
15|2|Rubama|ربما
17|1|Subhanallazi|سبحان الذي
18|75|Qal Alam|قال ألم
21|1|Iqtaraba|اقترب للناس
23|1|Qad Aflaha|قد أفلح
25|21|Wa Qalallazina|وقال الذين
27|60|Amman Khalaqa|أمن خلق
29|45|Utlu Ma Oohiya|اتل ما أوحي
33|31|Wa Man Yaqnut|ومن يقنت
36|22|Wa Maliya|وما لي
39|32|Faman Azlam|فمن أظلم
41|47|Ilaihi Yuraddu|إليه يرد
46|1|Ha Meem|حم
51|31|Qala Fama Khatbukum|قال فما خطبكم
58|1|Qad Sami Allah|قد سمع الله
67|1|Tabarakallazi|تبارك الذي
78|1|Amma|عم يتساءلون`.split('\n').map((l,i)=>{const [s,a,name,ar]=l.split('|');return{j:i+1,s:+s,a:+a,name,ar}});
// what each parah holds: [surah, first ayah, last ayah]
PARAHS.forEach((p,i)=>{const e=PARAHS[i+1];p.parts=SURAHS.filter(x=>x.s>=p.s&&(!e||x.s<e.s||x.s===e.s&&e.a>1)).map(x=>[x.s,x.s===p.s?p.a:1,e&&x.s===e.s?e.a-1:x.n]);p.n=p.parts.reduce((t,[,a,b])=>t+b-a+1,0)});

// first ayah of each of the 604 pages of the Madinah Mushaf, as surah * 1000 + ayah. Quran metadata by Tanzil.net, CC BY 3.0
const PAGES=[1001,2001,2006,2017,2025,2030,2038,2049,2058,2062,2070,2077,2084,2089,2094,2102,2106,2113,2120,2127,2135,2142,2146,2154,2164,2170,2177,2182,2187,2191,2197,2203,2211,2216,2220,2225,2231,2234,2238,2246,2249,2253,2257,2260,2265,2270,2275,2282,2283,3001,3010,3016,3023,3030,3038,3046,3053,3062,3071,3078,3084,3092,3101,3109,3116,3122,3133,3141,3149,3154,3158,3166,3174,3181,3187,3195,4001,4007,4012,4015,4020,4024,4027,4034,4038,4045,4052,4060,4066,4075,4080,4087,4092,4095,4102,4106,4114,4122,4128,4135,4141,4148,4155,4163,4171,4176,5003,5006,5010,5014,5018,5024,5032,5037,5042,5046,5051,5058,5065,5071,5077,5083,5090,5096,5104,5109,5114,6001,6009,6019,6028,6036,6045,6053,6060,6069,6074,6082,6091,6095,6102,6111,6119,6125,6132,6138,6143,6147,6152,6158,7001,7012,7023,7031,7038,7044,7052,7058,7068,7074,7082,7088,7096,7105,7121,7131,7138,7144,7150,7156,7160,7164,7171,7179,7188,7196,8001,8009,8017,8026,8034,8041,8046,8053,8062,8070,9001,9007,9014,9021,9027,9032,9037,9041,9048,9055,9062,9069,9073,9080,9087,9094,9100,9107,9112,9118,9123,10001,10007,10015,10021,10026,10034,10043,10054,10062,10071,10079,10089,10098,10107,11006,11013,11020,11029,11038,11046,11054,11063,11072,11082,11089,11098,11109,11118,12005,12015,12023,12031,12038,12044,12053,12064,12070,12079,12087,12096,12104,13001,13006,13014,13019,13029,13035,13043,14006,14011,14019,14025,14034,14043,15001,15016,15032,15052,15071,15091,16007,16015,16027,16035,16043,16055,16065,16073,16080,16088,16094,16103,16111,16119,17001,17008,17018,17028,17039,17050,17059,17067,17076,17087,17097,17105,18005,18016,18021,18028,18035,18046,18054,18062,18075,18084,18098,19001,19012,19026,19039,19052,19065,19077,19096,20013,20038,20052,20065,20077,20088,20099,20114,20126,21001,21011,21025,21036,21045,21058,21073,21082,21091,21102,22001,22006,22016,22024,22031,22039,22047,22056,22065,22073,23001,23018,23028,23043,23060,23075,23090,23105,24001,24011,24021,24028,24032,24037,24044,24054,24059,24062,25003,25012,25021,25033,25044,25056,25068,26001,26020,26040,26061,26084,26112,26137,26160,26184,26207,27001,27014,27023,27036,27045,27056,27064,27077,27089,28006,28014,28022,28029,28036,28044,28051,28060,28071,28078,28085,29007,29015,29024,29031,29039,29046,29053,29064,30006,30016,30025,30033,30042,30051,31001,31012,31020,31029,32001,32012,32021,33001,33007,33016,33023,33031,33036,33044,33051,33055,33063,34001,34008,34015,34023,34032,34040,34049,35004,35012,35019,35031,35039,35045,36013,36028,36041,36055,36071,37001,37025,37052,37077,37103,37127,37154,38001,38017,38027,38043,38062,38084,39006,39011,39022,39032,39041,39048,39057,39068,39075,40008,40017,40026,40034,40041,40050,40059,40067,40078,41001,41012,41021,41030,41039,41047,42001,42011,42016,42023,42032,42045,42052,43011,43023,43034,43048,43061,43074,44001,44019,44040,45001,45014,45023,45033,46006,46015,46021,46029,47001,47012,47020,47030,48001,48010,48016,48024,48029,49005,49012,50001,50016,50036,51007,51031,51052,52015,52032,53001,53027,53045,54007,54028,54050,55017,55041,55068,56017,56051,56077,57004,57012,57019,57025,58001,58007,58012,58022,59004,59010,59017,60001,60006,60012,61006,62001,62009,63005,64001,64010,65001,65006,66001,66008,67001,67013,67027,68016,68043,69009,69035,70011,70040,71011,72001,72014,73001,73020,74018,74048,75020,76006,76026,77020,78001,78031,79016,80001,81001,82001,83007,83035,85001,86001,87016,89001,89024,91001,92015,95001,97001,98008,100010,103001,106001,109001,112001];
