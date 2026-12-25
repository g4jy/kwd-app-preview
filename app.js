/* ---------- data: Level 1 sets 1–5 from public/data/level1.json; progress is pretend ---------- */
const DATA = Object.assign({"pcMap":{"nT1020001":["PC0129","PC0480"],"nT1020020":["PC0069","PC0344"],"nT1020097":["PC0151"],"nT1020098":["PC0151"],"nT1020151":["PC0016","PC0037","PC0038"],"nT1020152":["PC0016","PC0037","PC0038"],"nT1020153":["PC0016","PC0037","PC0038"],"nT1020154":["PC0009"],"nT1020155":["PC0009"],"nT1020156":["PC0009"],"nT1020157":["PC0009"],"nT1020176":["PC9014"],"x28160":["PC0071","PC0072","PC0489"],"x28161":["PC0039"],"x70331":["PC0196"],"x70332":["PC0097"],"x70345":["PC0139","PC0936"],"x70347":["PC0137"],"x70349":["PC0129","PC0480"],"x70350":["PC0135"],"x70351":["PC0073"],"x70352":["PC0140"],"x70358":["PC0187"],"x70359":["PC0184"],"x70361":["PC0060"],"x70363":["PC0226","PC0286","PC0558"],"x70364":["PC0240","PC0241"],"x70365":["PC0126"],"x70366":["PC0154"],"x70376":["PC0227"],"x70379":["PC0157","PC0673"],"x70380":["PC0681"],"x70385":["PC0128"],"x70387":["PC0326"],"x70388":["PC0191","PC0192"],"x70389":["PC0193"],"x70390":["PC0339","PC0351"],"x70391":["PC0108"],"x70396":["PC0132"],"x70415":["PC0201","PC0204","PC0437"],"x70416":["PC0124"],"x70419":["PC0130"],"x70424":["PC0015","PC0031","PC0032"],"x70433":["PC0067"],"x70457":["PC0099"],"x70461":["PC0265"],"x70467":["PC0247"],"x70473":["PC0329","PC0330"],"x70475":["PC0264","PC0385"],"x70476":["PC0146"],"x70479":["PC0229"],"x70489":["PC0179"],"x70495":["PC0125"],"x70498":["PC0262"],"x70499":["PC0156"],"x70503":["PC0326"],"x70506":["PC0138"],"x70507":["PC0353","PC0773"],"x70511":["PC0227"],"x70531":["PC0916"],"x70537":["PC0148"],"x70545":["PC9013"],"x70579":["PC9013"],"x70634":["PC0856"],"xL70589":["PC0453"],"x70355":["PC0111"],"x70357":["PC0125"],"x70384":["PC0110"],"x70392":["PC0110"],"x70394":["PC0196"],"x70395":["PC0132"],"x70421":["PC0111"],"x70423":["PC0125"],"x70465":["PC0183"],"x70483":["PC0323"],"x70484":["PC0321"],"x70485":["PC0183"],"x70500":["PC0183"],"x70510":["PC0155"]},"setAlias":{"K029a":"K029b","KSUP4":"KSUP5","KSUP12":"KSUP11","T088-019-1":"K019b","K031c":"K031b","K051a":"K051b","U001a":"K001a","U001b":"K001a","U002a":"K002a","U002b":"K002a","U009a":"K009a","U009b":"K009a","U004a":"K001b","U004b":"K001b","U003a":"K003a","U003b":"K003a","U006a":"K006a","U006b":"K006a","U016a":"K016a","U016b":"K016a","U601a":"K018c","U601b":"K017b","U018a":"K004b","U018b":"K018a","U017a":"K017a","U017b":"K017a","U020a":"K039b","U020b":"K039a","U007a":"K007a","U007b":"K010a","U008a":"K008a","U008b":"K008a","U010a":"K007b","U010b":"K010a","U013a":"K013a","U013b":"K013a","U011a":"K038a","U011b":"K038a","U015a":"K015a","U015b":"K015a","U602a":"K014a","U602b":"K014b","U021a":"K021a","U021b":"K022a","U061a":"K012c","U061b":"K012c","U062a":"K011a","U062b":"K062a","U058a":"K054a","U058b":"K058a","U024a":"K024a","U024b":"K024b","U063a":"K063a","U063b":"K009b","U603a":"K061a","U603b":"K061a","U023a":"K023b","U023b":"K023b","U037a":"K037b","U037b":"K037b","U019a":"K019a","U019b":"K019b","U026a":"K026b","U026b":"K026a","U064a":"K064b","U044a":"K044a","U044b":"K044a","U027a":"K028a","U057a":"K036a","U031a":"K031a","U031b":"K031a","U042a":"K042a","U042b":"K123a","U604a":"K025a","U604b":"K025b","U039a":"K039a","U039b":"K039a","U605a":"K031b","U605b":"K036c","U045a":"K045b","U045b":"K045b","U052a":"K052a","U052b":"K052a","U606a":"KSUP3","U606b":"KSUP3","U051a":"K051b","U051b":"K051b","U068a":"K035a","U068b":"K068a","U036a":"K024b","U036b":"K036b","U034a":"K034a","U034b":"K034b","U035a":"K029b","U035b":"K035b","U607a":"KSUP1","U607b":"K042b","U608a":"K078a","U608b":"K047b","U069a":"K003b","U069b":"K069a","U059a":"K059a","U059b":"K059a","U609a":"K049b","U609b":"K054b","U053a":"K053a","U053b":"K053b","U610a":"K030a","U610b":"K039c","U611a":"K085b","U611b":"K045c","U041a":"K041a","U041b":"K041b","U066a":"K052b","U066b":"K066a","U612a":"K100a","U612b":"K037c","U033a":"K033a","U033b":"K033a","U050a":"K060a","U050b":"K050a","U032a":"K032a","U032b":"K032b","U070a":"K070a","U070b":"K070b","U054a":"KSUP5","U054b":"K054b","U613a":"K030b","U613b":"K058a","U055a":"K011b","U055b":"K055a","U614a":"K085a","U614b":"K035c","U056a":"K056a","U056b":"K069c","U043a":"K043a","U043b":"K043b","U615a":"K059a","U615b":"K112a","U047a":"K047a","U047b":"K047a","U048a":"K048b","U048b":"K048b","U067a":"K067a","U067b":"K067a","U077a":"K038b","U077b":"K077b","U086a":"K086a","U086b":"K086a","U616a":"K053c","U616b":"K081b","U065a":"K013b","U065b":"K048c","U049a":"K049b","U049b":"K049c","U101a":"K130a","U101b":"K101a","U083a":"K083c","U083b":"K083b","U046a":"K046a","U046b":"K046b","U617a":"K144b","U617b":"K126b","U071a":"K071a","U071b":"K186a","U073a":"K073a","U073b":"K073b","U072a":"K072a","U072b":"K072a","U076a":"K076a","U076b":"K076b","U075a":"K075a","U075b":"K075b","U074a":"K074a","U074b":"K074a","U122a":"K099b","U122b":"K122a","U121a":"K100b","U121b":"K100a","U618a":"K057c","U618b":"K198d","U103a":"K103b","U103b":"K103a","U262a":"K166b","U262b":"K166b","U619a":"K092b","U619b":"K092b","U098a":"K098a","U098b":"K098a","U620a":"K095a","U620b":"K169c","U085a":"K085a","U085b":"K085b","U088a":"K088a","U088b":"K088b","U107a":"K107a","U107b":"K107a","U621a":"K107b","U621b":"K145c","U108a":"K108a","U108b":"K108a","U104a":"K100a","U104b":"K100b","U092a":"K151b","U092b":"K151a","U622a":"K093b","U622b":"K093b","U102a":"K143b","U102b":"K102a","U156a":"K156a","U156b":"K156a","U079a":"K079a","U079b":"K079a","U623a":"K120a","U623b":"K099b","U106a":"K104b","U106b":"K104a","U624a":"K129b","U624b":"K094b","U625a":"K055b","U625b":"K055b","U626a":"K075c","U105a":"K105a","U105b":"K105a","U087a":"K112a","U087b":"K112a","U097a":"K097b","U097b":"K097a","U096a":"K096b","U096b":"K096a","U627a":"K134b","U627b":"K134b","U129a":"K129a","U129b":"K129b","U142a":"K142a","U142b":"K142a","U628a":"K081b","U628b":"K081b","U188a":"K188a","U188b":"K188b","U629a":"K117a","U629b":"K134b","U127a":"K127a","U127b":"K116b","U110a":"K131c","U110b":"K209c","U630a":"K082c","U630b":"K060b","U631a":"K123b","U631b":"K050b","U119a":"K120a","U119b":"K120a","U094a":"K094c","U094b":"K114a","U089a":"K143b","U089b":"K089c","U115a":"K115a","U115b":"K115a","U632a":"K159b","U632b":"K215a","U090a":"K090a","U090b":"K090a","U146a":"K146a","U146b":"K146b","U081a":"K081a","U081b":"K081c","U633a":"K075c","U633b":"K078a","U125a":"K125a","U125b":"K165b","U111a":"K111a","U111b":"K111b","U128a":"K128a","U128b":"K128a","U141a":"K141b","U141b":"K141a","U118a":"K184a","U118b":"K184b","U082a":"K082a","U082b":"K082b","U114a":"K113a","U114b":"K113a","U164a":"K164a","U164b":"K164a","U634a":"K110a","U634b":"K110a","U084a":"K084a","U084b":"K084b","U635a":"K152c","U635b":"K049b","U117a":"K117b","U117b":"K117a","U078a":"K078b","U078b":"K078c","U214a":"K087a","U214b":"K087b","U636a":"K159c","U636b":"K170c","U137a":"K137a","U137b":"K137b","U153a":"K147a","U153b":"K147a","U637a":"K206a","U637b":"K194c","U148a":"K148a","U148b":"K148b","U638a":"K094c","U638b":"K142c","U639a":"K148c","U109a":"K145a","U109b":"K145a","U149a":"K149a","U149b":"K149a","U136a":"K136a","U136b":"K136b","U126a":"K126a","U126b":"K126a","U640a":"K081a","U641a":"K145b","U641b":"K169b","U642a":"K181d","U643a":"K117c","U643b":"K163c","U644a":"K169a","U644b":"K169b","U645a":"K094a","U645b":"K221a","U168a":"K168a","U168b":"K168b","U646a":"K155a","U646b":"K155b","U647a":"K146c","U647b":"K173c","U134a":"K134a","U134b":"K134b","U206a":"K150a","U206b":"K150b","U648a":"K150c","U649a":"K132c","U138a":"K135a","U138b":"K135b","U131a":"K131a","U131b":"K131b","U650a":"K161a","U650b":"K132c","U212a":"K212a","U212b":"K170b","U651a":"K133a","U651b":"K133a","U652a":"K095b","U652b":"K095a","U144a":"K144a","U144b":"K144a","U653a":"K094b","U653b":"K132c","U654a":"K091b","U124a":"K124a","U124b":"K124a","U655a":"K147c","U655b":"K171a","U656a":"K147b","U656b":"K172d","U166a":"K207a","U166b":"K166a","U657a":"K143a","U657b":"K143a","U658a":"K245b","U091a":"K140a","U091b":"K140a","U152a":"K152a","U152b":"K152a","U659a":"K162c","U659b":"K173c","U660a":"K135a","U660b":"K173b","U116a":"K116a","U116b":"K116b","U661a":"K139b","U661b":"K139b","U662a":"K158a","U662b":"K158b","U663a":"K202a","U663b":"K202a","U664a":"K208a","U664b":"K208a","U132a":"K132a","U132b":"K132a","U665a":"K132a","U666a":"K133b","U667a":"K157a","U667b":"K157b","U161a":"K197a","U161b":"K161b","U176a":"K176a","U176b":"K176a","U668a":"K178b","U668b":"K203b","U191a":"K154a","U191b":"K154a","U669a":"K147c","U669b":"K134c","U670a":"K148b","U670b":"K200a","U172a":"K172a","U172b":"K172b","U178a":"K177a","U178b":"K057b","U162a":"K162a","U162b":"K162a","U671a":"K165c","U671b":"K165b","U672a":"K091c","U672b":"K134c","U163a":"K163a","U163b":"K163a","U673a":"K199a","U673b":"K199b","U192a":"K192a","U192b":"K192a","U674a":"K141c","U674b":"K209d","U167a":"K167b","U167b":"K167a","U182a":"K182a","U182b":"K182a","U139a":"K139a","U139b":"K139b","U675a":"K094c","U675b":"K094c","U676a":"K181b","U676b":"K181a","U677a":"K132b","U677b":"K094a","U678a":"K146c","U678b":"K160b","U201a":"K201a","U201b":"K201a","U679a":"K128a","U679b":"K135c","U680a":"K176d","U681a":"K215d","U681b":"K215d","U682a":"K192c","U683a":"K201d","U684a":"K180b","U684b":"K201d","U685a":"K219c","U686a":"K174a","U686b":"K248b","U687a":"K174b","U687b":"K185c","U688a":"K182d","U688b":"K242b","U689a":"K165c","U689b":"K248a","U690a":"K228c","U690b":"K256b","U691a":"K229a","U691b":"K204b","U692a":"K176c","U692b":"K252d","U693a":"K205b","U693b":"K234c","U694a":"K240d","U694b":"K199d","U695a":"K247a","U696a":"K133c","U697a":"K156c","U697b":"K222c","U698a":"K165a","U699a":"K238d","U699b":"K206b","U700a":"K172d","U700b":"K194a","U701a":"K175c","U701b":"K247a","U702a":"K257a","U702b":"K257a","U703a":"K171c","U703b":"K170b","U704a":"K131c","U704b":"K192c","U705a":"K127d","U706a":"K216a","U707a":"K179d","U707b":"K179a","U708a":"K176c","U708b":"K141c","U709a":"K127d","U709b":"K127d","U710a":"K220b","U710b":"K198a","U711a":"K192c","U711b":"K089a","U712a":"K214d","U712b":"K175a","U713a":"K171c","U714a":"K166c","U715a":"K171b","U715b":"K171b","U716a":"K166c","U717a":"K142a","U718a":"K184d","U719a":"K161d","U720a":"K185d","U721a":"K214b","U722a":"K199d","U723a":"K137a","U724a":"K151a","U725a":"K199d","U726a":"K184c","U727a":"K181c","U728a":"K174b","U729a":"K188c","U729b":"K171c","U730a":"K174d","U731a":"K161d","U732a":"K209d","U733a":"K178c","U734a":"K185d","U735a":"K178a","U736a":"K178d","U737a":"K194c","U738a":"K257c","U739a":"K216b","U740a":"K202d","U740b":"K166c","U741a":"K133c","U742a":"K193b","U743a":"K214d","U744a":"K182c","U745a":"K182c","U746a":"K182d","U747a":"K182c","U748a":"K089c","U748b":"K181d","U749a":"K172c","U749b":"K194c","U750a":"K166a","U751a":"K252a","U751b":"K188a","U752a":"K214d","U752b":"K173a","U753a":"K159a","U754a":"K176a","U755a":"K215b","U756a":"K160a","U757a":"K190d","U758a":"K177c","U758b":"K175d","U759a":"K180c","U760a":"K161a","U761a":"K199c","U761b":"K184d","U762a":"K208d","U762b":"K175c","U763a":"K167d","U763b":"K167d","U764a":"K171b","U764b":"K171a","U765a":"K217b","U766a":"K174a","U766b":"K193b","U767a":"K198a","U768a":"K127a","U769a":"K180b","U770a":"K215c","U770b":"K206c","U771a":"K206d","U771b":"K194c","U772a":"K202d","U773a":"K180d","U774a":"K218d","U775a":"K220d","U776a":"K192b","U777a":"K227a","U778a":"K208a","U779a":"K251a","U780a":"K227a","U780b":"K143a","U781a":"K127b","U782a":"K174a","U783a":"K208b","U783b":"K161d","U784a":"K173a","U784b":"K208c","U785a":"K247d","U786a":"K160a","U786b":"K251c","U787a":"K140a","U787b":"K192b","U788a":"K248a","U789a":"K225c","U790a":"K216c","U791a":"K166a","U792a":"K213c","U793a":"K213a","U794a":"K216b","U795a":"K209c","U796a":"K220d","U797a":"K223b","U797b":"K203b","U798a":"K173b","U799a":"K173d","U800a":"K242c","U800b":"K205b","U801a":"K218d","U801b":"K235a","U802a":"K173b","U803a":"K242b","U804a":"K218c","U804b":"K216b","U805a":"K237a","U805b":"K238d","U806a":"K257d","U806b":"K261b","U807a":"K219d","U808a":"K190a","U809a":"K222c","U810a":"K243d","U811a":"K185b","U812a":"K249b","U812b":"K204a","U813a":"K176b","U814a":"K203d","U815a":"K177d","U816a":"K177d","U817a":"K204a","U818a":"K137a","U819a":"K189a","U820a":"K208b","U821a":"K081b","U822a":"K261c","U823a":"K139b","U824a":"K199d","U825a":"K137c","U826a":"K202b","U827a":"K137d","U828a":"K137d","U829a":"K117b","U830a":"K256b","U831a":"K167d","U832a":"K258b","U833a":"K225b","U833b":"K225c","U834a":"K254c","U835a":"K244c","U836a":"K198c","U836b":"K248a","U837a":"K232a","U838a":"K256d","U839a":"K209a","U840a":"K214a","U841a":"K256c","U842a":"K209c","U843a":"K256a","U844a":"K209a","U845a":"K245b","U846a":"K256c","U847a":"K243c","U848a":"K261b","U849a":"K210a","U850a":"K206b","U851a":"K258a","U852a":"K257c","U853a":"K142b","U854a":"K222c","U855a":"K220d","U856a":"K213b","U857a":"K213b","U858a":"K227d","U859a":"K244c","U860a":"K260c","U861a":"K202a","U862a":"K214b","U863a":"K229c","U864a":"K218c","U865a":"K258c","U866a":"K236b"},"yoByKo":{"감기에 걸리다":["감기에 걸려요","y00013"],"고장 나다":["고장 나요","y00029"],"눈이 오다":["눈이 와요","y00098"],"목이 마르다":["목이 말라요","y00178"],"살이 빠지다":["살이 빠져요","y00249"],"잠이 들다":["잠이 들어요","y00391"]},"phrases":null,"phoneAppUrl":"","scenes":{"C-1016":{"img":"cafe","spots":[{"id":"n00461","x":21,"y":56},{"id":"n00487","x":42,"y":52},{"id":"n00481","x":61,"y":44},{"id":"n00492","x":81,"y":50},{"id":"n00470","x":50,"y":82},{"id":"n00529","x":82,"y":14}]}},"setTotal":750,"lessons":[{"id":"C-1016","kind":"lesson","name_ko":"카페에서 주문하기","name_en":"Ordering at a cafe","date":"10월 16일","word_ids":["n00461","n00487","n00481","n00492","n00470","n00529"],"pattern_ids":[]}],"expansions":[],"levelTotal":8506,"notes":[{"id":"n00064","kind":"word","ko":"주말","yo":"","en":"weekend","pos":"명사","usage":"","contract":"","pron":"주말","roman":"jumal","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00230","kind":"word","ko":"맛있다","yo":"맛있어요","en":"to be delicious","pos":"형용사","usage":"","contract":"","pron":"마싣따","roman":"masisseoyo","video_url":"","video_title":"","contract_en":"","t90":{"pe":"adj."},"examples":[],"_slim":1},{"id":"n00282","kind":"word","ko":"같이","yo":"","en":"together","pos":"부사","usage":"같이 = together (everyday speech). 함께 means the same but sounds more formal.","contract":"","pron":"가치","roman":"gachi","video_url":"","video_title":"","contract_en":"","t90":{"pe":"adv.","amb":1,"ax":"We study together."},"examples":[],"_slim":1},{"id":"n00303","kind":"word","ko":"어디","yo":"","en":"where","pos":"대명사","usage":"","contract":"","pron":"어디","roman":"eodi","video_url":"","video_title":"","contract_en":"","t90":{"pe":"pron.","amb":1,"ax":"Where is the school?"},"examples":[],"_slim":1},{"id":"n00330","kind":"word","ko":"친구","yo":"","en":"friend","pos":"명사","usage":"","contract":"","pron":"친구","roman":"chingu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"I meet a friend."},"examples":[],"_slim":1},{"id":"n00332","kind":"word","ko":"아이","yo":"","en":"child","pos":"명사","usage":"아이 = child. 아기 = baby.","contract":"","pron":"아이","roman":"ai","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"A young child."},"examples":[],"_slim":1},{"id":"n00336","kind":"word","ko":"손님","yo":"","en":"guest; visitor; customer","pos":"명사","usage":"","contract":"","pron":"손님","roman":"sonnim","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"To receive a guest."},"examples":[],"_slim":1},{"id":"n00341","kind":"word","ko":"영화배우","yo":"","en":"movie actor","pos":"명사","usage":"","contract":"","pron":"영화배우","roman":"yeonghwabaeu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00342","kind":"word","ko":"부모님","yo":"","en":"parents (respectful)","pos":"명사","usage":"","contract":"","pron":"부모님","roman":"bumonim","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"My parents are both teachers."},"examples":[],"_slim":1},{"id":"n00343","kind":"word","ko":"가족","yo":"","en":"family","pos":"명사","usage":"","contract":"","pron":"가족","roman":"gajok","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00348","kind":"word","ko":"주부","yo":"","en":"homemaker, housewife","pos":"명사","usage":"","contract":"","pron":"주부","roman":"jubu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00349","kind":"word","ko":"배우","yo":"","en":"actor","pos":"명사","usage":"","contract":"","pron":"배우","roman":"baeu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00350","kind":"word","ko":"가수","yo":"","en":"singer","pos":"명사","usage":"","contract":"","pron":"가수","roman":"gasu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00352","kind":"word","ko":"회사원","yo":"","en":"office worker; company employee","pos":"명사","usage":"회사원 = someone who works at a company (회사). 직장인 = anyone with a job, wider.","contract":"","pron":"회ː사원","roman":"hoesawon","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"To become an office worker."},"examples":[],"_slim":1},{"id":"n00358","kind":"word","ko":"대학생","yo":"","en":"university student","pos":"명사","usage":"","contract":"","pron":"대ː학쌩","roman":"daehaksaeng","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00361","kind":"word","ko":"선생님","yo":"","en":"teacher; respected teacher","pos":"명사","usage":"","contract":"","pron":"선생님","roman":"seonsaengnim","video_url":"https://www.youtube.com/results?search_query=선생님+한국어","video_title":"왜 '선생님'에는 '님'이 붙을까? (예시)","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"Goodbye, teacher."},"examples":[],"_slim":1},{"id":"n00362","kind":"word","ko":"종업원","yo":"","en":"employee, server (shop/restaurant staff)","pos":"명사","usage":"종업원 = restaurant/shop staff. 직원 = employee in general.","contract":"","pron":"종어붠","roman":"jongeobwon","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"Restaurant server."},"examples":[],"_slim":1},{"id":"n00363","kind":"word","ko":"학생","yo":"","en":"student","pos":"명사","usage":"","contract":"","pron":"학쌩","roman":"haksaeng","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"A student studies."},"examples":[],"_slim":1},{"id":"n00368","kind":"word","ko":"미국","yo":"","en":"the United States","pos":"명사","usage":"","contract":"","pron":"미국","roman":"miguk","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00369","kind":"word","ko":"일본","yo":"","en":"Japan","pos":"명사","usage":"","contract":"","pron":"일본","roman":"ilbon","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00372","kind":"word","ko":"영국","yo":"","en":"the United Kingdom","pos":"명사","usage":"","contract":"","pron":"영국","roman":"yeongguk","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00373","kind":"word","ko":"한국","yo":"","en":"Korea","pos":"명사","usage":"","contract":"","pron":"한ː국","roman":"hanguk","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00374","kind":"word","ko":"말레이시아","yo":"","en":"Malaysia","pos":"명사","usage":"","contract":"","pron":"말레이시아","roman":"malleisia","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00375","kind":"word","ko":"태국","yo":"","en":"Thailand","pos":"명사","usage":"","contract":"","pron":"태국","roman":"taeguk","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00376","kind":"word","ko":"중국","yo":"","en":"China","pos":"명사","usage":"","contract":"","pron":"중국","roman":"jungguk","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00377","kind":"word","ko":"캐나다","yo":"","en":"Canada","pos":"명사","usage":"","contract":"","pron":"캐나다","roman":"kaenada","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00379","kind":"word","ko":"인도네시아","yo":"","en":"Indonesia","pos":"명사","usage":"","contract":"","pron":"인도네시아","roman":"indonesia","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00380","kind":"word","ko":"독일","yo":"","en":"Germany","pos":"명사","usage":"","contract":"","pron":"도길","roman":"dongnil","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00382","kind":"word","ko":"러시아","yo":"","en":"Russia","pos":"명사","usage":"","contract":"","pron":"러시아","roman":"reosia","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00384","kind":"word","ko":"몽골","yo":"","en":"Mongolia","pos":"명사","usage":"","contract":"","pron":"몽골","roman":"monggol","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00385","kind":"word","ko":"베트남","yo":"","en":"Vietnam","pos":"명사","usage":"","contract":"","pron":"베트남","roman":"beteunam","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00386","kind":"word","ko":"프랑스","yo":"","en":"France","pos":"명사","usage":"","contract":"","pron":"프랑스","roman":"peurangseu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00461","kind":"word","ko":"커피","yo":"","en":"coffee","pos":"명사","usage":"","contract":"","pron":"커피","roman":"keopi","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00469","kind":"word","ko":"메뉴","yo":"","en":"menu","pos":"명사","usage":"","contract":"","pron":"메뉴","roman":"menyu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00470","kind":"word","ko":"케이크","yo":"","en":"cake","pos":"명사","usage":"","contract":"","pron":"케이크","roman":"keikeu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00481","kind":"word","ko":"물","yo":"","en":"water","pos":"명사","usage":"","contract":"","pron":"물","roman":"mul","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00487","kind":"word","ko":"주스","yo":"","en":"juice","pos":"명사","usage":"","contract":"","pron":"주스","roman":"juseu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00492","kind":"word","ko":"우유","yo":"","en":"milk","pos":"명사","usage":"","contract":"","pron":"우유","roman":"uyu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00503","kind":"word","ko":"화장실","yo":"","en":"restroom","pos":"명사","usage":"","contract":"","pron":"화장실","roman":"hwajangsil","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00529","kind":"word","ko":"잔","yo":"","en":"cups/glasses of drinks","pos":"의존 명사","usage":"","contract":"","pron":"잔","roman":"jan","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"A glass of juice, please."},"examples":[],"_slim":1},{"id":"n00540","kind":"word","ko":"카드","yo":"","en":"card","pos":"명사","usage":"","contract":"","pron":"카드","roman":"kadeu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00552","kind":"word","ko":"의사","yo":"","en":"doctor; physician","pos":"명사","usage":"","contract":"","pron":"의사","roman":"uisa","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"Dentist."},"examples":[],"_slim":1},{"id":"n00570","kind":"word","ko":"병원","yo":"","en":"hospital","pos":"명사","usage":"","contract":"","pron":"병ː원","roman":"byeongwon","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00574","kind":"word","ko":"회의","yo":"","en":"meeting","pos":"명사","usage":"","contract":"","pron":"회ː의","roman":"hoeui","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"To attend a meeting."},"examples":[],"_slim":1},{"id":"n00577","kind":"word","ko":"숙제","yo":"","en":"homework; assignment","pos":"명사","usage":"","contract":"","pron":"숙쩨","roman":"sukje","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"Homework check."},"examples":[],"_slim":1},{"id":"n00578","kind":"word","ko":"수업","yo":"","en":"class; lesson","pos":"명사","usage":"","contract":"","pron":"수업","roman":"sueop","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"To take a class."},"examples":[],"_slim":1},{"id":"n00586","kind":"word","ko":"회사","yo":"","en":"company; workplace","pos":"명사","usage":"","contract":"","pron":"회ː사","roman":"hoesa","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00588","kind":"word","ko":"학교","yo":"","en":"school","pos":"명사","usage":"","contract":"","pron":"학꾜","roman":"hakgyo","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"I go to school."},"examples":[],"_slim":1},{"id":"n00603","kind":"word","ko":"영화","yo":"","en":"movie","pos":"명사","usage":"","contract":"","pron":"영화","roman":"yeonghwa","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00614","kind":"word","ko":"콘서트","yo":"","en":"concert","pos":"명사","usage":"","contract":"","pron":"콘서트","roman":"konseoteu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"To see a concert"},"examples":[],"_slim":1},{"id":"n00630","kind":"word","ko":"노래","yo":"","en":"song","pos":"명사","usage":"","contract":"","pron":"노래","roman":"norae","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"To sing a song."},"examples":[],"_slim":1},{"id":"n00648","kind":"word","ko":"부탁","yo":"","en":"request; favor","pos":"명사","usage":"","contract":"","pron":"부ː탁","roman":"butak","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"To ask a favor."},"examples":[],"_slim":1},{"id":"n00652","kind":"word","ko":"질문","yo":"","en":"question","pos":"명사","usage":"","contract":"","pron":"질문","roman":"jilmun","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"To answer a question."},"examples":[],"_slim":1},{"id":"n00726","kind":"pattern","ko":"얼마예요?","yo":"","en":"How much is it?","pos":"문형","usage":"","contract":"","pron":"얼마예요?","roman":"","video_url":"","video_title":"","contract_en":"","t90":"","examples":[],"_slim":1},{"id":"n00797","kind":"word","ko":"아프다","yo":"아파요","en":"to be sick; to be hurt","pos":"형용사","usage":"","contract":"","pron":"아프다","roman":"apayo","video_url":"","video_title":"","contract_en":"","t90":{"pe":"adj."},"examples":[],"_slim":1},{"id":"n00803","kind":"word","ko":"개발자","yo":"","en":"(software) developer","pos":"명사","usage":"","contract":"","pron":"개발짜","roman":"gaebalja","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00809","kind":"word","ko":"호주","yo":"","en":"Australia","pos":"명사","usage":"","contract":"","pron":"호ː주","roman":"hoju","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00810","kind":"word","ko":"직장인","yo":"","en":"working person; employee","pos":"명사","usage":"직장인 = anyone who has a job. 회사원 = office / company worker.","contract":"","pron":"직짱인","roman":"jikjangnin","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00811","kind":"word","ko":"간호사","yo":"","en":"nurse","pos":"명사","usage":"","contract":"","pron":"간호사","roman":"ganhosa","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00812","kind":"word","ko":"디자이너","yo":"","en":"designer","pos":"명사","usage":"","contract":"","pron":"디자이너","roman":"dijaineo","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"I'm a designer."},"examples":[],"_slim":1},{"id":"n00813","kind":"word","ko":"요리사","yo":"","en":"cook; chef","pos":"명사","usage":"","contract":"","pron":"요리사","roman":"yorisa","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00814","kind":"word","ko":"약사","yo":"","en":"pharmacist","pos":"명사","usage":"","contract":"","pron":"약싸","roman":"yaksa","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00815","kind":"word","ko":"경찰","yo":"","en":"police officer; the police","pos":"명사","usage":"","contract":"","pron":"경ː찰","roman":"gyeongchal","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"Police investigation."},"examples":[],"_slim":1},{"id":"n00816","kind":"word","ko":"작가","yo":"","en":"writer; author","pos":"명사","usage":"","contract":"","pron":"작까","roman":"jakga","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"screenwriter"},"examples":[],"_slim":1},{"id":"n00817","kind":"word","ko":"기자","yo":"","en":"reporter; journalist","pos":"명사","usage":"","contract":"","pron":"기자","roman":"gija","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"A reporter is on TV."},"examples":[],"_slim":1},{"id":"n00831","kind":"word","ko":"동료","yo":"","en":"colleague; co-worker","pos":"명사","usage":"","contract":"","pron":"동뇨","roman":"dongnyo","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00840","kind":"word","ko":"교수님","yo":"","en":"professor (respectful)","pos":"명사","usage":"","contract":"","pron":"교ː수님","roman":"gyosunim","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"Hello, professor."},"examples":[],"_slim":1},{"id":"n00864","kind":"word","ko":"공무원","yo":"","en":"civil servant","pos":"명사","usage":"","contract":"","pron":"공무원","roman":"gongmuwon","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"To work as a civil servant."},"examples":[],"_slim":1},{"id":"n00865","kind":"word","ko":"소방관","yo":"","en":"firefighter; fire service officer","pos":"명사","usage":"","contract":"","pron":"소방관","roman":"sobanggwan","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"Firefighters are dispatched"},"examples":[],"_slim":1},{"id":"n00866","kind":"word","ko":"바리스타","yo":"","en":"barista","pos":"명사","usage":"","contract":"","pron":"바리스타","roman":"bariseuta","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00867","kind":"word","ko":"엔지니어","yo":"","en":"engineer","pos":"명사","usage":"","contract":"","pron":"엔지니어","roman":"enjinieo","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"Lucas is an engineer."},"examples":[],"_slim":1},{"id":"n00868","kind":"word","ko":"변호사","yo":"","en":"lawyer","pos":"명사","usage":"","contract":"","pron":"변ː호사","roman":"byeonhosa","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00869","kind":"word","ko":"회계사","yo":"","en":"accountant","pos":"명사","usage":"","contract":"","pron":"회ː계사","roman":"hoegyesa","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00870","kind":"word","ko":"연구원","yo":"","en":"researcher; research institute","pos":"명사","usage":"","contract":"","pron":"연ː구원","roman":"yeonguwon","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"Professional Researcher"},"examples":[],"_slim":1},{"id":"n00871","kind":"word","ko":"운전기사","yo":"","en":"driver (as a job)","pos":"명사","usage":"","contract":"","pron":"운ː전기사","roman":"unjeongisa","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"bus driver"},"examples":[],"_slim":1},{"id":"n00872","kind":"word","ko":"미용사","yo":"","en":"hairdresser","pos":"명사","usage":"","contract":"","pron":"미ː용사","roman":"miyongsa","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00873","kind":"word","ko":"은행원","yo":"","en":"bank employee","pos":"명사","usage":"","contract":"","pron":"은행원","roman":"eunhaengwon","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00876","kind":"word","ko":"교수","yo":"","en":"professor","pos":"명사","usage":"","contract":"","pron":"교ː수","roman":"gyosu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"University professor."},"examples":[],"_slim":1},{"id":"n00877","kind":"word","ko":"사장","yo":"","en":"company president; head of a company; boss","pos":"명사","usage":"","contract":"","pron":"사장","roman":"sajang","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"a company president"},"examples":[],"_slim":1},{"id":"n00882","kind":"word","ko":"일하다","yo":"일해요","en":"to work","pos":"동사","usage":"","contract":"","pron":"일ː하다","roman":"ilhaeyo","video_url":"","video_title":"","contract_en":"","t90":{"pe":"v.","amb":1,"ax":"I'm working now."},"examples":[],"_slim":1},{"id":"n00890","kind":"word","ko":"드라마","yo":"","en":"TV drama (series)","pos":"명사","usage":"","contract":"","pron":"드라마","roman":"deurama","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n00991","kind":"expression","ko":"주세요","yo":"","en":"please give me (after a noun); …, please","pos":"표현","usage":"","contract":"","pron":"주세요","roman":"juseyo","video_url":"","video_title":"","contract_en":"","t90":"","examples":[],"_slim":1},{"id":"n00992","kind":"expression","ko":"여기요","yo":"","en":"excuse me (to call staff)","pos":"표현","usage":"","contract":"","pron":"여기요","roman":"yeogiyo","video_url":"","video_title":"","contract_en":"","t90":"","examples":[],"_slim":1},{"id":"n01027","kind":"word","ko":"계산","yo":"","en":"calculation; payment","pos":"명사","usage":"","contract":"","pron":"계ː산","roman":"gyesan","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"I'll pay today."},"examples":[],"_slim":1},{"id":"n01352","kind":"word","ko":"약","yo":"","en":"medicine; pill","pos":"명사","usage":"","contract":"","pron":"약","roman":"yak","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"I bought medicine at the pharmacy."},"examples":[],"_slim":1},{"id":"n04128","kind":"word","ko":"사돈","yo":"","en":"in-laws","pos":"명사","usage":"사돈 = the parents of your son- or daughter-in-law (both families call each other 사돈).","contract":"","pron":"사돈","roman":"sadon","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04129","kind":"word","ko":"손주","yo":"","en":"grandchild","pos":"명사","usage":"손주 = grandchild (any). 손자 = grandson, 손녀 = granddaughter.","contract":"","pron":"손주","roman":"sonju","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04130","kind":"word","ko":"팬","yo":"","en":"fan","pos":"명사","usage":"","contract":"","pron":"팬","roman":"paen","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n.","amb":1,"ax":"I'm a fan of that singer."},"examples":[],"_slim":1},{"id":"n04131","kind":"word","ko":"환자","yo":"","en":"patient","pos":"명사","usage":"","contract":"","pron":"환자","roman":"hwanja","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04133","kind":"word","ko":"브라질","yo":"","en":"Brazil","pos":"명사","usage":"","contract":"","pron":"브라질","roman":"beurajil","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04134","kind":"word","ko":"스페인","yo":"","en":"Spain","pos":"명사","usage":"","contract":"","pron":"스페인","roman":"seupein","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04135","kind":"word","ko":"멕시코","yo":"","en":"Mexico","pos":"명사","usage":"","contract":"","pron":"멕씨코","roman":"meksiko","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04136","kind":"word","ko":"이탈리아","yo":"","en":"Italy","pos":"명사","usage":"","contract":"","pron":"이탈리아","roman":"itallia","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04137","kind":"word","ko":"인도","yo":"","en":"sidewalk","pos":"명사","usage":"","contract":"","pron":"인도","roman":"indo","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04138","kind":"word","ko":"필리핀","yo":"","en":"Philippines","pos":"명사","usage":"","contract":"","pron":"필리핀","roman":"pillipin","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04139","kind":"word","ko":"튀르키예","yo":"","en":"Türkiye (Turkey)","pos":"명사","usage":"","contract":"","pron":"튀르키예","roman":"twireukiye","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04140","kind":"word","ko":"이집트","yo":"","en":"Egypt","pos":"명사","usage":"","contract":"","pron":"이집트","roman":"ijipteu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04141","kind":"word","ko":"폴란드","yo":"","en":"Poland","pos":"명사","usage":"","contract":"","pron":"폴란드","roman":"pollandeu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04142","kind":"word","ko":"우크라이나","yo":"","en":"Ukraine","pos":"명사","usage":"","contract":"","pron":"우크라이나","roman":"ukeuraina","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04143","kind":"word","ko":"네덜란드","yo":"","en":"Netherlands","pos":"명사","usage":"","contract":"","pron":"네덜란드","roman":"nedeollandeu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04144","kind":"word","ko":"스웨덴","yo":"","en":"Sweden","pos":"명사","usage":"","contract":"","pron":"스웨덴","roman":"seuweden","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04145","kind":"word","ko":"아르헨티나","yo":"","en":"Argentina","pos":"명사","usage":"","contract":"","pron":"아르헨티나","roman":"areuhentina","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04146","kind":"word","ko":"콜롬비아","yo":"","en":"Colombia","pos":"명사","usage":"","contract":"","pron":"콜롬비아","roman":"kollombia","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04147","kind":"word","ko":"페루","yo":"","en":"Peru","pos":"명사","usage":"","contract":"","pron":"페루","roman":"peru","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04148","kind":"word","ko":"칠레","yo":"","en":"Chile","pos":"명사","usage":"","contract":"","pron":"칠레","roman":"chille","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04149","kind":"word","ko":"사우디아라비아","yo":"","en":"Saudi Arabia","pos":"명사","usage":"","contract":"","pron":"사우디아라비아","roman":"saudiarabia","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04150","kind":"word","ko":"이란","yo":"","en":"Iran","pos":"명사","usage":"","contract":"","pron":"이란","roman":"iran","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04151","kind":"word","ko":"파키스탄","yo":"","en":"Pakistan","pos":"명사","usage":"","contract":"","pron":"파키스탄","roman":"pakiseutan","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04152","kind":"word","ko":"네팔","yo":"","en":"Nepal","pos":"명사","usage":"","contract":"","pron":"네팔","roman":"nepal","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04153","kind":"word","ko":"싱가포르","yo":"","en":"Singapore","pos":"명사","usage":"","contract":"","pron":"싱가포르","roman":"singgaporeu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04154","kind":"word","ko":"홍콩","yo":"","en":"Hong Kong","pos":"명사","usage":"","contract":"","pron":"홍콩","roman":"hongkong","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04155","kind":"word","ko":"대만","yo":"","en":"Taiwan","pos":"명사","usage":"","contract":"","pron":"대만","roman":"daeman","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04156","kind":"word","ko":"카자흐스탄","yo":"","en":"Kazakhstan","pos":"명사","usage":"","contract":"","pron":"카자흐스탄","roman":"kajaheuseutan","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04157","kind":"word","ko":"우즈베키스탄","yo":"","en":"Uzbekistan","pos":"명사","usage":"","contract":"","pron":"우즈베키스탄","roman":"ujeubekiseutan","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04158","kind":"word","ko":"나이지리아","yo":"","en":"Nigeria","pos":"명사","usage":"","contract":"","pron":"나이지리아","roman":"naijiria","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04159","kind":"word","ko":"남아공","yo":"","en":"South Africa (short for 남아프리카공화국)","pos":"명사","usage":"","contract":"","pron":"나마공","roman":"namagong","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04160","kind":"word","ko":"뉴질랜드","yo":"","en":"New Zealand","pos":"명사","usage":"","contract":"","pron":"뉴질랜드","roman":"nyujillaendeu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04161","kind":"word","ko":"아일랜드","yo":"","en":"the Republic of Ireland","pos":"명사","usage":"","contract":"","pron":"아일랜드","roman":"aillaendeu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04162","kind":"word","ko":"포르투갈","yo":"","en":"Portugal","pos":"명사","usage":"","contract":"","pron":"포르투갈","roman":"poreutugal","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04163","kind":"word","ko":"그리스","yo":"","en":"Greece","pos":"명사","usage":"","contract":"","pron":"그리스","roman":"geuriseu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04164","kind":"word","ko":"스위스","yo":"","en":"Switzerland","pos":"명사","usage":"","contract":"","pron":"스위스","roman":"seuwiseu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04165","kind":"word","ko":"오스트리아","yo":"","en":"Austria","pos":"명사","usage":"","contract":"","pron":"오스트리아","roman":"oseuteuria","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04166","kind":"word","ko":"핀란드","yo":"","en":"Finland","pos":"명사","usage":"","contract":"","pron":"필란드","roman":"pillandeu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04167","kind":"word","ko":"노르웨이","yo":"","en":"the Kingdom of Norway","pos":"명사","usage":"","contract":"","pron":"노르웨이","roman":"noreuwei","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04168","kind":"word","ko":"덴마크","yo":"","en":"Denmark","pos":"명사","usage":"","contract":"","pron":"덴마크","roman":"denmakeu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04169","kind":"word","ko":"벨기에","yo":"","en":"the Kingdom of Belgium","pos":"명사","usage":"","contract":"","pron":"벨기에","roman":"belgie","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04170","kind":"word","ko":"체코","yo":"","en":"Czech Republic","pos":"명사","usage":"","contract":"","pron":"체코","roman":"cheko","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04171","kind":"word","ko":"헝가리","yo":"","en":"Hungary","pos":"명사","usage":"","contract":"","pron":"헝가리","roman":"heonggari","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04172","kind":"word","ko":"이스라엘","yo":"","en":"Israel","pos":"명사","usage":"","contract":"","pron":"이스라엘","roman":"iseurael","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04173","kind":"word","ko":"아랍에미리트","yo":"","en":"the United Arab Emirates","pos":"명사","usage":"","contract":"","pron":"아라베미리트","roman":"arabemiriteu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04174","kind":"word","ko":"방글라데시","yo":"","en":"Bangladesh","pos":"명사","usage":"","contract":"","pron":"방글라데시","roman":"banggeulladesi","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04175","kind":"word","ko":"스리랑카","yo":"","en":"Sri Lanka","pos":"명사","usage":"","contract":"","pron":"스리랑카","roman":"seurirangka","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04176","kind":"word","ko":"미얀마","yo":"","en":"Myanmar","pos":"명사","usage":"","contract":"","pron":"미얀마","roman":"miyanma","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04177","kind":"word","ko":"캄보디아","yo":"","en":"Cambodia","pos":"명사","usage":"","contract":"","pron":"캄보디아","roman":"kambodia","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04178","kind":"word","ko":"라오스","yo":"","en":"Laos","pos":"명사","usage":"","contract":"","pron":"라오스","roman":"raoseu","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04179","kind":"word","ko":"쿠바","yo":"","en":"Cuba","pos":"명사","usage":"","contract":"","pron":"쿠바","roman":"kuba","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04180","kind":"word","ko":"모로코","yo":"","en":"Morocco","pos":"명사","usage":"","contract":"","pron":"모로코","roman":"moroko","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04181","kind":"word","ko":"케냐","yo":"","en":"Kenya","pos":"명사","usage":"","contract":"","pron":"케냐","roman":"kenya","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1},{"id":"n04182","kind":"word","ko":"루마니아","yo":"","en":"Romania","pos":"명사","usage":"","contract":"","pron":"루마니아","roman":"rumania","video_url":"","video_title":"","contract_en":"","t90":{"pe":"n."},"examples":[],"_slim":1}],"pcLv":[1,2,3,4,5,6],"sets":[],"chunks":{"base":"d/","ver":"c784e231","exp":1,"vg":{"k":"d87caf02","x":"531cb60c","i":"cb96eb38","d":"f426dacb"},"core":1,"bk":8,"bx":16}}, window.__PRE||{});   /* T090e: 분할판은 세트 목록·보조 데이터를 d/_s*.json·_aux.json 으로 받아 window.__PRE 에 둔 뒤 이 스크립트를 실행한다 */
/* T089: 파일 묶음별 해시(DATA.chunks.vg: k 기본 세트·d DB 조각·i 색인·x 나머지). 없으면 전체 해시 */
const CU=(C,n)=>C.base+n+"?v="+((C.vg||{})[/^(K\d|U\d|_s|_a|_hangul|_core|_bk)/.test(n)?"k":/^_db\d/.test(n)?"d":/^_(ko|dbkeys|dis)\./.test(n)?"i":"x"]||C.ver);
const NOTES = Object.fromEntries(DATA.notes.map(n => [n.id, n]));
/* T090e: 학생 링크의 핵심 노트는 가벼운 판(_slim)으로 먼저 오고, 전체는 첫 화면 뒤 d/_core.json 으로 채운다 */
const addN=n=>{const o=NOTES[n.id];if(!o)NOTES[n.id]=n;else if(o._slim){Object.assign(o,n);delete o._slim}};
/* T109b: 학생 링크 ?sets=K001a,K001b,… (과제 허브가 만든다) → 그 세트만 열고 시험용 줄을 숨긴다. 없으면 지금처럼 전체(미리보기).
   분할판(DATA.chunks): 세트 단어는 d/<세트id>.json 으로 세트를 열 때 받는다. 통짜판(DATA.chunks 없음)은 그대로 */
const STU = (()=>{const v=new URLSearchParams(location.search).get("sets");if(!v)return null;const AL=(DATA&&DATA.setAlias)||{},ids=[...new Set(v.split(",").map(x=>x.trim()).filter(Boolean).map(x=>AL[x]||x))];return ids.length?ids:null})();
const HUB_REQ = "https://g4jy.github.io/kwd-homework/me.html?req=";
/* 새 커리큘럼(1224): DATA.course 가 있으면 켜짐. 옛 세트 번호(K001a …)로 나간 링크는 DATA.oldSets(통짜판)·d/_s<id>.json(분할판)에서 그대로 찾는다 */
const CARD_ID=/^(n|x|nT|xL)\d+$/;   // 카드 번호. 세트가 바뀌어 지금 화면에 없는 카드의 기록도 지우지 않고 그대로 둔다
const CRS = DATA.course||null, CRS_LATER = new Set((CRS&&CRS.later)||[]);
/* 같은 뜻의 카드가 둘인 단어(개 n00791 = n01030): 하나를 배웠으면 다른 하나는 새 단어로 내지 않는다 */
const CRS_SAME=(CRS&&CRS.same)||{},crsMet=id=>S.stage[id]>0||(CRS_SAME[id]||[]).some(x=>S.stage[x]>0),crsNew=id=>S.stage[id]===0&&!S.paused[id]&&!crsMet(id);
const SETS = (()=>{const all=DATA.sets.concat(DATA.oldSets||[]),a=STU?STU.map(id=>all.find(x=>x.id===id)).filter(Boolean):DATA.sets;return a.length?a:DATA.sets})();   // T136an A06-F18: 주소의 세트가 하나도 없으면 빈 홈 대신 전체 목록 [기본안]
/* T148b 나라 카드: ?nat=프랑스,스페인(허브가 학생 정보 정본의 from·live 순으로 붙임)이 있으면 그 나라 카드를 열린 첫 세트 맨 앞으로(다른 세트에서는 뺌) */
(()=>{if(!STU||!SETS.length)return;const q=new URLSearchParams(location.search).get("nat");if(!q)return;
  const ids=q.split(",").map(x=>x.trim()).filter(Boolean).map(k=>(DATA.notes.find(n=>n.kind==="word"&&n.ko===k)||{}).id).filter(Boolean);if(!ids.length)return;
  const st=new Set(ids);SETS.forEach(s=>{s.word_ids=s.word_ids.filter(x=>!st.has(x))});SETS[0].word_ids=[...ids,...SETS[0].word_ids]})();
/* one set of names for how well a word is known, used everywhere (list tags, filters, quick chip) */
const STAGES = ["새 단어","잘 몰라요","외웠어요","외웠어요","쓸 수 있어요"];  /* internal 2 = learned, 3 = long-term; students see one "외웠어요" */
const LEVEL_TOTAL = DATA.levelTotal;

const LESSONS = STU ? [] : DATA.lessons;
const chNo=id=>{const m=/^K(\d+)/.exec(id);return m?+m[1]:0};   // K035b -> 35 (T112: 확장 세트는 챕터 아래)
const STU_CH = STU ? new Set(SETS.map(x=>chNo(x.id)).filter(Boolean)) : null;   // 학생이 연 세트의 챕터 = 공부한 챕터
const BASE_W = STU||CRS ? new Set(SETS.flatMap(x=>x.word_ids)) : null;   // T131b: 학생 기본 세트에 이미 있는 단어는 확장에서 뺀다(중복 0)
const noDup = x=>BASE_W&&x.word_ids.some(w=>BASE_W.has(w)) ? {...x,word_ids:x.word_ids.filter(w=>!BASE_W.has(w))} : x;
const calcExp = XL=>{const EXP_CH = STU ? XL.filter(x=>STU.includes(x.id)||STU_CH.has(x.chapter_no)).map(noDup).filter(x=>x.word_ids.length) : CRS ? XL.map(noDup).filter(x=>x.word_ids.length) : XL;   // 확장 세트(커리큘럼 최종 확인 전, "새로 추가")
/* T131: 챕터 확장이 기본 단어의 XP_CAP 보다 적으면, 학생 레벨 이하(최소 2) 확장 세트를 가까운 챕터부터 '더 많은 단어'로 붙인다. 레벨 밖 0, 세트 통째로 */
const XP_CAP = 0.5;
const MORE_ = (()=>{if(!STU||CRS&&!STU_CH.size)return[];   /* 새 세트만 든 링크에는 옛 챕터 번호로 고르는 단어를 붙이지 않는다 */
  const lv=Math.max(2,...SETS.map(s=>s.lv||0)),cs=[...STU_CH],lo=Math.min(...cs),hi=Math.max(...cs);
  const base=SETS.reduce((a,s)=>a+s.word_ids.length,0),have0=EXP_CH.reduce((a,x)=>a+x.word_ids.length,0),taken=new Set(EXP_CH.map(x=>x.id));
  const dist=x=>x.chapter_no<lo?lo-x.chapter_no:x.chapter_no>hi?x.chapter_no-hi:0;
  const pool=XL.filter(x=>!x.hidden&&!taken.has(x.id)&&+String(x.level).slice(1)<=lv).map(noDup).filter(x=>x.word_ids.length).sort((a,b)=>dist(a)-dist(b)||a.chapter_no-b.chapter_no||(a.id<b.id?-1:1));
  const out=[];let n=have0;for(const x of pool){if(n>=base*XP_CAP)break;out.push({...x,more:true});n+=x.word_ids.length}return out})();
return {exp:EXP_CH,more:MORE_}};
/* T089: 분할판은 확장 세트 목록(d/_exp.json, 원문 49만 자)을 첫 화면 뒤에 받는다(DATA.chunks.exp). 통짜판은 DATA.expansions 그대로 */
const EXPANSIONS = [], MORE = [], XP_BY = {};   // XP_BY = 챕터별 확장 세트(T112: 챕터 아래 줄). 목록이 도착할 때 채움
const applyExp = XL=>{const r=calcExp(XL);EXPANSIONS.push(...r.exp,...r.more);MORE.push(...r.more);r.exp.forEach(x=>{(XP_BY[x.chapter_no||0]=XP_BY[x.chapter_no||0]||[]).push(x)});return r};
applyExp(DATA.expansions||[]);
/* T136: 쓰임 카드. 학생 링크는 레벨 이하 + 공부한 챕터(ready_unit) 이후만, 미리보기는 전부. 켜기/끄기 = DATA.phrases.onPreview / onLive (학생 링크 확인용 ?phr=1) */
const PHR_ON = (()=>{const p=DATA.phrases;if(!p)return false;if(new URLSearchParams(location.search).get("phr")==="1")return true;return STU?!!p.onLive:!!p.onPreview})();
const PHR = !PHR_ON ? [] : !STU ? DATA.phrases.cards : (()=>{const lv=Math.max(0,...SETS.map(s=>s.lv||0)),u=Math.max(0,...STU_CH);return DATA.phrases.cards.filter(c=>c.max_level<=lv&&c.ready_unit<=u)})();
const S = {
  screen:"start", params:{}, history:[], code:"", diagDone:false, plan:"free", me:{country:"",job:"",who:""},
  stage:{}, pass:{}, assumed:{}, paused:{}, memo:{}, starred:{}, todayDone:false, studiedToday:false, sheet:null,
  settings:{base:"en",lang:"en", newPerDay:7, notiOn:true, notiTime:"08:00", widgetMeaning:false, widgetEvery:3, sleepFrom:23, sleepTo:7, flashOnly:false,roundGoal:1,dailyGoal:10,autoplay:true, showPron:true, showRoman:false, rate:1},
  session:null, lastSession:null, writing:{}, newSetSeen:false, widgetToday:{}, vocabView:"sets", pathOpen:false,
  vf:{a:"",b:"",sort:"recent"}, vfVariant:3, exVariant:2, test:{on:false,all:false,label:""}, weekWords:[], days:{}, hg:{}, rounds:{}, rb:{}, rleft:{}, preview:null, inbox:[], mine:[], requests:[], cheered:false, log:[], hwSome:{}, last:{}, pcs:{}, pcq:null, pend:[], mineDb:[], fs:{}
};

/* ---------- language: 4 modes for learners (teacher's idea, 2026-10-16) ----------
   tier 1 = buttons and tiny words (다음, 닫기), tier 2 = short phrases and titles, tier 3 = explanations and help.
   en: everything English · mix1: tier 1 in Korean · mix2: tier 1-2 in Korean · ko: everything Korean.
   Korean words, meanings and example sentences are never translated away. */
const LANGS=[["en","English","Just starting Korean · 한국어를 막 시작했어요","Everything in English: [Next] · Teacher's note"],
  ["mix1","English + 쉬운 한국어","I can read Hangul and basic words · 한글을 읽어요","Buttons in Korean: [다음] [뜻 보기] · the rest in English"],
  ["mix2","한국어 + English 설명","I understand simple Korean · 쉬운 한국어를 알아요","Buttons and titles in Korean: [다음] · 선생님 설명 · only help text in English"],
  ["ko","한국어","I want Korean only · 한국어로만 공부할래요","모두 한국어: [다음] · 선생님 설명 · 도움말"]];
const TIER={en:0,mix1:1,mix2:2,ko:3};
const t=(tier,ko,en)=>TIER[S.settings.lang]>=tier?ko:en;
/* 세트 이름: 새 차례의 세트(ch·더 배우기)는 영어 이름이 있다. 영어 화면에서는 영어로, 나머지와 옛 세트는 전처럼 한국어로 */
const setNm=s=>(s.ch||s.opt)&&s.name_en?t(2,s.name_ko,s.name_en):s.name_ko;

(function seed(){
  if(STU){[...SETS,...EXPANSIONS].forEach(l=>l.word_ids.forEach(id=>{S.stage[id]=0;S.pass[id]=0}));return}   // 실제 학생: 가짜 진도·가짜 알림 없이 처음부터
  S.seedBorn=Date.now()-7*864e5;   // T136an: 미리보기 가짜 진도(2단계 이상)는 일주일 전에 배운 것으로(FSRS 첫 값의 시작 시각)
  SETS[0].word_ids.forEach((id,k)=>S.stage[id]=[3,2,3,2,4,2,3,2,3,2,2][k%11]);
  SETS[1].word_ids.forEach((id,k)=>S.stage[id]=[2,1,2,3,1,2,1,2,2,1,2,1][k%12]);
  SETS[2].word_ids.forEach((id,k)=>S.stage[id]=k<9?1:0);
  SETS[3].word_ids.forEach(id=>S.stage[id]=0); SETS[4].word_ids.forEach(id=>S.stage[id]=0);
  [...LESSONS,...EXPANSIONS].forEach(l=>l.word_ids.forEach(id=>{if(S.stage[id]===undefined)S.stage[id]=0}));
  Object.keys(S.stage).forEach(id=>S.pass[id]=S.stage[id]>=2?2:S.stage[id]===1?1:0);
  S.weekWords=SETS[1].word_ids.filter(id=>S.stage[id]===2).slice(0,5);
  const w=k=>DATA.notes.find(n=>n.ko===k).id;   // (통짜판·미리보기 전용)
  S.inbox=[
    {id:5,isNew:true,from:"선생님",text:`오늘 수업 '${LESSONS[0].name_ko}' 표현 ${LESSONS[0].word_ids.length}개 넣어 뒀어요.`,date:"오늘",go:{to:"set",set:LESSONS[0].id}},
    {id:1,isNew:true,from:"선생님",text:"'이게 뭐예요?' 세트, 이번 주에 끝내 봐요!",date:"오늘",go:{to:"set",set:SETS[2].id}},
    {id:2,isNew:false,from:"선생님",text:"'선생님'이라는 말에 대한 설명 넣어 뒀어요. 한번 보세요!",date:"어제",go:{to:"note",id:w("선생님")}},
    {id:3,isNew:false,from:"앱",text:"새 세트 '우리 가족'이 열렸어요.",date:"10월 14일",go:{to:"set",set:SETS[3].id}},
  ];
})();

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ans=n=>n.yo||n.ko;
const ex=(n,k=0)=>n.examples.length?n.examples[k%n.examples.length]:null;
/* 빈칸 문제에 쓸 예문: 둘째 예문이 먼저이고, 거기에 빈칸 답이 없으면 답이 있는 다른 예문. 하나도 없으면 null = 빈칸 문제를 내지 않는다 */
const exC=n=>{const ok=e=>!!(e&&e.cloze&&e.ko.includes(e.cloze)),a=n.examples;return ok(ex(n,1))?ex(n,1):a.slice(1).find(ok)||(ok(a[0])?a[0]:null)};
const hl=e=>{const i=e.ko.indexOf(e.cloze);return i<0?esc(e.ko):esc(e.ko.slice(0,i))+"<b>"+esc(e.cloze)+"</b>"+esc(e.ko.slice(i+e.cloze.length))};
const exBox=e=>e?`<div class="ex">${hl(e)}<div class="s muted">${esc(e.en)}</div></div>`:"";
const plusTag=()=>`<span class="plus">★ ${t(2,"플러스","Plus")}</span>`;
/* plan: free · month · year · life · class (수업 학생: 수업을 듣는 동안 플러스 포함) */
const PRICE={month:8,year:67,life:149};  /* teacher 2026-10-16: $8/mo, yearly = 30% off (8×12×0.7), lifetime $149 founding price */
const isPlus=()=>S.plan!=="free";
const PLAN_NAME={month:["월간","Monthly"],year:["연간","Yearly"],life:["평생","Lifetime"],class:["수업 멤버십","Class membership"]};
const NEXT_BILL={month:["11월 16일","Nov 16"],year:["2027년 10월 16일","Oct 16, 2027"]};
/* savings lines for month/year members; one per Settings visit (teacher 2026-10-16) */
/* months → words people say ("1년 반 정도", "2년도 안 돼서"), not "19개월" (teacher 2026-10-16) */
function about(m){const h=Math.round(m/6)/2,y=Math.floor(h);return h<1?["반년 정도","about half a year"]:h===y?[`${y}년 정도`,`about ${y} year${y>1?"s":""}`]:[y?`${y}년 반 정도`:"반년 정도",`about ${h} years`]}
function before(m){const y=Math.ceil(m/12);return[`${y}년도 안 돼서`,`in under ${y} year${y>1?"s":""}`]}
function saveMsgs(){const P=PRICE,cur=S.plan==="year"?P.year/12:P.month,even=P.life/cur,a=about(even),b=before(even);
  return[[`평생 회원은 ${a[0]}면 본전이에요. 그다음부터는 계속 무료예요.`,`Lifetime pays for itself in ${a[1]}. After that it's free.`],
   [`${b[0]} 본전, 그 뒤로는 내는 돈이 없어요.`,`It pays for itself ${b[1]}, then you pay nothing more.`],
   [`평생으로 바꾸면 결제 알림이 다시 오지 않아요. 한 번 내고 끝.`,`With lifetime there are no more payments. Pay once, done.`],
   [`3년 쓰면 $${Math.round(cur*36-P.life)}를 아껴요.`,`Save $${Math.round(cur*36-P.life)} over three years.`]]}
/* lifetime members: a thank-you and a small daily fortune (오늘의 운세) that teaches one expression */
const FORTUNES=[["귀인을 만나는 날","귀인(貴人) = 나를 도와주는 사람","a day to meet someone who helps you"],["말 한마디로 천 냥 빚을 갚는 날","말 한마디에 천 냥 빚도 갚는다 (속담)","one kind word pays off a big debt"],["티끌 모아 태산","작은 것이 모여 큰 것이 돼요 (속담)","every little bit adds up"],["가는 말이 고와야 오는 말이 곱다","좋게 말하면 좋은 말이 돌아와요 (속담)","speak kindly and kindness returns"],["시작이 반이에요","시작하면 반은 한 거예요 (속담)","starting is half the work"],["웃으면 복이 와요","웃는 사람에게 좋은 일이 와요","smile and luck comes"],["금강산도 식후경","배부터 채우고 공부해요 (속담)","eat first, then sightseeing"]];
function fortune(){const f=FORTUNES[new Date().getDate()%FORTUNES.length];return`<div class="card s" data-fortune><b>🍀 ${t(2,"오늘의 운세","Today's fortune")}</b><span style="font-size:var(--fs-l)">${esc(f[0])}</span><span class="xs muted">${esc(f[1])} · ${esc(f[2])}</span></div>`}
function log(x){S.log.push(x)}
/* T142: 연속 일수·하루 목표. S.days = {날짜: 그날 푼 카드 수}(기기에 저장). 쉬는 날 보호: 7일에 하루는 빠져도 연속이 안 끊김 */
const ymd=(o=0)=>{const d=new Date();d.setDate(d.getDate()-o);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const dayN=o=>S.days[ymd(o)]||0;
function markStudy(){S.studiedToday=true;const k=ymd();S.days[k]=(S.days[k]||0)+1}
function streakInfo(){let n=0,last=-99,i=dayN(0)?0:1;for(;i<400;i++){if(dayN(i))n++;else if(i-last>=7&&dayN(i+1))last=i;else break}return{n,rest:last>=0&&last<7}}
function homeStreak(){const{n}=streakInfo(),g=S.settings.dailyGoal||10,c=dayN(0);
  return`<p class="center xs muted" style="margin:0">${n?t(2,`${n}일 연속`,`${n}-day streak`):t(2,"오늘 시작해요","Start today")} · ${c>=g?t(2,"오늘 목표 달성","Today's goal done"):t(2,`오늘 ${c} / ${g}`,`Today ${c} / ${g}`)}</p>`}
const pushState=()=>typeof Notification==="undefined"?"none":Notification.permission;
function toast(x,ms=1600){toast.snd=0;const el=$("#toast");el.textContent=x;el.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>el.hidden=true,ms)}
function hideToast(){clearTimeout(toast.t);$("#toast").hidden=true}
function go(screen,params={},push=true){if((screen==="q"||screen==="note")&&holdPending(screen,params,push))return;if(window.__BKP&&!window.__BKREADY&&screen!=="home"){toast(t(2,"단어를 불러오는 중이에요","Loading words"),30000);window.__BKP.then(()=>{hideToast();go(screen,params,push)});return}hideToast();S.why=null;if(screen==="plus")S.plusVisits=(S.plusVisits||0)+1;if(push)S.history.push({screen:S.screen,params:S.params});S.screen=screen;S.params=params;S.sheet=null;render();$("#screen").scrollTop=0}
function back(){hideToast();const h=S.history.pop();if(h){S.screen=h.screen;S.params=h.params;S.sheet=null;render()}else home()}
function home(){S.history=[];go("home",{},false)}
const allWords=()=>[...meIds(),...SETS.flatMap(s=>s.word_ids).filter(id=>!meIds().includes(id)),...LESSONS.flatMap(l=>l.word_ids).filter(id=>!SETS.some(s=>s.word_ids.includes(id))),...EXPANSIONS.flatMap(l=>l.word_ids),...S.mine,...KEEP];
const learnedIds=()=>allWords().filter(id=>S.stage[id]>0);
/* 새 커리큘럼(1224): 어디에서 이어 가나. 앱(src/engine/placement.ts)과 같은 규칙. 옛 세트 링크나 옛 차례에서는 쓰지 않는다(값 -1).
   자리 = 단어를 절반 넘게 만났고, 처음부터 거기까지 80%, 바로 앞 다섯 챕터 60%를 넘는 가장 먼 챕터. 고르는 챕터와 나중에 만든 카드는 세지 않는다 */
let CRSM=null;
const crsPlace=()=>{if(!CRS)return -1;if(CRSM!==null)return CRSM;
  let at=SETS.some(s=>s.ch)?0:-1,sum=0,all=0,i=0;const near=[];
  while(at>=0&&i<SETS.length){const s0=SETS[i],from=i;if(!s0.ch){i++;continue}const ids=[];while(i<SETS.length&&SETS[i].ch===s0.ch){ids.push(...SETS[i].word_ids);i++}
    if(s0.pick)continue;const o=ids.filter(id=>!CRS_LATER.has(id)),m=o.filter(crsMet).length;sum+=m;all+=o.length;near.push([m,o.length]);if(near.length>5)near.shift();
    const nm=near.reduce((a,x)=>a+x[0],0),na=near.reduce((a,x)=>a+x[1],0);if(o.length>=3&&m/o.length>=.5&&sum/all>=.8&&nm/na>=.6)at=from}
  CRSM=at;Promise.resolve().then(()=>{CRSM=null});return at};   // 한 번 그리는 동안만 기억
/* 비즈니스를 하던 학생은 하던 비즈니스 세트에서 이어 간다(앱의 placement.ts 와 같은 규칙): 본 과정에만 있는 단어를 90% 넘게 만났고 비즈니스 세트 하나를 절반 넘게 공부했거나,
   본 과정에만 있는 단어를 거의 다(98%) 만났는데 비즈니스에도 나오는 챕터 단어는 절반도 못 만났거나 비즈니스에만 있는 단어를 만난 학생 */
const isBiz=s=>!s.ch&&!s.opt&&String(s.step_name||"").startsWith("비즈니스");
let CRSB=null;
const crsBiz=()=>{if(!CRS)return false;if(CRSB===null){CRSB=crsBiz0();Promise.resolve().then(()=>{CRSB=null})}return CRSB};   // 한 번 그리는 동안만 기억
const crsBiz0=()=>{const biz=SETS.filter(isBiz),ch=SETS.filter(s=>s.ch);if(!biz.length||!ch.length)return false;
  const inB=new Set(CRS.biz||[]),ids=[...new Set(ch.flatMap(s=>s.word_ids))].filter(id=>!CRS_LATER.has(id)),main=ids.filter(id=>!inB.has(id)),both=ids.filter(id=>inB.has(id)),part=L=>L.length?L.filter(crsMet).length/L.length:0;
  if(part(main)<.9)return false;if(biz.some(s=>s.word_ids.filter(id=>S.stage[id]>0&&!S.assumed[id]).length>=s.word_ids.length/2))return true;
  return part(main)>=.98&&((both.length>0&&part(both)<.5)||biz.some(s=>s.word_ids.some(id=>!inB.has(id)&&crsMet(id))))};
/* 자리보다 앞 챕터의 못 만난 단어(고르는 챕터는 빼고): 하루 새 단어 셋 가운데 하나까지만 끼운다 */
const crsMissed=k=>{const at=crsBiz()?SETS.length:crsPlace(),out=[];if(at<=0||k<1)return out;for(let i=0;i<at&&out.length<k;i++){const s=SETS[i];if(!s.ch||s.pick)continue;for(const id of s.word_ids){if(out.length>=k)break;if(crsNew(id)&&!out.includes(id))out.push(id)}}return out};
/* 링크의 세트 밖에 있는, 이미 배운 카드. 기록은 늘 남아 있었지만 복습에는 나오지 않았다 → 카드를 받아 와 복습을 잇는다(새 단어로는 나오지 않는다) */
const KEEP=[],KEEP_SETS={};   // KEEP_SETS: 링크 밖 세트마다 배운 카드 수(내 공부 화면의 '완료')
const linkWords=()=>{const kp=new Set(KEEP);return allWords().filter(id=>!kp.has(id))};   // 지금 링크의 단어만: 정기 시험·랜덤·'잊기 전에'는 예전처럼 이것으로 한다
const curPathSet=()=>{const open=s=>s.word_ids.some(crsNew),at=crsPlace();return(crsBiz()&&SETS.find(s=>isBiz(s)&&open(s)))||(at>0&&SETS.find((s,i)=>i>=at&&open(s)))||SETS.find(open)||SETS[SETS.length-1]};   // where I am on the common path
const curSet=()=>{const m=meSet();return(m&&m.word_ids.some(crsNew)?m:null)||curPathSet()};   // where today's new words come from (내 단어 first)
const setPct=s=>Math.round(100*s.word_ids.filter(id=>S.stage[id]>=2).length/s.word_ids.length);
const anySet=id=>SETS.find(x=>x.id===id)||LESSONS.find(x=>x.id===id)||EXPANSIONS.find(x=>x.id===id)||(id==="MINE"?mineSet():id==="ME"?meSet():null);
const mineSet=()=>({id:"MINE",kind:"mine",name_ko:"내가 넣은 단어",word_ids:S.mine,pattern_ids:[]});
/* 첫 실행 질문 3개(내 나라 · 내 직업 · 누구와 말해요?) → "내 단어" 세트가 길 맨 앞에 온다 (페르소나 점검 2026-10-18, 선생님 결정).
   단어는 모두 중앙 DB 노트(나라·직업은 보충 세트에 있음); 고른 것만 앞으로 끌어온다. 목록은 data/l1/first_run.tsv. */
const FR=DATA.first_run||{countries:[],jobs:[],who:[]};
/* 수업 학생(코드): 나라·직업·대화 상대는 선생님 DB(students 표)에서 온다 → 질문 없이 '내 단어'가 이미 있음. 프로토타입에선 더미 값.
   공개판(수업 안 듣는 사람, 9단계 이후): 구글 로그인 → 나에 대해 3문항 → 진단. 테스트 줄의 '공개판으로 시작'. */
const ROSTER_ME={country:(DATA.notes.find(n=>n.ko==="브라질")||{}).id||"",job:(DATA.notes.find(n=>n.ko==="간호사")||{}).id||"",who:"hospital"};
const meIds=()=>{const m=S.me,w=FR.who.find(x=>x.key===m.who);return[...new Set([m.country,m.job,...(w?w.ids:[])].filter(Boolean))]};
const meSet=()=>meIds().length?{id:"ME",kind:"me",name_ko:"내 단어",name_en:"My words",word_ids:meIds(),pattern_ids:[],step_name:t(2,"내 단어","My words")}:null;
const WHO_ICON={friends:"🙂",work:"💼",family:"👪",school:"🏫",customers:"🛍️",travel:"✈️",fan:"🎤",hospital:"🏥"};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/*FSRS_CORE*/
/* T136an A06-F09 날짜 기준 간격 반복 [기본안] = FSRS-6(오픈소스 open-spaced-repetition). ts-fsrs 5.4.2 장기 스케줄러(enable_short_term:false, 퍼즈 없음, 목표 기억률 0.9)와 같은 계산.
   카드 상태 c={s 안정도(일),d 난이도 1~10,last 마지막 평가 ms,due 다음 볼 날 ms,reps,lapses}. 등급 g: 1 다시(몰랐어요) 2 어려움(힌트 씀) 3 좋음(맞힘) 4 쉬움(이미 알아요).
   같은 날 여러 번 보면(틀린 카드 다시 보기 등) 그날의 가장 낮은 등급 하나로 계산한다(p=그날 첫 평가 전 상태, g=그날 등급): 잊음 신호면 다음 날 다시 본다. 날짜는 기기 달력 날. */
const FS={W:[0.212,1.2931,2.3065,8.2956,6.4133,0.8334,3.0194,0.001,1.8722,0.1666,0.796,1.4835,0.0614,0.2629,1.6483,0.6014,1.8729,0.5425,0.0912,0.0658,0.1542],RET:0.9,MAX:36500,SMIN:1e-3,DAYMS:864e5,KNOWN:21,CAP:9};
const fsRo=x=>Math.round(x*1e8)/1e8,fsCl=(x,a,b)=>Math.min(Math.max(x,a),b);
const FSK=(()=>{const decay=-FS.W[20],factor=fsRo(Math.exp(Math.log(0.9)/decay)-1);return{decay,factor,im:fsRo((Math.pow(FS.RET,1/decay)-1)/factor)}})();
const fsDay=ms=>{const d=new Date(ms);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/FS.DAYMS)};   // 기기 달력 날 번호
const fsR=(t,s)=>fsRo(Math.pow(1+FSK.factor*t/s,FSK.decay));   // t일 뒤 기억할 확률
const fsD0=g=>fsRo(FS.W[4]-Math.exp((g-1)*FS.W[5])+1);
function fsMem(c,g,t){const w=FS.W;   // 다음 안정도·난이도
  if(!c)return{s:Math.max(w[g-1],.1),d:fsCl(fsD0(g),1,10)};
  const s=c.s,d=c.d,r=fsR(t,s);let ns;
  if(g===1)ns=fsCl(fsRo(s),FS.SMIN,fsRo(fsCl(w[11]*Math.pow(d,-w[12])*(Math.pow(s+1,w[13])-1)*Math.exp((1-r)*w[14]),FS.SMIN,36500)));
  else ns=fsRo(fsCl(s*(1+Math.exp(w[8])*(11-d)*Math.pow(s,-w[9])*(Math.exp((1-r)*w[10])-1)*(g===2?w[15]:1)*(g===4?w[16]:1)),FS.SMIN,36500));
  const nd=d+fsRo(-w[6]*(g-3)*(10-d)/9);
  return{s:ns,d:fsCl(fsRo(w[7]*fsD0(4)+(1-w[7])*nd),1,10)}}
function fsStep(c,g,now){   // 평가 한 번(같은 날 규칙 없이) = ts-fsrs 장기 스케줄러 한 번
  const neu=!c||!c.reps;if(!neu&&now<c.last)now=c.last;   // 기기 시계가 뒤로 가도 멈추지 않게
  const t=neu?0:Math.max(0,fsDay(now)-fsDay(c.last));
  const m=[1,2,3,4].map(x=>fsMem(neu?null:c,x,t)),iv=m.map(x=>Math.min(Math.max(1,Math.round(x.s*FSK.im)),FS.MAX));
  iv[0]=Math.min(iv[0],iv[1]);iv[1]=Math.max(iv[1],iv[0]+1);iv[2]=Math.max(iv[2],iv[1]+1);iv[3]=Math.max(iv[3],iv[2]+1);
  return{s:m[g-1].s,d:m[g-1].d,last:now,due:now+iv[g-1]*FS.DAYMS,ivl:iv[g-1],reps:(neu?0:c.reps)+1,lapses:(neu?0:c.lapses||0)+(!neu&&g===1?1:0)}}
const fsAgain=r=>{if(r.g===1&&r.due>r.last+FS.DAYMS){r.due=r.last+FS.DAYMS;r.ivl=1}return r};   // 11/07 결정 [기본안]: 잊음(다시)이면 FSRS 간격이 길어도 다음 날 다시 본다
function fsRate(c,g,now){   // 같은 날 다시 보면 그날 가장 낮은 등급으로 다시 계산
  if(c&&c.reps&&fsDay(now)===fsDay(c.last)&&c.g){if(g>=c.g)return c;const r=fsStep(c.p||null,g,now);r.p=c.p;r.g=g;if(c.m)r.m=c.m;return fsAgain(r)}
  const base=c&&c.reps?c:null,r=fsStep(base,g,now);r.p=base?{s:base.s,d:base.d,last:base.last,due:base.due,reps:base.reps,lapses:base.lapses||0}:null;r.g=g;if(c&&c.m)r.m=c.m;return fsAgain(r)}
const fsGrade=res=>res==="bad"?1:res==="hard"?2:res==="known"?4:3;   // almost(받침 하나 틀림)·ok = 좋음
/* 옛 기록에서 첫 값 만들기(옛 stage·pass는 그대로 둠): 단계만큼 '좋음'을 가상으로 이어 붙인다. 1단계(잊음)=다시 1번(오늘 볼 카드로), 2=좋음 1번, 3=좋음 2번, 4=좋음 3번, 아는 단어=쉬움 1번(다음 확인 최소 21일).
   시작 시각 = 처음 본 시각(born) 또는 지금. 가상 평가가 지금을 넘으면 거기서 멈춘다. m=1 표시. */
function fsFromOld(st,assumed,born,now){const seq=assumed?[4]:st<=1?[1]:st===2?[3]:st===3?[3,3]:[3,3,3];let c=null,at=Math.min(born||now,now);
  for(const g of seq){c=fsStep(c,g,at);if(c.due>now)break;at=c.due}
  if(assumed)c.due=Math.max(c.due,c.last+FS.KNOWN*FS.DAYMS);else if(st<=1)c.due=Math.min(c.due,now);   // 잊은 단어는 예전처럼 오늘 복습
  delete c.ivl;c.m=1;return c}
/* 오늘 볼 카드 = 다음 볼 날이 오늘이거나 지난 카드, 기억할 확률이 낮은 것부터, 하루 최대 CAP장 */
function fsDue(fs,ids,now){const today=fsDay(now);
  return ids.filter(id=>fs[id]&&fsDay(fs[id].due)<=today).map(id=>[id,fsR(Math.max(0,today-fsDay(fs[id].last)),fs[id].s)]).sort((a,b)=>a[1]-b[1]||(a[0]<b[0]?-1:1)).map(x=>x[0])}
/*END_FSRS_CORE*/
/* 스위치: FSRS_DEFAULT(빌드 기본, true=켬) · 기기별 ?srs=0 / ?srs=1 (설정 S.settings.srs 에 남음). 끄면 예전 단계 모형(1·2단계 매일 복습)으로 돌아간다. 기록(S.fs)은 켜고 끄는 것과 상관없이 쌓는다 */
const FSRS_DEFAULT=true;
/*PROG_CORE*/
/* T136an A06-F11 진도 열쇠 옮기기: 새 열쇠가 비었을 때 옛 열쇠에서 고른다. 지금 sets의 옛 열쇠에 배운 단어가 있으면 그것, 없으면 옛 열쇠 가운데 배운 단어가 가장 많은 것. 읽기만 한다 */
const PROG_V2=true;
function progMigrate(ls,oldK){const cnt=v=>{try{const o=JSON.parse(v),st=o&&o.stage||{};return Object.keys(st).filter(k=>st[k]>0).length}catch(e){return -1}};
  const own=ls.getItem(oldK);if(own&&cnt(own)>0)return{k:oldK,v:own,n:cnt(own)};
  let best=null;for(let i=0;i<ls.length;i++){const k=ls.key(i);if(!k||k.indexOf("kwd.prog.v1:")!==0)continue;const v=ls.getItem(k),n=cnt(v);if(n>0&&(!best||n>best.n))best={k,v,n}}
  return best||(own?{k:oldK,v:own,n:0}:null)}
/* T167m 진도 되받기(새 폰·다시 깔기): 과제 서버 student.card_get 응답(앱 틀이 kwd.restore.v1:m:<m>에 받아 둠)을 이 기기 진도로 바꾼다.
   부르는 쪽이 '이 기기에 그 학생 진도가 없을 때'(progEmpty)만 부른다 = 있는 진도는 덮지 않는다. 읽기만 한다(받은 값·기기 값을 고치지 않음).
   꼴이 틀리면 통째로 버림(null). 줄 하나가 틀리면 그 줄만 버림(bad 수). 카드마다: snap(단계 s·통과 p·마지막 l·복습 날 due·받은 시각 u) 위에
   u 뒤의 기록 ev를 카드 화면 규칙(submit·pcSubmit·fsSubmit) 그대로 다시 돌린다. due가 빈 카드는 단계에서 첫 값(fsFromOld)을 만들고 기록을 다시 돌려 정한다.
   기록이 그 카드의 처음부터 다 있으면 처음부터 다시 돌린다(공부한 기기와 FSRS 값까지 같음) */
const RST_R=/^(ok|bad|hard|known|almost|seen|meet)$/;
function progEmpty(o){if(!o)return true;const n=f=>Object.keys(o[f]||{}).length;return !Object.keys(o.stage||{}).some(k=>o.stage[k]>0)&&!n("fs")&&!n("pcs")}
function progRestore(raw,now,mapId,pci){let R;try{R=typeof raw==="string"?JSON.parse(raw):raw}catch(e){return null}
  if(!R||R.v!==1||!Array.isArray(R.snap)||!Array.isArray(R.ev)||R.snap.length>50000||R.ev.length>50000)return null;
  const DAY=FS.DAYMS,T=s=>{s=typeof s==="string"?s:"";if(/^\d{4}-\d{2}-\d{2}$/.test(s)){const a=s.split("-").map(Number),d=new Date(a[0],a[1]-1,a[2]);return d.getMonth()===a[1]-1&&d.getDate()===a[2]?d.getTime():NaN}return/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(s)?Date.parse(s):NaN},
    okT=t=>t>16e11&&t<now+DAY;
  const out={stage:{},pass:{},last:{},assumed:{},fs:{},pcs:{},n:0,npc:0,bad:0,nomap:0,ev:0,full:0},base={},evs={};
  for(const x of R.snap){const c=x&&typeof x.c==="string"?x.c:"",s=x&&x.s,p=x&&x.p,l=x&&typeof x.l==="string"?x.l:"";
    if(!c||c.length>120||!Number.isInteger(s)||s<0||s>3||!Number.isInteger(p)||p<0||p>1e5||(l&&!RST_R.test(l))){out.bad++;continue}
    const due=T(x.due),u=T(x.u);base[c]={s,p,l,due:due>16e11&&due<now+FS.MAX*DAY?due:NaN,u:okT(u)?u:0}}
  for(const x of R.ev){const c=x&&typeof x.c==="string"?x.c:"",r=x&&typeof x.r==="string"?x.r:"",t=T(x&&x.t);
    if(!c||c.length>120||!RST_R.test(r)||!okT(t)){out.bad++;continue}(evs[c]=evs[c]||[]).push({r,d:typeof x.d==="string"?x.d:"",t})}
  const pcRun=(st,L)=>{for(const e of L){if(e.r==="meet")continue;if(!st)st={s:1,p:0,d:e.t+DAY,b:e.t};
      if(e.r==="bad"){st.s=1;st.p=0;st.d=e.t+DAY}else{st.p++;if(e.r!=="hard")st.s=Math.min(3,st.s+1);st.d=e.t+(pci[st.s]||1)*DAY}}return st};
  const run=(z,L)=>{for(const e of L){z.la=e.r;
      if(e.r!=="seen"){z.f=fsRate(z.f,fsGrade(e.r),e.t);if(e.r==="known")z.f.due=Math.max(z.f.due,z.f.last+FS.KNOWN*DAY)}
      if(e.r==="bad")z.ps=0;else if(e.r==="known"){z.as=true;z.st=2;z.ps=2}else if(e.d==="meet")z.st=Math.max(1,z.st);else{z.ps++;if(e.r!=="hard")z.st=Math.min(3,Math.max(1,z.st+1))}}return z};
  /* 기록이 그 카드의 처음부터 다 있으면(snap 시각까지 돌린 값 = snap 값) 처음부터 다시 돌린다 = 공부한 기기와 FSRS 값까지 같다. 아니면(기록 전 진도·잘린 기록) snap 위에 그 뒤 기록만 */
  for(const c of new Set([...Object.keys(base),...Object.keys(evs)])){const b=base[c],A=(evs[c]||[]).sort((a,z)=>a.t-z.t),pre=b&&b.u?A.filter(e=>e.t<=b.u):A,L=b&&b.u?A.filter(e=>e.t>b.u):A;
    if(c.slice(0,3)==="pc:"){const id=c.slice(3);if(!/^[A-Za-z0-9_-]{1,40}$/.test(id)){out.nomap++;continue}
      let st=null;if(A.length){const z=pcRun(null,pre);if(!b||z&&z.s===Math.max(1,b.s)&&z.p===b.p)st=pcRun(null,A)}
      if(!st)st=pcRun(b?{s:Math.max(1,b.s),p:b.p,d:isNaN(b.due)?now:b.due,b:b.u||now}:null,L);
      out.ev+=A.filter(e=>e.r!=="meet").length;if(st){out.pcs[id]=st;out.npc++}continue}
    const id=mapId(c);if(!id){out.nomap++;continue}
    let z=null;if(A.length){const y=run({st:0,ps:0,la:"",as:false,f:null},pre);if(!b||y.st===b.s&&y.ps===b.p&&y.la===b.l){z=run({st:0,ps:0,la:"",as:false,f:null},A);out.full++}}
    if(!z){z={st:b?b.s:0,ps:b?b.p:0,la:b?b.l:"",as:!!b&&b.l==="known"&&b.s>=2,f:null};
      if(b&&b.s>0){z.f=fsFromOld(b.s,z.as,0,b.u||(L.length?Math.min(L[0].t,now):now));if(!isNaN(b.due)){z.f.due=b.due;delete z.f.p;delete z.f.g}z.f.m=2}
      z=run(z,L)}
    out.ev+=A.length;
    if(!z.st&&!z.ps&&!z.la&&!z.f)continue;
    out.stage[id]=z.st;out.pass[id]=z.ps;if(z.la)out.last[id]=z.la;if(z.as)out.assumed[id]=true;if(z.f)out.fs[id]=z.f;out.n++}
  return out}
/*END_PROG_CORE*/
const fsOn=()=>S.settings.srs===undefined?FSRS_DEFAULT:!!S.settings.srs;
function fsEnsure(id,now){if(!S.fs[id]&&(S.stage[id]||0)>0)S.fs[id]=fsFromOld(S.stage[id],!!S.assumed[id],(S.exam&&S.exam.born&&S.exam.born[id])||(S.stage[id]>=2?S.seedBorn:0),now||Date.now());return S.fs[id]}
function fsMigrate(now){let k=0;now=now||Date.now();Object.keys(S.stage).forEach(id=>{if(!S.fs[id]&&(S.stage[id]||0)>0){fsEnsure(id,now);k++}});return k}
function fsSubmit(id,res,now){if(res==="seen")return;const g=fsGrade(res),c=fsRate(S.fs[id]||null,g,now);if(res==="known")c.due=Math.max(c.due,c.last+FS.KNOWN*FS.DAYMS);S.fs[id]=c}
/* what today's study holds: reviews = words whose memory schedule says "today"; new = daily setting, in order from the current set */
/* 새 커리큘럼(1224): 하루 CAP장의 차례.
   옛 번호의 링크: 링크의 카드가 먼저다(예전 판과 같은 카드, 같은 차례). 남는 자리에만 링크 밖의 배운 카드(KEEP)를 넣는다.
   새 번호의 링크: 새 챕터에 예전에 배워 밀린 단어가 섞여 있다. 링크의 제때 온 카드 → 링크의 밀린 카드 → 링크 밖의 제때 온 카드(하던 단원) → 나머지 밀린 카드. 하루 LINK_LATE자리는 링크의 밀린 카드 몫으로 떼어 둔다.
   그래야 지금 챕터의 밀린 단어도 한 주 안에 나오고, 하던 단원의 단어도 끊기지 않는다(흉내 학생으로 잰 값: tests/e2e/review1224.cjs).
   밀린 카드 = 지난번에 공부한 날에 이미 KEEP_LATE일 넘게 밀려 있던 것(링크 밖이라 못 본 것). 링크 밖의 것은 하루 KEEP_DAY장까지만 천천히 섞는다 */
const KEEP_DAY=3,KEEP_LATE=1,LINK_LATE=4;
function keepMix(due,now){if(!CRS||!STU)return due;const kp=new Set(KEEP),nw=SETS.some(s=>s.ch);if(!kp.size&&!nw)return due;
  const today=fsDay(now);let prev=0;Object.values(S.fs).forEach(c=>{const d=fsDay(c.last);if(d<today)prev=Math.max(prev,d);else if(c.p)prev=Math.max(prev,fsDay(c.p.last))});
  const isLate=d=>fsDay(d)<(prev||today)-KEEP_LATE,late=id=>isLate(S.fs[id].due),
    did=KEEP.filter(id=>{const c=S.fs[id];return c&&c.p&&fsDay(c.last)===today&&isLate(c.p.due)}).length,   // 오늘 이미 본 밀린 카드
    link=due.filter(id=>!kp.has(id)),out=due.filter(id=>kp.has(id)),fresh=(a,b)=>S.fs[b].last-S.fs[a].last,soon=out.filter(id=>!late(id)).sort(fresh),some=out.filter(late).sort(fresh).slice(0,Math.max(0,KEEP_DAY-did));
  if(!nw)return[...link,...soon,...some];
  /* 밀린 카드는 곧 링크에서 빠질 앞 챕터의 것부터(같은 챕터에서는 기억할 확률이 낮은 것부터). 링크를 매주 옮겨도 못 보고 지나가는 단어가 없게(채점 4).
     앞 챕터에 24장 넘게 밀렸으면 자리를 조금 늘려 한 주 안에 끝낸다. 하루 CAP장은 그대로. 챕터가 셋을 넘는 긴 링크는 곧 빠질 챕터가 없으니 전처럼 기억할 확률이 낮은 것부터 */
  const cn={},cns=new Set(SETS.map(s=>s.cn||0).filter(Boolean)),top=Math.max(0,...cns);if(cns.size<=3)SETS.forEach(s=>s.word_ids.forEach(id=>{if(!(cn[id]<=(s.cn||0)))cn[id]=s.cn||0}));
  const on=link.filter(id=>!late(id)),old=link.filter(late).sort((a,b)=>(cn[a]||0)-(cn[b]||0)),low=old.length?cn[old[0]]||0:0,
    slot=Math.max(LINK_LATE,low&&low<top?Math.ceil(old.filter(id=>(cn[id]||0)===low).length/6):0),n=Math.max(0,FS.CAP-Math.min(slot,old.length));
  return[...on.slice(0,n),...old.slice(0,slot),...on.slice(n),...soon,...old.slice(slot),...some]}
function dueIds(){if(fsOn()){const now=Date.now(),ids=[...new Set(learnedIds())].filter(id=>!S.paused[id]);/* 두 세트에 같은 단어가 있으면 한 번만 */ids.forEach(id=>fsEnsure(id,now));return keepMix(exFront(S.exam,fsDue(S.fs,ids,now)),now).slice(0,FS.CAP)}
  const kp=new Set(KEEP),L=exFront(S.exam,learnedIds().filter(id=>!S.paused[id]&&!S.assumed[id]&&(S.stage[id]===1||S.stage[id]===2)));
  return[...L.filter(id=>!kp.has(id)),...L.filter(id=>kp.has(id)).slice(0,KEEP_DAY)].slice(0,9)}
function newIds(){const s=curSet(),n=exNewPer(S.exam,S.settings.newPerDay,Date.now()),a=s.word_ids.filter(crsNew);
  const g=s.kind==="me"?[]:crsMissed(Math.floor(n/3)).filter(id=>!a.includes(id));if(!g.length)return a.slice(0,n);   // 새 커리큘럼: 앞 챕터의 빠진 단어를 하루 수 안에서 조금씩
  const f=a.slice(0,n-g.length),out=[];while(f.length||g.length){out.push(...f.splice(0,2));if(g.length)out.push(g.shift())}return out}
function plan(){const w=S.widgetToday;const due=dueIds().filter(id=>w[id]!=="ok");
  Object.keys(w).forEach(id=>{if(w[id]==="bad"&&!due.includes(id))due.push(id)});return{due,fresh:newIds()}}
const planTotal=()=>{const p=plan();return p.due.length+p.fresh.length};
const minutes=(d,n)=>Math.max(1,Math.round((d*15+n*35)/60)); // ~15 s per review word, ~35 s per new word (meet + check)
/*EXAM_CORE*/
/* T092 정기 시험(수업 없는 앱 사용자). 규칙은 과제 check.html(T087c)과 같은 틀: 가짜 단어로 찍기 거름, 단어별 아는/잊은.
   [기본안] 7일마다 또는 새 단어 100개마다, 36단어+가짜 4+문형 3, 오래된 것 비중 높게, 정답률 70% 미만이면 새 단어 절반(14일). */
const EX={DAYS:7,NEWN:100,MIN:10,SIZE:36,FAKES:4,PHR:3,PASS:.7,CUTDAYS:14,SUSP:.5,CUT:.5};
const DAY=864e5;
const exNew=now=>({start:now||0,at:0,base:0,skipUntil:0,seen:{},born:{},front:[],cut:0,cutUntil:0,hist:[]});
function exDue(E,learned,now){
  if(learned<EX.MIN||!E.start)return false;
  if(E.skipUntil&&now<E.skipUntil)return false;
  return now-(E.at||E.start)>=EX.DAYS*DAY||learned-(E.base||0)>=EX.NEWN}
function exWeight(E,id,stage,now){const t0=E.seen[id]||E.born[id]||E.start||now;const w=1+Math.min(4,Math.max(0,now-t0)/DAY/7);return stage===1?w*1.5:w}
function exShuffle(a,rng){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
function exSample(list,wf,k,rng){return list.map(x=>({x,k:Math.pow(Math.max(rng(),1e-9),1/wf(x))})).sort((a,b)=>b.k-a.k).slice(0,k).map(o=>o.x)}
function exDistract(notes,pool,id,field,rng,n){const me=notes[id],seen=new Set([me[field]]),out=[];
  for(let t=0;t<80&&out.length<n;t++){const i=pool[Math.floor(rng()*pool.length)],v=notes[i]&&notes[i][field];
    if(i===id||!v||seen.has(v)||String(v).length>60)continue;if(me.pos&&notes[i].pos!==me.pos&&t<30)continue;seen.add(v);out.push(v)}
  return out}
function exFake(kos,rng){const set=new Set(kos),cand=kos.filter(k=>/^[가-힣]{2,3}$/.test(k));if(!cand.length)return null;const syl=Array.from(new Set(cand.join("")));
  for(let t=0;t<300;t++){const w=Array.from(cand[Math.floor(rng()*cand.length)]),p=Math.floor(rng()*w.length);w[p]=syl[Math.floor(rng()*syl.length)];const f=w.join("");if(!set.has(f))return f}return null}
/* c = {E, notes, pool(단어 id 전체), learned(배운 id), stage(id→단계), phr(문형 카드), now, rng, hasSnd(id)} */
function exBuild(c){const rng=c.rng,E=c.E,TY=["en","ko","type","listen"];
  const ids=exShuffle(exSample(c.learned,id=>exWeight(E,id,c.stage[id]||0,c.now),Math.min(EX.SIZE,c.learned.length),rng),rng),items=[];
  const mc=(id,field,ty)=>{const opts=exDistract(c.notes,c.pool,id,field,rng,3);opts.push(c.notes[id][field]);const o=exShuffle(opts,rng);return{k:"w",id,ty,choices:o,a:o.indexOf(c.notes[id][field])}};
  ids.forEach((id,i)=>{let ty=TY[i%4];if(ty==="listen"&&!(c.hasSnd&&c.hasSnd(id)))ty="en";
    if(ty==="type")items.push({k:"w",id,ty});else items.push(mc(id,ty==="ko"?"ko":"en",ty))});
  const kos=c.pool.map(i=>c.notes[i].ko);
  for(let i=0;i<EX.FAKES;i++){const f=exFake(kos,rng);if(f)items.push({k:"f",ko:f})}
  const ph=exShuffle(c.phr||[],rng).slice(0,EX.PHR);
  ph.forEach(p=>{const o=exShuffle((c.phr||[]).filter(x=>x!==p&&x.en!==p.en).slice(0,40),rng).slice(0,3).map(x=>x.en);o.push(p.en);const s=exShuffle(o,rng);items.push({k:"p",ph:p.phrase,choices:s,a:s.indexOf(p.en)})});
  return exShuffle(items,rng)}
/* ans[i]: 고르기=고른 번호, 쓰기='ok'|'almost'|'bad', 가짜='real'|'notword' */
function exScore(items,ans){let nf=0,fy=0;const W=[],P=[];
  items.forEach((it,i)=>{const a=ans[i];
    if(it.k==="f"){nf++;if(a==="real")fy++}
    else if(it.k==="w")W.push({id:it.id,ty:it.ty,ok:it.ty==="type"?(a==="ok"||a==="almost"):a===it.a});
    else P.push(a===it.a)});
  const unrel=nf>=2&&fy/nf>=EX.SUSP;
  W.forEach(w=>{w.res=w.ok?(unrel&&w.ty!=="type"?"unsure":"ok"):"forgot"});
  const ty=W.filter(w=>w.ty==="type"),raw=W.length?W.filter(w=>w.ok).length/W.length:0;
  const acc=unrel?(ty.length?ty.filter(w=>w.ok).length/ty.length:raw*.5):raw;
  return{words:W,phr:{ok:P.filter(Boolean).length,n:P.length},fake:{n:nf,yes:fy},unrel,acc,raw}}
function exApply(E,res,learnedCount,now){E.at=now;E.base=learnedCount;E.skipUntil=0;
  res.words.forEach(w=>{E.seen[w.id]=now});
  const fg=res.words.filter(w=>w.res==="forgot").map(w=>w.id);
  E.front=Array.from(new Set(fg.concat(E.front||[])));
  E.cut=res.acc<EX.PASS?1:0;E.cutUntil=E.cut?now+EX.CUTDAYS*DAY:0;
  E.hist.push({at:now,n:res.words.length,acc:Math.round(res.acc*100)/100,forgot:fg.length,unrel:res.unrel});E.hist=E.hist.slice(-20);return fg}
const exNewPer=(E,n,now)=>E.cut&&now<E.cutUntil?Math.max(2,Math.floor(n*EX.CUT)):n;
const exFront=(E,ids)=>{const f=(E.front||[]).filter(i=>ids.includes(i));return f.concat(ids.filter(i=>!f.includes(i)))};
/*END_EXAM_CORE*/
/* T155c 랜덤 세트: 기록 있는 카드만(안 본 단어 제외). 3구간 [기본안]:
   잘 몰랐던 = 단계 1 이거나 마지막 평가가 몰랐어요 · 조금 아는 = 단계 2인데 마지막이 헷갈림/almost 이거나 아직 3번 못 맞힘 · 아는 = 그 위.
   뽑는 수 = 아는 1~2 · 조금 3~5 · 잘 몰랐던 5~10, 세트 하나 9~17장. 모자라면 다른 구간에서 채우고, 기록이 5장 미만이면 시작 안 함 */
const RND_MIN=5;
function rndBuckets(){const b=rndFrom(linkWords());return b.weak.length+b.some.length+b.known.length<9&&KEEP.length?rndFrom(allWords()):b}   // 링크의 단어로 뽑고, 모자랄 때만 예전 단어까지
function rndFrom(L){const b={weak:[],some:[],known:[]};
  [...new Set(L)].filter(id=>!S.paused[id]&&NOTES[id]&&NOTES[id].kind==="word"&&!NOTES[id].pending).forEach(id=>{const st=S.stage[id]||0,l=S.last[id];
    if(st<=0&&!l)return;
    if(st<=1||l==="bad")b.weak.push(id);
    else if(st===2&&(l==="hard"||l==="almost"||(S.pass[id]||0)<3&&!S.assumed[id]))b.some.push(id);
    else b.known.push(id)});return b}
const rndPool=()=>{const b=rndBuckets();return b.weak.length+b.some.length+b.known.length};
function rndPick(){const b=rndBuckets(),rg={known:[1,2],some:[3,5],weak:[5,10]},pick={};
  const ri=(a,z)=>a+Math.floor(Math.random()*(z-a+1));
  Object.keys(rg).forEach(k=>{b[k]=shuffle(b[k]);pick[k]=Math.min(b[k].length,ri(rg[k][0],rg[k][1]))});
  const tot=()=>pick.known+pick.some+pick.weak;
  ["weak","some","known"].forEach(k=>{while(tot()<9&&pick[k]<b[k].length)pick[k]++});   // 모자라면 9장까지 다른 구간에서 채움
  return shuffle(Object.keys(pick).flatMap(k=>b[k].slice(0,pick[k])))}
const rndLink=()=>`<button class="link" data-a="randomTest">${t(2,"랜덤으로 테스트해 보기","Try a random test")}</button>`;
const forgetIds=()=>linkWords().filter(id=>S.stage[id]===1&&!S.paused[id]);
const isLesson=id=>LESSONS.some(l=>l.word_ids.includes(id));
const STAGE_EN=["New","Not sure yet","Learned","Learned","Can use"];
const stageName=i=>t(2,STAGES[i],STAGE_EN[i]);

/* jamo-level grading (stand-in; the real grader is built and tested in Stage 2) */
const JUNG=21,JONG=28;
function jamo(str){const o=[];for(const ch of str){const c=ch.charCodeAt(0)-0xAC00;if(c>=0&&c<11172)o.push(["c",Math.floor(c/(JUNG*JONG))],["j",Math.floor(c%(JUNG*JONG)/JONG)],["t",c%JONG]);else o.push(["x",ch])}return o}
const norm=s=>s.replace(/[\s.,!?~…'"·]/g,"");
function grade(input,answer){const a=norm(input),b=norm(answer);if(!a)return{r:"bad"};if(a===b)return{r:"ok"};
  const A=jamo(a),B=jamo(b);if(A.length!==B.length)return{r:"bad"};
  const d=A.map((x,i)=>x[0]!==B[i][0]||x[1]!==B[i][1]?B[i][0]:null).filter(Boolean);
  if(d.length===1&&d[0]!=="t")return{r:"almost"};return{r:"bad",batchim:d.length===1}}

/* ---------- session ---------- */
const card=(id,dir)=>({id,dir,key:id+":"+dir});
/* card type follows how well the word is known: new → 뜻 떠올리기 only; after 2 passes → 한국어로 쓰기 / 빈칸 too.
   A word missed on the widget today comes back as a different type. */
function dirFor(id){
  if(S.settings.flashOnly)return"rec";
  if(S.widgetToday[id]==="bad"&&exC(NOTES[id]))return"cloze";
  if((S.pass[id]||0)<2||!NOTES[id].examples.length)return"rec";
  return shuffle(exC(NOTES[id])?["rec","prod","cloze"]:["rec","prod"])[0];
}
/* T093: 새 단어 '보여 주기'(meet)를 먼저 전부, 사이 화면(sep) 한 장, 그다음 '확인'(복습+새 단어 rec)을 섞는다. 보여 주기에는 점수·SRS 없음 */
function interleave(reviews,fresh){
  const chk=reviews.map(id=>card(id,dirFor(id)));
  if(!fresh.length)return chk;
  return[...fresh.map(id=>card(id,"meet")),{id:fresh[0],dir:"sep",key:"sep"},...shuffle([...chk,...fresh.map(id=>card(id,"rec"))])];
}
function startSession(kind,opts={}){
  if(window.__BKP&&!window.__BKREADY){toast(t(2,"단어를 불러오는 중이에요","Loading words"),30000);window.__BKP.then(()=>{hideToast();startSession(kind,opts)});return}
  let cards=[];
  if(kind==="today"){const p=plan();cards=interleave(shuffle(p.due),p.fresh)}
  if(kind==="note")cards=S.stage[opts.id]?[card(opts.id,dirFor(opts.id))]:[card(opts.id,"meet"),{id:opts.id,dir:"sep",key:"sep"},card(opts.id,"rec")];
  if(kind==="list"||kind==="random")cards=shuffle(opts.ids).map(id=>card(id,dirFor(id)));
  if(kind==="set"){const s=anySet(opts.set);
    cards=interleave(shuffle(s.word_ids.filter(id=>S.stage[id]>0&&!S.paused[id]).slice(0,6)),s.word_ids.filter(id=>!S.stage[id]).slice(0,S.settings.newPerDay))}
  S.cheered=false;
  S.session={kind,queue:cards,i:0,results:[],undo:null,input:"",hint:false,graded:null,ret:{screen:S.screen,params:S.params,history:[...S.history]}};
  log("session:"+kind+":"+cards.length);go("q",{},false);
}
const cur=()=>S.session&&S.session.queue[S.session.i];
function submit(result){const s=S.session,c=cur();
  s.undo={i:s.i,len:s.queue.length,stage:S.stage[c.id],pass:S.pass[c.id],res:s.results.length,ww:S.weekWords.length,queue:[...s.queue],assumed:S.assumed[c.id],fs:S.fs[c.id]};
  s.results.push({key:c.key,id:c.id,dir:c.dir,result});S.last[c.id]=result;fsSubmit(c.id,result,Date.now());evPush(c.id,result,c.dir);if(!S.exam.born[c.id])S.exam.born[c.id]=Date.now();if(result!=="bad"&&c.dir!=="meet"&&S.exam.front.length)S.exam.front=S.exam.front.filter(i=>i!==c.id);log(`result:${c.id}:${c.dir}:${result}`);markStudy();
  if(result==="bad"){s.queue.push({...c,retry:true});S.pass[c.id]=0}
  else if(result==="known"){S.assumed[c.id]=true;S.stage[c.id]=2;S.pass[c.id]=2;s.queue=s.queue.filter((x,i)=>i<=s.i||x.id!==c.id)}
  else if(c.dir==="meet")S.stage[c.id]=Math.max(1,S.stage[c.id]||0);
  else{const before=S.stage[c.id];S.pass[c.id]=(S.pass[c.id]||0)+1;if(result!=="hard")S.stage[c.id]=Math.min(3,Math.max(1,before+1));
    if(before<2&&S.stage[c.id]>=2&&!S.weekWords.includes(c.id))S.weekWords.push(c.id)}
}
const CHO="ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const fam0=()=>{const x=curPathSet();return x?x.step_name.split(" ")[0]:""};
/*SHAPE_CORE*/
const isHg=ch=>{const c=ch.charCodeAt(0)-0xAC00;return c>=0&&c<11172};
/* T094 글자 수 모양: 음절 수만큼 빈칸 기호 □(ㅇ 아님), 끝 다·요 유지, 띄어쓰기 유지. hint=true면 첫 음절(1~2음절이면 첫 자음만) 공개. 5어절 넘으면 "" */
function shapeOf(w,hint){w=String(w||"").trim().replace(/[.?!,~]+$/,"");if(!w||w.split(/\s+/).length>5)return"";
  const a=[...w],hg=a.map(isHg),n=hg.filter(Boolean).length;let seen=0;
  return a.map((ch,i)=>{if(!hg[i])return ch===" "?" ":ch;seen++;
    const keep=i===a.length-1&&(ch==="다"||ch==="요");
    if(hint&&seen===1){return n<=2?CHO[Math.floor((ch.charCodeAt(0)-0xAC00)/588)]:ch}
    return keep?ch:"□"}).join("")}
/*END_SHAPE_CORE*/
function hintText(w){const s=shapeOf(w,true);
  if(!s)return`${t(2,"첫 글자","First letter")}: <b>${esc([...w][0])}</b>`;
  return`${t(2,"힌트","Hint")}: <b>${esc(s)}</b>`}
const shapeLine=w=>{const s=shapeOf(w,false);return`<p class="center s muted" style="margin:0;letter-spacing:.15em" data-shape>${s?esc(s):t(2,"한 문장으로 써요","Write one sentence")}</p>`}
function nextCard(){const s=S.session;s.i++;s.input="";s.hint=false;s.graded=null;
  if(s.i>=s.queue.length){S.lastSession=s;S.session=null;log("done");finish(s);return}
  go("q",{},false);
  if(!S.cheered&&doneCount(s)===5&&s.queue.length-s.i>1){S.cheered=true;toast(t(3,"5개 했어요! 오늘 출석 ✓ · 언제 그만둬도 괜찮아요","5 done! Today counts ✓ · Stop any time"),2600)}}
const doneCount=s=>new Set(s.results.map(r=>r.id)).size;
function finish(s){ // today's study → home "오늘은 끝!"; a word / set / list → back where it started
  if(s.kind==="today"){S.todayDone=true;S.todayDay=ymd0(Date.now());S.lastCount=doneCount(s);S.widgetToday={};home()}
  else{S.history=s.ret.history;go(s.ret.screen,s.ret.params,false);toast(t(2,`끝! ${doneCount(s)}개 했어요`,`Done! ${doneCount(s)} words`))}}

/* ---------- screens ---------- */
const V={};
function render(){
  if(window.__clsFlush)try{window.__clsFlush()}catch(e){}
  const r=V[S.screen](S.params)||{};
  $("#top").innerHTML=r.top?`<div class="bar-top">${r.top}</div>`:"";
  $("#screen").innerHTML=r.html||"";
  $("#foot").innerHTML=r.foot?`<div class="foot">${r.foot}</div>`:"";
  if(!S.sheet&&S.screen==="home"&&helloDue())S.sheet="hello";
  $("#sheet").innerHTML=S.sheet?SHEETS[S.sheet]():"";
  $("#phone").dataset.screen=S.screen;{const c=S.screen==="q"&&S.session?cur():null;$("#phone").dataset.phase=c?(c.dir==="meet"?"meet":c.dir==="sep"?"sep":"check"):""}
  $("#simPlan").textContent=isPlus()?`플러스(${PLAN_NAME[S.plan][0]})로 보기 중`:"무료로 보기 중";
  (r.after||(()=>{}))();
  if(S.sheet==="memo"){const m=$("#memo"),b=$("[data-a=memoSave]"),orig=S.memo[S.params.id]||"";const upd=()=>b.disabled=m.value===orig;m.addEventListener("input",upd);upd()}
  initCarousels();runWhy();markSnd();
}
/* T155c 첫 실행·업데이트 뒤 한 번: 인사 + 화면 언어 안내(기본 영어). 과제 화면 student-v2.js hello()와 같은 규칙·같은 문구.
   학생 링크(?sets=)만 켜고, 선생님 미리보기는 주소에 #hello 가 있을 때만 보인다. 보여 준 뒤 바로 기억한다(어떻게 닫아도 한 번) */
const HELLO_V="2026-10-31";
function helloDue(){if(S._hello)return false;let seen="";const PK="kwd.hello";try{seen=localStorage.getItem(PK)||""}catch(e){}
  if(STU?seen===HELLO_V:!/hello/.test(location.hash))return false;
  S._hello=true;if(STU){try{localStorage.setItem(PK,HELLO_V)}catch(e){}}return true}
const backBtn=`<button class="icon" data-a="back" aria-label="뒤로">←</button>`;
const sound=n=>`<button class="icon" data-a="sound" data-w="${n.id}" aria-label="듣기" style="margin:0 auto">🔈</button>`;
/* T116 선생님 목소리: 소리 파일(a/w/<노트id>.mp3, a/e/<예문id>.mp3)이 있는 것만 틀고, 없으면 예전 안내 그대로. 목록 a/_have.json 은 처음 누를 때 한 번 받는다 */
const AUD={have:null,set:null,au:null};
AUD.load=()=>{const b=DATA.audioBase||"a/";if(!AUD.have)AUD.have=fetch(b+"_have.json").then(r=>{if(!r.ok)throw 0;return r.json()}).then(h=>{AUD.fail=0;return h},()=>{AUD.fail=1;AUD.have=null;return{}}).then(h=>{AUD.set={};["w","e","h","y","p"].forEach(k=>AUD.set[k]=new Set(h[k]||[]));AUD.hw=new Set(h.hw||[]);if(!AUD.fail)markSnd();return h});return AUD.have};   /* T136an A06-F18: 목록을 못 받으면 스피커를 흐리게 하지 않고, 누를 때 다시 받는다 */
/* T150 소리는 선생님 목소리(Dongjae 클론·선생님 녹음)만: 목록에 없는 건 스피커를 흐리게 하고 누르면 '준비 중' 알림 */
const sndKind=el=>el.dataset.a==="hgSound"?["h",el.dataset.h]:el.dataset.p!==undefined?["p",el.dataset.p]:el.dataset.y!==undefined?["y",el.dataset.y]:el.dataset.e!==undefined?["e",el.dataset.e]:["w",el.dataset.w];
function markSnd(){if(!AUD.set)return;document.querySelectorAll('[data-a=sound],[data-a=hgSound]').forEach(el=>{const[k,id]=sndKind(el);el.classList.toggle("off",!(id&&AUD.set[k].has(id)))})}
const soundSoon=()=>{toast(["Dongjae is recording this one — coming soon","Dongjae's voice: 준비 중","선생님 목소리 준비 중이에요","선생님 목소리로 준비 중이에요"][TIER[S.settings.lang]],1500);toast.snd=1};
const setRate=a=>{try{const r=Math.min(2,Math.max(.5,+S.settings.rate||1));a.preservesPitch=true;a.mozPreservesPitch=true;a.webkitPreservesPitch=true;a.defaultPlaybackRate=r;a.playbackRate=r}catch(e){}};
async function playSound(kind,id){await AUD.load();const b=DATA.audioBase||"a/";
  if(!id||!AUD.set[kind].has(id)){if(AUD.fail){toast(t(2,"소리 목록을 받지 못했어요. 다시 눌러 주세요","Couldn't load the sound list. Tap again"),2000);return}soundSoon();return}
  if(AUD.au)AUD.au.pause();const wb=kind==="h"&&AUD.hw.has(id)&&document.createElement("audio").canPlayType('audio/webm; codecs="opus"')!=="";const mk=e=>new Audio(b+kind+"/"+id+"."+e);AUD.au=mk(wb?"webm":"mp3");setRate(AUD.au);AUD.au.play().catch(()=>{if(wb){AUD.au=mk("mp3");setRate(AUD.au);AUD.au.play().catch(()=>toast(t(2,"소리를 틀 수 없어요","Can't play the sound")))}else toast(t(2,"소리를 틀 수 없어요","Can't play the sound"))})}
document.addEventListener("click",e=>{if(toast.snd&&!e.target.closest("[data-a=sound].off,[data-a=hgSound].off")){hideToast()}});
const langQuick=()=>`<button class="icon" data-a="langQuick" aria-label="${S.settings.lang==="en"?"한국어로 보기":"Switch to English"}" style="font-size:var(--fs-s,14px);font-weight:700">${S.settings.lang==="en"?"한":"EN"}</button>`;
/* T150h: 과제(허브)로 돌아가는 길. 허브에서 들어왔으면 그 주소, 아니면 ?m 키로 허브 주소를 만든다 */
const hubUrl=()=>{if(!STU)return"";let r="";try{r=sessionStorage.getItem("kwd.hub")||""}catch(e){}
  if(!r&&/^https:\/\/g4jy\.github\.io\/kwd-homework\//.test(document.referrer||"")){r=document.referrer;try{sessionStorage.setItem("kwd.hub",r)}catch(e){}}
  if(r)return r;const m=new URLSearchParams(location.search).get("m");return m&&/^[a-z0-9]{8,40}$/.test(m)?"https://g4jy.github.io/kwd-homework/me.html?k="+m:""};
const hubBtn=()=>{const u=hubUrl();return u?`<a class="icon" href="${esc(u)}" aria-label="${S.settings.lang==="en"?"Back to homework":"과제로 돌아가기"}" style="text-decoration:none;font-size:var(--fs-s,14px);font-weight:700;display:inline-flex;align-items:center;justify-content:center;width:auto;padding:0 10px;color:var(--muted)">${S.settings.lang==="en"?"Homework":"과제"}</a>`:""};
const homeTop=()=>{const nw=S.inbox.some(m=>m.isNew);return`${hubBtn()}<span style="flex:1"></span>${langQuick()}<button class="icon bell ${nw?"on":""}" data-a="inbox" aria-label="알림${nw?" (새 알림 있음)":""}">🔔</button><button class="icon" data-a="menu" aria-label="메뉴">☰</button>`};
/* pronunciation line: dictionary pronunciation first (krdict), then auto; romanization optional */
function pronLine(n){const st=S.settings,base=ans(n),pr=n.dict_pron||n.pron;const bits=[];
  if(st.showPron&&pr&&pr!==base)bits.push(`[${esc(pr)}]`);if(st.showRoman&&n.roman)bits.push(esc(n.roman));
  const why=st.showPron&&n.pron_why?` <button class="link why-btn" data-a="why" data-id="${n.id}" aria-expanded="${S.why===n.id}" aria-label="발음이 왜 다른지 보기">${t(1,"왜?","why?")}</button>`:"";
  return bits.length?`<p class="center s muted" style="margin:-6px 0 0" data-pron>${bits.join(" · ")}${why}</p>${S.why===n.id?whyPanel(n):""}`:""}
/* ---- '왜?' panel: spelled jamo → spoken jamo. Data: note.pron_why = {ch:[[syllable, slot c|v|f, rule, moveTo]], rules, long} from scripts/pron_rules.py */
const RULES=DATA.pron_rules||{};
const jamoOf=ch=>{const c=ch.charCodeAt(0)-0xAC00;return c>=0&&c<11172?[CHO_[Math.floor(c/588)],JUNG_[Math.floor(c%588/28)],JONG_[c%28]]:null};
const CHO_=[..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"],JUNG_=[..."ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ"],JONG_=["","ㄱ","ㄲ","ㄳ","ㄴ","ㄵ","ㄶ","ㄷ","ㄹ","ㄺ","ㄻ","ㄼ","ㄽ","ㄾ","ㄿ","ㅀ","ㅁ","ㅂ","ㅄ","ㅅ","ㅆ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
const DBL_={"ㄳ":"ㄱㅅ","ㄵ":"ㄴㅈ","ㄶ":"ㄴㅎ","ㄺ":"ㄹㄱ","ㄻ":"ㄹㅁ","ㄼ":"ㄹㅂ","ㄽ":"ㄹㅅ","ㄾ":"ㄹㅌ","ㄿ":"ㄹㅍ","ㅀ":"ㄹㅎ","ㅄ":"ㅂㅅ"};
function whyPanel(n){const w=n.pron_why,ko=n.ko.split("/")[0].trim(),pr=(n.dict_pron||n.pron).replace(/ː/g,"");const aligned=w.ch&&ko.length===pr.length;
  const tile=(i,slot,x)=>x?`<i class="t ${slot}" data-i="${i}" data-s="${slot}">${x}</i>`:"";
  const stage=aligned?[...ko].map((c,i)=>{const j=jamoOf(c);return j?`<span class="syl" data-i="${i}">${tile(i,"c",j[0])}${tile(i,"v",j[1]+(w.long.includes(i)?"ː":""))}${tile(i,"f",j[2])}</span>`:`<span class="syl" data-i="${i}"><i class="t x">${esc(c)}</i></span>`}).join(""):"";
  const lines=w.rules.map(r=>RULES[r]).filter(Boolean).map(r=>`<p class="xs">${esc(t(3,r.ko,r.en))}${r.ex?` <span class="muted">${esc(r.ex)}</span>`:""}</p>`).join("");
  return`<div class="why" id="why" data-id="${n.id}" role="region" aria-label="발음 설명">${aligned?`<div class="stage">${stage}</div><div class="res" aria-live="polite">[${esc(n.dict_pron||n.pron)}]</div>`:""}${lines}${aligned?`<button class="link why-btn" data-a="whyPlay">${t(1,"다시 보기","Replay")}</button>`:""}</div>`}
function runWhy(){const box=$("#why");if(!box||!box.querySelector(".stage"))return;const n=NOTES[box.dataset.id],w=n.pron_why,ko=n.ko.split("/")[0].trim(),pr=(n.dict_pron||n.pron).replace(/ː/g,"");
  const st=box.querySelector(".stage");st.querySelectorAll(".fly").forEach(f=>f.remove());box.querySelector(".res").classList.remove("on");
  const T=(i,s)=>st.querySelector(`.t[data-i="${i}"][data-s="${s}"]`),sp=i=>jamoOf(pr[i])||["","",""],fast=matchMedia("(prefers-reduced-motion: reduce)").matches;
  st.querySelectorAll(".t").forEach((el,k)=>{const i=+el.dataset.i,s=el.dataset.s,j=jamoOf(ko[i]);if(!j)return;el.className=`t ${s}`;el.style.transform="";el.textContent=(s==="c"?j[0]:s==="v"?j[1]+(w.long.includes(i)?"ː":""):j[2])});
  w.ch.forEach(([i,s])=>{const el=T(i,s);if(el)el.classList.add("will")});
  const d=fast?0:1;let tt=500*d;
  w.ch.forEach(([i,s,rule,to])=>{const el=T(i,s);if(!el)return;const b=sp(i);
    if(s==="f"&&to>=0){const tgt=T(to,"c");const j=jamoOf(ko[i]),mv=DBL_[j[2]]?DBL_[j[2]][1]:j[2];
      setTimeout(()=>{if(!tgt)return;tgt.classList.add("ghost");const fly=el.cloneNode(true);fly.className="t fly";fly.textContent=mv;const r0=el.getBoundingClientRect(),r1=tgt.getBoundingClientRect(),rs=st.getBoundingClientRect();
        fly.style.left=(r0.left-rs.left)+"px";fly.style.top=(r0.top-rs.top)+"px";st.appendChild(fly);el.textContent=b[2];
        fly.style.transition="none";const T0=performance.now(),DUR=600*d;  // follow the target tile's live position so a collapsing neighbour can't shift the landing spot
        const step=now=>{if(!fly.isConnected)return;const q=d?Math.min(1,(now-T0)/DUR):1,e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2,rt=tgt.getBoundingClientRect(),rn=st.getBoundingClientRect();
          fly.style.transform=`translate(${((rt.left-rn.left)-(r0.left-rs.left))*e}px,${((rt.top-rn.top)-(r0.top-rs.top))*e}px)`;if(q<1)requestAnimationFrame(step)};requestAnimationFrame(step);
        setTimeout(()=>{if(!b[2])el.classList.add("gone");fly.remove();tgt.classList.remove("ghost");tgt.classList.add("new");tgt.textContent=sp(to)[0]},650*d)},tt);tt+=800*d}
    else{setTimeout(()=>{el.classList.add("hot");setTimeout(()=>{el.classList.remove("hot");el.classList.add("new");el.textContent=(s==="c"?b[0]:s==="v"?b[1]+(w.long.includes(i)?"ː":""):b[2]);if(s==="f"&&!b[2])el.classList.add("gone")},350*d)},tt);tt+=500*d}});
  setTimeout(()=>box.querySelector(".res").classList.add("on"),tt+100*d)}
/* T125 구분 꼬리표: 같은 영어 뜻을 가진 말을 가르는 회색 한 줄(curriculum disambig_v1), 뒷면엔 최소 쌍 예문·다른 뜻 */
const litSegs=L=>L.map(x=>`<span class="lseg${x.role==="p"?" lp":""}" data-a="litSeg" role="button" tabindex="0"><span class="lk">${esc(x.ko)}</span><span class="le">${esc(x.en)}</span></span>`).join("");
const litBox=L=>{if(!L||!L.length)return"";const open=S.settings.litOpen!==false;return`<div class="lit"><button class="link xs" data-a="litToggle" aria-expanded="${open}">${t(2,"낱말 뜻(직역)","Word by word")} ${open?"▴":"▾"}</button>${open?`<div class="lrow">${litSegs(L)}</div>`:""}</div>`};
const peLine=(n,ax)=>{const q=n.t90||{};const a=[];if(q.pe)a.push(q.pe);if(ax&&q.amb&&q.ax)a.push(`“${esc(q.ax)}”`);return a.length?`<p class="center xs muted" style="margin:2px 0 0">${a.join(" · ")}</p>`:""};
const fixTag=n=>{const q=n.t90||{};if(!q.f)return"";const h=Array.isArray(q.h)?q.h.map(x=>x.en).join(" · "):(q.h||"");return`<div class="center" style="margin:4px 0 0"><span class="tag">${t(2,"표현","Expression")}</span>${q.w?` <span class="xs muted">${esc(q.w)}</span>`:""}${h?`<p class="xs muted" style="margin:4px 0 0">${t(2,"직역","Literal")}: ${esc(h)}</p>`:""}</div>`};
const patTag=n=>n.pos==="문형"?`<p class="center xs muted" style="margin:-6px 0 0">${t(2,"문형","Pattern")}</p>`:"";
const disTag=n=>n.dis&&n.dis.h?`<p class="center xs muted dis-tag" style="margin:-6px 0 0">${esc(n.dis.h)}</p>`:"";
function disCard(n){const d=n.dis;if(!d)return"";const p=d.p,x=d.x||[];
  return`<div class="card s dis-card"><b>${t(2,"비슷한 말과 뭐가 달라요?","How is it different?")}</b>${d.g.map((k,i)=>`<span class="xs muted"><b>${esc(k)}</b>${d.gh&&d.gh[i]?` — ${esc(d.gh[i])}`:""}</span>`).join("")}${p?`<div class="ex">${esc(p.s)}<div>${esc(p.o)}</div><div class="s muted">${esc(p.n)}</div></div>`:""}${x.map(o=>`<span class="xs muted">${t(2,"다른 뜻","Other meaning")}: ${esc(o.en)}${o.ko?` · ${esc(o.ko)}`:""}</span>`).join("")}</div>`}
/* T090e: yo 칸이 빈 노트 6개는 DB 표제어로 이은 해요형(DATA.yoByKo)을 쓴다 */
const yoOf=n=>{const y=(n.yo||"").trim();if(y)return[y,(DATA.yoSound||{})[y]||""];const b=(DATA.yoByKo||{})[n.ko];return b?[b[0],b[1]]:["",""]};
const yoSnd=n=>`<button class="icon sm" data-a="sound" data-y="${esc(yoOf(n)[1])}" aria-label="${t(2,"해요형 듣기","Hear the 해요 form")}" style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;min-height:0;padding:0;font-size:16px;margin:0 0 0 6px;vertical-align:middle">🔈</button>`;
const wordHead=n=>`<div class="word">${esc(n.ko)}</div>${yoOf(n)[0]&&yoOf(n)[0]!==n.ko?`<p class="center muted" style="margin:-8px 0 0">${esc(yoOf(n)[0])}${yoSnd(n)}</p>`:""}${pronLine(n)}<div class="mean">${esc(n.en)}</div>${peLine(n,1)}${fixTag(n)}${patTag(n)}${disTag(n)}${sound(n)}`;
const hasExplain=n=>!!(n.explain||n.video_url||(n.phrases||[]).length);

/* 1 시작 */
V.start=()=>({html:`<div class="fill"></div>
  <div class="hero center">${t(2,"안녕하세요!","Hello")}</div>
  <p class="center muted" style="margin:0">${t(3,"선생님이 알려 준 코드를 넣어 주세요.","Enter the code from your teacher.")}</p>
  <input type="text" id="code" autocomplete="off" aria-label="학생 코드" placeholder="${t(1,"코드","Code")}" value="${esc(S.code)}">
  <div class="fill"></div>`,
  foot:`<button class="btn pri" data-a="codeOk">${t(1,"시작","Start")}</button>`,
  after:()=>$("#code").addEventListener("keydown",e=>{if(e.key==="Enter")act("codeOk")})});

/* 1a 나에 대해: 한 화면에 질문 하나. 고르면 바로 다음. 건너뛰어도 됨. */
const ABOUT=[["country","내 나라는?","Where are you from?","나라 찾기","Find your country"],["job","내 직업은?","What do you do?","",""],["who","누구와 한국어로 말해요?","Who will you speak Korean with?","",""]];
V.about=(p)=>{const i=p.step||0,[key,qk,qe,fk,fe]=ABOUT[i],q=(p.q||"").trim().toLowerCase();
  const row=(v,ko,en,icon="")=>`<button data-a="mePick" data-k="${key}" data-v="${v}" aria-pressed="${S.me[key]===v}"><span class="grow">${icon?icon+" ":""}<b>${esc(ko)}</b> <span class="s muted">${esc(en)}</span></span>${S.me[key]===v?"✓":""}</button>`;
  const items=key==="who"?FR.who.map(w=>row(w.key,w.label_ko,w.label_en,WHO_ICON[w.key]||"")):(key==="country"?FR.countries:FR.jobs).map(id=>NOTES[id]).filter(n=>!q||n.ko.includes(q)||n.en.toLowerCase().includes(q)).map(n=>row(n.id,n.ko,n.en.replace(/\s*\(.*\)$/,"")));
  return{top:`<span class="xs muted">${i+1}/3</span><span style="flex:1"></span><button class="link" data-a="meSkip">${t(2,"나중에","Later")}</button>`,
  html:`<div class="hero center" style="font-size:var(--fs-xl)">${t(2,qk,qe)}</div><p class="center xs muted" style="margin:-4px 0 4px">${t(3,"고른 단어가 첫 세트에 들어가요","Your picks go into your first set")}</p>${fk?`<input type="search" id="mq" placeholder="${t(2,fk,fe)}" aria-label="${fe}" value="${esc(p.q||"")}">`:""}<div class="rows">${items.join("")||`<p class="center muted">${t(2,"없어요","Not found")}</p>`}</div>`,
  after:()=>{const el=$("#mq");if(el)el.addEventListener("input",()=>{S.params.q=el.value;const pos=el.selectionStart;render();const j=$("#mq");j.focus();j.setSelectionRange(pos,pos)})}}};
function meNext(){const i=S.params.step||0,from=S.params.from;if(i<2)go("about",{step:i+1,from},false);else{meIds().forEach(id=>{if(S.stage[id]===undefined){S.stage[id]=0;S.pass[id]=0}});log("meDone:"+JSON.stringify(S.me));if(from)back();else go("diag",{i:0},false)}}

/* 2 진단: 한 단어씩 */
V.diag=(p)=>{const pool=[...SETS[3].word_ids,...SETS[4].word_ids].slice(0,12);const i=p.i||0;const id=pool[i];
  return{top:`<div class="prog"><i style="width:${Math.round(100*i/pool.length)}%"></i></div><span class="xs muted">${i+1}/${pool.length}</span><button class="link" data-a="diagSkip">${t(2,"나중에 하기","Later")}</button>`,
  html:`<p class="center muted" style="margin:24px 0 0">${t(2,"아는 단어예요?","Do you know this word?")}</p><div class="fill"></div><div class="word">${esc(NOTES[id].ko)}</div><div class="fill"></div>`,
  foot:`<div class="pair"><button class="btn" data-a="dk" data-v="0">${t(1,"몰라요","No")}</button><button class="btn" data-a="dk" data-v="1">${t(1,"알아요","Yes")}</button></div>`}};

/* 알림 안내 */
V.notice=()=>({html:`<div class="fill"></div><div class="hero center">${t(3,"아침마다 단어 하나<br>보내 드릴까요?","One word<br>every morning?")}</div><div class="fill"></div>`,
  foot:`<button class="btn pri" data-a="notiYes">${t(1,"좋아요","Yes, please")}</button><button class="link" data-a="notiNo">${t(1,"나중에","Later")}</button>`});

/* 3 홈: time first, count as detail — a short promise is less scary than a number of words */
V.home=()=>{const p=plan(),d=p.due.length,n=p.fresh.length,s=curSet();const fresh=n&&s===SETS[3]&&!S.newSetSeen;
  if(S.todayDone&&(!S.todayDay||S.todayDay===ymd0(Date.now())))return{top:homeTop(),
    html:`<div class="fill"></div><div class="hero center">${t(2,"오늘은 끝!","All done today")}</div><p class="center muted" style="margin:0">${S.lastCount?t(2,`단어 ${S.lastCount}개 공부했어요 · `,`${S.lastCount} words today · `):""}${t(2,"내일 또 만나요","See you tomorrow")}</p>${homeStreak()}${homeRb()}<div class="fill"></div>`,
    foot:`<button class="link" data-a="startToday">${t(2,"조금 더 하기","Do a little more")}</button>${examLink()}${rndLink()}${pcLink()}${hgLink()}`};
  /* v2 T063 (U12): nothing due and nothing new → say so instead of "0분 · 단어 0개" */
  if(!d&&!n)return{top:homeTop(),
    html:`<div class="fill"></div><div class="hero center">${t(2,"오늘 복습할 단어가 없어요","Nothing to review today")}</div><p class="center muted" style="margin:0">${t(3,"단어장에서 새 세트를 골라 보세요","Pick a new set in your word list")}</p><div class="fill"></div>`,
    foot:`<button class="btn" data-a="nav" data-to="vocab">${t(1,"단어장","Word list")}</button>${examLink()}${pcLink()}`};
  return{top:homeTop(),
  html:`<div class="fill" style="flex:2"></div><p class="center" style="margin:0;font-size:var(--fs-l);font-weight:700;color:var(--accent)">${t(2,"오늘 공부","Today")}</p><div class="hero center" style="font-size:96px;line-height:1;letter-spacing:-.02em;margin:-2px 0 6px">${minutes(d,n)}${t(1,"분"," min")}</div>
   <p class="center" style="margin:0;font-size:19px;font-weight:500">${t(2,`단어 ${d+n}개`,`${d+n} words`)}${fresh?` · ${t(2,"새 세트","new set")} '${esc(setNm(s))}'`:n?t(2,` · 새 단어 ${n}개 포함`,` · ${n} new`):""}</p>
   <p class="center xs muted" style="margin:-6px 0 0">${t(3,"하나만 해도 오늘 출석이에요","Even one word counts for today")}</p>${homeStreak()}${homeRb()}<div class="fill" style="flex:3"></div>`,
  foot:`<button class="btn pri" data-a="startToday">${t(1,"시작","Start")}</button>${examLink()}${rndLink()}${pcLink()}${hgLink()}`}};

/* 4 질문 */
const starBtn=id=>`<button class="icon star" data-a="star" data-id="${id}" aria-pressed="${!!S.starred[id]}" aria-label="${S.starred[id]?"별표 빼기":"별표하기 (나중에 모아서 복습)"}">${S.starred[id]?"★":"☆"}</button>`;
function sessionTop(){const s=S.session;const pct=Math.round(100*s.i/s.queue.length);
  return`<button class="icon" data-a="stop" aria-label="그만하기">✕</button><div class="prog" aria-label="진행 ${pct}%"><i style="width:${pct}%"></i></div>${langQuick()}${s.undo?`<button class="icon" data-a="undo" aria-label="직전 카드 되돌리기">↶</button>`:`<span style="width:48px"></span>`}`}
/* T093 확인 카드 단서: 할 일 한 줄은 카드 위 라벨, 답 형식+예 1개(정답과 겹치지 않는 다른 낱말, 정답 힌트 없음) */
const EGW=[["책","book"],["물","water"],["집","house"]],EGC=[["저는 ___ 읽어요","책을"],["저는 ___ 마셔요","물을"]];
const egWord=n=>{const x=EGW.find(([k,e])=>!n.ko.includes(k)&&!n.en.toLowerCase().includes(e));return x?`${x[1]} → ${x[0]}`:""};
const egCloze=(e)=>{const x=EGC.find(([f,a])=>!e.ko.includes(a)&&!e.ko.includes(f.split(" ")[2])&&!(e.cloze||"").includes(a[0]));return x?`${x[0]} → ${x[1]}`:""};
const chkTag=()=>`<p class="center xs muted" style="margin:8px 0 0"><span class="tag chk">${t(1,"확인","Check")}</span></p>`;
const fmtLine=(f,eg)=>`<p class="center xs muted" style="margin:0">${f}${eg?` · ${t(1,"예","e.g.")} ${esc(eg)}`:""}</p>`;
V.sep=()=>({top:sessionTop(),
  html:`<div class="fill"></div><div class="hero center" style="font-size:var(--fs-xl)">${t(2,"이제 확인해 볼게요","Now let's check")}</div><p class="center muted" style="margin:0">${t(3,"방금 본 단어와 전에 배운 단어를 기억하는지 봐요","Do you remember these words?")}</p><div class="fill"></div>`,
  foot:`<button class="btn pri" data-a="sepNext">${t(1,"확인 시작","Start check")}</button>`});
V.q=()=>{const s=S.session,c=cur(),n=NOTES[c.id];
  if(c.dir==="sep")return V.sep();
  if(c.dir==="meet")return{top:sessionTop(),
    html:`<p class="center xs muted" style="margin:8px 0 0"><span class="tag meet">${t(2,"새 단어 — 읽고 들어 보세요","New word — just read and listen")}</span></p><div class="fill"></div>${wordHead(n)}${exBox(ex(n))}<p class="center xs muted" style="margin:0">${t(3,"소리 내어 한 번 따라 해 보세요","Say it out loud once")}</p><div class="fill"></div>`,
    foot:`<button class="btn pri" data-a="meetNext">${t(1,"다음","Next")}</button>`};
  if(c.dir==="rec")return{top:sessionTop(),html:`${chkTag()}<p class="center muted" style="margin:0;font-weight:700">${t(2,"뜻이 뭐예요?","What does it mean?")}</p>${fmtLine(t(2,"속으로 뜻을 떠올린 뒤 눌러요","Think of the meaning, then tap"),egWord(n))}<div class="fill"></div><div class="word">${esc(n.ko)}</div>${sound(n)}<div class="fill"></div>`,
    foot:`<button class="btn pri" data-a="reveal">${t(1,"뜻 보기","Show meaning")}</button>`};
  const isCloze=c.dir==="cloze",e=isCloze?exC(n):ex(n,1);
  const lv=isCloze?e.speech_level:(["동사","형용사"].includes(n.pos)?"해요":"");
  const q=isCloze?(()=>{const p=e.ko.split(e.cloze);return`${chkTag()}<p class="center" style="margin:0;font-weight:700">${t(2,"빈칸에 들어갈 말은?","Fill in the blank")}</p>${fmtLine(t(2,"빈칸에 들어갈 말만 한국어로","Korean, only the missing part"),egCloze(e))}<div style="font-size:var(--fs-l);text-align:center">${esc(p[0])}<span class="blank"></span>${esc(p[1]||"")}</div><p class="center s muted" style="margin:0">${esc(n.en)}</p>`})()
    :`${chkTag()}<p class="center" style="margin:0;font-weight:700">${t(2,"한국어로 뭐예요?","Say it in Korean")}</p>${fmtLine(t(2,"한국어로 한 낱말/표현","Korean, one word or phrase"),egWord(n))}<div class="mean" style="font-size:var(--fs-xl);font-weight:700">${esc(n.en)}</div>${peLine(n,1)}${disTag(n)}`;
  return{top:sessionTop(),
   html:`<div class="fill"></div>${q}${lv&&lv!=="중립"?`<div class="center"><span class="tag">${t(1,"말투","Style")}: ${esc(lv)}</span></div>`:""}
    ${shapeLine(isCloze?e.cloze:ans(n))}<input type="text" id="inp" autocomplete="off" lang="ko" aria-label="한국어로 쓰기" placeholder="${t(2,"한국어로 쓰기","Type in Korean")}" value="${esc(s.input)}">
    <div class="center">${s.hint?`<span class="s muted">${hintText(isCloze?e.cloze:ans(n))}</span>`:`<button class="link" data-a="hint">${t(1,"힌트","Hint")}</button>`}</div><div class="fill"></div>`,
   foot:`<div class="pair"><button class="btn" data-a="dunno">${t(1,"모르겠어요","I don't know")}</button><button class="btn pri" data-a="check">${t(1,"확인","Check")}</button></div>`,
   after:()=>{const i=$("#inp");i.focus();i.addEventListener("input",()=>s.input=i.value);i.addEventListener("keydown",ev=>{if(ev.key==="Enter")act("check")})}}};

/* ---------- T095 표현 탭: 문형·표현·관용어 카드 (단어와 따로 복습) ----------
   카드 = 커리큘럼 T095 문형 카드. 앞면 따라 할 문장(hl 굵게)+🔈 → 탭하면 설명·틀·뉘앙스·예문 4개↑ → 확인 = 빈칸(□ 모양·힌트는 T094 그대로) */
const PC_ON=!!((DATA.pcLv&&DATA.pcLv.length)||(DATA.pc&&DATA.pc.length));
const PCX={cards:[],by:{},started:false,done:false};
const PCI=[0,1,3,7],PC_LV=["","입문","초급","중급 1","중급 2","고급","전문"],PC_LVE=["","Beginner","Elementary","Intermediate 1","Intermediate 2","Advanced","Expert"];
const pcMaxLv=()=>STU?Math.max(1,...SETS.map(s=>s.lv||0)):9;
const pcMaxCh=()=>STU&&STU_CH&&STU_CH.size?Math.max(...STU_CH):CRS&&STU&&SETS.some(s=>s.cn)?0:999;
const pcMaxRank=()=>STU?Math.max(0,...SETS.map(s=>s.cn||0)):999;   // 새 세트의 자리(차례 표의 몇째 챕터). 고유 번호의 크기로 견주지 않는다
const pcOpen=c=>!STU||(!c.uv&&c.lv<=pcMaxLv()&&(!c.i||c.sf<=pcMaxLv())&&(c.u>300||c.u<=pcMaxCh()||(!!CRS&&c.n>0&&c.n<=pcMaxRank())));
const pcAdd=a=>a.forEach(c=>{if(!PCX.by[c.id]){PCX.by[c.id]=c;PCX.cards.push(c)}});
function pcInherit(){const m=DATA.pcMap||{};Object.keys(m).forEach(nid=>{const st=S.stage[nid]||0;if(st<1)return;m[nid].forEach(cid=>{if(PCX.by[cid]&&!S.pcs[cid])S.pcs[cid]={s:Math.min(st,3),p:S.pass[nid]||0,d:0,b:Date.now(),from:nid}})})}
async function pcEnsure(){if(PCX.started)return;PCX.started=true;let miss=0;
  if(DATA.pc&&DATA.pc.length)pcAdd(DATA.pc);
  else{const C=DATA.chunks,mx=pcMaxLv();for(const lv of DATA.pcLv||[]){if(lv>mx)continue;
    let got=0;for(let k=0;k<3;k++){try{const r=await fetch(CU(C,"_pc"+lv+".json"));if(!r.ok)throw 0;pcAdd(await r.json());got=1;break}catch(e){await new Promise(r=>setTimeout(r,500))}}if(!got)miss++}}
  PCX.fail=miss>0;if(miss)PCX.started=false;   // T136an A06-F18: 못 받으면 '없음'이 아니라 '못 받음' 알림, 다음에 누르면 다시 받기
  pcInherit();PCX.done=true;if(!S.pcq&&S.screen==="pc")render()}
const ymd0=ms=>{const d=new Date(ms);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const pcOpenCards=()=>PCX.cards.filter(pcOpen);
const pcDueList=()=>{const now=Date.now();return pcOpenCards().filter(c=>S.pcs[c.id]&&S.pcs[c.id].d<=now).sort((a,b)=>S.pcs[a.id].d-S.pcs[b.id].d)};
const pcToday=()=>{const k=ymd();return pcOpenCards().filter(c=>S.pcs[c.id]&&S.pcs[c.id].from===undefined&&ymd0(S.pcs[c.id].b)===k).length};
const pcNewPer=()=>S.settings.pcNew||3;
const pcNewList=()=>pcOpenCards().filter(c=>!S.pcs[c.id]).slice(0,Math.max(0,pcNewPer()-pcToday()));
const pcHl=(ko,hl)=>{if(!hl)return esc(ko);let out="",pos=0;for(const part of hl.split(" … ")){if(!part)continue;const i=ko.indexOf(part,pos);if(i<0)continue;out+=esc(ko.slice(pos,i))+"<b>"+esc(part)+"</b>";pos=i+part.length}return out+esc(ko.slice(pos))};
const pcSound=c=>`<button class="icon" data-a="sound" data-p="${c.id}" aria-label="듣기" style="margin:0 auto">🔈</button>`;
const pcFront=c=>`<div class="pcf">${pcHl(c.fk,c.fh)}</div><div class="mean s muted" style="font-size:var(--fs-m)">${esc(c.fe)}</div>${pcSound(c)}`;
const pcTitle=c=>c.p+(c.use?` · ${c.use}`:"");
function pcBack(c){return`<div class="card s"><b>${esc(pcTitle(c))}</b>${c.f&&c.f!==c.p?`<span class="muted xs">${esc(c.f)}</span>`:""}<span>${esc(t(3,c.xk,c.xe))}</span></div>
  <div class="card s"><b>${t(2,"뉘앙스·상황","Nuance & situation")}</b><span>${esc(t(3,c.nk,c.ne))}</span>${c.sim&&c.sim.length?`<span class="muted xs">${t(2,"비슷한 말","Similar")}: ${esc(c.sim.join(" · "))}</span>`:""}</div>
  <div class="card s"><b>${t(2,"예문","Examples")}</b>${c.ex.map(e=>`<div class="ex">${pcHl(e[0],e[2])}<div class="s muted">${esc(e[1])}</div></div>`).join("")}</div>`}
const pcStageName=id=>{const s=S.pcs[id];if(!s)return t(2,"새 표현","New");return t(2,["","씨앗","새싹","나무"][s.s],["","Seed","Sprout","Tree"][s.s])};
const pcTop=()=>{const q=S.pcq,p=Math.round(100*q.i/q.queue.length);return`<button class="icon" data-a="pcStop" aria-label="그만하기">✕</button><div class="prog" aria-label="진행 ${p}%"><i style="width:${p}%"></i></div>${langQuick()}<span style="width:48px"></span>`};
function pcStart(){if(!PCX.done)return;const due=pcDueList().slice(0,8),fresh=pcNewList();if(!due.length&&!fresh.length){if(PCX.fail){toast(t(2,"표현을 받지 못했어요. 인터넷을 확인하고 다시 눌러 주세요","Couldn't load expressions. Check your connection and tap again"),2600);pcEnsure();return}toast(t(2,"오늘 할 표현이 없어요","No expressions left for today"));return}
  const chk=shuffle([...due.map(c=>({id:c.id,ph:"chk",z:(S.pcs[c.id].p||0)%2})),...fresh.map(c=>({id:c.id,ph:"chk",z:0}))]);
  const q=[...fresh.map(c=>({id:c.id,ph:"meet"})),...(fresh.length?[{sep:1}]:[]),...chk];
  S.pcq={queue:q,i:0,res:[],input:"",hint:false,graded:null,flip:false,peek:false,ret:{screen:S.screen,params:S.params,history:[...S.history]}};go("pcq",{},false)}
const pcCur=()=>S.pcq&&S.pcq.queue[S.pcq.i];
function pcSubmit(r){const q=S.pcq,c=pcCur(),now=Date.now();let st=S.pcs[c.id];if(!st)st=S.pcs[c.id]={s:1,p:0,d:now+DAY,b:now};
  if(r==="meet"){markStudy();return}
  q.res.push({id:c.id,r});evPush("pc:"+c.id,r,"pc");markStudy();
  if(r==="bad"){st.s=1;st.p=0;st.d=now+DAY;q.queue.push({id:c.id,ph:"chk",z:(c.z+1)%2,retry:1})}
  else{st.p=(st.p||0)+1;if(r!=="hard")st.s=Math.min(3,st.s+1);st.d=now+PCI[st.s]*DAY}}
function pcNext(){const q=S.pcq;q.i++;q.input="";q.hint=false;q.graded=null;q.flip=false;q.peek=false;
  if(q.i>=q.queue.length){const n=new Set(q.res.map(x=>x.id)).size;S.pcq=null;S.history=q.ret.history;go("pc",{},false);toast(t(2,`끝! 표현 ${n}개 했어요`,`Done! ${n} expressions`));return}
  go("pcq",{},false)}
function pcAct(a,d){const q=S.pcq;switch(a){
  case"pcStart":pcStart();return true;
  case"pcCard":go("pcd",{id:d.id},true);return true;
  case"pcFlip":q.flip=true;render();return true;
  case"pcPeek":q.peek=!q.peek;render();return true;
  case"pcMeetNext":pcSubmit("meet");pcNext();return true;
  case"pcSepNext":pcNext();return true;
  case"pcHint":q.hint=true;render();return true;
  case"pcDunno":q.input="";q.graded={r:"bad",dunno:true};pcSubmit("bad");render();return true;
  case"pcCheck":{const c=pcCur(),z=PCX.by[c.id].cz[c.z];q.input=($("#inp")||{}).value||"";if(!q.input.trim()){toast(t(3,"답을 써 주세요. 모르면 '모르겠어요'","Type an answer, or tap 'I don't know'"));return true}
    q.graded=grade(q.input,z[1]);pcSubmit(q.graded.r==="bad"?"bad":q.hint?"hard":q.graded.r);render();return true}
  case"pcNext":pcNext();return true;
  case"pcStop":{const r=q.ret;S.pcq=null;S.history=r.history;go("pc",{},false);return true}}
  return false}
V.pcd=(p)=>{const c=PCX.by[p.id];if(!c)return{top:`${backBtn}<h1>${t(2,"표현","Expressions")}</h1>`,html:""};
  return{top:`${backBtn}<h1>${esc(c.p)}</h1>${langQuick()}`,html:`${pcFront(c)}<p class="center xs muted" style="margin:0">${esc(pcStageName(c.id))} · ${esc(t(2,PC_LV[c.lv],PC_LVE[c.lv]))}</p>${pcBack(c)}`}};
V.pc=()=>{pcEnsure();const top=`${backBtn}<h1>${t(2,"표현","Expressions")}</h1>${langQuick()}`;
  if(!PCX.done)return{top,html:`<p class="muted center">${t(2,"불러오는 중…","Loading…")}</p>`};
  const open=pcOpenCards();if(!open.length)return{top,html:`<p class="muted center">${t(2,"아직 열린 표현이 없어요. 단원을 더 공부하면 열려요.","No expressions yet. They open as you study more units.")}</p>`};
  const due=pcDueList().length,nw=pcNewList().length,known=open.filter(c=>S.pcs[c.id]&&S.pcs[c.id].s>=2).length;
  const lvs=[...new Set(open.map(c=>c.lv))].sort(),first=lvs.find(l=>open.some(c=>c.lv===l&&!(S.pcs[c.id]&&S.pcs[c.id].s>=2)))||lvs[0];
  return{top,html:`<p class="muted s" style="margin:0 4px">${t(2,"문장 틀과 표현을 문장으로 익혀요.","Learn sentence patterns and set phrases in whole sentences.")}</p>
    <div class="card"><b>${t(2,`오늘 ${due+nw}장`,`Today: ${due+nw} cards`)}</b><span class="muted s">${t(2,`복습 ${due} · 새 표현 ${nw} · 익힌 표현 ${known}/${open.length}`,`${due} review · ${nw} new · ${known}/${open.length} learned`)}</span></div>
    ${lvs.map(l=>{const L=open.filter(c=>c.lv===l);return`<details ${l===first?"open":""}><summary><b>${esc(t(2,PC_LV[l],PC_LVE[l]))}</b> <span class="muted s">${L.filter(c=>S.pcs[c.id]&&S.pcs[c.id].s>=2).length}/${L.length}</span></summary><div class="rows">${L.map(c=>`<button data-a="pcCard" data-id="${c.id}"><span class="grow"><b>${esc(pcTitle(c))}</b><br><span class="muted s">${esc(c.fk)}</span></span><span class="xs muted">${esc(pcStageName(c.id))}</span></button>`).join("")}</div></details>`}).join("")}`,
    foot:`<button class="btn pri" data-a="pcStart" ${due+nw?"":"disabled"}>${t(1,"오늘 표현 시작","Start today's expressions")}</button>`}};
V.pcq=()=>{const q=S.pcq,c=pcCur();if(!c)return V.pc();
  if(c.sep)return{top:pcTop(),html:`<div class="fill"></div><div class="hero center">${t(2,"이제 확인해 볼게요","Now let's check")}</div><p class="center muted" style="margin:0">${t(3,"방금 본 표현으로 빈칸을 채워요","Fill in the blank with what you just saw")}</p><div class="fill"></div>`,foot:`<button class="btn pri" data-a="pcSepNext">${t(1,"다음","Next")}</button>`};
  const k=PCX.by[c.id];
  if(c.ph==="meet")return q.flip?{top:pcTop(),html:`<p class="center xs muted" style="margin:8px 0 0"><span class="tag meet">${t(2,"새 표현 — 읽고 들어 보세요","New expression — just read and listen")}</span></p>${pcBack(k)}`,foot:`<button class="btn pri" data-a="pcMeetNext">${t(1,"다음","Next")}</button>`}
    :{top:pcTop(),html:`<p class="center xs muted" style="margin:8px 0 0"><span class="tag meet">${t(2,"새 표현 — 읽고 들어 보세요","New expression — just read and listen")}</span></p><div class="fill"></div>${pcFront(k)}<p class="center xs muted" style="margin:0">${t(3,"소리 내어 한 번 따라 해 보세요","Say it out loud once")}</p><div class="fill"></div>`,foot:`<button class="btn pri" data-a="pcFlip">${t(1,"뜻·쓰임 보기","Meaning & use")}</button>`};
  const z=k.cz[c.z],p=z[0].split("___"),g=q.graded;
  if(g){const res=g.r==="ok"?`<div class="res ok">${t(1,"맞았어요","Correct")}</div>`:g.r==="almost"?`<div class="res warn">${t(2,"거의 맞았어요","Almost right")}</div>`:g.dunno?`<div class="res warn">${t(2,"괜찮아요 · 조금 뒤에 다시 나와요","That's OK · it comes back soon")}</div>`:`<div class="res bad">${t(2,"아쉬워요 · 조금 뒤에 다시 나와요","Not quite · it comes back soon")}</div>`;
    const mine=g.r!=="ok"&&!g.dunno?`<p class="center s muted" style="margin:0">${t(2,"내 답","You wrote")}: ${esc(q.input)}${g.batchim?t(2," (받침)"," (final consonant)"):""}</p>`:"";
    return{top:pcTop(),html:`${res}<div class="fill"></div><div class="pcf">${esc(p[0])}<b>${esc(z[1])}</b>${esc(p[1]||"")}</div><div class="mean s muted" style="font-size:var(--fs-m)">${esc(z[2])}</div>${pcSound(k)}${mine}<p class="center xs muted" style="margin:0">${esc(pcTitle(k))}</p>${q.peek?pcBack(k):`<button class="link" data-a="pcPeek" style="align-self:center">${t(2,"설명·예문 더 보기","More examples")}</button>`}<div class="fill"></div>`,
      foot:`<button class="btn pri" data-a="pcNext">${t(1,"다음","Next")}</button>`}}
  return{top:pcTop(),html:`<div class="fill"></div><p class="center xs muted" style="margin:8px 0 0"><span class="tag chk">${t(1,"확인","Check")}</span></p><p class="center" style="margin:0;font-weight:700">${t(2,"빈칸에 들어갈 말은?","Fill in the blank")}</p>${fmtLine(t(2,"빈칸에 들어갈 말만 한국어로","Korean, only the missing part"),egCloze({ko:z[0],cloze:z[1]}))}<div class="pcf">${esc(p[0])}<span class="blank"></span>${esc(p[1]||"")}</div><p class="center s muted" style="margin:0">${esc(z[2])}</p>
    ${shapeLine(z[1])}<input type="text" id="inp" autocomplete="off" lang="ko" aria-label="한국어로 쓰기" placeholder="${t(2,"한국어로 쓰기","Type in Korean")}" value="${esc(q.input)}"><div class="center">${q.hint?`<span class="s muted">${hintText(z[1])}</span>`:`<button class="link" data-a="pcHint">${t(1,"힌트","Hint")}</button>`}</div><div class="fill"></div>`,
    foot:`<div class="pair"><button class="btn" data-a="pcDunno">${t(1,"모르겠어요","I don't know")}</button><button class="btn pri" data-a="pcCheck">${t(1,"확인","Check")}</button></div>`,
    after:()=>{const i=$("#inp");if(!i)return;i.focus();i.addEventListener("input",()=>q.input=i.value);i.addEventListener("keydown",ev=>{if(ev.key==="Enter")act("pcCheck")})}}};
const pcLink=()=>PC_ON?`<button class="link" data-a="nav" data-to="pc">${t(2,"표현","Expressions")}</button>`:"";

/* ---------- T092 정기 시험 화면 ---------- */
S.exam=exNew(Date.now());
const exLearned=()=>Array.from(new Set(linkWords())).filter(id=>S.stage[id]>0).filter(id=>NOTES[id]&&NOTES[id].kind==="word"&&!NOTES[id].pending&&!S.paused[id]);
const exPool=()=>Array.from(new Set(allWords())).filter(id=>NOTES[id]&&NOTES[id].kind==="word"&&!NOTES[id].pending);
const examDue=()=>exDue(S.exam,exLearned().length,Date.now());
const examLink=()=>examDue()?`<button class="link" data-a="examIntro">${t(2,"정기 시험 볼 때가 됐어요","Time for your check-up test")}</button>`:"";
const exTomorrow=()=>{const d=new Date();d.setHours(24,0,0,0);return d.getTime()};
const exMapKeys=(o,f)=>{const r={};Object.keys(o||{}).forEach(k=>{const n=f(k);if(n)r[n]=o[k]});return r};
const exSer=f=>Object.assign({},S.exam,{front:S.exam.front.map(f),seen:exMapKeys(S.exam.seen,f),born:exMapKeys(S.exam.born,f)});
const exLoad=(o,f)=>{S.exam=Object.assign(exNew(Date.now()),o,{front:(o.front||[]).map(f).filter(Boolean),seen:exMapKeys(o.seen,f),born:exMapKeys(o.born,f)})};
const exTop=()=>{const x=S.xr,p=x?Math.round(100*x.i/x.items.length):0;return`<button class="icon" data-a="examStop" aria-label="${t(2,"그만하기","Stop")}">✕</button><div class="prog" aria-label="${p}%"><i style="width:${p}%"></i></div>${langQuick()}<span style="width:48px"></span>`};
V.exam=()=>({top:`<button class="icon" data-a="home" aria-label="${t(2,"뒤로","Back")}">←</button><span style="flex:1"></span>${langQuick()}`,
  html:`<div class="fill"></div><div class="hero center">${t(2,"정기 시험","Check-up test")}</div>
  <p class="center muted" style="margin:0">${t(2,"약 15분 · 그동안 배운 단어와 문형","About 15 min · words and patterns you have learned")}</p>
  <p class="center s muted" style="margin:0">${t(3,"중간에 없는 말이 섞여 있어요. 없는 말이면 '없는 말'을 누르세요. 점수는 잊은 단어를 복습 맨 앞에 넣는 데만 써요.","Some made-up words are mixed in. Tap 'Not a word' for those. The score only moves forgotten words to the front of your reviews.")}</p><div class="fill"></div>`,
  foot:`<button class="btn pri" data-a="examStart">${t(1,"시작","Start")}</button><button class="link" data-a="examSkip">${t(2,"나중에 (내일 다시 알려 드려요)","Later (we will ask again tomorrow)")}</button>`});
V.examq=()=>{const x=S.xr,it=x.items[x.i],n=it.id?NOTES[it.id]:null;
  const ch=(arr,lang)=>`<div class="exq">${arr.map((o,i)=>`<button class="btn" lang="${lang}" data-a="examPick" data-v="${i}">${esc(o)}</button>`).join("")}<button class="link" data-a="examPick" data-v="-1">${t(1,"모르겠어요","I don't know")}</button></div>`;
  const q=m=>`<p class="center xs muted" style="margin:8px 0 0">${m}</p>`;
  if(it.k==="f")return{top:exTop(),html:`${q(t(2,"이 말은?","Is this a real word?"))}<div class="fill"></div><div class="word">${esc(it.ko)}</div><div class="fill"></div>`,
    foot:`<div class="pair"><button class="btn" data-a="examFake" data-v="notword">${t(2,"없는 말","Not a word")}</button><button class="btn pri" data-a="examFake" data-v="real">${t(2,"있는 말","Real word")}</button></div>`};
  if(it.k==="p")return{top:exTop(),html:`${q(t(2,"문형 뜻이 뭐예요?","What does this pattern mean?"))}<div class="fill"></div><div class="word" style="font-size:var(--fs-xl)">${esc(it.ph)}</div><div class="fill"></div>${ch(it.choices,"en")}`};
  if(it.ty==="type")return{top:exTop(),html:`${q(t(2,"한국어로 뭐예요?","Say it in Korean"))}<div class="fill"></div><div class="mean" style="font-size:var(--fs-xl);font-weight:700">${esc(n.en)}</div>
    ${shapeLine(ans(n))}<input type="text" id="inp" autocomplete="off" lang="ko" aria-label="${t(2,"한국어로 쓰기","Type in Korean")}" placeholder="${t(2,"한국어로 쓰기","Type in Korean")}"><div class="fill"></div>`,
    foot:`<div class="pair"><button class="btn" data-a="examDunno">${t(1,"모르겠어요","I don't know")}</button><button class="btn pri" data-a="examCheck">${t(1,"확인","Check")}</button></div>`,
    after:()=>{const i=$("#inp");if(!i)return;i.focus();i.addEventListener("keydown",ev=>{if(ev.key==="Enter")act("examCheck")})}};
  if(it.ty==="listen")return{top:exTop(),html:`${q(t(2,"듣고 뜻을 고르세요","Listen and choose the meaning"))}<div class="fill"></div><button class="icon" data-a="examSnd" aria-label="${t(2,"듣기","Play")}" style="margin:0 auto;font-size:40px;width:72px;height:72px">🔈</button><div class="fill"></div>${ch(it.choices,"en")}`,
    after:()=>{if(x.sndFor!==x.i){x.sndFor=x.i;playSound("w",it.id)}}};
  if(it.ty==="ko")return{top:exTop(),html:`${q(t(2,"한국어로 뭐예요?","Which Korean word?"))}<div class="fill"></div><div class="mean" style="font-size:var(--fs-xl);font-weight:700">${esc(n.en)}</div><div class="fill"></div>${ch(it.choices,"ko")}`};
  return{top:exTop(),html:`${q(t(2,"뜻이 뭐예요?","What does it mean?"))}<div class="fill"></div><div class="word">${esc(n.ko)}</div><div class="fill"></div>${ch(it.choices,"en")}`}};
V.examr=()=>{const r=S.xr.res,E=S.exam,pc=Math.round(r.acc*100),ok=r.words.filter(w=>w.ok).length,fg=r.words.filter(w=>w.res==="forgot");
  const cut=E.cut&&Date.now()<E.cutUntil?exNewPer(E,S.settings.newPerDay,Date.now()):0;
  return{top:`<span style="width:48px"></span><span style="flex:1"></span>${langQuick()}`,
  html:`<div style="padding-top:8px"></div><div class="hero center" style="font-size:72px;line-height:1">${pc}%</div>
  <p class="center" style="margin:0">${t(2,`단어 ${r.words.length}개 중 ${ok}개 맞았어요`,`${ok} of ${r.words.length} words right`)}${r.phr.n?t(2,` · 문형 ${r.phr.ok}/${r.phr.n}`,` · patterns ${r.phr.ok}/${r.phr.n}`):""}</p>
  ${r.unrel?`<p class="center s muted" style="margin:0">${t(2,"없는 말을 있다고 한 게 많아서, 쓰기 문제만 점수로 셌어요","You called many made-up words real, so only the typing questions were scored")}</p>`:""}
  ${cut?`<p class="center s" style="margin:0">${t(2,`정답률이 70% 아래라서 새 단어를 하루 ${cut}개로 줄였어요. 다음 시험에서 올라가면 돌아와요`,`Below 70%, so new words are now ${cut} a day until your next test`)}</p>`:""}
  ${fg.length?`<p class="center s muted" style="margin:0">${t(2,`잊은 단어 ${fg.length}개는 앞으로 복습 맨 앞에 나와요`,`${fg.length} forgotten words come first in your reviews`)}</p>
  <div class="rows" data-act="exam-forgot">${fg.map(w=>`<div class="row" style="padding:10px 16px;min-height:48px"><b lang="ko">${esc(NOTES[w.id].ko)}</b><span class="muted" style="margin-left:auto;text-align:right">${esc(NOTES[w.id].en)}</span></div>`).join("")}</div>`:`<p class="center s muted" style="margin:0">${t(2,"잊은 단어가 없어요","No forgotten words")}</p>`}`,
  foot:`<button class="btn pri" data-a="examDone">${t(1,"끝","Done")}</button>`}};
function examFinish(){const x=S.xr,res=exScore(x.items,x.ans),now=Date.now();
  const fg=exApply(S.exam,res,exLearned().length,now);
  fg.forEach(id=>{S.stage[id]=1;S.pass[id]=0;S.last[id]="bad";delete S.assumed[id];S.fs[id]=fsRate(fsEnsure(id,now)||null,1,now)});
  markStudy();x.res=res;log("exam:"+Math.round(res.acc*100)+":"+fg.length);go("examr",{},false)}
function examNext(){const x=S.xr;x.i++;if(x.i>=x.items.length)examFinish();else go("examq",{},false)}
function examAct(a,d){
  switch(a){
  case"examIntro":go("exam",{},false);return true;
  case"examSkip":case"examStop":S.exam.skipUntil=exTomorrow();S.xr=null;home();toast(t(2,"내일 다시 알려 드려요","We will ask again tomorrow"));return true;
  case"examStart":{const go2=()=>{if(S.xr&&!S.xr.res&&S.xr.i<S.xr.items.length&&S.xr.day===ymd0(Date.now())){go("examq",{},false);return}S.xr={day:ymd0(Date.now()),items:exBuild({E:S.exam,notes:NOTES,pool:exPool(),learned:exLearned(),stage:S.stage,phr:PHR,now:Date.now(),rng:Math.random,hasSnd:id=>!!(AUD.set&&AUD.set.w&&AUD.set.w.has(id))}),i:0,ans:[]};go("examq",{},false)};
    (AUD.load?AUD.load():Promise.resolve()).then(go2,go2);return true}
  case"examPick":S.xr.ans[S.xr.i]=+d.v;examNext();return true;
  case"examFake":S.xr.ans[S.xr.i]=d.v;examNext();return true;
  case"examDunno":S.xr.ans[S.xr.i]="bad";examNext();return true;
  case"examCheck":{const inp=(($("#inp")||{}).value||"").trim();if(!inp){toast(t(3,"답을 써 주세요. 모르면 '모르겠어요'","Type an answer, or tap 'I don't know'"));return true}
    S.xr.ans[S.xr.i]=grade(inp,ans(NOTES[S.xr.items[S.xr.i].id])).r;examNext();return true}
  case"examSnd":playSound("w",S.xr.items[S.xr.i].id);return true;
  case"examDone":S.xr=null;home();return true}
  return false}

/* 5 정답 */
V.a=()=>{const s=S.session,c=cur(),n=NOTES[c.id],g=s.graded;const e=c.dir==="cloze"?exC(n):ex(n,0);
  const res=c.dir==="rec"?"":g.r==="ok"?`<div class="res ok">${t(1,"맞았어요","Correct")}</div>`:g.r==="almost"?`<div class="res warn">${t(2,"거의 맞았어요","Almost right")}</div>`:g.dunno?`<div class="res warn">${t(2,"괜찮아요 · 조금 뒤에 다시 나와요","That's OK · it comes back soon")}</div>`:`<div class="res bad">${t(2,"아쉬워요 · 조금 뒤에 다시 나와요","Not quite · it comes back soon")}</div>`;
  const mine=c.dir!=="rec"&&g.r!=="ok"&&!g.dunno?`<p class="center s muted" style="margin:0">${t(2,"내 답","You wrote")}: ${esc(s.input)}${g.batchim?t(2," (받침)"," (final consonant)"):""}</p>`:"";
  const more=hasExplain(n)?`🎬 ${t(2,"선생님 설명 · 예문 더 보기","Teacher's note · more examples")}`:t(2,"예문 더 보기","More examples");
  return{top:sessionTop()+starBtn(c.id),
   html:`${res}<div class="fill"></div>${wordHead(n)}${mine}${exBox(e)}<button class="link" data-a="detail" data-id="${n.id}" style="align-self:center">${more}</button><div class="fill"></div>`,
   foot:c.dir==="rec"?`<div class="pair"><button class="btn bad" data-a="self" data-v="bad">${t(1,"몰랐어요","Didn't know")}</button><button class="btn ok" data-a="self" data-v="ok">${t(1,"알았어요","Knew it")}</button></div>`
     :`<button class="btn pri" data-a="next">${t(1,"다음","Next")}</button>`,
   after:()=>{if(c.dir!=="rec"){const f=ev=>{if(ev.key==="Enter"){document.removeEventListener("keydown",f);if(S.screen==="a")act("next")}};setTimeout(()=>document.addEventListener("keydown",f),50)}}}};

/* 6 단어: everything about the word, no extra taps */
function videoBlock(n){
  if(!n.video_url)return`<p class="xs muted" style="margin:0">🎬 ${t(2,"선생님 영상 · 곧 나와요","Teacher's video · coming soon")}</p>`;
  if(isPlus())return`<div class="video" role="img" aria-label="광고 없는 앱 전용 영상 자리"><span>▶</span><span class="xs">${esc(n.video_title||"")}</span><span class="xs muted">${t(2,"광고 없이 앱에서 재생","Ad-free, plays in the app")}</span></div>`;
  return`<a class="btn" href="${esc(n.video_url)}" target="_blank" rel="noopener" data-a="video" style="display:flex;align-items:center;justify-content:center;text-decoration:none">▶ ${t(2,"유튜브에서 보기","Watch on YouTube")}</a>
   <button class="link xs" data-a="plus" style="align-self:flex-start;min-height:48px">${plusTag()} ${t(2,"광고 없이 앱에서 보기","watch ad-free in the app")}</button>`}
function teacherCard(n){return`<div class="card s"><b>${t(2,"선생님 설명","Teacher's note")}</b>${n.explain?`<span>${esc(t(3,n.explain,n.explain_en||n.explain))}</span>`:""}${videoBlock(n)}</div>`}
/* phrase = "표현 (meaning) :: 예문 :: 느낌" — example and nuance are optional */
const phrase=x=>{if(typeof x==="object"){const eq=x.en_equiv&&x.en_equiv!=="—"?x.en_equiv:"";
    return`<div class="ph"><b>${esc(x.ko)}</b>${x.example?`<span class="s">“${esc(x.example)}”</span>`:""}
      ${(()=>{const lt=(x.literal||"").trim(),tail=eq?`${t(2,"영어로는","In English")} <i>${esc(eq)}</i>`:esc(x.meaning_en||""),parts=[lt?`${t(2,"직역","Literally")} ${esc(lt)}`:"",tail].filter(Boolean);return parts.length?`<span class="xs muted">${parts.join(" · ")}</span>`:""})()}
      ${(()=>{const nu=t(3,x.nuance_ko,x.nuance_en||"");return nu?`<span class="xs muted">→ ${esc(nu)}</span>`:""})()}</div>`}
  const [head,exs,nu]=x.split(" :: ");const m=head.match(/^(.*?) \((.*)\)$/);
  return`<div class="ph"><b>${esc(m?m[1]:head)}</b>${m?`<span class="xs muted">${esc(m[2])}</span>`:""}${exs?`<span class="s">“${esc(exs)}”</span>`:""}${nu?`<span class="xs muted">→ ${esc(nu)}</span>`:""}</div>`};
function phrasesCard(n){return(n.phrases||[]).length?`<div class="card s"><b>${t(2,"이렇게도 써요","Surprising uses")}</b>${n.phrases.map(phrase).join("")}</div>`:""}
/* examples: one card at a time with the next one peeking (NN/g: a cut-off card is the strongest "there's more" cue),
   dots + "2 / 3" + ‹ › under it (thumb zone), swipe or tap arrows, no autoplay; max 5 cards, then "예문 더 보기 (N)" */
function srcL(v){v=String(v||"").replace(/\s*\[미검증\]/g,"").trim();if(v==="AI")v="AI 생성";return v==="AI 생성 · 검수"?t(2,v,"AI-generated · reviewed"):v==="AI 생성"?t(2,v,"AI-generated"):v}   /* T136j A06-F14: 내부 [미검증] 표시는 학생 화면에서 가림 */
const ATTR=/*ATTR*/[["출처: 국립국어원 한국어기초사전·국립국어원 한국어 학습용 어휘 목록 (CC BY-SA 2.0 KR)","Source: NIKL Basic Korean Dictionary · NIKL Korean Learners' Vocabulary List (CC BY-SA 2.0 KR)"],["KWD 자체","KWD original"],["출처: 국립국어원 한국어 학습용 어휘 목록 (CC BY-SA 2.0 KR)","Source: NIKL Korean Learners' Vocabulary List (CC BY-SA 2.0 KR)"],["출처: 국립국어원 한국어기초사전 (CC BY-SA 2.0 KR)","Source: NIKL Basic Korean Dictionary (CC BY-SA 2.0 KR)"],["출처: 국립국어원 한국어기초사전·국립국어원 한국어 학습용 어휘 목록·국립국어원 우리말샘(발음) (CC BY-SA 2.0 KR)","Source: NIKL Basic Korean Dictionary · NIKL Korean Learners' Vocabulary List · NIKL Urimalsaem (pronunciation) (CC BY-SA 2.0 KR)"],["출처: 국립국어원 우리말샘(발음) (CC BY-SA 2.0 KR)","Source: NIKL Urimalsaem (pronunciation) (CC BY-SA 2.0 KR)"],["출처: 국립국어원 한국어기초사전·국립국어원 우리말샘(발음) (CC BY-SA 2.0 KR)","Source: NIKL Basic Korean Dictionary · NIKL Urimalsaem (pronunciation) (CC BY-SA 2.0 KR)"],["출처: 국립국어원 한국어 학습용 어휘 목록·국립국어원 우리말샘(발음) (CC BY-SA 2.0 KR)","Source: NIKL Korean Learners' Vocabulary List · NIKL Urimalsaem (pronunciation) (CC BY-SA 2.0 KR)"]]/*END_ATTR*/;
const attrLine=n=>n.at!=null&&ATTR[n.at]?`<p class="center xs muted" style="margin:0">${esc(t(2,ATTR[n.at][0],ATTR[n.at][1]))}</p>`:"";   /* T136v: DB attribution 출처 한 줄(카드 정보 바닥) */
function exCarousel(n){const ours=n.examples.map(e=>e.locked?({html:`<span class="muted">🔒 ${t(2,"잠긴 예문","Locked example")}</span>`,en:"",src:"",tip:""}):({eid:e.id,html:hl(e),en:e.en,src:e.src||"",tip:e.tip?t(3,e.tip,e.tip_en||e.tip):"",lit:e.lit})),dict=(n.dict_examples||[]).map(x=>({html:esc(x.ko),en:x.en||"",src:x.src||t(2,"사전","dictionary")}));
  const all=[...ours,...dict];if(!all.length)return"";
  const card=(x,k)=>`<div class="slide" role="group" data-k="${k}" aria-label="예문 ${k+1}/${all.length}">${(S.exVariant===3||S.exVariant===4)&&all.length>1?`<span class="xs muted pg">${k+1}/${Math.min(all.length,5)+(all.length>5?1:0)}</span>`:""}<div class="ko">${x.html}</div>${x.en?`<div class="s muted">${esc(x.en)}</div>`:""}${litBox(x.lit)}${x.tip?`<div class="xs muted tip">💡 ${esc(x.tip)}</div>`:""}${x.src?`<div class="xs muted">${t(2,"출처","Source")}: ${esc(srcL(x.src))}</div>`:""}${k===0?`<button class="icon sm play" data-a="sound" data-e="${x.eid||""}" aria-label="예문 듣기">🔈</button>`:""}</div>`;
  if(all.length===1)return`<div class="exc">${card(all[0],0).replace('class="slide"','class="slide" style="flex:none"')}</div>`;
  const shown=all.slice(0,5),rest=all.length-shown.length,pages=shown.length+(rest?1:0);
  const v=S.exVariant||2;
  return`<div class="exc v${v}" data-exs role="region" aria-roledescription="carousel" aria-label="예문">${v===4?`<button class="edge l" data-a="exPrev" aria-label="이전 예문">‹</button><button class="edge r" data-a="exNext" aria-label="다음 예문">›</button>`:""}
   <div class="track">${shown.map(card).join("")}${rest?`<button class="slide more" data-a="exAll">${t(2,`예문 더 보기 (${all.length})`,`All examples (${all.length})`)}</button>`:""}</div>
   ${exNav(pages)}</div>`}
/* four layouts for the controls under the example cards (compared in prototype/compare-examples.js) */
function exNav(pages){const v=S.exVariant||2;
  const dots=`<span class="dots" aria-hidden="true">${Array.from({length:pages},(_,k)=>`<i class="${k?"":"on"}"></i>`).join("")}</span>`;
  const cnt=`<span class="xs muted" data-count>1 / ${pages}</span>`,prev=`<button class="icon sm" data-a="exPrev" aria-label="이전 예문">‹</button>`,next=`<button class="icon sm" data-a="exNext" aria-label="다음 예문">›</button>`;
  if(v===1)return`<div class="nav">${dots}<span class="arrows">${cnt}${prev}${next}</span></div>`;      /* dots left, count + arrows right */
  if(v===2)return`<div class="nav center"><span class="cnt-r">${cnt}</span>${prev}${dots}${next}</div>`;   /* chosen: "1 / 6   ‹ • ━ • ›" — ‹ dots › centered, count at the left edge */
  if(v===3)return`<div class="nav center">${dots}</div>`;                                                  /* dots only; swipe or tap the next card */
  return`<div class="nav center">${dots}</div>`}                                                          /* 4: arrows sit on the card edges (see CSS) */
function initCarousels(){document.querySelectorAll("[data-exs]").forEach(box=>{const tr=box.querySelector(".track");
  const h=Math.max(...[...tr.children].map(c=>c.offsetHeight));[...tr.children].forEach(c=>c.style.minHeight=h+"px"); /* page doesn't jump */
  const w=()=>tr.children[0].offsetWidth+8;
  const upd=()=>{const k=Math.min(tr.children.length-1,Math.round(tr.scrollLeft/w()));const c=box.querySelector("[data-count]");if(c)c.textContent=`${k+1} / ${tr.children.length}`;
    box.querySelectorAll(".dots i").forEach((d,j)=>d.classList.toggle("on",j===k));[...tr.children].forEach((c2,j)=>c2.classList.toggle("cur",j===k))};
  tr.addEventListener("scroll",upd,{passive:true});
  /* tapping the card that peeks in from the side goes to it (as people expect from a half-visible card) */
  tr.addEventListener("click",e=>{const sl=e.target.closest(".slide");if(!sl||sl.classList.contains("cur")||e.target.closest("button"))return;tr.scrollTo({left:[...tr.children].indexOf(sl)*w(),behavior:"smooth"})});
  upd()})}
function dictCard(n){const d=n.dict_examples||[];return d.length?`${d.map(x=>`<div class="ex">${esc(x.ko)}${x.en?`<div class="s muted">${esc(x.en)}</div>`:""}</div>`).join("")}<p class="xs muted" style="margin:0">${t(2,"사전 예문 출처","Dictionary examples from")}: Wiktionary (CC BY-SA)</p>`:""}
function wordAll(n){const st=S.stage[n.id]??0;const src=EXPANSIONS.some(x=>!x.confirmed&&x.word_ids.includes(n.id))?`<span class="tag">${t(2,"새로 추가","New")}</span>`:isLesson(n.id)?`<span class="tag">${t(2,"수업에서","From class")} · ${esc(LESSONS.find(l=>l.word_ids.includes(n.id)).date)}</span>${AGAIN[n.id]?` <span class="tag">${t(2,"다시 나옴","Again")} · ${esc(AGAIN[n.id].map(d=>d.slice(5)).join(", "))}</span>`:""}`:S.mine.includes(n.id)?`<span class="tag">${t(2,"내가 넣은 단어","Added by me")}</span>`:"";
  return`${src?`<div class="center">${src}</div>`:""}
   ${exCarousel(n)}
   ${hasExplain(n)?teacherCard(n):""}${disCard(n)}${phrasesCard(n)}
   ${n.usage?`<div class="card s"><b>${t(2,"헷갈리는 말","Don't mix up")}</b>${esc(n.usage)}</div>`:""}
   ${n.contract?`<div class="card s"><b>${t(2,"줄여서 말하면","Short forms")}</b>${esc(t(3,n.contract,n.contract_en||n.contract))}</div>`:""}
   ${S.memo[n.id]?`<div class="card s"><b>${t(2,"내 메모","My note")}</b>${esc(S.memo[n.id])}</div>`:""}
   ${attrLine(n)}
   <p class="center xs muted" style="margin:0">${S.starred[n.id]?"⭐ · ":""}${S.paused[n.id]?t(2,"복습에서 뺀 단어 · ⋯에서 되돌려요","Removed from reviews · undo in ⋯"):S.assumed[n.id]?t(2,"아는 단어 · 몇 주 뒤에 한 번 확인해요","Known · checked once in a few weeks"):st?`${stageName(st)} · ${t(2,"다음 복습","next review")} ${nextRevTxt(n.id,st)}`:t(2,"아직 안 배운 단어","Not studied yet")}</p>`}
/* T136an: 다음 복습 날짜(FSRS 켜짐) — 오늘·내일·M월 D일. 끄면 예전 표시 */
function nextRevTxt(id,st){if(!fsOn())return st>=2?t(2,"10월 23일","Oct 23"):t(2,"내일","tomorrow");const c=fsEnsure(id);if(!c)return t(2,"내일","tomorrow");
  const k=fsDay(c.due)-fsDay(Date.now()),d=new Date(c.due);if(k<=0)return t(2,"오늘","today");if(k===1)return t(2,"내일","tomorrow");
  return t(2,`${d.getMonth()+1}월 ${d.getDate()}일`,d.toLocaleDateString("en-US",{month:"short",day:"numeric"}))}
V.note=(p)=>{const n=NOTES[p.id];
  if(p.hide){ // opened from the widget
    const top=`<span style="flex:1"></span><button class="icon" data-a="widgetClose" aria-label="닫기">✕</button>`;
    if(!p.shown)return{top,html:`<p class="center muted" style="margin:24px 0 0">${t(2,"뜻이 기억나요?","Remember the meaning?")}</p><div class="fill"></div><div class="word">${esc(n.ko)}</div>${pronLine(n)}${sound(n)}<div class="fill"></div>`,
      foot:`<button class="btn pri" data-a="showMeaning">${t(1,"뜻 보기","Show meaning")}</button>`};
    if(!p.graded)return{top,html:`<div class="fill"></div>${wordHead(n)}${exBox(ex(n))}<div class="fill"></div>`,
      foot:`<div class="pair"><button class="btn bad" data-a="noteSelf" data-v="bad">${t(1,"몰랐어요","Didn't know")}</button><button class="btn ok" data-a="noteSelf" data-v="ok">${t(1,"알았어요","Knew it")}</button></div>`};
    const tot=planTotal();
    const next=tot&&!S.todayDone?`<button class="btn pri" data-a="widgetStart">${t(1,"오늘 공부 이어서 하기",`Continue today's study`)} (${tot})</button><button class="link" data-a="widgetClose">${t(1,"닫기","Close")}</button>`:`<button class="btn pri" data-a="widgetClose">${t(1,"닫기","Close")}</button>`;
    if(p.graded==="ok"){ // knew it: praise, plus a small door to the story behind the word
      const door=hasExplain(n)?t(2,`'${n.ko}' 이야기도 알고 있어요?`,`Know the story behind '${n.ko}'?`):t(2,"예문 더 보기","More examples");
      return{top,html:`<div class="res ok">${t(2,"좋아요! 오늘 공부한 걸로 기록했어요","Nice! Counted for today")}</div>${p.more?"":`<div class="fill"></div>`}${wordHead(n)}
        ${p.more?exCarousel(n)+(hasExplain(n)?teacherCard(n)+phrasesCard(n):""):`<button class="link" data-a="widgetMore" style="align-self:center">${door} →</button><div class="fill"></div>`}`,foot:next}}
    return{top,html:`<div class="res warn">${t(2,"괜찮아요. 오늘 공부할 때 다른 문제로 한 번 더 나와요","That's OK. It comes back today as a different question")}</div>${wordHead(n)}${wordAll(n)}`,foot:next};
  }
  return{top:`${backBtn}<span style="flex:1"></span>${starBtn(n.id)}<button class="icon" data-a="noteMenu" aria-label="복습에서 빼기·메모·문장 써보기">⋯</button>`,
   html:`${wordHead(n)}${wordAll(n)}`,
   foot:p.fromSession?`<button class="btn pri" data-a="back">${t(1,"계속하기","Continue")}</button>`:`<button class="btn pri" data-a="noteReview" data-id="${n.id}">${S.stage[n.id]?t(2,"이 단어 복습하기","Review this word"):t(2,"이 단어 배우기","Learn this word")}</button>`}};

const wordRow=id=>`<button data-a="detail" data-id="${id}"><span class="grow"><b>${esc(NOTES[id].ko)}</b>${S.starred[id]?" ⭐":""} <span class="s muted">${S.stage[id]||S.mine.includes(id)?esc(NOTES[id].en):""}</span></span><span class="xs muted">${S.paused[id]?t(2,"뺀 단어","Removed"):S.assumed[id]?t(2,"아는 단어","Known"):S.hwSome[id]&&S.stage[id]===1?t(2,"조금 알아요","A little"):S.stage[id]?stageName(S.stage[id]):""}</span></button>`;

/* 9 단어장: 세트별 또는 모든 단어. Filters live in one sheet (grouped), active ones show as removable pills. */
/* 9 단어장 '모든 단어' — one chip row, Spotify Library style (docs/research/ui-references.md A)
   nothing picked = all words. Pick one chip → row becomes [✕][picked ✓] + chips of the other kind (optional 2nd pick).
   Count and sort live in one small line above the list; sort opens a sheet. */
const KNOW=[["weak","잘 몰라요","Not sure",id=>S.stage[id]===1,"두 번 연속 맞히기 전이거나 최근에 틀린 단어예요.","Not yet right twice in a row, or missed recently."],
  ["known","외웠어요","Learned",id=>S.stage[id]===2||S.stage[id]===3,"여러 번 맞혀서 복습 간격이 길어진 단어예요.","Right several times; reviews are spaced out now."],
  ["use","쓸 수 있어요","Can use",id=>S.stage[id]===4,"선생님이 확인한 내 문장에 쓴 단어예요.","Used in a sentence your teacher checked."]];
const COLS=[["star","⭐ 별표","⭐ Starred",id=>S.starred[id],"단어 화면이나 정답 화면 오른쪽 위 ☆로 모은 단어예요.","Collected with ☆ at the top right of a word or answer."],
  ["lesson","수업에서","From class",isLesson,"선생님이 수업 뒤에 넣어 준 단어예요.","Added by your teacher after class."],
  ["mine","내가 넣은","Added by me",id=>S.mine.includes(id),"＋로 직접 넣은 단어예요.","Words you added with ＋."],
  ["paused","뺀 단어","Removed",id=>S.paused[id],"복습에서 뺀 단어예요. ⋯ → 다시 복습하기로 되돌려요.","Removed from reviews. ⋯ → Review again to bring back."]];
const SORTS=[["recent","최근 배운 순","Recent"],["weak","잘 모르는 순","Weakest first"],["abc","가나다순","A–Z (가나다)"]];
const CHIP=Object.fromEntries([...KNOW.map(x=>[x[0],{...x,kind:"know"}]),...COLS.map(x=>[x[0],{...x,kind:"col"}])]);
function vocabList(){const f=S.vf,picked=[f.a,f.b].filter(k=>CHIP[k]).map(k=>CHIP[k][3]);
  let ids=allWords().filter(id=>(S.test.all||S.stage[id]>0||S.mine.includes(id)||(f.a&&CHIP[f.a]&&CHIP[f.a].kind==="col"))&&picked.every(fn=>fn(id)));
  if(f.sort==="abc")ids.sort((a,b)=>NOTES[a].ko.localeCompare(NOTES[b].ko,"ko"));
  else if(f.sort==="weak")ids.sort((a,b)=>(S.stage[a]||0)-(S.stage[b]||0));
  else ids.reverse();
  return ids}
function chipRow(){const f=S.vf,c=k=>`<button class="chip" data-a="chip" data-v="${k}" aria-pressed="${f.a===k||f.b===k}">${f.a===k||f.b===k?"✓ ":""}${t(1,CHIP[k][1],CHIP[k][2])}</button>`;
  if(!f.a)return`<div class="chiprow" role="group" aria-label="단어 고르기">${[...KNOW,...COLS].map(x=>c(x[0])).join("")}</div>`;
  const other=(CHIP[f.a].kind==="know"?COLS:KNOW).map(x=>x[0]).filter(k=>!f.b||k===f.b);
  return`<div class="chiprow" role="group" aria-label="단어 고르기"><button class="chip x" data-a="chipClear" aria-label="필터 지우기">✕</button>${c(f.a)}${other.map(c).join("")}</div>`}
/* four layouts for the word list, compared with Playwright (prototype/compare-filters.js); S.vfVariant picks one */
const KCNT=k=>allWords().filter(id=>CHIP[k][3](id)&&(S.test.all||S.stage[id]>0||S.mine.includes(id)||CHIP[k].kind==="col")).length;
function studyFoot(ids){const f=S.vf,has=k=>f.a===k||f.b===k;
  if(has("star")&&ids.length)return`<button class="btn pri" data-a="listStudy" data-ids="${ids.join(",")}">${t(1,"별표 단어 복습하기","Review starred words")} (${ids.length})</button>`;
  if(has("weak")&&ids.length)return`<button class="btn pri" data-a="listStudy" data-ids="${ids.join(",")}">${t(1,"잘 모르는 단어 복습하기","Review these words")} (${ids.length})</button>`;return""}
const sortLink=()=>{const o=SORTS.find(x=>x[0]===S.vf.sort);return`<button class="link s" data-a="sortSheet" aria-label="정렬 바꾸기">${t(2,o[1],o[2])} ⌄</button>`};
const emptyMsg=()=>`<p class="center muted">${t(2,"아직 여기에 단어가 없어요.","No words here yet.")}</p>`;
function vocabWords(v,list){const f=S.vf,ids=vocabList(),why=[f.a,f.b].filter(k=>CHIP[k]).map(k=>t(3,CHIP[k][4],CHIP[k][5])).join(" ");
  if(v===1){ /* A. chip row that turns into a second level (Spotify) */
    return{body:`${chipRow()}<div class="listhead"><span class="s"><b>${t(2,`단어 ${ids.length}개`,`${ids.length} words`)}</b></span>${sortLink()}</div>
      ${why?`<p class="xs muted" style="margin:-6px 0 0" data-why>${why}</p>`:""}${list(ids)||emptyMsg()}`,foot:studyFoot(ids)}}
  if(v===2){ /* B. text tabs for how well I know it + one "모아 보기" menu */
    const tabs=[["","전체","All"],...KNOW.map(x=>[x[0],x[1],x[2]])];const kn=KNOW.some(x=>x[0]===f.a)?f.a:"";const col=COLS.find(x=>x[0]===f.b||x[0]===f.a&&!kn);
    return{body:`<div class="tabs" role="tablist">${tabs.map(([k,ko,en])=>`<button role="tab" data-a="v2tab" data-v="${k}" aria-selected="${kn===k}">${t(1,ko,en)}</button>`).join("")}</div>
      <div class="listhead"><button class="link s" data-a="v2col" aria-label="모아 보기">${col?`<b>${t(1,col[1],col[2])}</b> ✕`:t(2,"모아 보기 ⌄","Collections ⌄")}</button><span class="xs muted">${t(2,`${ids.length}개`,`${ids.length}`)}</span>${sortLink()}</div>
      ${why?`<p class="xs muted" style="margin:-6px 0 0" data-why>${why}</p>`:""}${list(ids)||emptyMsg()}`,foot:studyFoot(ids)}}
  if(v===3){ /* C. smart-list cards first (Apple Reminders), tap one → its list */
    if(!f.a){const card=k=>`<button class="slcard" data-a="v3open" data-v="${k}"><span class="slnum">${KCNT(k)}</span><b>${t(1,CHIP[k][1],CHIP[k][2])}</b><span class="xs muted">${t(3,CHIP[k][4],CHIP[k][5])}</span></button>`;
      return{body:`<div class="slgrid">${["weak","known","use","star"].map(card).join("")}</div>
        <div class="glist">${["lesson","mine","paused"].map(k=>`<button class="grow-row" data-a="v3open" data-v="${k}"><span class="fill">${t(1,CHIP[k][1],CHIP[k][2])}</span><span class="val">${KCNT(k)}</span><span class="chev">›</span></button>`).join("")}</div>
        <button class="link s" data-a="v3open" data-v="all" style="align-self:flex-start">${t(2,`배운 단어 전부 보기 (${allWords().filter(id=>S.test.all||S.stage[id]>0||S.mine.includes(id)).length})`,"See every word")} ›</button>`}}
    const name=f.a==="all"?t(2,"배운 단어 전부","All words"):t(1,CHIP[f.a][1],CHIP[f.a][2]),ids3=ids;
    return{body:`<div class="listhead"><button class="link s" data-a="v3back">‹ ${t(1,"모아 보기","Lists")}</button>${sortLink()}</div>
      <h2 style="margin:0">${name} <span class="muted s">${ids3.length}</span></h2>${f.a!=="all"?`<p class="xs muted" style="margin:0" data-why>${t(3,CHIP[f.a][4],CHIP[f.a][5])}</p>`:""}${list(ids3)||emptyMsg()}`,foot:studyFoot(ids3)}}
  /* D. one title menu: "전체 단어 ⌄" opens a sheet with every list explained */
  const title=f.a?t(1,CHIP[f.a][1],CHIP[f.a][2]):t(2,"배운 단어 전부","All words");
  return{body:`<div class="listhead"><button class="titlemenu" data-a="v4menu" aria-haspopup="dialog">${title} <span class="muted">${ids.length}</span> ⌄</button>${sortLink()}</div>
    ${why?`<p class="xs muted" style="margin:-6px 0 0" data-why>${why}</p>`:""}${list(ids)||emptyMsg()}`,foot:studyFoot(ids)}}
/* T112: 확장 세트는 챕터 아래 — 그 챕터 마지막 세트 줄 바로 밑에 "N장 더 배우기" 줄(접었다 펴기, 지금 챕터만 기본으로 열림) */
function xpAfter(s,next,done){const no=chNo(s.id),xs=no&&(XP_BY[no]||[]).filter(x=>!x.hidden);if(!xs||!xs.length||done.has(no)||(next&&chNo(next.id)===no))return"";done.add(no);
  /* T088: 한 목록 체계 — 챕터 확장 세트는 기본 세트 줄과 같은 모양으로 바로 이어서(번호만 이어짐, '더 배우기' 머리글 없음) */
  return xs.slice().sort((p,q)=>p.id<q.id?-1:1).map(x=>`<button data-a="openSet" data-set="${x.id}"><span class="grow">${esc(setNm(x))}</span><span class="s muted">${x.word_ids.some(id=>S.stage[id])?setPct(x)+"%":t(2,"아직","not yet")}</span></button>`).join("")}
/* ---------- T142c 한글 코스. DATA.hangul = scripts/make_hangul.py(커리큘럼 T142b). 미리보기=켬, 학생 링크=?sets 에 KWD-H1 이 있을 때만(확인용 ?hg=1) ---------- */
const HG=DATA.hangul||null;
const HG_ON=!!HG&&(!STU||STU.includes("KWD-H1")||new URLSearchParams(location.search).get("hg")==="1");
const hgU=c=>HG.units.find(u=>u.code===c);
const hx=c=>c.codePointAt(0).toString(16);
const hgAll=()=>HG.units.flatMap(u=>(u.letters||[]).map(c=>Object.assign({u:u.code},c)));
const hgKnow=c=>S.hg["k:"+c]||0;
const hgUnitKnow=u=>(u.letters||[]).filter(c=>hgKnow(c.char)>=2).length;
const hgRoman=code=>"H1H2H3H4".includes(code)||S.settings.showRoman;
const hgSnd=(c,l)=>`<button class="icon" data-a="hgSound" data-h="${hx(c)}" aria-label="${l||t(2,"듣기","Listen")}">🔈</button>`;
const hgLink=()=>HG_ON?`<button class="link" data-a="nav" data-to="hg">${t(2,"한글 연습","Hangul practice")}</button>`:"";
const hgSyl=(c,v)=>String.fromCharCode(0xAC00+(CHO_.indexOf(c)*21+JUNG_.indexOf(v))*28);
const HGSAME={ㅔ:"ㅐ",ㅖ:"ㅒ",ㅚ:"ㅙ",ㅞ:"ㅙ"},hgCan=c=>HGSAME[c]||c;   /* 소리가 같은 모음(ㅐ·ㅔ, ㅒ·ㅖ, ㅙ·ㅚ·ㅞ)은 한 문제의 보기에 같이 안 넣는다: 정답이 하나만 */
const hgKind=k=>hgAll().filter(c=>c.kind===k);
const hgTabs=()=>[["vowel",t(2,"모음","Vowels")],["consonant",t(2,"자음","Consonants")],["build",t(2,"글자 만들기","Build")]];
V.hg=(p)=>{const tab=p.tab||"vowel";
  const chips=`<div class="chips">${hgTabs().map(([k,l])=>`<button class="chip" aria-pressed="${tab===k}" data-a="hgTab" data-tab="${k}">${l}</button>`).join("")}</div>`;
  let body,foot;
  if(tab==="build"){const b=S.hgb||(S.hgb={c:"ㄱ",v:"ㅏ"}),y=hgSyl(b.c,b.v);
    body=`<p class="s muted" style="margin:0">${t(2,"자음과 모음을 눌러 글자를 만들어요","Tap a consonant and a vowel to make a letter")}</p>
     <div class="card center" data-build style="position:sticky;top:0;z-index:2;flex-direction:row;justify-content:center;align-items:center;gap:16px"><span class="hgbig" style="font-size:72px" data-syl>${y}</span><div style="display:flex;justify-content:center">${hgSnd(y)}</div></div>
     <div class="s muted">${t(2,"자음","Consonant")}</div><div class="hgp">${CHO_.map(c=>`<button class="${b.c===c?"on":""}" data-a="hgB" data-k="c" data-ch="${c}" data-pc>${c}</button>`).join("")}</div>
     <div class="s muted">${t(2,"모음","Vowel")}</div><div class="hgp">${JUNG_.map(v=>`<button class="${b.v===v?"on":""}" data-a="hgB" data-k="v" data-ch="${v}" data-pv>${v}</button>`).join("")}</div>`;
    foot=`<button class="btn pri" data-a="hgQuiz" data-tab="build">${t(2,"듣고 고르기","Listen and choose")}</button>`}
  else{body=`<p class="s muted" style="margin:0">${t(2,"눌러서 소리를 들어요","Tap to listen")}</p><div class="hgg">${hgKind(tab).map(c=>`<button data-a="hgSound" data-h="${hx(c.char)}" data-letter><span class="c">${c.char}</span><span class="xs muted">${esc(c.roman)}</span></button>`).join("")}</div>`;
    foot=`<button class="btn pri" data-a="hgQuiz" data-tab="${tab}">${t(2,"듣고 고르기","Listen and choose")}</button>`}
  return{top:`${backBtn}<h1>${t(2,"한글 연습","Hangul practice")}</h1>`,html:chips+body,foot}};
function hgMake(tab){const q=[],opts=(a,x)=>shuffle([...new Set([a,...x])]);
  if(tab==="build"){for(let i=0;i<8;i++){const c=CHO_[Math.floor(Math.random()*19)],v=JUNG_[Math.floor(Math.random()*21)],y=hgSyl(c,v);
      const key=(c0,v0)=>c0+hgCan(v0),want=key(c,v),pool=[];
      for(let tries=0;tries<60&&pool.length<3;tries++){const c2=Math.random()<.5?c:CHO_[Math.floor(Math.random()*19)],v2=Math.random()<.5?v:JUNG_[Math.floor(Math.random()*21)];
        if(key(c2,v2)!==want&&!pool.some(x=>key(x[0],x[1])===key(c2,v2)))pool.push([c2,v2])}
      q.push({snd:y,ans:y,opts:shuffle([y,...pool.map(x=>hgSyl(x[0],x[1]))])})}
    return q}
  const all=hgKind(tab);shuffle(all.slice()).slice(0,8).forEach(c=>{const g=(HG.groups.find(g=>g.includes(c.char))||[]).filter(x=>x!==c.char),same=all.filter(x=>hgCan(x.char)!==hgCan(c.char));
    const pool=[...g.map(x=>same.find(y=>y.char===x)).filter(Boolean),...shuffle(same.filter(x=>!g.includes(x.char)))].slice(0,3);
    q.push({snd:c.char,ans:c.char,opts:opts(c.char,pool.map(x=>x.char))})});
  return q}
V.hgq=()=>{const q=S.hgq;
  if(q.i>=q.qs.length)return{top:`${backBtn}<h1>${t(2,"듣고 고르기","Listen and choose")}</h1>`,html:`<div class="fill"></div><div class="hero center" data-hgres>${q.ok} / ${q.qs.length}</div><p class="center muted" style="margin:0">${q.ok===q.qs.length?t(2,"다 맞았어요!","All correct"):t(2,"한 번 더 해 봐요","Try once more")}</p><div class="fill"></div>`,
    foot:`<button class="btn" data-a="hgAgain">${t(2,"다시 하기","Again")}</button><button class="btn pri" data-a="back">${t(2,"마치기","Finish")}</button>`};
  const c=q.qs[q.i],picked=q.pick!==null;
  return{top:`${backBtn}<h1>${q.i+1} / ${q.qs.length}</h1>`,
  html:`<div class="center s muted">${t(2,"소리를 듣고 글자를 골라요","Listen, then pick the letter")}</div><div style="display:flex;justify-content:center">${hgSnd(c.snd)}</div>
   <div class="hgo">${c.opts.map((o,i)=>`<button class="btn ${picked&&o===c.ans?"ok":""}" ${picked&&i===q.pick&&o!==c.ans?'style="border-color:var(--bad);color:var(--bad)"':""} ${picked?"disabled":""} data-a="hgPick" data-i="${i}" data-opt>${esc(o)}</button>`).join("")}</div>
   ${picked?`<p class="center" style="margin:0" aria-live="polite">${c.opts[q.pick]===c.ans?t(2,"맞아요","Correct"):t(2,"아니에요","Not quite")}</p>`:""}`,
  foot:picked?`<button class="btn pri" data-a="hgNext">${t(2,"다음","Next")}</button>`:"",
  after:()=>{if(!picked)playSound("h",hx(c.snd))}}};
V.vocab=(p)=>{const q=(p.q||"").trim();const view=S.vocabView;
  const match=id=>{const n=NOTES[id];return n.ko.includes(q)||n.en.toLowerCase().includes(q.toLowerCase())};
  const list=ids=>ids.length?`<div class="rows">${ids.map(wordRow).join("")}</div>`:"";
  let body,foot="";
  if(q){const hits=allWords().filter(match);body=list(hits)||`<p class="muted center">'${esc(q)}' ${t(2,"단어가 없어요.","not found.")} <button class="link" data-a="addOne" data-ko="${esc(q)}">${t(2,"직접 넣기","Add it")}</button></p>`}
  else if(view==="phr"){body=PHR.length?`<p class="muted s" style="margin:0 4px">${t(2,"배운 단어를 붙여 쓰는 말이에요.","Phrases made from words you know.")}</p><div class="phr">${PHR.map(c=>`<div class="card"><b>${esc(c.phrase)}</b><span class="muted">${esc(c.en)}</span><span>${esc(c.example_ko)}</span><span class="s muted">${esc(c.example_en)}</span></div>`).join("")}</div>`:`<p class="muted center">${t(2,"아직 열린 쓰임 카드가 없어요. 단원을 더 공부하면 열려요.","No phrase cards yet. They open as you finish more units.")}</p>`}
  else if(view==="sets"){const xpDone=new Set(),steps=[...new Set(SETS.map(s=>s.step_name))];
    /* only the path so far + the current step; the next step shows its name; everything else behind one small link */
    const cur=Math.max(0,steps.indexOf(curPathSet().step_name)),shown=S.allSteps||S.test.all?steps:steps.slice(0,cur+1),next=S.allSteps||S.test.all?null:steps[cur+1];
    const fam=n=>n.split(" ")[0],famList=[...new Set(shown.map(fam))],curFam=fam(steps[cur]),famOpen=f=>S.famOpen&&f in S.famOpen?S.famOpen[f]:(S.allSteps||S.test.all||f===curFam);
    const setRow=s=>`<button data-a="openSet" data-set="${s.id}"><span class="grow">${esc(setNm(s))}</span>${rdBadge(s)}<span class="s muted">${s===curPathSet()?t(2,"지금 · ","now · "):""}${s.word_ids.some(id=>S.stage[id])?setPct(s)+"%":t(2,"아직","not yet")}</span></button>`;
    body=`${meSet()?`<div class="rows"><button data-a="openSet" data-set="ME"><span class="grow">${t(2,"내 단어","My words")} <span class="s muted">${t(3,"나라 · 직업 · 대화 상대","country · job · who")}</span></span><span class="s muted">${meSet().word_ids.some(id=>S.stage[id])?setPct(meSet())+"%":t(2,"아직","not yet")}</span></button></div>`:`<div class="rows"><button data-a="open" data-to="aboutSet"><span class="grow">${t(2,"내 단어 만들기","Make my words")} <span class="s muted">${t(3,"나라 · 직업 · 대화 상대","country · job · who")}</span></span><span class="chev" aria-hidden="true">›</span></button></div>`}${(LESSONS.length||S.mine.length||!STU)?`<button class="link fam-h" data-a="lessToggle" aria-expanded="${S.lessOpen!==false}" style="align-self:stretch;text-align:left;display:flex;justify-content:space-between"><b>${t(2,"수업에서 배운 것","From class")}</b><span class="s muted">${LESSONS.reduce((a,l)=>a+l.word_ids.length,0)+S.mine.length} ${S.lessOpen!==false?"▴":"▾"}</span></button>${S.lessOpen!==false?`<div class="rows">${LESSONS.map(l=>`<button data-a="openSet" data-set="${l.id}"><span class="grow">${esc(l.name_ko)} <span class="tag">${t(1,"선생님","Teacher")}</span></span><span class="s muted">${esc(l.date)}</span></button>`).join("")}
      ${S.mine.length?`<button data-a="openSet" data-set="MINE"><span class="grow">${t(2,"내가 넣은 단어","Added by me")}</span><span class="s muted">${S.mine.length}</span></button>`:""}</div>`:""}`:""}
      ${famList.map(f=>{const op=famOpen(f);return`<button class="link fam-h" data-a="famToggle" data-fam="${esc(f)}" aria-expanded="${op}" style="align-self:stretch;text-align:left;display:flex;justify-content:space-between"><b>${esc(f)}${f===curFam?" · "+t(2,"지금 레벨","current level"):""}</b><span class="s muted">${t(2,`세트 ${SETS.filter(s=>fam(s.step_name)===f&&shown.includes(s.step_name)).length}개`,`${SETS.filter(s=>fam(s.step_name)===f&&shown.includes(s.step_name)).length} sets`)} ${op?"▴":"▾"}</span></button>${op?shown.filter(st=>fam(st)===f).map(st=>`<div class="grp">${esc(st)}${st===steps[cur]&&!S.allSteps?" · "+t(2,"지금 단계","current step"):""}</div><div class="rows">${(arr=>arr.map((s,i)=>setRow(s)+xpAfter(s,arr[i+1],xpDone)).join(""))(SETS.filter(s=>s.step_name===st))}</div>`).join(""):""}`}).join("")}
      ${MORE.length?`<div class="rows"><button class="xp-h more-h" data-a="moreToggle" aria-expanded="${!!S.moreOpen}"><span class="grow s">${t(2,"내 레벨에 맞는 단어 더 보기","More words at your level")} <span class="muted">${MORE.reduce((a,x)=>a+x.word_ids.length,0)}</span></span><span class="s muted">${S.moreOpen?"▴":"▾"}</span></button>${S.moreOpen?MORE.map(x=>`<button class="xp-r" data-a="openSet" data-set="${x.id}"><span class="grow">${t(2,`${x.chapter_no}장 단어 ${+x.id.split("-")[2]||1}`,`Chapter ${x.chapter_no} words ${+x.id.split("-")[2]||1}`)} <span class="s muted">${x.word_ids.length}</span></span><span class="s muted">${x.word_ids.some(id=>S.stage[id])?setPct(x)+"%":t(2,"아직","not yet")}</span></button>`).join(""):""}</div>`:""}
      ${next?`<div class="grp">${t(2,"다음 단계","Next step")}</div><p class="muted s" style="margin:0 4px">${esc(next)} · ${t(2,`세트 ${SETS.filter(s=>s.step_name===next).length}개`,`${SETS.filter(s=>s.step_name===next).length} sets`)}</p>`:""}
      ${STU?`<div class="reqrow"><a class="btn" href="${HUB_REQ}easier" data-req="easier">${t(2,"더 쉬운 세트 요청","Ask for easier sets")}</a><a class="btn" href="${HUB_REQ}harder" data-req="harder">${t(2,"더 어려운 세트 요청","Ask for harder sets")}</a></div>`:`<button class="link s" data-a="allSteps" style="align-self:center">${S.allSteps?t(2,"지금 단계까지만 보기","Show up to my step"):t(2,`전체 단계 보기 (${steps.length}단계 · 세트 ${SETS.length}개)`,`All steps (${steps.length} · ${SETS.length} sets)`)}</button>`}`}
  else{const r=vocabWords(S.vfVariant||1,list);body=r.body;foot=r.foot||""}
  return{top:`${backBtn}<h1>${t(2,"단어장","Words")}</h1><button class="icon" data-a="addMenu" aria-label="단어 넣기">＋</button>`,
  html:`<div class="seg" role="group" aria-label="단어장 보기"><button data-a="vview" data-v="sets" aria-pressed="${view==="sets"}">${t(1,"세트별","By set")}</button><button data-a="vview" data-v="words" aria-pressed="${view==="words"}">${t(1,"모든 단어","All words")}</button>${PHR_ON?`<button data-a="vview" data-v="phr" aria-pressed="${view==="phr"}">${t(1,"쓰임","Phrases")}</button>`:""}</div>
   <input type="search" id="q" placeholder="${t(2,"찾기 (한국어·영어)","Search (Korean or English)")}" aria-label="단어 찾기" value="${esc(q)}">${body}`,foot,
  after:()=>{const i=$("#q");i.addEventListener("input",()=>{S.params.q=i.value;const pos=i.selectionStart;render();const j=$("#q");j.focus();j.setSelectionRange(pos,pos)})}}};

/* 8 세트 (공통 세트, 수업 세트, 내 단어) */
/* scene (그림 단어): research → docs/research/scene-vocab.md. Explore on the set screen: pulsing dots → tap = small word card
   (word + sound, meaning hidden) → tap the card = full word page. Quiz ("어디 있어요?") once the words are past first meeting:
   retrieval with the picture as the cue, which is where pictures actually help. Labels are never painted into the image. */
const SCENES=DATA.scenes||{};
const josa=(w,withB,noB)=>{const c=w.charCodeAt(w.length-1)-0xAC00;return c>=0&&c<11172&&c%28?withB:noB};
function sceneArt(kind){ /* grey-box stand-in for the AI illustration */
  return`<svg viewBox="0 0 360 240" class="scene-art" aria-hidden="true"><rect width="360" height="240" fill="#e7e2da"/><rect y="150" width="360" height="90" fill="#c9b79c"/>
   <rect x="250" y="22" width="100" height="8" fill="#9c8a72"/><path d="M262 8h14l-2 14h-10z M284 8h14l-2 14h-10z M306 8h14l-2 14h-10z" fill="#fff" stroke="#8a8a8a"/>
   <rect x="52" y="112" width="44" height="48" rx="6" fill="#fff" stroke="#8a8a8a"/><path d="M96 124c14 0 14 22 0 22" fill="none" stroke="#8a8a8a" stroke-width="4"/><rect x="56" y="118" width="36" height="10" fill="#8b5e3c"/>
   <rect x="138" y="100" width="28" height="60" rx="4" fill="#fff8" stroke="#8a8a8a"/><rect x="140" y="112" width="24" height="46" fill="#f4a63a"/>
   <rect x="208" y="70" width="24" height="90" rx="8" fill="#d6ecf5" stroke="#8a8a8a"/><rect x="213" y="60" width="14" height="12" fill="#5a8bb0"/>
   <path d="M278 90h30v70h-30z M278 90l15-18 15 18" fill="#fff" stroke="#8a8a8a"/><rect x="282" y="110" width="22" height="16" fill="#5a8bb0"/>
   <ellipse cx="180" cy="205" rx="60" ry="14" fill="#fff" stroke="#8a8a8a"/><path d="M150 200l30-34 30 34z" fill="#f6d9e3" stroke="#8a8a8a"/><circle cx="180" cy="168" r="6" fill="#d33"/></svg>`}
function sceneBlock(s,quiz){const sc=SCENES[s.id];if(!sc)return"";const open=S.sceneOpen;
  return`<div class="scene" data-scene="${s.id}">${sceneArt(sc.img)}
   ${sc.spots.map(sp=>`<button class="spot ${quiz&&S.sceneQuiz?.picked===sp.id?(S.sceneQuiz.ok?"good":"bad"):""} ${quiz&&S.sceneQuiz?.show===sp.id?"good":""}" style="left:${sp.x}%;top:${sp.y}%" data-a="${quiz?"scenePick":"spot"}" data-id="${sp.id}" aria-label="${quiz?"여기":esc(NOTES[sp.id].ko)}"><i></i></button>`).join("")}
   ${!quiz&&open&&sc.spots.some(x=>x.id===open)?(()=>{const sp=sc.spots.find(x=>x.id===open),n=NOTES[open];return`<button class="minicard" style="left:${Math.min(Math.max(sp.x,22),78)}%;top:${sp.y>55?sp.y-30:sp.y+9}%" data-a="detail" data-id="${open}"><b>${esc(n.ko)}</b>${n.pron&&n.pron!==ans(n)?`<span class="xs muted">[${esc(n.pron)}]</span>`:""}<span class="xs muted">${t(2,"눌러서 뜻·설명 보기","tap for meaning")} ›</span></button>`})():""}</div>`}
V.sceneQuiz=(p)=>{const s=anySet(p.set),sc=SCENES[s.id],q=S.sceneQuiz;const n=NOTES[q.order[q.i]];
  return{top:`<button class="icon" data-a="sceneQuit" aria-label="그만하기">✕</button><div class="prog"><i style="width:${Math.round(100*q.i/q.order.length)}%"></i></div><span style="width:48px"></span>`,
  html:`<p class="center" style="margin:6px 0 0;font-size:var(--fs-l)"><b>${esc(n.ko)}</b>${t(2,`${josa(n.ko,"은","는")} 어디 있어요?`," — where is it?")}</p>${sound(n)}
   ${sceneBlock(s,true)}${q.picked?`<div class="res ${q.ok?"ok":"bad"}">${q.ok?t(1,"맞았어요","Correct"):t(2,"여기예요 · 조금 뒤에 다시 물어볼게요","It's here · asked again soon")}</div>`:`<p class="center xs muted" style="margin:0">${t(3,"그림에서 눌러 보세요","Tap it in the picture")}</p>`}`,
  foot:q.picked?`<button class="btn pri" data-a="sceneNext">${t(1,"다음","Next")}</button>`:""}};
V.set=(p)=>{const s=anySet(p.set);const started=s.word_ids.some(id=>S.stage[id]);
  const head=s.kind==="expansion"&&s.confirmed?(s.chapter_no?`<p class="muted s" style="margin:0">${t(2,`${s.chapter_no}장 · ${s.level} · ${s.category}`,`Chapter ${s.chapter_no} · ${s.level}`)}${s.pattern?` · ${esc(s.pattern)}`:""}</p>`:""):s.kind==="expansion"?`<div class="card s"><b>${t(2,"새로 추가","New")}</b>${t(3,"아는 명사에 붙는 동사예요. 선생님이 한 번 더 확인하는 중이라 바뀔 수 있어요.","Verbs built from nouns you know. Your teacher is still checking them, so they may change.")}</div>`:s.kind==="lesson"?`<div class="card s"><b>${esc(s.date)} ${t(2,"수업","class")}</b>${t(3,"선생님이 수업 뒤에 넣어 준 단어예요.","Words your teacher added after class.")}</div>`:s.kind==="me"?`<div class="card s">${t(3,"처음에 고른 나라·직업·대화 상대 단어예요.","From what you picked at the start: your country, job, and who you talk to.")} <button class="link s" data-a="open" data-to="aboutSet">${t(2,"바꾸기","Change")}</button></div>`:s.kind==="mine"?"":
    `<p class="muted s" style="margin:0">${esc(s.step_name)} · ${t(2,`단어 ${s.word_ids.length}개`,`${s.word_ids.length} words`)} · ${!started?t(2,"아직 시작 안 했어요","not started"):setPct(s)>=80?t(2,"다 외웠어요 · 다음 세트가 열렸어요","done · next set is open"):t(3,`${setPct(s)}% 외웠어요 · 80%가 되면 다음 세트가 열려요`,`${setPct(s)}% learned · next set opens at 80%`)}</p>`;
  const sc=SCENES[s.id],quizReady=sc&&sc.spots.filter(x=>S.stage[x.id]>=1).length>=3;
  const pats=(s.pattern_ids||[]).map(id=>NOTES[id]).filter(Boolean);   // 문형: not flashcards, one line only (teacher 10-19)
  const patLine=pats.length?`<p class="muted s" style="margin:6px 0 0">${t(2,"이 세트에 나오는 말","In this set")}: ${pats.map(n=>esc(n.ko)).join(" · ")}</p>`:"";
  return{top:`${backBtn}<h1>${esc(setNm(s))}</h1>`,
  html:`${head}${patLine}${rbRow(s)}${sc?`${sceneBlock(s,false)}<div class="listhead"><span class="xs muted">${t(3,"점을 누르면 단어가 나와요","Tap a dot to see the word")}</span>${quizReady?`<button class="link s" data-a="sceneQuizStart" data-set="${s.id}">${t(2,"그림 퀴즈","Picture quiz")} ›</button>`:""}</div>`:""}<div class="rows">${s.word_ids.map(wordRow).join("")}</div>`,
  foot:s.word_ids.length?`<button class="btn pri" data-a="setStudy" data-set="${s.id}">${t(1,"이 단어들 공부하기","Study these words")}</button>`:""}};

/* ---------- 회독 (T072): 세트를 한 번에 훑기. 몰랐던 것만 다음 반복. 단계(S.stage·S.pass)와 출석(S.studiedToday)은 건드리지 않는다 ---------- */
const goal=()=>S.settings.roundGoal||1, rdone=id=>S.rounds[id]||0;
{const pv=new URLSearchParams(location.search).get("preview");if(pv)S.preview=pv}   // 예습 지정: 과제 플랫폼 동기화 전에는 주소로만 [기본안]
function rdBadge(s){const rb=S.rb[s.id],n=rdone(s.id),g=goal();
  if(rb)return`<span class="rd live">${t(2,"회독 중","In progress")}</span>`;
  return n?`<span class="rd${n>=g?" met":""}">${n>=g?"✓ ":""}${n}/${g} ${t(1,"회독","Round")}</span>`:""}
function rbRow(s){if(!s.word_ids.length)return"";const live=S.rb[s.id],left=S.rleft[s.id];
  return`<div class="rows"><button data-a="rOpen" data-set="${s.id}"><span class="grow">${live?t(2,"회독 이어서","Continue the round"):t(2,"회독 시작","Start a round")} <span class="s muted">${t(3,"세트를 한 번 훑어요","Go through the whole set once")}</span></span>${rdBadge(s)}<span class="chev" aria-hidden="true">›</span></button></div>${left?`<p class="xs muted" style="margin:-6px 4px 0">${t(2,`지난 회독에서 남긴 단어 ${left}개`,`${left} words left from the last round`)}</p>`:""}`}
function homeRb(){const lk=(txt,id)=>`<div class="rows"><button data-a="rOpen" data-set="${id}"><span class="grow">${txt}</span><span class="chev" aria-hidden="true">›</span></button></div>`;
  const live=Object.keys(S.rb)[0];
  if(live){const rb=S.rb[live],s=anySet(live);return lk(`${t(2,"이어서","Continue")} · ${esc(setNm(s))} <span class="s muted">${t(2,`${rb.pass+1}번째 반복 · ${rb.queue.length-rb.idx}개 남음`,`Pass ${rb.pass+1} · ${rb.queue.length-rb.idx} left`)}</span>`,live)}
  const pv=S.preview&&anySet(S.preview);
  if(pv&&rdone(pv.id)<1)return lk(`${t(2,"다음 수업 예습","Prep for next class")} · ${esc(setNm(pv))} <span class="s muted">0/1 ${t(1,"회독","Round")}</span>`,pv.id);
  return""}
function rStart(id){const s=anySet(id),ids=s.word_ids.filter(w=>!S.paused[w]);
  S.rb[id]={n:rdone(id)+1,pass:0,queue:shuffle(ids),missed:[],idx:0,shown:false,total:ids.length,view:"intro"}}
V.rb=(p)=>{const id=p.set,s=anySet(id),rb=S.rb[id];
  if(!rb)return{top:`${backBtn}<h1>${esc(setNm(s))}</h1>`,html:`<div class="state fill"><p class="hero" style="margin:0">${t(2,"돌 단어가 없어요","Nothing to go through")}</p><p class="muted" style="margin:0">${t(3,"이 세트에 단어가 아직 없어요.","This set has no words yet.")}</p></div>`,foot:`<button class="btn" data-a="rExit">${t(1,"단어장으로","Back")}</button>`};
  const sp=`<span style="width:48px"></span>`,rn=t(1,"회독","Round");
  if(rb.view==="intro"){const started=rb.idx>0||rb.pass>0,left=rb.queue.length-rb.idx;
    return{top:`<button class="icon" data-a="rExit" aria-label="${t(1,"뒤로","Back")}">←</button><h1>${esc(setNm(s))}</h1>${sp}`,
    html:`<div class="fill"></div><p class="center xs muted" style="margin:0">${rn}</p><div class="rbig">${rb.n}</div>
      <p class="center" style="margin:0;font-size:19px;font-weight:500">${started?t(2,`${rb.pass+1}번째 반복 · ${left}개 남음`,`Pass ${rb.pass+1} · ${left} left`)+(rb.idx>0?` · ${t(2,`${rb.idx+1}번째 카드부터`,`from card ${rb.idx+1}`)}`:""):t(2,`단어 ${rb.total}개를 한 번에 훑어요`,`Go through all ${rb.total} words`)}</p>
      <p class="center xs muted" style="margin:0">${t(3,"회독은 세트를 한 번 훑는 것, 반복은 몰랐던 것만 다시 도는 거예요.","A round = go through the set once. A pass = go again through the ones you missed.")}</p>
      <p class="center xs muted" style="margin:0">${t(2,`목표 ${goal()}회독`,`Goal: ${goal()} ${goal()>1?"rounds":"round"}`)}</p><div class="fill"></div>`,
    foot:`<button class="btn pri" data-a="rGo" data-set="${id}">${started?t(1,"이어서","Continue"):t(2,`${rb.n}회독 시작`,`Start round ${rb.n}`)}</button>`}}
  if(rb.view==="card"){const n=NOTES[rb.queue[rb.idx]],pct=Math.round(100*rb.idx/rb.queue.length);
    return{top:`<button class="icon" data-a="rStop" data-set="${id}" aria-label="${t(1,"그만하기","Stop")}">✕</button><div class="prog" aria-label="${pct}%"><i style="width:${pct}%"></i></div><span class="s muted" style="min-width:48px;text-align:right;padding-right:6px">${rb.idx+1}/${rb.queue.length}</span>`,
    html:`<p class="center xs muted" style="margin:8px 0 0">${rb.n} ${rn} · ${t(2,`${rb.pass+1}번째 반복`,`Pass ${rb.pass+1}`)}</p><div class="fill"></div>
      ${rb.shown?`<div class="rpop">${wordHead(n)}</div>`:`<div class="word">${esc(n.ko)}</div><div class="mean muted" aria-hidden="true">&nbsp;</div>`}<div class="fill"></div>`,
    foot:rb.shown?`<div class="pair"><button class="btn bad" data-a="rMiss" data-set="${id}">${t(1,"몰랐어요","Didn't know")}</button><button class="btn ok" data-a="rKnow" data-set="${id}">${t(1,"알았어요","Knew it")}</button></div>`:`<button class="btn pri" data-a="rShow" data-set="${id}">${t(1,"뜻 보기","Show meaning")}</button>`}}
  const miss=rb.missed.length;   // view === "pass"
  return{top:`${sp}<h1>${t(2,`${rb.pass}번째 반복 끝`,`Pass ${rb.pass} done`)}</h1>${sp}`,
    html:`<div class="fill"></div><div class="stats"><div class="card"><span class="xs muted">${t(1,"알았어요","Knew")}</span><b>${rb.queue.length-miss}</b></div><div class="card"><span class="xs muted">${t(1,"몰랐어요","Missed")}</span><b>${miss}</b></div></div>
      ${miss===0?`<div class="res ok">${t(2,"전부 알았어요","You knew them all")}</div>`:`<div class="res warn">${t(2,`몰랐던 ${miss}개만 다시 돌아요`,`Only the ${miss} you missed come back`)}</div>`}<div class="fill"></div>`,
    foot:miss===0?`<button class="btn pri" data-a="rFinish" data-set="${id}">${t(2,`${rb.n}회독 마치기`,`Finish round ${rb.n}`)}</button>`
      :`<button class="btn pri" data-a="rNext" data-set="${id}">${t(2,`다음 반복 · ${miss}개`,`Next pass · ${miss}`)}</button>${rb.pass>=2?`<button class="link" data-a="rFinish" data-set="${id}" style="align-self:center;text-align:center">${t(3,`남은 ${miss}개는 단어장에 남고, ${rb.n}회독은 완료로 기록돼요`,`Leave the ${miss} in your list · round ${rb.n} counts as done`)}</button>`:""}`}};
V.rdone=(p)=>{const l=S.rlast,g=goal(),more=l.n<g;
  return{top:`<span style="width:48px"></span><h1>${esc(l.name)}</h1><span style="width:48px"></span>`,
    html:`<div class="fill"></div><div class="stamp">${t(2,`${l.n}회독 완료`,`Round ${l.n} done`)}</div><div class="rbig rpop">${l.n}</div>
      <p class="center" style="margin:0;font-size:19px;font-weight:500">${t(2,`${l.passes}번 반복해서 끝냈어요`,`Done in ${l.passes} ${l.passes>1?"passes":"pass"}`)}${l.left?` · ${t(2,`남긴 단어 ${l.left}개`,`${l.left} left`)}`:""}</p>
      <p class="center xs muted" style="margin:0">${l.n>=g?t(2,`목표 ${g}회독을 채웠어요`,`Goal of ${g} reached`):t(2,`목표 ${g}회독 중 ${l.n}회독`,`Goal ${g}: ${l.n} done`)}</p>
      <p class="center xs muted" style="margin:0">${t(3,"단어 단계(씨앗~나무)는 그대로예요.","Your word stages (seed to tree) stay as they are.")}</p><div class="fill"></div>`,
    foot:more?`<button class="btn pri" data-a="rAgain" data-set="${l.set}">${t(2,`${l.n+1}회독 이어서`,`Next: round ${l.n+1}`)}</button><button class="link" data-a="rExit" style="align-self:center">${t(2,"단어장으로","Back to words")}</button>`
      :`<button class="btn pri" data-a="rExit">${t(2,"단어장으로","Back to words")}</button><button class="link" data-a="rAgain" data-set="${l.set}" style="align-self:center">${t(2,`${l.n+1}회독 한 번 더`,`One more round`)}</button>`}};

/* 11 내 공부: for the learner (self-tracking, achievement), not teacher data */
function stepGroups(steps,cur){const fam=n=>n.split(" ")[0],order=[...new Set(steps.map(fam))],f=order.indexOf(fam(cur));
  return order.slice(f+1).map(g=>{const ns=steps.filter(x=>fam(x)===g).map(x=>x.split(" ")[1]),nums=ns.filter(x=>/^\d+$/.test(x)).map(Number),ex=ns.filter(x=>!/^\d+$/.test(x));
    return esc(g)+"("+(nums.length?(nums.length>1?`${Math.min(...nums)}~${Math.max(...nums)}`:nums[0]):"")+(ex.length?(nums.length?"·":"")+ex.join("·"):"")+")"}).join(" → ")}
V.progress=()=>{const known=[...new Set(allWords())].filter(id=>S.stage[id]>=2).length,knownOld=KEEP.filter(id=>S.stage[id]>=2).length;const gain=S.weekWords.length;
  const days=t(2,["월","화","수","목","금","토","일"],["M","T","W","T","F","S","S"]),today=(new Date().getDay()+6)%7,studied=[0,1,2,3,4,5,6].map(i=>i<=today&&dayN(today-i)>0?1:0),streak=streakInfo().n;
  const cs=curPathSet(),A0=DATA.allSets||SETS,me0=A0.find(x=>x.id===cs.id),
    all=!me0?SETS:me0.x?A0.filter(x=>x.o).sort((a,b)=>a.o-b.o):A0.filter(x=>!x.x),ci=all.findIndex(x=>x.id===cs.id),step=all[ci].step_name;   // 옛 세트 링크는 옛 순서표로
  const inStep=all.filter(x=>x.step_name===step),si=inStep.findIndex(x=>x.id===cs.id);
  const show=S.pathOpen?inStep:inStep.slice(Math.max(0,si-1),si+3);
  const steps=[...new Set(all.map(x=>x.step_name))].filter(x=>!/^더 배우기/.test(x)||x===step),next=stepGroups(steps,step);const forget=forgetIds();const using=allWords().filter(id=>S.stage[id]===4);
  const gap=x=>{const s=CRS&&SETS.find(y=>y.id===x.id);return!!(s&&s.ch&&s.word_ids.some(id=>S.stage[id]===0&&!crsMet(id)))},
    isDone=x=>!CRS||(SETS.some(y=>y.id===x.id)?!gap(x):x.n>0&&(KEEP_SETS[x.id]||0)>=x.n*.8),doneN=inStep.slice(0,Math.max(0,si-1)).filter(isDone).length;   // 빠진 단어가 있는 앞 세트, 배운 기록이 없는 링크 밖 세트는 완료라고 하지 않는다
  const row=(x)=>{const i=all.indexOf(x),st=i===ci?"now":i<ci&&isDone(x)?"done":"";const loaded=SETS.find(s=>s.id===x.id);
    return`<div><span class="mark ${st}">${st==="done"?"✓":""}</span>${loaded?`<button class="link" data-a="openSet" data-set="${x.id}" style="padding:0;text-align:left;color:inherit;text-decoration:none;${st?"font-weight:700":""}">${esc(setNm(x))}</button>`:`<span class="${st?"":"muted"}">${esc(setNm(x))}</span>`}<span class="xs muted" style="margin-left:auto">${st==="done"?t(1,"완료","done"):st==="now"?setPct(cs)+"%":i<ci&&loaded?setPct(loaded)+"%":""}</span></div>`};
  return{top:`${backBtn}<h1>${t(2,"내 공부","My progress")}</h1>`,
  html:`<div class="center" style="padding-top:4px"><div class="muted s">${t(2,"외운 단어","Words learned")}</div><div class="hero" style="font-size:56px;line-height:1.1">${known}</div><div class="s">${t(2,"이번 주","this week")} <b>+${gain}</b></div>${knownOld?`<div class="xs muted">${t(2,`지난 단원에서 외운 ${knownOld}개도 함께 센 수예요`,`Includes ${knownOld} words from earlier units`)}</div>`:""}</div>
   <div class="card"><div style="display:flex;justify-content:space-between"><b>${t(2,"이번 주","This week")}</b><span class="s muted">${streak?t(2,`${streak}일 연속`,`${streak}-day streak`):t(2,"오늘 시작해요","start today")}</span></div>
    <p class="xs muted" style="margin:0">${t(2,`오늘 ${dayN(0)} / ${S.settings.dailyGoal||10}장`,`Today ${dayN(0)} / ${S.settings.dailyGoal||10} cards`)}${streakInfo().rest?" · "+t(2,"쉬는 날 1번 썼어요","1 rest day used"):""}</p>
    <div class="week">${days.map((d,i)=>`<div><i class="${studied[i]?"on":""} ${i===today?"today":""}" aria-label="${d} ${studied[i]?"공부함":"안 함"}"></i>${d}</div>`).join("")}</div></div>
   <div class="card"><div style="display:flex;justify-content:space-between"><b>${esc(step)}</b><span class="s muted">${t(2,"세트","set")} ${si+1} / ${inStep.length}</span></div>
    ${!S.pathOpen&&si>1&&doneN>0?`<p class="xs muted" style="margin:0">✓ ${t(2,`앞의 세트 ${doneN}개 완료`,`${doneN} earlier sets done`)}</p>`:""}
    <div class="path">${show.map(row).join("")}</div>
    <button class="link" data-a="pathToggle" style="align-self:flex-start">${S.pathOpen?t(1,"접기","Less"):`${esc(step)} ${t(1,"전체 보기","see all")}`}</button>
    ${next?`<p class="xs muted" style="margin:0">${t(2,"다음 단계","Next")}: ${next}</p>`:""}</div>
   ${gain?`<div class="card"><b>${t(2,"이번 주에 외운 단어","Learned this week")}</b><span class="s muted">${t(2,`모두 ${S.weekWords.length}개`,`${S.weekWords.length} words in all`)}</span><div class="chips">${(S.weekAll?S.weekWords:S.weekWords.slice(-8)).map(id=>`<button class="chip" data-a="detail" data-id="${id}">${esc(NOTES[id].ko)}</button>`).join("")}</div>${S.weekWords.length>8?`<button class="link s" data-a="weekAll" style="align-self:flex-start">${S.weekAll?t(1,"접기","Less"):t(2,`+${S.weekWords.length-8}개 더 보기`,`+${S.weekWords.length-8} more`)}</button>`:""}</div>`:""}
   ${forget.length?`<div class="card"><b>${t(2,"잊기 전에 한 번 더","Before you forget")}</b><span class="s muted">${t(3,`한동안 안 본 단어 ${forget.length}개. 지금 보면 오래 기억해요.`,`${forget.length} words you haven't seen for a while. A quick look now makes them stick.`)}</span><button class="btn" data-a="listStudy" data-ids="${forget.join(",")}">${t(1,"지금 보기","Review now")}</button></div>`:""}
   <p class="center xs muted" style="margin:0">${t(3,`문장으로 쓸 수 있는 표현 ${using.length}개 (선생님이 확인한 문장 기준)`,`${using.length} expressions you can use (checked by your teacher)`)}</p>`}};

/* 12 설정 */
const sw=(id,label,on,hint="")=>`<div class="set-row"><label class="fill" for="${id}">${label}${hint?`<br><span class="xs muted">${hint}</span>`:""}</label><input type="checkbox" class="switch" id="${id}" ${on?"checked":""}></div>`;
const hourName=h=>t(2,h===0?"밤 12시":h<12?`오전 ${h}시`:h===12?"낮 12시":h<18?`오후 ${h-12}시`:`밤 ${h-12}시`,h===0?"12 am":h<12?`${h} am`:h===12?"12 pm":`${h-12} pm`);
function widgetPerDay(){const st=S.settings;const awake=(st.sleepTo-st.sleepFrom+24)%24;return Math.max(1,Math.floor((24-awake)/st.widgetEvery))}
/* 12 설정: grouped inset list (HIG Settings/Lists): value on the right + › for rows that go deeper, switches act at once,
   explanations in small group footers, log out on its own. (docs/research/ui-references.md B) */
/* base language = the student's own language (explanations); levels decide how much of the screen is Korean */
const BASES=[["en","English","Next","Teacher's note","Tap a card to see the meaning."],["es","Español","Siguiente","Nota del profesor","Toca la tarjeta para ver el significado."],
  ["ar","العربية","التالي","ملاحظة المعلم","اضغط على البطاقة لترى المعنى."],["ja","日本語","次へ","先生のメモ","カードを押すと意味が出ます。"],["ko","한국어","다음","선생님 설명","카드를 누르면 뜻이 나와요."]];
const baseOf=()=>BASES.find(b=>b[0]===(S.settings.base||"en"));
function langName(k){const b=baseOf();return{en:b[1],mix1:`${b[1]} + 쉬운 한국어`,mix2:`한국어 + ${b[1]} 설명`,ko:"한국어"}[k]}
/* mini preview of the answer screen: Korean parts get a yellow mark so the change is visible */
function langPreview(k){const b=baseOf(),tier={en:0,mix1:1,mix2:2,ko:3}[k],pick=(tr,ko,own)=>tier>=tr?`<mark>${ko}</mark>`:own,rtl=b[0]==="ar"&&tier<3;
  return`<div class="lprev" ${rtl?'dir="rtl"':""} aria-label="미리 보기"><div class="lp-word">안경</div><div class="lp-mean">glasses</div>
    <div class="lp-card"><b>${pick(2,"선생님 설명",b[3])}</b><span>${pick(3,"카드를 누르면 뜻이 나와요.",b[4])}</span></div>
    <div class="lp-btn">${pick(1,"다음",b[2])}</div></div>`}
const LANG_SAMPLE={en:["Everything in English","[Next] · Teacher's note"],mix1:["버튼만 한국어","[다음] [뜻 보기] · Teacher's note"],mix2:["설명만 영어","[다음] · 선생님 설명 · help text in English"],ko:["모두 한국어","[다음] · 선생님 설명 · 도움말"]};
const swRow=(id,label,on)=>`<label class="grow-row" for="${id}"><span class="fill">${label}</span><input type="checkbox" class="switch" id="${id}" ${on?"checked":""}></label>`;
const goRow=(to,label,val)=>`<button class="grow-row" data-a="open" data-to="${to}"><span class="fill">${label}</span><span class="val">${val}</span><span class="chev" aria-hidden="true">›</span></button>`;
V.settings=()=>{const st=S.settings,ln=LANGS.find(x=>x[0]===st.lang);
  return{top:`${backBtn}<h1>${t(2,"설정","Settings")}</h1>`,
  html:`<div>
   <div class="glabel">${t(2,"공부","Study")}</div>
   <div class="glist">${goRow("langSet",t(2,"🌐 언어","🌐 Language"),esc(st.base==="ko"?"한국어":langName(st.lang)))}${goRow("perDaySet",t(2,"공부 방식","How I study"),t(2,`새 단어 ${st.newPerDay}개 · ${st.flashOnly?"플래시카드":"여러 유형"}`,`${st.newPerDay} new · ${st.flashOnly?"flashcards":"mixed"}`))}</div>
   <div class="glabel">${t(2,"화면 · 소리","Display · sound")}</div>
   <div class="glist">${swRow("sp",t(2,"발음 보기 [익따]","Show pronunciation [익따]"),st.showPron)}${swRow("sr",t(2,"로마자 보기 (ikda)","Show romanization (ikda)"),st.showRoman)}${swRow("ap",t(2,"소리 자동 재생","Play sound automatically"),st.autoplay)}<label class="grow-row" for="rt" style="gap:12px"><span class="fill">${t(2,"재생 속도","Playback speed")}</span><input type="range" id="rt" min="0.5" max="2" step="0.1" value="${+st.rate||1}" style="width:120px;accent-color:var(--primary,#2f6f4f)" aria-label="${t(2,"재생 속도","Playback speed")}"><b id="rtv" style="min-width:40px;text-align:right;font-size:var(--fs-s,14px)">${(+st.rate||1).toFixed(1)}×</b></label></div>
   <p class="gfoot">${t(3,"로마자는 한글이 익숙해지면 끄는 게 좋아요.","Turn romanization off once Hangul feels easy.")}</p>
   <div class="glabel">${t(2,"알림 · 위젯","Notifications · widget")}</div>
   <div class="glist">${swRow("non",t(2,"아침 단어 알림","Morning word"),st.notiOn)}
    ${st.notiOn?`<label class="grow-row" for="nt"><span class="fill">${t(2,"시간","Time")}</span><input type="time" id="nt" class="timepill" value="${st.notiTime}"></label>`:""}
    ${st.notiOn&&pushState()==="default"?`<button class="grow-row" data-a="pushAsk"><span class="fill">${t(2,"이 기기 알림 허용","Allow alerts on this device")}</span><span class="val">${t(2,"요청하기","Ask")}</span></button>`:""}
    ${goRow("widgetSet",t(2,"위젯","Widget"),`${st.widgetMeaning?t(2,"뜻도","+ meaning"):t(2,"단어만","word only")} · ${hourName(st.sleepTo)}~${hourName(st.sleepFrom)}`)}</div>
   ${DATA.phoneAppUrl?`<div class="glist" style="margin-top:22px"><a class="grow-row" href="${esc(DATA.phoneAppUrl)}" target="_blank" rel="noopener"><span class="fill">${t(2,"폰 앱 원하면 신청","Want a phone app? Sign up")}</span><span class="chev" aria-hidden="true">›</span></a></div>`:""}
   <div class="glist" style="margin-top:22px">${goRow("backupNote",t(2,"기록 백업","Back up"),"")}<button class="grow-row danger" data-a="logout"><span class="fill">${t(2,"로그아웃","Log out")}</span></button></div>
   </div>`,
  after:()=>{const b=(id,k,f,re=true)=>{const el=$(id);el&&el.addEventListener("change",()=>{st[k]=f(el);log(`setting:${k}=${st[k]}`);if(re){const y=$("#screen").scrollTop;render();$("#screen").scrollTop=y}})};
    b("#non","notiOn",x=>x.checked);b("#nt","notiTime",x=>x.value,false);b("#ap","autoplay",x=>x.checked,false);b("#sp","showPron",x=>x.checked);b("#sr","showRoman",x=>x.checked);const rt=$("#rt");rt&&rt.addEventListener("input",()=>{st.rate=Math.round(rt.value*10)/10;$("#rtv").textContent=st.rate.toFixed(1)+"×";if(AUD.au)setRate(AUD.au)});rt&&rt.addEventListener("change",()=>{log("setting:rate="+st.rate)})}}};
/* 12b 언어: 4 rows with ✓, each with what the screen will look like; applies at once */
V.langSet=()=>{const st=S.settings,b=baseOf(),cur=st.base==="ko"?"ko":st.lang;
  return{top:`${backBtn}<h1>${t(2,"언어","Language")}</h1>`,
  html:`<div class="glist"><label class="grow-row" for="base"><span class="fill">${t(2,"내 언어","My language")}</span><select id="base" class="timepill">${BASES.map(x=>`<option value="${x[0]}" ${x[0]===(st.base||"en")?"selected":""}>${x[1]}</option>`).join("")}</select></label></div>
   <p class="gfoot">${t(3,"설명에 쓰는 언어예요. 아래에서 한국어를 얼마나 섞을지 골라요.","Used for explanations. Below, choose how much Korean to mix in.")}</p>
   ${st.base==="ko"?"":`<div class="glabel">${t(2,"한국어를 얼마나 섞을까요?","How much Korean?")}</div>
   <div class="glist">${LANGS.map(([k])=>`<button class="grow-row" data-a="lang" data-v="${k}" aria-pressed="${cur===k}"><span class="fill">${esc(langName(k))}</span><span aria-hidden="true">${cur===k?"✓":""}</span></button>`).join("")}</div>`}
   <div class="glabel">${t(2,"이렇게 바뀌어요","What changes")} · <mark>${t(2,"노란색","yellow")}</mark> = ${t(2,"한국어","Korean")}</div>
   ${langPreview(cur)}
   <p class="gfoot">${t(3,"단어·뜻·예문은 언제나 그대로예요. (스페인어·아랍어·일본어 화면 글자는 3단계에서 번역)","Words, meanings and examples never change. (Spanish, Arabic, Japanese screen text is translated in stage 3)")}</p>`,
  after:()=>{const el=$("#base");el.addEventListener("change",()=>{st.base=el.value;st.langChosen=1;if(el.value==="ko")st.lang="ko";else if(st.lang==="ko"&&cur==="ko")st.lang="mix2";log("setting:base="+el.value);render()})}}};
/* 12c 하루 새 단어 */
V.perDaySet=()=>({top:`${backBtn}<h1>${t(2,"공부 방식","How I study")}</h1>`,
  html:`<div class="glabel">${t(2,"하루 목표","Daily goal")}</div><div class="glist">${[5,10,20,30].map(v=>`<button class="grow-row" data-a="dgoal" data-v="${v}" aria-pressed="${(S.settings.dailyGoal||10)===v}"><span class="fill">${t(2,`카드 ${v}장`,`${v} cards`)}${v===10?` <span class="xs muted">${t(2,"기본","default")}</span>`:""}</span><span aria-hidden="true">${(S.settings.dailyGoal||10)===v?"✓":""}</span></button>`).join("")}</div>
   <p class="gfoot">${t(3,"못 채워도 하나만 풀면 출석이에요.","Even one card counts as attending.")}</p>
   <div class="glabel">${t(2,"하루 새 단어","New words a day")}</div><div class="glist">${[3,5,7,10,15].map(v=>`<button class="grow-row" data-a="npd" data-v="${v}" aria-pressed="${S.settings.newPerDay===v}"><span class="fill">${t(2,`${v}개`,`${v}`)}${v===7?` <span class="xs muted">${t(2,"기본","default")}</span>`:""}</span><span aria-hidden="true">${S.settings.newPerDay===v?"✓":""}</span></button>`).join("")}</div>
   <p class="gfoot">${t(3,"복습할 단어가 많이 쌓이면 새 단어는 저절로 줄어요.","When reviews pile up, new words pause on their own.")}</p>
   <div class="glabel">${t(2,"회독 목표","Round goal")}</div><div class="glist">${[[1,"꾸준히 · 세트마다 1회독","Steady · 1 round per set"],[3,"시험 준비 · 세트마다 3회독","Exam prep · 3 rounds per set"]].map(([v,ko,en])=>`<button class="grow-row" data-a="rgoal" data-v="${v}" aria-pressed="${goal()===v}"><span class="fill">${t(2,ko,en)}${v===1?` <span class="xs muted">${t(2,"기본","default")}</span>`:""}</span><span aria-hidden="true">${goal()===v?"✓":""}</span></button>`).join("")}</div>
   <p class="gfoot">${t(3,"회독은 세트를 한 번 훑는 거예요. 단어 단계와는 따로 세요.","A round goes through a set once. It is counted apart from word stages.")}</p>
   <div class="glabel">${t(2,"단어 테스트 방식","Word test style")}</div><div class="glist">${[[false,"여러 유형 연습","Mixed practice"],[true,"알았어요/몰랐어요만 (플래시카드)","Know / don't know only (flashcards)"]].map(([v,ko,en])=>`<button class="grow-row" data-a="tstyle" data-v="${v}" aria-pressed="${!!S.settings.flashOnly===v}"><span class="fill">${t(2,ko,en)}${v===false?` <span class="xs muted">${t(2,"기본","default")}</span>`:""}</span><span aria-hidden="true">${!!S.settings.flashOnly===v?"✓":""}</span></button>`).join("")}</div>`});
V.backupNote=()=>({top:`${backBtn}<h1>${t(2,"기록 백업","Back up")}</h1>`,html:`<p class="muted">${t(3,"공부 기록을 파일로 저장해요. (3단계에서 연결)","Save your study record as a file. (connected in stage 3)")}</p>`,foot:`<button class="btn pri" data-a="backup">${t(1,"파일로 저장","Save file")}</button>`});
/* 12a 위젯 설정 (one tap deeper): preview + the three widget choices */
V.widgetSet=()=>{const st=S.settings;const wd=plan().due[0]||SETS[0].word_ids[0],wn=NOTES[wd];const pr=wn.pron;
  const sel=(id,label,opts,cur)=>`<label class="grow-row" for="${id}"><span class="fill">${label}</span><select id="${id}" class="timepill">${opts.map(([v,l])=>`<option value="${v}" ${String(v)===String(cur)?"selected":""}>${l}</option>`).join("")}</select></label>`;
  return{top:`${backBtn}<h1>${t(2,"위젯","Widget")}</h1>`,
  html:`<div class="widget-prev" aria-label="위젯 미리 보기"><span class="xs muted">${t(2,"미리 보기","Preview")}</span><b style="font-size:var(--fs-l)">${esc(wn.ko)}</b>${st.showPron&&pr&&pr!==ans(wn)?`<span class="xs muted">[${esc(pr)}]</span>`:""}${st.showRoman?`<span class="xs muted">${esc(wn.roman)}</span>`:""}<span class="s">${st.widgetMeaning?esc(wn.en):t(2,"뜻이 기억나요?","Remember it?")}</span></div>
   <div class="glist">${swRow("wm",t(2,"뜻도 보여 주기","Show the meaning"),st.widgetMeaning)}
   ${sel("we",t(2,"단어 바꾸기","Change the word"),[1,2,3,4,6].map(v=>[v,t(2,`${v}시간마다`,`every ${v}h`)]),st.widgetEvery)}
   ${sel("sf",t(2,"자는 시간 시작","Sleep from"),[21,22,23,0,1].map(v=>[v,hourName(v)]),st.sleepFrom)}
   ${sel("st",t(2,"자는 시간 끝","Sleep until"),[5,6,7,8,9].map(v=>[v,hourName(v)]),st.sleepTo)}</div>
   <p class="gfoot" data-perday>${t(2,`하루에 단어 ${widgetPerDay()}개를 위젯에서 만나요. 자는 동안엔 바뀌지 않아요.`,`${widgetPerDay()} words a day on the widget. It doesn't change while you sleep.`)}</p>`,
  after:()=>{const b=(id,k,f)=>{const el=$(id);el&&el.addEventListener("change",()=>{st[k]=f(el);log(`setting:${k}=${st[k]}`);render()})};
    b("#wm","widgetMeaning",x=>x.checked);b("#we","widgetEvery",x=>+x.value);b("#sf","sleepFrom",x=>+x.value);b("#st","sleepTo",x=>+x.value)}}};

/* ★ 플러스. Members see their status (next payment, not a pay button); month/year members get one lifetime offer. */
V.plus=()=>{const P=PRICE,pl=S.plan;const feats=`<div class="card"><b>${t(2,"플러스에서만","Only in Plus")}</b>
    <span>🎬 ${t(3,"선생님 영상을 광고 없이 앱 안에서","Teacher's videos, ad-free, inside the app")}</span>
    <span>📮 ${t(3,"단어 목록 사진·파일을 보내면 단어장으로 바꿔 넣어 드려요","Send a photo or file of a word list, we add it for you")}</span>
    <span>💬 ${t(3,"커뮤니티 (곧 나와요)","Community (coming soon)")}</span>
    <span>✨ ${t(3,"앞으로 나오는 플러스 기능 모두, 추가 요금 없이","Every future Plus feature at no extra cost")}</span></div>`;
  const top=`${backBtn}<h1>★ ${t(2,"플러스","Plus")}</h1>`;
  if(pl==="free")return{top,
    html:`${feats}<div class="price">
      <div><b>${t(2,"월","Monthly")}</b><span><b style="font-size:var(--fs-xl)">$${P.month}</b></span><span class="xs muted">${t(2,"언제든 해지","cancel anytime")}</span></div>
      <div><b>${t(2,"1년","Yearly")}</b><span><b style="font-size:var(--fs-xl)">$${P.year}</b></span><span class="xs muted">${t(2,`월 $${(P.year/12).toFixed(2)}`,`$${(P.year/12).toFixed(2)}/mo`)}</span></div>
      <div><b>${t(2,"평생","Lifetime")}</b><span><b style="font-size:var(--fs-xl)">$${P.life}</b></span><span class="xs muted">${t(2,"창립 회원 가격","founding price")}</span></div></div>
     <p class="xs muted" style="margin:0">${t(3,"공부 기능(복습·단어장·위젯·유튜브 영상 보기)은 모두 무료예요. 수업을 듣는 학생은 수업 기간 동안 플러스가 포함돼요.","All study features (reviews, words, widget, YouTube videos) stay free. Students taking lessons get Plus included while enrolled.")}</p>`,
    foot:`<button class="btn pri" data-a="plusJoin">${t(1,"플러스 시작하기","Get Plus")}</button><span class="xs muted center">프로토타입: 누르면 결제 없이 월간 플러스로 바뀌어요</span>`};
  const status=pl==="life"?t(2,"평생 회원이에요 · 함께해 주셔서 고마워요 · 다음 결제 없어요","Lifetime member · thank you · no more payments")
    :pl==="class"?t(3,"수업 멤버십에 포함돼 있어요 · 수업을 듣는 동안 따로 낼 돈이 없어요","Included in your class membership · nothing to pay while you take lessons")
    :`${t(2,PLAN_NAME[pl][0],PLAN_NAME[pl][1])} · ${t(2,"다음 결제","next payment")} ${t(2,NEXT_BILL[pl][0],NEXT_BILL[pl][1])} · $${pl==="year"?P.year:P.month}`;
  const upsell=pl==="month"||pl==="year";const m=saveMsgs()[(S.plusVisits||1)%4];
  return{top,html:`<div class="res ok">★ ${status}</div>${pl==="life"?fortune():""}
    ${upsell?`<div class="card"><b>${t(2,"평생 회원으로 바꾸기","Switch to lifetime")} · $${P.life}</b><span data-save>${t(3,m[0],m[1])}</span><span class="xs muted">${t(3,"남은 기간 금액은 빼 드려요.","We credit the unused part of your plan.")}</span></div>`:""}
    ${feats}${upsell?`<div class="center"><button class="link" data-a="manageSub">${t(2,"결제 관리 · 해지","Manage · cancel")}</button></div>`:""}`,
   foot:upsell?`<button class="btn pri" data-a="toLifetime">${t(1,"평생으로 바꾸기","Switch to lifetime")} · $${P.life}</button>`:`<button class="btn" data-a="back">${t(1,"닫기","Close")}</button>`}};

/* 10 문장 써보기 (7단계 기능) */
V.write=(p)=>{const n=NOTES[p.id];const w=S.writing[p.id];
  return{top:`${backBtn}<h1>${t(2,"문장 써보기","Write a sentence")}</h1>`,
  html:`<p style="margin:0">${t(3,`<b>${esc(n.ko)}</b>로 문장 하나 써 보세요.`,`Write one sentence with <b>${esc(n.ko)}</b>.`)} <span class="tag">해요</span></p>
   <textarea id="wr" aria-label="내 문장" placeholder="${t(2,"여기에 써 보세요","Write here")}">${esc(w?.text||"")}</textarea>
   ${w?`<div class="res warn">${t(3,"보냈어요 · 선생님이 확인하면 알림으로 알려 드려요","Sent · you'll get a notification when your teacher checks it")}</div>`:`<p class="xs muted" style="margin:0">${t(3,"AI가 먼저 보고, 선생님이 확인해요.","AI checks first, then your teacher.")}</p>`}`,
  foot:w?`<button class="btn" data-a="back">${t(1,"닫기","Close")}</button>`:`<button class="btn pri" data-a="writeSubmit" data-id="${n.id}">${t(1,"선생님께 보내기","Send to teacher")}</button>`}};

/* 단어 넣기: 하나 / 목록·파일 / 선생님께 부탁
   T155c: 입력 → 중앙 DB에 같은 말·비슷한 말이 있으면 먼저 보여 주고, 고르면 그 카드를 넣는다. 없으면 카드로 바로 만들지 않고
   '검토 대기'로 서버(과제 서버 student.word_suggest)에 보낸다. 화면에는 '선생님 확인 중'. 선생님·커리큘럼 검토 뒤에 카드가 된다. */
let KIDX=null;
async function loadKidx(){if(KIDX)return KIDX;const C=DATA.chunks;
  if(C){try{KIDX=await (await fetch(CU(C,"_ko.json"))).json()}catch(e){KIDX=null}}
  if(!KIDX){KIDX={};Object.values(NOTES).forEach(n=>{if(n.kind==="word"&&n.ko&&!KIDX[n.ko])KIDX[n.ko]="|"+n.id})}
  return KIDX}
const kstem=x=>x.replace(/\s/g,"").replace(/(하다|되다|다)$/,"");
async function fetchNote(sid,nid){if(NOTES[nid])return NOTES[nid];const C=DATA.chunks;
  if(sid&&C){try{(await (await fetch(CU(C,sid+".json"))).json()).forEach(n=>{addN(n)})}catch(e){}}
  return NOTES[nid]||null}
/* 같은 말(0) · 어간이 같음(1: 가다/가요 꼴 변형, 하다·되다 붙임 여부, 띄어쓰기) · 앞부분이 같거나 포함(2) 순으로 최대 5개 */
async function similarDb(ko,en){const kx=await loadKidx(),q=ko.replace(/\s/g,""),qs=kstem(ko),sc=[];
  for(const k in kx){const nk=k.replace(/\s/g,""),ks=kstem(k);let r=9;
    if(nk===q)r=0;else if(ks&&ks===qs)r=1;
    else if(qs.length>=2&&ks.length>=2&&(ks.startsWith(qs)||qs.startsWith(ks)||(qs.length>=3&&ks.includes(qs))))r=2;
    if(r<9)sc.push([r,Math.abs(nk.length-q.length),k])}
  sc.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const out=[];
  for(const [r,,k] of sc.slice(0,5)){const [sid,nid]=kx[k].split("|"),n=await fetchNote(sid,nid);if(n&&n.kind==="word")out.push({ko:n.ko,en:n.en||"",nid,sid,r})}
  if(en){const e=en.toLowerCase();Object.values(NOTES).forEach(n=>{if(out.length<5&&n.kind==="word"&&(n.en||"").toLowerCase()===e&&!out.some(o=>o.nid===n.id))out.push({ko:n.ko,en:n.en,nid:n.id,sid:"",r:1.5})})}
  return out}
/* 학생이 ＋로 넣은 단어. 저장 목록(S.mineDb)은 줄이지 않는다: 세트에 이미 있는 단어면 화면에만 두 번 내지 않는다 */
async function addDbWord(m){let n=await fetchNote(m.sid,m.nid);
  if(!n&&m.ko){const e=String((await loadKidx())[m.ko]||"").split("|");if(e[1]===m.nid&&e[0]!==m.sid)n=await fetchNote(e[0],m.nid)}   // 세트 번호가 바뀌었으면(새 차례 ↔ 옛 차례) 단어로 다시 찾는다
  if(!n)return"fail";
  if(allWords().includes(m.nid))return"dup";
  S.mine.push(m.nid);if(S.stage[m.nid]===undefined){S.stage[m.nid]=0;S.pass[m.nid]=0}
  if(!S.mineDb.some(x=>x.nid===m.nid))S.mineDb.push({ko:m.ko,nid:m.nid,sid:m.sid});return"ok"}
function suggestWord(ko,en,exko){S.pend.push({ko,en:en||"",ex:exko||"",at:Date.now(),st:"queued"});flushPend()}
async function flushPend(){const H=window.HWAPI;if(!H||!H.api||!H.m)return;
  for(const p of S.pend){if(p.st!=="queued")continue;
    try{const j=await (await fetch(H.api,{method:"POST",redirect:"follow",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"student.word_suggest",m:H.m,ko:p.ko,en:p.en,ex:p.ex,at:p.at})})).json();if(j&&j.ok)p.st="sent"}catch(e){}}}
/* T113 진도 중앙 저장: 카드 결과를 기기 큐(localStorage kwd.evq.v1:<m>)에 쌓고 과제 서버 student.card_log 로 묶어 보낸다.
   이벤트 e = 기기번호+순번(서버가 중복 버림). 오프라인이면 큐에 남아 다음 연결 때 전송. 첫 연결 때 기기 진도 snap(카드별 단계·횟수·마지막 결과)을 한 번 올림. 화면 변화 없음.
   T167m: snap에 복습 날 due(기기 달력 YYYY-MM-DD)를 같이 보내고, 날이 바뀌면 하루 한 번 다시 올림(서버는 카드별 덮어쓰기) = 새 폰·다시 깔기 때 단계·복습 날을 되받는 바탕 */
const EV={q:null,sent:false,busy:false,dev:null,seq:0,snapDone:false};
function evKey(){const H=window.HWAPI;return H&&H.m?"kwd.evq.v1:"+H.m:null}
function evLoad(){if(EV.q)return true;const k=evKey();if(!k)return false;
  try{const o=JSON.parse(localStorage.getItem(k)||"{}");EV.q=Array.isArray(o.q)?o.q:[];EV.dev=o.dev||("d"+Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36));EV.seq=o.seq||0;EV.snapDone=o.snap||""}catch(e){EV.q=[];EV.dev="d"+Date.now().toString(36);EV.seq=0}
  return true}
function evSave(){const k=evKey();if(!k||!EV.q)return;try{localStorage.setItem(k,JSON.stringify({q:EV.q.slice(-2000),dev:EV.dev,seq:EV.seq,snap:EV.snapDone}))}catch(e){}}
const evCard=id=>{id=String(id);return/^m\d+$/.test(id)&&NOTES[id]?"m:"+NOTES[id].ko:id};
function evPush(id,r,dir){try{if(!evLoad())return;EV.seq++;EV.q.push({e:EV.dev+":"+EV.seq,c:evCard(id),r:r,d:dir||"",t:Date.now()});evSave();evFlush()}catch(e){}}
async function evFlush(){if(EV.busy||EV.off||!window.EVREADY)return;const H=window.HWAPI;if(!H||!H.api||!H.m||!evLoad())return;EV.busy=true;
  try{
    const sday=ymd0(Date.now());if(EV.snapDone!==sday){const snap=[];Object.keys(S.stage).forEach(id=>{const st=S.stage[id]||0,p=S.pass[id]||0,l=S.last[id]||"",f=S.fs[id];if(st||p||l)snap.push({c:evCard(id),s:st,p:p,l:l,due:f&&f.due?ymd0(f.due):""})});
      Object.keys(S.pcs||{}).forEach(id=>{const x=S.pcs[id];if(x)snap.push({c:"pc:"+id,s:x.s||0,p:x.p||0,l:"",due:x.d?ymd0(x.d):""})});
      let ok=true;for(let i=0;i<snap.length||i===0;i+=400){const j=await (await fetch(H.api,{method:"POST",redirect:"follow",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"student.card_log",m:H.m,dev:EV.dev,snap:snap.slice(i,i+400),snap_part:i/400,snap_last:i+400>=snap.length})})).json();if(!(j&&j.ok)){ok=false;EV.off=1;break}}
      if(ok){EV.snapDone=sday;evSave()}else return}
    while(EV.q.length){const b=EV.q.slice(0,200);
      const j=await (await fetch(H.api,{method:"POST",redirect:"follow",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"student.card_log",m:H.m,dev:EV.dev,ev:b})})).json();
      if(!(j&&j.ok)){EV.off=1;break}EV.q=EV.q.slice(b.length);EV.sent=true;evSave()}
  }catch(e){}finally{EV.busy=false}}
addEventListener("online",()=>{EV.off=0;evFlush()});setInterval(()=>{if(EV.q&&EV.q.length||EV.q===null)evFlush()},30000);
/* T112: 서버 student.words 의 suggest[](status·label_en/ko·card_ko/en·note)를 읽어 검토 결과를 보인다. 서버에 없는 기기 대기분은 '선생님 확인 중' */
const sugRows=()=>{const sv=(window.HWSUG||[]).map(x=>{const st=x.status||"pending",card=TIER[S.settings.lang]>=2?(x.card_ko||x.card_en):(x.card_en||x.card_ko);
    const lab=st==="rejected"?(x.note||(t(2,"넣지 않았어요","Not added"))):(st==="added"||st==="linked")?`${t(2,"카드가 됐어요","Added")}${card?` · ${card}`:""}`:(TIER[S.settings.lang]>=2?(x.label_ko||x.label_en):(x.label_en||x.label_ko))||t(2,"선생님 확인 중","Teacher is checking");
    return{ko:x.ko,en:x.en||"",lab}});
  const have=new Set(sv.map(r=>r.ko));
  return sv.concat(S.pend.filter(p=>!have.has(p.ko)).map(p=>({ko:p.ko,en:p.en,lab:t(2,"선생님 확인 중","Teacher is checking")})))};
const pendList=()=>{const R=sugRows();return R.length?`<div class="glist" data-pend>${R.map(p=>`<div class="grow-row"><span class="fill">${esc(p.ko)}${p.en?` <span class="muted">· ${esc(p.en)}</span>`:""}</span><span class="xs muted">${esc(p.lab)}</span></div>`).join("")}</div>`:""};
const simBlock=p=>p.sim?`<p class="s" style="margin:0"><b>${p.sim.length?t(2,"비슷한 단어가 이미 있어요. 이 카드를 넣을까요?","Similar words already exist. Add this card?"):""}</b></p>
  ${p.sim.length?`<div class="glist">${p.sim.map((m,i)=>`<button class="grow-row" data-a="addSim" data-i="${i}"><span class="fill"><b>${esc(m.ko)}</b> <span class="muted">${esc(m.en)}</span></span><span class="xs">${t(2,"넣기","Add")}</span></button>`).join("")}</div>`:""}
  <button class="btn" data-a="addSuggest">${t(2,"맞는 게 없어요 · 선생님께 보내기","None fits · send to teacher")}</button>`:"";
V.addOne=(p)=>({top:`${backBtn}<h1>${t(2,"단어 하나 넣기","Add a word")}</h1>`,
  html:`<label class="s" for="a1">${t(1,"단어","Word")}</label><input type="text" id="a1" lang="ko" value="${esc(p.ko||"")}" placeholder="예: 편의점">
   <label class="s" for="a2">${t(1,"뜻","Meaning")} <span class="muted">(${t(2,"비워도 돼요","optional")})</span></label><input type="text" id="a2" placeholder="convenience store">
   <label class="s" for="a3">${t(1,"예문","Example")} <span class="muted">(${t(2,"선택","optional")})</span></label><input type="text" id="a3" lang="ko" placeholder="편의점에서 물을 사요.">
   <p class="xs muted" style="margin:0">${t(3,"먼저 같은 단어가 있는지 찾아요. 없으면 선생님이 확인한 뒤에 카드가 돼요.","We look for the same word first. If there is none, it becomes a card after your teacher checks it.")}</p>${simBlock(p)}${pendList()}`,
  foot:`<button class="btn pri" data-a="addOneSave">${t(1,"넣기","Add")}</button>`});
function parseList(txt){const s=txt.trim();if(!s)return[];
  if(/^[\[{]/.test(s)){try{const j=JSON.parse(s);const arr=Array.isArray(j)?j:j.words||[];return arr.map(o=>({ko:(o.ko||o.korean||o.word||"").trim(),en:(o.en||o.meaning||o.english||"").trim()}))}catch{return[{ko:"",en:"",err:"JSON 형식이 맞지 않아요"}]}}
  return s.split(/\r?\n/).map(l=>l.trim()).filter(Boolean).map(l=>{const c=l.split(/\t|,|=| - /).map(x=>x.trim());const h=x=>/[가-힣]/.test(x||"");
    return !h(c[0])&&h(c[1])?{ko:c[1],en:c[0]}:{ko:c[0]||"",en:c[1]||""}})
    .filter(r=>!/^(ko|korean|단어|word)$/i.test(r.ko))}
const okRow=r=>/[가-힣]/.test(r.ko)&&!r.err;
V.addMany=(p)=>{const rows=p.rows||[];const good=rows.filter(okRow);
  return{top:`${backBtn}<h1>${t(2,"여러 개 넣기","Add many")}</h1>`,
  html:`<p class="s" style="margin:0">${t(3,"한 줄에 하나씩 <b>단어, 뜻</b> 으로 붙여 넣거나 파일을 고르세요.","One per line as <b>word, meaning</b>, or pick a file.")}</p>
   <textarea id="am" aria-label="단어 목록" placeholder="편의점, convenience store&#10;지하철, subway">${esc(p.txt||"")}</textarea>
   <div class="row" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><label class="btn" for="af" style="display:inline-flex;align-items:center">${t(2,"파일 고르기","Choose file")}</label><input type="file" id="af" accept=".csv,.tsv,.txt,.json" hidden><span class="xs muted">CSV · TSV · TXT · JSON</span></div>
   ${rows.length?`<div class="card s"><b>${t(2,"미리 보기","Preview")} · ${t(2,`${good.length}개 넣을 수 있어요`,`${good.length} ready`)}${rows.length-good.length?` · ${t(2,`${rows.length-good.length}개는 확인 필요`,`${rows.length-good.length} need a look`)}`:""}</b>
     <div class="rows">${rows.slice(0,30).map(r=>`<div><span class="grow">${esc(r.ko)||"—"} <span class="muted">${esc(r.en)}</span></span><span class="xs ${okRow(r)?"muted":""}">${okRow(r)?"✓":r.err||t(2,"한국어 단어가 없어요","no Korean word")}</span></div>`).join("")}</div></div>`:""}
   <button class="link" data-a="aiHelp" style="align-self:flex-start">${t(2,"형식이 달라요 → AI로 바꾸는 법","Different format? → let AI convert it")}</button>
   ${p.ai?`<div class="card s"><b>${t(2,"ChatGPT·Claude에 이렇게 부탁하세요","Ask ChatGPT or Claude like this")}</b><span id="prompt">아래 단어 목록을 "한국어 단어, 영어 뜻" 형식으로 한 줄에 하나씩 바꿔 줘. 다른 말은 쓰지 마. / Convert the word list below to "Korean word, English meaning", one per line. Nothing else.</span><button class="btn" data-a="copyPrompt">${t(1,"복사","Copy")}</button><span class="xs muted">${t(3,"바뀐 결과를 위 칸에 붙여 넣으면 돼요. 어려우면 '선생님께 부탁하기'를 쓰세요.","Paste the result above. Too hard? Use 'Ask the teacher'.")}</span></div>`:""}`,
  foot:rows.length?`<button class="btn pri" data-a="addManySave" ${good.length?"":"disabled"}>${t(1,`${good.length}개 넣기`,`Add ${good.length}`)}</button>`:`<button class="btn pri" data-a="addManyCheck">${t(1,"확인","Check")}</button>`,
  after:()=>{$("#af").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{S.params.txt=r.result;S.params.rows=parseList(r.result);log("file:"+f.name);render()};r.readAsText(f)});
    $("#am").addEventListener("input",e=>{S.params.txt=e.target.value})}}};
V.ask=(p)=>{const sent=p.sent;
  return{top:`${backBtn}<h1>${t(2,"선생님께 부탁하기","Ask the teacher")}</h1>`,
  html:`${isPlus()?"":`<div class="res warn">${plusTag()} ${t(2,"회원 기능이에요","members only")}</div>`}
   <p class="s" style="margin:0">${t(3,"사진, 파일, 링크 무엇이든 보내 주세요. 단어장으로 바꿔서 넣어 드려요.","Send a photo, file or link. We turn it into your word list.")}</p>
   <label class="btn" for="ap1" style="display:flex;align-items:center;justify-content:center">${t(2,"사진·파일 고르기","Choose photos or files")}</label><input type="file" id="ap1" multiple hidden>
   <span class="xs muted" id="apn">${p.files?`${p.files}`:""}</span>
   <input type="text" id="ap2" placeholder="${t(2,"링크 (선택)","Link (optional)")}" aria-label="링크">
   <textarea id="ap3" aria-label="부탁 내용" placeholder="${t(3,"예: 회사에서 받은 단어 목록이에요. 다 넣어 주세요.","e.g. A word list from work. Please add all of it.")}"></textarea>
   ${sent?`<div class="res ok">${t(3,"보냈어요 · 다 넣으면 알림으로 알려 드려요","Sent · you'll get a notification when it's done")}</div>`:""}`,
  foot:sent?`<button class="btn" data-a="back">${t(1,"닫기","Close")}</button>`:isPlus()?`<button class="btn pri" data-a="askSend">${t(1,"보내기","Send")}</button>`:`<button class="btn pri" data-a="plus">★ ${t(1,"플러스 알아보기","See Plus")}</button>`,
  after:()=>{const f=$("#ap1");f&&f.addEventListener("change",()=>{S.params.files=f.files.length;$("#apn").textContent=`${f.files.length}`})}}};

/* 알림함: stays after reading; every item opens the word / set it is about */
V.inbox=()=>({top:`${backBtn}<h1>${t(2,"알림","Notifications")}</h1>`,
  html:`<p class="s muted" style="margin:0">${t(3,"선생님이 보낸 말과 새로 열린 세트가 여기 남아요. 누르면 바로 그 단어·세트로 가요.","Messages from your teacher and new sets stay here. Tap one to go straight to that word or set.")}</p>
   <div class="rows">${S.inbox.map(m=>`<button data-a="openMsg" data-id="${m.id}"><span class="newdot ${m.isNew?"":"off"}" aria-label="${m.isNew?"새 알림":""}"></span><span class="grow"><span class="xs muted">${esc(m.from)} · ${esc(m.date)}</span><br>${esc(m.text)}</span><span class="muted" aria-hidden="true">›</span></button>`).join("")}</div>`});

/* sheets */
const SHEETS={
  menu:()=>`<div class="sheet-bg" data-a="closeSheet"><div class="sheet" role="dialog" aria-label="메뉴" data-stop>
    ${S.plan==="life"?fortune():""}<div class="rows">${HG_ON?`<button data-a="nav" data-to="hg">${t(2,"한글 연습","Hangul practice")}</button>`:""}<button data-a="nav" data-to="vocab">${t(2,"단어장","Words")}</button>${PC_ON?`<button data-a="nav" data-to="pc">${t(2,"표현","Expressions")}</button>`:""}<button data-a="nav" data-to="progress">${t(2,"내 공부","My progress")}</button><button data-a="nav" data-to="inbox">${t(2,"알림","Notifications")}</button><button data-a="nav" data-to="settings">${t(2,"설정","Settings")}</button>
      <button data-a="nav" data-to="plus">${isPlus()?`★ ${t(2,"플러스 회원","Plus member")}`:`★ ${t(2,"플러스","Plus")} <span class="xs muted" style="margin-left:auto">${t(2,`월 $${PRICE.month}`,`$${PRICE.month}/mo`)}</span>`}</button>
      <button data-a="community">💬 ${t(2,"커뮤니티","Community")} <span class="xs muted" style="margin-left:auto">${plusTag()} · ${t(2,"곧 나와요","soon")}</span></button></div>
    <button class="link" data-a="closeSheet" style="margin-top:6px">${t(1,"닫기","Close")}</button></div></div>`,
  hello:()=>`<div class="sheet-bg" data-a="closeSheet"><div class="sheet" role="dialog" aria-label="Hello" data-stop data-hello>
    <h2 style="margin:6px 0 4px">${t(2,"안녕하세요! 단어 카드에 오신 걸 환영해요.","Hi! Welcome to your word cards.")}</h2>
    <p class="s muted" style="margin:0 0 10px">${t(2,"화면은 영어로 시작해요. 설정 → 언어에서 한국어를 더 쓸 수 있어요.","The screen is in English. You can use more Korean in Settings → Language.")}</p>
    <button class="btn pri" data-a="closeSheet" data-hello-ok>${t(1,"알겠어요","Got it")}</button>
    <button class="link" data-a="helloLang" style="margin-top:6px">${t(1,"설정할게요","Set language")}</button></div></div>`,
  addMenu:()=>`<div class="sheet-bg" data-a="closeSheet"><div class="sheet" role="dialog" aria-label="단어 넣기" data-stop>
    <div class="rows"><button data-a="addOne">${t(2,"한 단어 넣기","Add one word")}<span class="xs muted" style="margin-left:auto">${t(2,"혼자 찾은 단어","found it myself")}</span></button>
    <button data-a="addMany">${t(2,"여러 개 넣기","Add many")}<span class="xs muted" style="margin-left:auto">${t(2,"붙여넣기 · 파일","paste · file")}</span></button>
    <button data-a="ask">${t(2,"선생님께 부탁하기","Ask the teacher")}<span class="xs" style="margin-left:auto">${plusTag()}</span></button></div>
    <button class="link" data-a="closeSheet" style="margin-top:6px">${t(1,"닫기","Close")}</button></div></div>`,
  exAll:()=>{const n=NOTES[S.params.id]||NOTES[cur()?.id];const all=[...n.examples.map(e=>({h:hl(e),en:e.en,src:e.src||""})),...(n.dict_examples||[]).map(x=>({h:esc(x.ko),en:x.en||"",src:x.src||t(2,"사전","dictionary")}))];
    return`<div class="sheet-bg" data-a="closeSheet"><div class="sheet" role="dialog" aria-label="예문 전부" data-stop style="max-height:80%;overflow:auto">
    <div class="sheet-head"><b>${t(2,"예문","Examples")} ${all.length}</b><button class="link" data-a="closeSheet">${t(1,"닫기","Close")}</button></div>
    ${all.map(x=>`<div class="ex">${x.h}${x.en?`<div class="s muted">${esc(x.en)}</div>`:""}${x.src?`<div class="xs muted">${t(2,"출처","Source")}: ${esc(srcL(x.src))}</div>`:""}</div>`).join("")}</div></div>`},
  v2col:()=>`<div class="sheet-bg" data-a="closeSheet"><div class="sheet" role="dialog" aria-label="모아 보기" data-stop>
    <div class="sheet-head"><b>${t(2,"모아 보기","Collections")}</b><button class="link" data-a="closeSheet">${t(1,"닫기","Close")}</button></div>
    <div class="rows">${COLS.map(c=>`<button data-a="v2colSet" data-v="${c[0]}"><span class="grow">${t(1,c[1],c[2])}<br><span class="xs muted">${t(3,c[4],c[5])}</span></span><span class="s muted">${KCNT(c[0])}</span></button>`).join("")}</div></div></div>`,
  v4menu:()=>{const row=(k,ko,en,why,n)=>`<button data-a="v4set" data-v="${k}" aria-pressed="${S.vf.a===k}"><span class="grow">${t(1,ko,en)}${why?`<br><span class="xs muted">${why}</span>`:""}</span><span class="s muted">${n}</span>${S.vf.a===k?" ✓":""}</button>`;
    return`<div class="sheet-bg" data-a="closeSheet"><div class="sheet" role="dialog" aria-label="단어 고르기" data-stop style="max-height:85%;overflow:auto">
    <div class="sheet-head"><b>${t(2,"어떤 단어를 볼까요?","Which words?")}</b><button class="link" data-a="closeSheet">${t(1,"닫기","Close")}</button></div>
    <div class="rows">${row("","배운 단어 전부","All words","",allWords().filter(id=>S.stage[id]>0||S.mine.includes(id)).length)}</div>
    <div class="grp">${t(2,"얼마나 아는지","How well I know it")}</div><div class="rows">${KNOW.map(x=>row(x[0],x[1],x[2],t(3,x[4],x[5]),KCNT(x[0]))).join("")}</div>
    <div class="grp">${t(2,"모아 보기","Collections")}</div><div class="rows">${COLS.map(x=>row(x[0],x[1],x[2],t(3,x[4],x[5]),KCNT(x[0]))).join("")}</div></div></div>`},
  sort:()=>`<div class="sheet-bg" data-a="closeSheet"><div class="sheet" role="dialog" aria-label="정렬" data-stop>
    <div class="sheet-head"><b>${t(2,"정렬","Sort")}</b><button class="link" data-a="closeSheet">${t(1,"닫기","Close")}</button></div>
    <div class="rows">${SORTS.map(o=>`<button data-a="sortSet" data-v="${o[0]}" aria-pressed="${S.vf.sort===o[0]}"><span class="grow">${t(2,o[1],o[2])}</span>${S.vf.sort===o[0]?"✓":""}</button>`).join("")}</div></div></div>`,
  noteMenu:()=>{const id=S.params.id;return`<div class="sheet-bg" data-a="closeSheet"><div class="sheet" role="dialog" aria-label="단어 메뉴" data-stop>
    <div class="rows"><button data-a="pause" data-id="${id}">${S.paused[id]?t(2,"다시 복습하기","Review again"):t(2,"복습에서 빼기 (이미 잘 아는 단어)","Remove from reviews (I know it well)")}</button>
    <button data-a="memo" data-id="${id}">${t(1,"메모","Note")}</button><button data-a="write" data-id="${id}">${t(2,"이 단어로 문장 써보기","Write a sentence")}</button></div>
    <button class="link" data-a="closeSheet" style="margin-top:6px">${t(1,"닫기","Close")}</button></div></div>`},
  memo:()=>{const id=S.params.id;return`<div class="sheet-bg" data-a="memoCancel"><div class="sheet" role="dialog" aria-label="메모" data-stop>
    <div class="sheet-head"><button class="link" data-a="memoCancel">${t(1,"취소","Cancel")}</button><b>${t(2,"내 메모","My note")}</b><button class="link strong" data-a="memoSave" data-id="${id}" disabled>${t(1,"저장","Save")}</button></div>
    ${S.memoConfirm?`<div class="res warn" style="display:flex;gap:8px;align-items:center;justify-content:space-between">${t(2,"쓴 내용을 버릴까요?","Discard your changes?")}<span><button class="link" data-a="memoDiscard">${t(1,"버리기","Discard")}</button><button class="link strong" data-a="memoKeep">${t(1,"계속 쓰기","Keep writing")}</button></span></div>`:""}
    <textarea id="memo" aria-label="메모" placeholder="${t(2,"예: 수업에서 '이게'로 줄여 말함","e.g. In class we said '이게'")}">${esc(S.memoDraft??S.memo[id]??"")}</textarea></div></div>`},
};

/* ---------- actions ---------- */
function act(a,el){const d=el?el.dataset:{};const s=S.session;log("tap:"+a);if(a.slice(0,4)==="exam"&&examAct(a,d))return;if(a.slice(0,2)==="pc"&&pcAct(a,d))return;
  switch(a){
  case"codeOk":{const v=$("#code").value.trim();if(!v){toast(t(2,"코드를 넣어 주세요","Please enter your code"));return}S.code=v;S.me={...ROSTER_ME};go("diag",{i:0},false);break}
  case"dk":{const i=(S.params.i||0)+1;if(i>=12){S.diagDone=true;go("notice",{},false)}else go("diag",{i},false);break}
  case"diagSkip":go("notice",{},false);break;
  case"mePick":S.me[d.k]=S.me[d.k]===d.v?"":d.v;meNext();break;
  case"meSkip":{if(S.params.from)back();else go("diag",{i:0},false);break}
  case"notiYes":case"notiNo":S.settings.notiOn=a==="notiYes";log("firstRunDone");home();break;
  case"menu":S.sheet="menu";render();break;
  case"addMenu":S.sheet="addMenu";render();break;
  case"noteMenu":S.sheet="noteMenu";render();break;
  case"litToggle":{S.settings.litOpen=S.settings.litOpen===false;const y=$("#screen").scrollTop;render();$("#screen").scrollTop=y;break}
  case"litSeg":{el.classList.toggle("on");break}
  case"exPrev":case"exNext":{const tr=el.closest("[data-exs]").querySelector(".track");tr.scrollBy({left:(a==="exNext"?1:-1)*(tr.children[0].offsetWidth+8),behavior:"smooth"});break}
  case"exAll":S.sheet="exAll";render();break;
  case"chip":{const f=S.vf;if(f.a===d.v){f.a=f.b;f.b="";}else if(f.b===d.v)f.b="";else if(!f.a)f.a=d.v;else f.b=d.v;render();break}
  case"v2tab":{const col=COLS.some(x=>x[0]===S.vf.a)?S.vf.a:S.vf.b;S.vf.a=d.v||(col||"");S.vf.b=d.v&&col?col:"";if(!d.v&&col){S.vf.a=col;S.vf.b=""}render();break}
  case"v2col":{const kn=KNOW.some(x=>x[0]===S.vf.a)?S.vf.a:"";const col=COLS.some(x=>x[0]===S.vf.a)?S.vf.a:S.vf.b;if(col){S.vf.a=kn;S.vf.b="";render()}else{S.sheet="v2col";render()}break}
  case"v2colSet":{const kn=KNOW.some(x=>x[0]===S.vf.a)?S.vf.a:"";if(kn){S.vf.b=d.v}else{S.vf.a=d.v;S.vf.b=""}S.sheet=null;render();break}
  case"v3open":S.vf.a=d.v;S.vf.b="";render();$("#screen").scrollTop=0;break;
  case"v3back":S.vf.a="";S.vf.b="";render();break;
  case"v4menu":S.sheet="v4menu";render();break;
  case"v4set":S.vf.a=d.v;S.vf.b="";S.sheet=null;render();break;
  case"spot":S.sceneOpen=S.sceneOpen===d.id?null:d.id;{const y=$("#screen").scrollTop;render();$("#screen").scrollTop=y}break;
  case"sceneQuizStart":{const sc=SCENES[d.set];const ids=sc.spots.map(x=>x.id).filter(id=>S.stage[id]>=1).sort(()=>Math.random()-.5);S.sceneQuiz={set:d.set,order:ids,i:0,picked:null,ok:null,show:null,wrong:[]};S.sceneOpen=null;go("sceneQuiz",{set:d.set});break}
  case"scenePick":{const q=S.sceneQuiz;if(q.picked)break;const want=q.order[q.i];q.picked=d.id;q.ok=d.id===want;q.show=want;if(!q.ok)q.wrong.push(want);log(`scene:${want}:${q.ok?"good":"again"}`);if(q.ok)markStudy();render();break}
  case"sceneNext":{const q=S.sceneQuiz;q.i++;q.picked=q.ok=q.show=null;if(q.i>=q.order.length&&q.wrong.length){q.order.push(...q.wrong);q.wrong=[]}
    if(q.i>=q.order.length){const set=q.set;S.sceneQuiz=null;back();toast(t(2,"그림 퀴즈 끝! 오늘 공부한 걸로 기록했어요","Picture quiz done · counted for today"))}else render();break}
  case"sceneQuit":S.sceneQuiz=null;back();break;
  case"chipClear":S.vf.a="";S.vf.b="";render();break;
  case"sortSheet":S.sheet="sort";render();break;
  case"sortSet":S.vf.sort=d.v;S.sheet=null;render();break;
  case"closeSheet":S.sheet=null;render();break;
  case"nav":S.history=[{screen:"home",params:{}}];go(d.to,{},false);break;
  case"open":if(d.to==="aboutSet")go("about",{step:0,from:S.screen});else go(d.to);break;
  case"plus":go("plus");break;
  case"plusJoin":S.plan="month";render();toast(t(2,"플러스 회원이 됐어요 (프로토타입)","You're Plus now (prototype)"));break;
  case"toLifetime":S.plan="life";render();toast(t(2,"평생 회원이 됐어요 (프로토타입)","You're a lifetime member (prototype)"));break;
  case"manageSub":toast(t(2,"결제 관리는 4단계에서 연결돼요","Billing management comes in stage 4"));break;
  case"community":toast(t(2,"커뮤니티는 곧 나와요","Community is coming soon"));break;
  case"inbox":go("inbox");break;
  case"openMsg":{const m=S.inbox.find(x=>x.id==d.id);m.isNew=false;log("openMsg:"+m.id);m.go.to==="set"?go("set",{set:m.go.set}):go("note",{id:m.go.id});break}
  case"helloLang":S.sheet=null;go("langSet",{});break;
  case"randomTest":{if(rndPool()<RND_MIN){toast(t(2,"공부한 단어가 5개 이상 있어야 해요","Study at least 5 words first"),2200);break}startSession("random",{ids:rndPick()});break}
  case"startToday":S.newSetSeen=true;startSession("today");break;
  case"hgTab":go("hg",{tab:d.tab},false);break;
  case"hgSound":playSound("h",d.h);break;
  case"hgB":{const b=S.hgb||(S.hgb={c:"ㄱ",v:"ㅏ"});b[d.k]=d.ch;render();playSound("h",hx(hgSyl(b.c,b.v)));break}
  case"hgQuiz":S.hgq={tab:d.tab,qs:hgMake(d.tab),i:0,ok:0,pick:null};go("hgq",{tab:d.tab});break;
  case"hgPick":{const q=S.hgq;if(q.pick!==null)break;q.pick=+d.i;if(q.qs[q.i].opts[q.pick]===q.qs[q.i].ans)q.ok++;markStudy();render();break}
  case"hgNext":S.hgq.i++;S.hgq.pick=null;render();break;
  case"hgAgain":S.hgq={tab:S.hgq.tab,qs:hgMake(S.hgq.tab),i:0,ok:0,pick:null};render();break;
  case"sound":d.p!==undefined?playSound("p",d.p):d.y!==undefined?playSound("y",d.y):d.e!==undefined?playSound("e",d.e):playSound("w",d.w);break;
  case"why":S.why=S.why===d.id?null:d.id;log("why:"+d.id);{const y=$("#screen").scrollTop;render();$("#screen").scrollTop=y}break;
  case"whyPlay":runWhy();break;
  case"video":log("video:youtube");break;
  case"reveal":go("a",{},false);break;
  case"check":{const c=cur(),n=NOTES[c.id];s.input=($("#inp")||{}).value||"";if(!s.input.trim()){toast(t(3,"답을 써 주세요. 모르면 '모르겠어요'","Type an answer, or tap 'I don't know'"));return}
    s.graded=grade(s.input,c.dir==="cloze"?exC(n).cloze:ans(n));submit(s.graded.r==="bad"?"bad":s.hint?"hard":s.graded.r);go("a",{},false);break}
  case"dunno":s.input="";s.graded={r:"bad",dunno:true};submit("bad");go("a",{},false);break;
  case"hint":s.hint=true;render();break;
  case"self":submit(d.v);nextCard();break;
  case"next":nextCard();break;
  case"sepNext":nextCard();break;
  case"meetNext":submit("seen");nextCard();break;
  case"meetKnown":submit("known");toast(t(3,"알겠어요. 몇 주 뒤에 한 번만 확인할게요","Got it. We'll check it once in a few weeks"),2200);nextCard();break;
  case"undo":{const u=s.undo;s.i=u.i;s.queue=u.queue.slice(0,u.len);s.results.length=u.res;const id=cur().id;S.stage[id]=u.stage;S.pass[id]=u.pass;S.assumed[id]=u.assumed;if(u.fs)S.fs[id]=u.fs;else delete S.fs[id];S.weekWords.length=u.ww;s.undo=null;s.input="";s.hint=false;s.graded=null;go("q",{},false);break}
  case"allSteps":S.allSteps=!S.allSteps;render();break;
  case"stop":{const n=doneCount(s);S.session=null;if(s.kind==="today"){home()}else{S.history=s.ret.history;go(s.ret.screen,s.ret.params,false)}toast(n?t(2,`단어 ${n}개까지 저장했어요`,`Saved ${n} words`):t(2,"다음에 이어서 해요","Continue next time"));break}
  case"detail":go("note",{id:d.id,fromSession:!!S.session});break;
  case"back":back();break;
  case"home":home();break;
  case"showMeaning":S.params.shown=true;render();break;
  case"noteSelf":{const id=S.params.id;S.params.graded=d.v;S.widgetToday[id]=d.v;markStudy();if(d.v==="bad")S.pass[id]=0;log(`result:${id}:widget:${d.v}`);render();break}
  case"widgetMore":S.params.more=true;render();break;
  case"widgetClose":home();break;
  case"widgetStart":startSession("today");break;
  case"noteReview":startSession("note",{id:d.id});break;
  case"listStudy":startSession("list",{ids:d.ids.split(",")});break;
  case"openSet":go("set",{set:d.set});break;
  case"rOpen":{const id=d.set;if(!S.rb[id]&&anySet(id).word_ids.some(w=>!S.paused[w]))rStart(id);S.rb[id]&&(S.rb[id].view="intro");go("rb",{set:id});break}
  case"rGo":{const rb=S.rb[d.set];rb.view="card";rb.shown=false;render();break}
  case"rShow":S.rb[d.set].shown=true;render();break;
  case"rKnow":case"rMiss":{const rb=S.rb[d.set];if(a==="rMiss")rb.missed.push(rb.queue[rb.idx]);log(`round:${rb.queue[rb.idx]}:${a==="rMiss"?"miss":"know"}`);rb.idx++;rb.shown=false;if(rb.idx>=rb.queue.length){rb.pass++;rb.view="pass"}render();break}
  case"rNext":{const rb=S.rb[d.set];rb.queue=shuffle(rb.missed);rb.missed=[];rb.idx=0;rb.shown=false;rb.view="card";render();break}
  case"rFinish":{const rb=S.rb[d.set];S.rounds[d.set]=rb.n;S.rleft[d.set]=rb.missed.length;S.rlast={set:d.set,name:setNm(anySet(d.set)),n:rb.n,passes:rb.pass,left:rb.missed.length};delete S.rb[d.set];log(`round:done:${d.set}:${rb.n}`);go("rdone",{},false);break}
  case"rAgain":{rStart(d.set);go("rb",{set:d.set},false);break}
  case"rStop":{S.rb[d.set].view="intro";S.history=S.history.filter(h=>h.screen!=="rb"&&h.screen!=="rdone");back();toast(t(2,"여기까지 저장했어요 · 이어서 할 수 있어요","Saved · you can continue later"));break}
  case"rExit":S.history=S.history.filter(h=>h.screen!=="rb"&&h.screen!=="rdone");back();break;
  case"rgoal":S.settings.roundGoal=+d.v;log("setting:roundGoal="+d.v);render();break;
  case"setStudy":startSession("set",{set:d.set});break;
  case"vview":S.vocabView=d.v;render();break;
  case"lessToggle":{S.lessOpen=S.lessOpen===false;{const y=$("#screen").scrollTop;render();$("#screen").scrollTop=y}break}
  case"moreToggle":{S.moreOpen=!S.moreOpen;{const y=$("#screen").scrollTop;render();$("#screen").scrollTop=y}break}
  case"chToggle":{const o=S.chOpen||(S.chOpen={}),no=+d.ch,was=no in o?o[no]:no===chNo(curPathSet().id);o[no]=!was;{const y=$("#screen").scrollTop;render();$("#screen").scrollTop=y}break}
  case"famToggle":{const f=d.fam,o=S.famOpen||(S.famOpen={}),was=f in o?o[f]:(S.allSteps||S.test.all||f===fam0());o[f]=!was;{const y=$("#screen").scrollTop;render();$("#screen").scrollTop=y}break}
  case"weekAll":S.weekAll=!S.weekAll;render();break;
  case"pathToggle":S.pathOpen=!S.pathOpen;render();break;
  case"langQuick":S.settings.lang=S.settings.lang==="en"?"ko":"en";S.settings.langChosen=1;{const y=$("#screen").scrollTop;render();$("#screen").scrollTop=y}break;
  case"lang":S.settings.lang=d.v;S.settings.langChosen=1;log("setting:lang="+d.v);{const y=$("#screen").scrollTop;render();$("#screen").scrollTop=y}break;
  case"star":if(!S.sheet){const y=$("#screen").scrollTop;S.starred[d.id]=!S.starred[d.id];render();$("#screen").scrollTop=y;toast(S.starred[d.id]?t(2,"별표했어요 · 단어장 ⭐ 별표에 모여요","Starred · find it under ⭐ in Words"):t(2,"별표를 뺐어요","Unstarred"));break}
    S.starred[d.id]=!S.starred[d.id];S.sheet=null;render();toast(S.starred[d.id]?t(2,"별표했어요 · 단어장에서 모아 볼 수 있어요","Starred · see them in Words"):t(2,"별표를 뺐어요","Unstarred"));break;
  case"pause":S.paused[d.id]=!S.paused[d.id];S.sheet=null;render();toast(S.paused[d.id]?t(2,"복습에서 뺐어요 · 단어장 '뺀 단어'에 있어요","Removed from reviews · see 'Removed' in Words"):t(2,"다시 복습에 나와요","Back in reviews"));break;
  case"memo":S.sheet="memo";render();$("#memo").focus();break;
  case"memoSave":S.memo[d.id]=$("#memo").value;S.memoDraft=null;S.memoConfirm=false;S.sheet=null;render();toast(t(2,"메모를 저장했어요","Note saved"));break;
  case"memoCancel":{const id=S.params.id,v=$("#memo")?$("#memo").value:"";if(v!==(S.memo[id]||"")&&!S.memoConfirm){S.memoDraft=v;S.memoConfirm=true;render();break}S.memoDraft=null;S.memoConfirm=false;S.sheet=null;render();break}
  case"memoDiscard":S.memoDraft=null;S.memoConfirm=false;S.sheet=null;render();break;
  case"memoKeep":S.memoConfirm=false;render();$("#memo").focus();break;
  case"write":go("write",{id:d.id});break;
  case"writeSubmit":{const v=$("#wr").value.trim();if(!v){toast(t(2,"문장을 써 주세요","Write a sentence first"));return}S.writing[d.id]={text:v};render();break}
  case"addOne":go("addOne",{ko:d.ko||""});break;
  case"addOneSave":{const ko=$("#a1").value.trim();if(!/[가-힣]/.test(ko)){toast(t(2,"한국어 단어를 넣어 주세요","Enter a Korean word"));return}
    S.params={ko,en:$("#a2").value.trim(),ex:$("#a3").value.trim()};
    similarDb(ko,S.params.en).then(sim=>{S.params.sim=sim;if(!sim.length){act("addSuggest");return}render();$("#screen").scrollTop=1e5});break}
  case"addSim":{const m=S.params.sim[+d.i];addDbWord(m).then(r=>{back();toast(r==="ok"?t(2,`'${m.ko}' 넣었어요 · 내일부터 공부에 나와요`,`Added '${m.ko}' · it starts tomorrow`):r==="dup"?t(2,"이미 내 단어장에 있어요","Already in your list"):t(2,"지금은 못 넣었어요. 다시 해 주세요","Could not add it. Try again"),2200)});break}
  case"addSuggest":{const p=S.params;suggestWord(p.ko,p.en,p.ex);S.params={ko:"",en:"",ex:""};render();toast(t(2,`'${p.ko}' 보냈어요 · 선생님이 확인 중이에요`,`Sent '${p.ko}' · your teacher is checking`),2400);break}
  case"addMany":go("addMany",{});break;
  case"addManyCheck":{const v=$("#am").value;S.params.txt=v;S.params.rows=parseList(v);if(!S.params.rows.length){toast(t(2,"단어를 붙여 넣어 주세요","Paste some words first"));return}render();break}
  case"addManySave":{const good=S.params.rows.filter(okRow);let nd=0,ns=0;
    (async()=>{const kx=await loadKidx();for(const r of good){const q=r.ko.replace(/\s/g,"");const k=Object.keys(kx).find(x=>x.replace(/\s/g,"")===q);
      if(k){const [sid,nid]=kx[k].split("|");if(await addDbWord({ko:k,nid,sid})==="ok"){nd++;continue}if(allWords().includes(nid))continue}
      suggestWord(r.ko,r.en,"");ns++}
      back();toast(t(2,`카드 ${nd}개 넣었어요 · ${ns}개는 선생님이 확인 중이에요`,`Added ${nd} cards · ${ns} sent for your teacher to check`),2600);log("addedMany:"+nd+"/"+ns)})();break}
  case"aiHelp":S.params.ai=true;S.params.txt=$("#am").value;render();break;
  case"copyPrompt":{const v=$("#prompt").textContent;navigator.clipboard?.writeText(v).then(()=>toast(t(1,"복사했어요","Copied")),()=>toast(t(2,"길게 눌러 복사해 주세요","Press and hold to copy")));break}
  case"ask":go("ask",{});break;
  case"askSend":{S.params.sent=true;S.requests.push({at:Date.now()});S.inbox.unshift({id:100+S.requests.length,isNew:false,from:"나",text:"단어 넣기 부탁을 보냈어요 · 처리 중",date:"오늘",go:{to:"set",set:"MINE"}});render();break}
  case"tstyle":S.settings.flashOnly=d.v==="true";log("setting:flashOnly="+S.settings.flashOnly);render();break;
  case"pushAsk":if(pushState()==="default"){Notification.requestPermission().then(r=>{log("push:"+r);render()})}else if(pushState()==="denied"){toast(t(3,"브라우저 설정에서 알림을 허용해 주세요","Allow notifications in your browser settings"),2600);log("push:blocked-note")}break;
  case"dgoal":S.settings.dailyGoal=+d.v;log("setting:dailyGoal="+d.v);render();break;
  case"npd":S.settings.newPerDay=+d.v;log("setting:newPerDay="+d.v);render();break;
  case"backup":toast(t(2,"3단계에서 동작해요","Works from stage 3"));break;
  case"logout":reset();break;
  }
}
function reset(){Object.assign(S,{screen:"start",params:{},history:[],code:"",session:null,todayDone:false,sheet:null,widgetToday:{}});render()}
document.addEventListener("click",e=>{const tg=e.target.closest("[data-a]");if(!tg||!$("#phone").contains(tg))return;
  if(tg.dataset.a==="closeSheet"&&e.target.closest("[data-stop]")&&!e.target.closest("button"))return;act(tg.dataset.a,tg)});
$("#simNoti").onclick=()=>{if(!S.code)return toast("먼저 코드를 넣어 주세요");S.session=null;log("enter:noti");home()};
$("#simWidget").onclick=()=>{if(!S.code)return toast("먼저 코드를 넣어 주세요");S.session=null;S.history=[];const id=plan().due[0]||SETS[0].word_ids[0];log("enter:widget");go("note",{id,hide:true,from:"widget"},false)};
$("#simPlan").onclick=()=>{const order=["free","month","year","life","class"];S.plan=order[(order.indexOf(S.plan)+1)%order.length];render();toast(isPlus()?`플러스(${PLAN_NAME[S.plan][0]}) 화면으로 바꿨어요`:"무료 회원 화면으로 바꿨어요")};
$("#simReset").onclick=reset;
$("#simPublic").onclick=()=>{reset();S.code="google:demo";S.me={country:"",job:"",who:""};log("enter:google");go("about",{step:0},false)};
/* ---------- 테스트 모드 (선생님 전용): 가상 학생의 진도·내 단어·언어를 골라 그 학생 화면으로 본다 ---------- */
(function testMode(){
  const steps=[...new Set(SETS.map(s=>s.step_name))];
  const opt=(v,l)=>`<option value="${v}">${esc(l)}</option>`;
  $("#tmStep").innerHTML=opt("demo","기본 데모 (씨앗 1 · 2주째)")+opt("0","첫날 (아무것도 안 배움)")+steps.map(st=>{const i=SETS.findIndex(s=>s.step_name===st);return opt(i,st+" 시작")}).join("");
  const nm=id=>(NOTES[id]||{}).ko||id;
  $("#tmCountry").innerHTML=opt("","(안 고름)")+FR.countries.map(id=>opt(id,nm(id))).join("");
  $("#tmJob").innerHTML=opt("","(안 고름)")+FR.jobs.map(id=>opt(id,nm(id))).join("");
  $("#tmWho").innerHTML=opt("","(안 고름)")+FR.who.map(w=>opt(w.key,w.label_ko)).join("");
  $("#tmLang").innerHTML=LANGS.map(l=>opt(l[0],l[1])).join("");
  $("#tmLang").value=S.settings.lang;
  const pat=[2,3,2,4,2,3,2,2,4,3],DEMO={stage:{...S.stage},pass:{...S.pass},ww:[...S.weekWords]};
  window.applyTest=(o)=>{
    const st=o.step;
    if(st==="demo"){S.stage={...DEMO.stage};S.pass={...DEMO.pass};S.assumed={};S.weekWords=[...DEMO.ww]}
    else{S.stage={};S.pass={};S.assumed={};S.weekWords=[];
      const k=+st;
      SETS.forEach((s,i)=>s.word_ids.forEach((id,j)=>{if(S.stage[id]===undefined)S.stage[id]=i<k?pat[(i+j)%pat.length]:i===k?(j<Math.ceil(s.word_ids.length/2)?(j%2?1:2):0):0}));   /* T167z: 두 세트에 같이 든 낱말은 앞 세트 값(뒤 세트가 0으로 덮어 '앞 단계 다 외움'이 깨졌음) */
      [...LESSONS,...EXPANSIONS].forEach(l=>l.word_ids.forEach(id=>{if(S.stage[id]===undefined)S.stage[id]=0}));
      Object.keys(S.stage).forEach(id=>S.pass[id]=S.stage[id]>=2?2:S.stage[id]===1?1:0);
      if(k>0)S.weekWords=SETS[k-1].word_ids.filter(id=>S.stage[id]===2).slice(0,5);}
    S.me={country:o.country||"",job:o.job||"",who:o.who||""};
    o.me&&o.me.forEach(id=>{if(S.stage[id]===undefined)S.stage[id]=0});
    meIds().forEach(id=>{if(S.stage[id]===undefined)S.stage[id]=0});
    S.settings.lang=o.lang||S.settings.lang;
    S.test={on:true,all:!!o.all,label:(st==="demo"?"기본 데모":+st===0?"첫날":SETS[+st].step_name+" 시작")+(o.all?" · 모든 단어":"")};
    S.allSteps=!!o.all;
    Object.assign(S,{code:"test:가상 학생",diagDone:true,vf:{a:"",b:"",sort:"recent"},vocabView:"sets",session:null,todayDone:false,studiedToday:false,sheet:null,widgetToday:{},history:[]});
    log("enter:test:"+S.test.label);$("#tmState").textContent="("+S.test.label+")";home();
  };
  $("#tmGo").onclick=()=>applyTest({step:$("#tmStep").value,country:$("#tmCountry").value,job:$("#tmJob").value,who:$("#tmWho").value,lang:$("#tmLang").value,all:$("#tmAll").checked});
  $("#tmOff").onclick=()=>{S.test={on:false,all:false,label:""};S.allSteps=false;$("#tmState").textContent="(꺼짐)";render()};
})();
/* ---------- T109b 시작: 분할판이면 필요한 세트 단어를 받은 뒤 첫 화면. 통짜판은 바로 ---------- */
const AGAIN={};
const DEF=[];   // T140i/j: 나중에 채울 수업 단어 카드 {n,w,ko,ex}
let BGP=Promise.resolve();   // 후순위 채우기가 끝나면 풀리는 약속(go 가 임시 카드 화면을 잡아 둘 때 씀)
const DBN=32;   // T140j: 중앙 DB 색인 조각 수(scripts/split_proto.py 와 같은 해시)
const dbHash=k=>{let h=0;for(let i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))>>>0;return h%DBN};
const DBI={},DBP={},DBK=new Set();   // DBI: 받아 둔 DB 행(ko -> [영어 뜻, 품사, 예문 ko, 예문 en]), DBP: 조각별 받기 약속, DBK: DB 단어 목록
const loadDb=async kos=>{const C=DATA.chunks;if(!C)return;
  await Promise.all([...new Set(kos.filter(k=>k&&!k.startsWith("-")&&!(k in DBI)).map(dbHash))].map(h=>DBP[h]||(DBP[h]=(async()=>{
    for(let t=0;t<3;t++){try{Object.assign(DBI,await (await fetch(CU(C,"_db"+h+".json"))).json());return}catch(e){await new Promise(r=>setTimeout(r,400))}}})())))};
const bgFill=async()=>{
  const gen=window.__FILLGEN=(window.__FILLGEN||0)+1;
  if(!DEF.length||!DATA.chunks||!window.FILLER)return;const C=DATA.chunks,bySet={};
  const left=DEF.filter(d=>d.n.pending);
  left.forEach(d=>{const sid=FILLER.sidOf(d.ko);if(sid)(bySet[sid]=bySet[sid]||[]).push(d)});
  const q=Object.keys(bySet);
  await Promise.all([loadDb(left.map(d=>d.ko)),...Array.from({length:6},async()=>{while(q.length){const sid=q.shift();
    for(let t=0;t<3&&!bySet[sid].every(d=>NOTES[FILLER.nidOf(d.ko)]);t++){try{(await (await fetch(CU(C,sid+".json"))).json()).forEach(n=>{addN(n)})}catch(e){await new Promise(r=>setTimeout(r,500))}}}})]);
  if(gen!==window.__FILLGEN)return;
  for(const d of left){if(gen!==window.__FILLGEN)return;const f=await FILLER.full(d.w,d.ko,d.ex,d.n.id);if(!f||gen!==window.__FILLGEN)continue;
    Object.keys(d.n).forEach(k=>delete d.n[k]);Object.assign(d.n,f)}
  if(gen!==window.__FILLGEN)return;
  if(window.settleClass)window.settleClass();else if(!S.session&&(S.screen==="home"||S.screen==="vocab"))render();
};
/* 임시 카드(pending)가 있는 화면(공부·카드 상세)은 채워질 때까지 '불러오는 중'을 보이고 기다린다 */
const holdPending=(screen,params,push)=>{
  const ids=screen==="note"?[params.id]:(S.session?S.session.queue.map(c=>c.id):[]);
  if(!ids.some(id=>NOTES[id]&&NOTES[id].pending))return false;
  const ses=S.session;toast(t(2,"카드 내용을 불러오는 중이에요","Loading card details"),30000);
  const p=window.enrichClass?window.enrichClass():bgFill();
  p.then(()=>{if(screen==="q"&&S.session!==ses)return;hideToast();go(screen,params,push)});return true};
/* T150h: 테스트용 링크·테스트 모드는 ?dev=1 일 때만 보인다(학생·일반 화면 0) */
if(/[?&]dev=1(&|$)/.test(location.search)&&!STU){document.getElementById("simRow").hidden=false;document.getElementById("tmode").hidden=false}
var EXPLATER=[];
/* T150i: 첫 화면 뒤에 확장 세트 파일을 6개씩 받아 EXPANSIONS 를 되돌려 놓는다 */
const expList=async()=>{const C=DATA.chunks;for(let t=0;t<3;t++){try{const r=await fetch(CU(C,"_exp.json"));if(!r.ok)throw 0;return await r.json()}catch(e){await new Promise(r=>setTimeout(r,500))}}return[]};
const stage0=L=>L.forEach(l=>l.word_ids.forEach(id=>{if(S.stage[id]===undefined){S.stage[id]=0;S.pass[id]=0}}));
/* T090e: 가벼운 핵심 노트를 전체로 채운다(첫 화면 뒤). 실패하면 노트를 열 때 다시 */
const loadCore=async()=>{const C=DATA.chunks;if(!C||!C.core||window.COREDONE||!Object.values(NOTES).some(o=>o._slim))return;
  for(let t=0;t<3;t++){try{const r=await fetch(CU(C,"_core.json"));if(!r.ok)throw 0;(await r.json()).forEach(addN);window.COREDONE=true;if(!S.session&&S.screen==="note")render();return}catch(e){await new Promise(r=>setTimeout(r,800))}}};
/* T090e: 전체 세트 순서표(내 공부 화면)는 학생 링크에서 첫 화면 뒤에 받는다 */
const loadAll=async()=>{if(DATA.allSets||!window.__ALLP)return;const a=await window.__ALLP;if(Array.isArray(a)){DATA.allSets=a;if(!S.session&&S.screen==="progress")render()}};
/* 12/07 속도: 묶음 파일(split_proto.py 가 만든 d/<pre>0.json …)을 함께 받는다. 파일마다 세 번까지, 막대·숫자는 받은 묶음 수로 */
const bundles=async(pre,k,put,msg)=>{let done=0;await Promise.all(Array.from({length:k},async(_,i)=>{
  for(let t=0;t<3;t++){try{const u=CU(DATA.chunks,pre+i+".json"),own=!(navigator.serviceWorker&&navigator.serviceWorker.controller),r=await fetch(u);if(!r.ok)throw new Error("HTTP "+r.status);
    /* 첫 방문은 서비스 워커가 아직 이 화면을 맡지 않아 sw.js 가 저장하지 못한다 → 화면이 직접 같은 저장소(kwd-d-v1)에 넣는다(sw.js 처럼 같은 파일의 옛 v 는 지움) */
    if(own&&window.caches&&/^https?:/.test(location.protocol)){const cp=r.clone(),a=new URL(u,location.href);
      caches.open("kwd-d-v1").then(async c=>{const old=(await c.keys()).filter(k=>new URL(k.url).pathname===a.pathname);await Promise.all(old.map(k=>c.delete(k)));await c.put(a.href,cp)}).catch(()=>{})}
    (await r.json()).forEach(put);break}catch(e){if(t===2)throw e;await new Promise(z=>setTimeout(z,500))}}
  done++;if(msg){const pc=Math.round(100*done/k),bar=document.getElementById("ldB");if(bar)bar.style.width=Math.max(3,pc)+"%";msg.textContent=pc+"%"}}))};
const loadExp=async()=>{if(!DATA.chunks)return;loadCore();loadAll();if("serviceWorker" in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.ready.then(r=>{if(!r.active)return;var a=document.querySelector('script[src*="app.js"]');r.active.postMessage(a&&a.src?{t:"cachePage",app:a.src}:"cachePage")}).catch(()=>{});   /* T090e: 두 번째 방문부터 화면·앱 스크립트를 기기에서 */
  if(window.__BKP)await window.__BKP;
  if(DATA.chunks.exp&&STU){const r=applyExp(await expList());EXPLATER=EXPANSIONS.splice(0);stage0(EXPLATER)}   // T089: 확장 목록은 첫 화면 뒤에 받는다(학생 링크). 미리보기는 BOOT 에서 먼저
  const L=EXPLATER;if(!L.length)return;const C=DATA.chunks,q=L.slice(),seen=new Set();
  if(!STU&&C.bx)await bundles("_bx",C.bx,addN);else
  await Promise.all(Array.from({length:6},async()=>{while(q.length){const s=q.shift();if(seen.has(s.id))continue;seen.add(s.id);
    for(let t=0;t<3;t++){try{const r=await fetch(CU(C,s.id+".json"));if(!r.ok)throw 0;(await r.json()).forEach(n=>{addN(n)});break}catch(e){await new Promise(r=>setTimeout(r,500))}}}}));
  EXPLATER=[];EXPANSIONS.push(...L);window.EXPDONE=true;
  if(KEEP.length){const got=new Set(L.flatMap(l=>l.word_ids));KEEP.splice(0,KEEP.length,...KEEP.filter(id=>!got.has(id)))}   // 확장 세트로 들어온 카드는 두 번 세지 않는다
  if(!S.session&&(S.screen==="home"||S.screen==="vocab"))render()};
/* 새 커리큘럼(1224): 링크의 세트가 바뀌어 지금 세트에 없는, 이미 배운 카드의 뜻과 예문을 받아 KEEP 에 넣는다. 못 받으면 다음에 다시(기록은 그대로) */
const crsKeep=async()=>{if(!CRS||!STU)return;
  const have=new Set([...allWords(),...EXPLATER.flatMap(l=>l.word_ids)]),ids=Object.keys(S.stage).filter(id=>S.stage[id]>0&&CARD_ID.test(id)&&!have.has(id));if(!ids.length)return;
  const miss=ids.filter(id=>!NOTES[id]||NOTES[id]._slim),C=DATA.chunks;
  if(miss.length&&C){try{const w=await (await fetch(CU(C,"_nid.json"))).json(),files=[...new Set(miss.map(id=>(w[id]||"").split("|")[0]).filter(Boolean))];ids.forEach(id=>{if(!CRS_LATER.has(id))(w[id]||"").split("|").forEach(x=>{if(x)KEEP_SETS[x]=(KEEP_SETS[x]||0)+1})});
    await Promise.all(Array.from({length:6},async()=>{while(files.length){const f=files.shift();try{const r=await fetch(CU(C,f+".json"));if(r.ok)(await r.json()).forEach(addN)}catch(e){}}}))}catch(e){}}
  const now=new Set(allWords());KEEP.push(...ids.filter(id=>NOTES[id]&&!NOTES[id]._slim&&!now.has(id)));
  if(KEEP.length){try{fsMigrate()}catch(e){}if(!S.session&&(S.screen==="home"||S.screen==="vocab"||S.screen==="progress"))render()}};
const BOOT=(async()=>{
  const C=DATA.chunks;
  /* T150i: 서버 설정·색인은 세트 받기와 동시에 시작(옛: 세트를 다 받은 뒤 시작) */
  const MQ=STU?new URLSearchParams(location.search).get("m"):null,MOK=!!(MQ&&/^[a-z0-9]{8,40}$/.test(MQ));
  const pj=u=>C?fetch(CU(C,u)).then(r=>r.json()).catch(()=>({})):Promise.resolve(null);
  const PF0=MOK&&window.PREF?window.PREF:null;   // 12/17: 첫 스크립트는 더 이상 색인을 미리 받지 않는다
  const PRE=MOK?{}:null;
  const idx=k=>{if(!C)return Promise.resolve(null);if(PF0&&PF0[k])return PF0[k];const name=k==="ko"?"_ko.json":k==="dk"?"_dbkeys.json":"_dis.json";if(!PRE[k])PRE[k]=pj(name);return PRE[k]};
  const CFGP=MOK?(PF0&&PF0.cfg?PF0.cfg:fetch("https://g4jy.github.io/kwd-homework/config.js").then(r=>r.text())):null;if(CFGP&&CFGP.catch)CFGP.catch(()=>{});
  const SRVP=api=>fetch(api,{method:"POST",redirect:"follow",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"student.words",m:MQ})});
  if(DATA.chunks&&"serviceWorker" in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register("sw.js").catch(()=>{});   // T140j: 두 번째부터 d/ 파일을 기기에서
  if(C){
    /* T150i: 학생 링크는 기본 세트만 받고 첫 화면을 그린다. 확장 세트는 첫 화면 뒤에 이어 받는다(그동안 EXPANSIONS 는 비워 둠). 서버(student.words)·색인도 세트와 동시에 시작 */
    /* 12/17 속도: 미리보기 루트는 세트 목록만으로 첫 화면을 그리고, 묶음(_bk·확장)은 뒤에서 받는다 */
    if(!STU&&C.bk){
      EXPLATER=[];
      window.__BKP=(async()=>{
        try{
          if(C.exp){DATA.expansions=await expList();applyExp(DATA.expansions);stage0(EXPANSIONS)}
          EXPLATER=C.bx?EXPANSIONS.splice(0):[];
          await bundles("_bk",C.bk,n=>{NOTES[n.id]=n},null);
          window.__BKREADY=1;
          try{const nm=id=>(NOTES[id]||{}).ko||id,opt=(v,l)=>'<option value="'+v+'">'+esc(l)+'</option>';
            const tc=document.getElementById("tmCountry"),tj=document.getElementById("tmJob");
            if(tc&&FR&&FR.countries){const v=tc.value;tc.innerHTML=opt("","(안 고름)")+FR.countries.map(id=>opt(id,nm(id))).join("");if(v)tc.value=v}
            if(tj&&FR&&FR.jobs){const v=tj.value;tj.innerHTML=opt("","(안 고름)")+FR.jobs.map(id=>opt(id,nm(id))).join("");if(v)tj.value=v}
          }catch(e2){}
          if(!S.session&&(S.screen==="home"||S.screen==="vocab"))render();
        }catch(e){window.__BKREADY=1}
      })();
    }else{
      if(!STU&&C.exp){DATA.expansions=await expList();applyExp(DATA.expansions);stage0(EXPANSIONS)}
      EXPLATER=STU||C.bx?EXPANSIONS.splice(0):[];
    }
    const need=STU?[...SETS]:C.bk?[]:[...DATA.sets,...(DATA.expansions||[])];
    const seen=new Set();let done=0;const msg=document.querySelector("#v2load .muted");
    const one=async s=>{if(seen.has(s.id))return;seen.add(s.id);
      const r=await((window.__SETP||{})[s.id]||Promise.reject()).catch(()=>fetch(CU(C,s.id+".json")));if(!r.ok)throw new Error("HTTP "+r.status);   /* T090e: 학생 세트 파일은 index 도착 전에 시작됨 */
      (await r.json()).forEach(n=>{NOTES[n.id]=n});done++;const pc=Math.round(100*done/need.length),bar=document.getElementById("ldB");if(bar)bar.style.width=Math.max(3,pc)+"%";if(msg)msg.textContent=pc+"%";};
    const q=need.slice();await Promise.all(Array.from({length:STU?10:16},async()=>{while(q.length)await one(q.shift())}));
  }
  if(STU){
    document.getElementById("simRow").style.display="none";document.getElementById("tmode").style.display="none";
    Object.assign(S,{code:"link:학생",plan:"class",diagDone:true,allSteps:true,me:{country:"",job:"",who:""}});
    S.screen="home";S.params={};
    /* 내 수업 단어(T109d): ?m=<단어 키> 가 있으면 과제 서버(student.words)에서 그 학생 단어만 받아 '수업에서 배운 것'에 붙인다. 없거나 실패하면 조용히 숨긴다.
       서버 주소는 저장소에 두지 않고 과제 사이트 config.js에서 실행 때 읽는다(공개 저장소에 주소 금지). 키는 그 서버로만 간다 */
    /* 12/17 속도: 수업 단어는 기기 저장본(kwd.cls.v1)으로 먼저 그린다. student.words 는 첫 화면 뒤에 받아, 공부 중이면 세션이 끝난 뒤 합친다.
       색인(_ko·_dbkeys·_dis)은 첫 화면에 쓰지 않고, 수업 카드를 열 때만 받는다. */
    var PF=["stage","pass","assumed","paused","memo","starred","days","hg","hwSome","last","pcs","fs"];
    const m=MQ;
    const clsKey=m&&/^[a-z0-9]{8,40}$/.test(m)?"kwd.cls.v1:"+m:"";
    const classBusy=()=>!!(S.session||(S.xr&&!S.xr.res)||["q","a","note","exam","examq"].includes(S.screen));
    const clsRead=()=>{try{const o=JSON.parse(localStorage.getItem(clsKey)||"null");return o&&o.ok&&o.data&&Array.isArray(o.data.words)?o:null}catch(e){return null}};
    const clsWrite=j=>{if(!clsKey||!j||!j.ok||!j.data)return;try{localStorage.setItem(clsKey,JSON.stringify({ok:true,data:{words:j.data.words||[],suggest:j.data.suggest||[],hw_known:j.data.hw_known||[],sets:j.data.sets||[],updated_at:j.data.updated_at||""}}))}catch(e){}};
    const sigOf=j=>{const w=(j&&j.data&&j.data.words)||[],s=(j&&j.data&&j.data.sets)||[];
      return w.map(x=>[x.date||"",(x.ko||"").trim(),x.en||"",x.pos||"",x.example||"",x.check||"",x.teacher_note||"",x.seen_again||""].join("\t")).sort().join("\n")+"\n#\n"+JSON.stringify(s)};
    const clearClass=()=>{
      for(let i=LESSONS.length-1;i>=0;i--)if(/^L-(d|rel)/.test(LESSONS[i].id))LESSONS.splice(i,1);
      Object.keys(NOTES).forEach(id=>{if(/^m\d+$/.test(id))delete NOTES[id]});
      ["stage","pass","assumed","paused","memo","starred","last","hwSome","fs","pcs"].forEach(f=>{if(S[f])Object.keys(S[f]).forEach(id=>{if(/^m\d+$/.test(id))delete S[f][id]})});
      DEF.length=0;Object.keys(AGAIN).forEach(k=>delete AGAIN[k]);window.FILLER=null};
    function buildClass(j,kidx){
      const W=j&&j.ok&&j.data&&Array.isArray(j.data.words)?j.data.words:[];
      window.HWSUG=j&&j.ok&&j.data&&Array.isArray(j.data.suggest)?j.data.suggest:[];
      window.HWK=j&&j.ok&&j.data&&Array.isArray(j.data.hw_known)?j.data.hw_known:[];
      if(!W.length)return;
      const seen=new Set(),todayKo=ymd0(Date.now());
      let disx={},seq=0;
      const sidOf=ko=>{const e=kidx&&kidx[ko];return e?String(e).split("|")[0]:null},nidOf=ko=>{const e=kidx&&kidx[ko];return e?String(e).split("|")[1]:null};
      const exOf=(w,ko)=>{const stem=ko.endsWith("다")?ko.slice(0,-1):ko,exs=(w.example||"").trim();return exs?{ko:exs,en:"",cloze:exs.includes(stem)?stem:"",src:"수업"}:null};
      const BLANK=["yo","usage","contract","pron","roman","video_url","video_title","pron_source","pron_why","explain_en","contract_en"];
      /* 채점 5: 챕터의 뜻만 남긴 카드(cut = 빼낸 다른 뜻, data/curriculum/c1224/cut_sense.tsv)를 수업 단어가 함께 쓰면 수업에서 배운 뜻이 사라진다(원고: manuscript → plaintiff).
         선생님이 적은 뜻이 카드의 영어와 겹치지 않거나 빼낸 뜻을 말하면, 선생님이 적은 뜻과 수업 예문만 쓴다 */
      const SKIP=new Set("to a an the be being is are than of in on at for with by from as and or not all one it that this very someone something under".split(" "));
      const enW=s=>(String(s||"").toLowerCase().replace(/['’]s\b/g,"").match(/[a-z]+/g)||[]).filter(x=>!SKIP.has(x));
      const stemE=x=>{const y=x.replace(/(ing|ed|es|s|er|e)$/,"");return y.length>2?y:x};
      const near=(a,b)=>stemE(a)===stemE(b)||Math.min(a.length,b.length)>3&&(a.startsWith(b)||b.startsWith(a))||a.length>4&&b.length>4&&a.slice(0,5)===b.slice(0,5);
      const hit=(A,B)=>A.some(a=>B.some(b=>near(a,b)));
      const otherSense=(c,en)=>{const T=enW(en),K=enW(c.en),X=enW(c.cut).filter(x=>!hit([x],K));return T.length>0&&(!hit(T,K)||hit(T,X))};
      const full=async(w,ko,ex,id)=>{
        let base=null;
        if(kidx){const e=kidx[ko];if(e){const parts=String(e).split("|"),sid=parts[0],nid=parts[1];
          if(nid&&!NOTES[nid]){try{(await (await fetch(CU(C,sid+".json"))).json()).forEach(n=>{NOTES[n.id]=n})}catch(e2){}}
          base=nid&&NOTES[nid]||null}}
        else base=Object.values(NOTES).find(n=>n&&n.kind==="word"&&n.ko===ko&&!n.pending)||null;
        if(base&&!base.pending&&base.cut&&otherSense(base,w.en)){   // 글자와 소리(긴소리 표시는 뜻마다 다르니 뺀다)만 카드의 것이다. 설명, 이렇게도 써요, 예문, 헷갈리는 말은 다른 뜻의 것이라 싣지 않는다
          const n={id:id,kind:"word",ko:ko,en:w.en.trim(),pos:w.pos||"",explain:w.teacher_note||"",phrases:[],dict_examples:[],examples:ex?[ex]:[]};
          BLANK.forEach(k=>n[k]="");n.yo=base.yo||"";n.roman=base.roman||"";n.pron=(base.pron||"").replace(/ː/g,"");return n}
        if(base&&!base.pending){const n=JSON.parse(JSON.stringify(base));n.id=id;delete n.pending;if(n.cut&&!enW(w.en).length)n.en+="; "+n.cut;delete n.cut;if(ex)n.examples=[ex,...(n.examples||[])];return n}
        const stem=ko.endsWith("다")?ko.slice(0,-1):ko;
        if(!ko.startsWith("-"))await loadDb([ko]);
        const db=ko.startsWith("-")?null:(DBI[ko]||null);
        const n={id:id,kind:"word",ko:ko,en:(w.en||"").trim()||(db?db[0]:""),pos:w.pos||(db?db[1]:""),explain:w.teacher_note||"",phrases:[],dict_examples:[],examples:ex?[ex]:[]};
        if(C){try{disx=(await idx("dis"))||disx}catch(e2){}}
        if(db&&disx[ko])n.dis=disx[ko];
        if(db&&db[2])n.examples.push({ko:db[2],en:db[3]||"",cloze:db[2].includes(stem)?stem:"",src:"중앙 단어 DB"});
        BLANK.forEach(k=>n[k]="");return n};
      window.FILLER={sidOf,nidOf,full};
      const mkWord=(w,ids2,seen2)=>{
        const ko=(w.ko||"").trim();if(!ko||seen2.has(ko))return;seen2.add(ko);
        const id="m"+(++seq),ex=exOf(w,ko);
        const n={id:id,kind:"word",ko:ko,en:(w.en||"").trim(),pos:w.pos||"",explain:w.teacher_note||"",phrases:[],dict_examples:[],examples:ex?[ex]:[],pending:true};
        BLANK.forEach(k=>n[k]="");DEF.push({n,w,ko,ex});NOTES[id]=n;if(S.stage[id]===undefined){S.stage[id]=0;S.pass[id]=0}ids2.push(id)};
      const lem=k=>{k=(k||"").trim().replace(/\s+/g," ");const has=x=>(kidx&&kidx[x])||DBK.has(x);if(has(k))return k;
        for(const [a,b] of [["했어요","하다"],["해요","하다"],["았어요","다"],["었어요","다"],["아요","다"],["어요","다"],["요","다"]])if(k.endsWith(a)){const c=k.slice(0,-a.length)+b;if(has(c))return c}
        return k};
      const byDate={},firstOf={};
      for(const w of [...W].sort((a,b)=>(a.date||"").localeCompare(b.date||""))){
        if(w.check==="excluded"||w.pos==="interjection"||/^[\d\s]+$/.test(w.ko||""))continue;
        const dt=(w.date||(j.data&&j.data.updated_at)||todayKo).slice(0,10),k=lem(w.ko),kk=k.replace(/\s/g,"");
        if(firstOf[kk]){const f=firstOf[kk];if(f.date!==dt){(AGAIN[kk]=AGAIN[kk]||[]).includes(dt)||AGAIN[kk].push(dt)}continue}
        firstOf[kk]={date:dt};String(w.seen_again||"").split(",").map(x=>x.trim().slice(0,10)).filter(x=>/^\d{4}-\d\d-\d\d$/.test(x)&&x!==dt).forEach(x=>{(AGAIN[kk]=AGAIN[kk]||[]).includes(x)||AGAIN[kk].push(x)});(byDate[dt]=byDate[dt]||[]).push(Object.assign({},w,{ko:k}))}
      Object.keys(byDate).sort().reverse().forEach(dt=>{const di=[];
        byDate[dt].forEach(w=>{const b=di.length;mkWord(w,di,seen);if(di.length>b)AGAIN[di[di.length-1]]=AGAIN[w.ko.replace(/\s/g,"")]});
        if(di.length)LESSONS.push({id:"L-d"+dt,kind:"lesson",name_ko:dt.slice(5).replace("-","/")+" 수업",name_en:"Class "+dt.slice(5).replace("-","/"),date:dt,word_ids:di,pattern_ids:[]})});
      const REL=j.data&&Array.isArray(j.data.sets)?j.data.sets:[];
      REL.forEach((rs,r2)=>{const rids=[];(rs.words||[]).forEach(w=>mkWord(w,rids,seen));
        if(rids.length)LESSONS.push({id:"L-rel"+(r2+1),kind:"lesson",name_ko:rs.name_ko||"관련 단어",name_en:rs.name_en||"Related words",date:((j.data.updated_at)||todayKo).slice(0,10),word_ids:rids,pattern_ids:[]})});
    }
    const takeSnap=()=>{const o={};PF.forEach(f=>{o[f]={};const prev=(window.__PROGPREV&&window.__PROGPREV[f])||{};Object.keys(prev).forEach(k=>{if(String(k).slice(0,2)==="m:")o[f][k]=prev[k]});Object.keys(S[f]||{}).forEach(id=>{const n=NOTES[id];o[f][/^m\d+$/.test(id)&&n?"m:"+n.ko:id]=S[f][id]})});
      const exam=exSer(id=>/^m\d+$/.test(id)&&NOTES[id]?"m:"+NOTES[id].ko:id),pe=(window.__PROGPREV&&window.__PROGPREV.exam)||{};
      ["seen","born"].forEach(f=>{Object.keys(pe[f]||{}).forEach(k=>{if(String(k).slice(0,2)==="m:"&&exam[f][k]===undefined)exam[f][k]=pe[f][k]})});
      const fr=[],fh=new Set();(pe.front||[]).forEach(k=>{if(String(k).slice(0,2)==="m:"&&!Object.keys(NOTES).some(i=>/^m\d+$/.test(i)&&NOTES[i].ko===String(k).slice(2))&&!fh.has(String(k))){fr.push(k);fh.add(String(k))}});(exam.front||[]).forEach(k=>{if(/^m\d+$/.test(String(k))&&!(NOTES[k]&&NOTES[k].ko))return;if(!fh.has(String(k))){fr.push(k);fh.add(String(k))}});exam.front=fr;o.exam=exam;return o};
    const applySnap=o=>{PF.forEach(f=>{const src=(o&&o[f])||{};Object.keys(src).forEach(k=>{let id=k;if(String(k).slice(0,2)==="m:")id=Object.keys(NOTES).find(i=>/^m\d+$/.test(i)&&NOTES[i].ko===String(k).slice(2))||null;if(id&&(f!=="stage"&&f!=="pass"||S.stage[id]!==undefined||CARD_ID.test(id)))S[f][id]=src[k]})});
      if(o&&o.exam&&S.exam){const idOf=k=>String(k).slice(0,2)!=="m:"?k:(Object.keys(NOTES).find(i=>/^m\d+$/.test(i)&&NOTES[i].ko===String(k).slice(2))||null);const born={},seen={},front=[];Object.keys(o.exam.born||{}).forEach(k=>{const id=idOf(k);if(id)born[id]=o.exam.born[k]});Object.keys(o.exam.seen||{}).forEach(k=>{const id=idOf(k);if(id)seen[id]=o.exam.seen[k]});(o.exam.front||[]).forEach(k=>{const id=idOf(k);if(id&&!front.includes(id))front.push(id)});S.exam.born=born;S.exam.seen=seen;S.exam.front=front}};
    function settleClass(){
      if(S.screen==="set"&&S.params&&S.params.set&&!anySet(S.params.set)){S.screen="home";S.params={}}
      if(!S.session&&(S.screen==="home"||S.screen==="vocab"||S.screen==="set"))render();
    }
    window.settleClass=settleClass;
    function applyIncoming(j){
      if(!(j&&j.ok&&j.data))return;
      clsWrite(j);window.__CLS_RAW=j;
      window.HWSUG=Array.isArray(j.data.suggest)?j.data.suggest:[];
      window.HWK=Array.isArray(j.data.hw_known)?j.data.hw_known:[];
      if(classBusy()){window.__CLS_PENDING=j;return}
      const sig=sigOf(j);
      if(sig===window.__CLSSIG){if(window.applyHwk)window.applyHwk();settleClass();return}
      const snap=takeSnap();clearClass();buildClass(j,window.__KIDX||null);applySnap(snap);
      window.__CLSSIG=sigOf(j);
      if(window.__KIDX)window.__ENRICHDONE=1;else window.__ENRICHDONE=0;
      if(window.applyHwk)window.applyHwk();
      if(window.EVREADY){try{flushPend();evFlush()}catch(e){}}
      settleClass();
    }
    window.enrichClass=function(){
      if(window.__ENRICHP)return window.__ENRICHP;
      window.__ENRICHP=(async()=>{
        try{
          const j=window.__CLS_RAW;
          // 공부 중에는 카드 id 를 갈아끼우지 않는다. 색인으로 다시 만드는 것은 쉬고 있을 때만.
          if(j&&C&&!window.__KIDX&&!classBusy()){
            const kidx=await idx("ko"),dk=await idx("dk");
            if(Array.isArray(dk))dk.forEach(k=>DBK.add(k));
            if(!classBusy()){
              window.__KIDX=kidx;
              const snap=takeSnap();clearClass();buildClass(j,kidx);applySnap(snap);
              window.__CLSSIG=sigOf(j);window.__ENRICHDONE=1;
              if(window.applyHwk)window.applyHwk();
              settleClass();
            }else window.__CLS_PENDING=j;
          }
          if(window.FILLER)await bgFill();
        }catch(e){window.__ENRICHP=null}
      })();
      return window.__ENRICHP;
    };
    function scheduleEnrich(){}   // 12/17: 색인(_ko·_dbkeys·_dis)은 수업 카드를 열 때(holdPending)만 받는다
    window.__clsFlush=()=>{if(!window.__CLS_PENDING||classBusy())return;const j=window.__CLS_PENDING;window.__CLS_PENDING=null;applyIncoming(j);if(!window.__ENRICHDONE)scheduleEnrich()};
    if(clsKey){
      const cached=clsRead();
      if(cached){try{buildClass(cached,null);window.__CLS_RAW=cached;window.__CLSSIG=sigOf(cached)}catch(e){}}
      const srvP=(async()=>{try{
        const cfg=await CFGP;if(!cfg)return null;
        const api=(cfg.match(/APPS_SCRIPT_URL:\s*'(https:\/\/[a-z0-9]+\.supabase\.co\/functions\/v1\/hw)'/)||cfg.match(/APPS_SCRIPT_URL:\s*'(https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec)'/)||[])[1];
        if(!api)return null;
        window.HWAPI={api,m};
        const pe=PF0&&PF0.srv?await PF0.srv:null;
        const r=pe&&pe.api===api?pe.r:await SRVP(api);
        if(!r||!r.ok)return null;
        return await r.json();
      }catch(e){return null}})();
      window.__classKick=()=>{srvP.then(j=>{if(j)applyIncoming(j);if(window.__CLS_RAW)scheduleEnrich()}).catch(()=>{})};
    }
    /* 진도 저장(T109d, 기기 저장 [기본안]): 새로고침해도 이어서. 내 수업 단어(m1…)는 순서가 바뀔 수 있어 단어(ko)로 저장 */
    try{
      /* T136an A06-F11: 열쇠 = 학생 열쇠 m 기준(kwd.prog.v2:m:<m>). 링크의 sets가 바뀌어도 진도가 이어진다. m이 없는 링크(미리보기·체험)는 예전 열쇠 그대로.
         처음 한 번 옛 열쇠(kwd.prog.v1:<sets>) 값을 복사만 한다(옛 값은 지우지 않음). 저장은 새 열쇠 + 지금 sets의 옛 열쇠에 같이 써서, PROG_V2=false로 되돌려도 진도가 그대로다 */
      const PQ=new URLSearchParams(location.search),PM=PQ.get("m"),OLDK="kwd.prog.v1:"+(PQ.get("sets")||"");
      const PK=PROG_V2&&PM&&/^[a-z0-9]{8,40}$/.test(PM)?"kwd.prog.v2:m:"+PM:OLDK;
      const toK=id=>/^m\d+$/.test(id)&&NOTES[id]?"m:"+NOTES[id].ko:id, fromK=k=>{if(k.slice(0,2)!=="m:")return k;const f=Object.keys(NOTES).find(i=>/^m\d+$/.test(i)&&NOTES[i].ko===k.slice(2));return f||null};
      let sv=localStorage.getItem(PK);
      if(!sv&&PK!==OLDK){const mg=progMigrate(localStorage,OLDK);if(mg){sv=mg.v;try{localStorage.setItem(PK,sv);localStorage.setItem("kwd.prog.mig:"+PM,JSON.stringify({from:mg.k,at:Date.now(),n:mg.n}))}catch(e){}}}
      /* T167m 진도 되받기: 이 기기에 그 학생 진도가 없을 때만(빈 진도 포함) 앱 틀이 받아 둔 서버 값(kwd.restore.v1:m:<m>)을 진도로. 꼴이 틀리면 버리고 받은 값을 지움(다음에 다시 받음) */
      let RS=null;if(PK!==OLDK){try{const rk="kwd.restore.v1:m:"+PM,rv=localStorage.getItem(rk);let o0=null;try{o0=sv&&JSON.parse(sv)}catch(e){}
        if(rv&&progEmpty(o0)){RS=progRestore(rv,Date.now(),k=>{const id=fromK(k);return id&&(NOTES[id]||CARD_ID.test(id))?id:null},PCI);
          localStorage.setItem("kwd.restore.log:m:"+PM,JSON.stringify({at:Date.now(),ok:!!RS,n:RS?RS.n:0,npc:RS?RS.npc:0,ev:RS?RS.ev:0,bad:RS?RS.bad:0,nomap:RS?RS.nomap:0}));if(!RS)localStorage.removeItem(rk)}}catch(e){RS=null}}
      if(sv){const o=JSON.parse(sv);window.__PROGPREV=o;
        if(Array.isArray(o.mineDb)){S.mineDb=o.mineDb.filter(m=>m&&m.nid);for(const m of S.mineDb.slice()){try{await addDbWord(m)}catch(e){}}}   // 내가 고른 DB 카드를 먼저 되살려야 아래 단계 기록이 붙는다
        PF.forEach(f=>{const src=o[f]||{};Object.keys(src).forEach(k=>{const id=fromK(k);if(id&&(f!=="stage"&&f!=="pass"||S.stage[id]!==undefined||CARD_ID.test(id)))S[f][id]=src[k]})});
        if(o.settings){Object.assign(S.settings,o.settings);
          /* T155e: 구 기본(한국어)이 저장된 기존 학생은 1회 영어로. 직접 고른 값(langChosen)은 유지 */
          if(!o.settings.langChosen){S.settings.lang="en";if(S.settings.base==="ko")S.settings.base="en"}}
        if(Array.isArray(o.pend))S.pend=o.pend;
        if(o.exam)exLoad(o.exam,fromK);
        if(o.xr&&Array.isArray(o.xr.items)&&o.xr.day===ymd0(Date.now())&&o.xr.items.every(it=>!it||!it.id||NOTES[it.id]))S.xr=o.xr;   // T136an A06-F18: 그날 시험 도중 상태
}
      if(RS)["stage","pass","last","assumed","fs","pcs"].forEach(f=>Object.assign(S[f],RS[f]));   // T167m: 받은 진도 넣기(위에서 빈 기기일 때만 만듦)
      {const sq=PQ.get("srs");if(sq==="0"||sq==="1")S.settings.srs=+sq}   // T136an 스위치: ?srs=0 예전 단계 모형, ?srs=1 FSRS (기기에 남음)
      /* T104 체험 링크: 주소 npd(하루 새 단어)·pcn(하루 새 표현)을 처음 한 번만 기본값으로 */
      {const q=new URLSearchParams(location.search),n=+q.get("npd"),p=+q.get("pcn");if((n||p)&&!S.settings.xpInit){if(n)S.settings.newPerDay=Math.min(30,n);if(p)S.settings.pcNew=Math.min(10,p);S.settings.xpInit=1}}
      /* T150e: 과제에서 알게 된 단어를 올리기만 한다(앱 기록을 낮추지 않음). 1=조금 앎(stage 1, 복습 간격 짧게), 2=앎(stage 2, 아는 단어) */
      window.applyHwk=()=>{try{const byKo={};Object.keys(NOTES).forEach(i=>{const n=NOTES[i];if(n.kind==="word"&&n.ko)(byKo[n.ko.replace(/\s/g,"")]=byKo[n.ko.replace(/\s/g,"")]||[]).push(i)});
        (window.HWK||[]).forEach(p=>{const lv=+p[1];(byKo[String(p[0]||"").replace(/\s/g,"")]||[]).forEach(id=>{if(S.paused[id])return;
          if(lv>=2&&(S.stage[id]||0)<2){S.stage[id]=2;S.pass[id]=Math.max(2,S.pass[id]||0);S.assumed[id]=true;delete S.hwSome[id]}
          else if(lv===1&&!S.stage[id]){S.stage[id]=1;S.pass[id]=1;S.hwSome[id]=true}})})}catch(e){}};
      window.applyHwk();
      try{fsMigrate()}catch(e){}   // T136an: 옛 단계 기록에서 FSRS 첫 값(옛 값은 그대로)
      flushPend();window.EVREADY=1;evFlush();
      const examSave=()=>{const cur=exSer(toK),pe=(window.__PROGPREV&&window.__PROGPREV.exam)||{};["seen","born"].forEach(f=>{const dst={};Object.keys(pe[f]||{}).forEach(k=>{if(String(k).slice(0,2)==="m:")dst[k]=pe[f][k]});Object.keys(cur[f]||{}).forEach(k=>{if(/^m\d+$/.test(String(k))&&!(NOTES[k]&&NOTES[k].ko))return;dst[k]=cur[f][k]});cur[f]=dst});const front=[],has=new Set();(pe.front||[]).forEach(k=>{if(String(k).slice(0,2)==="m:"&&!fromK(k)&&!has.has(String(k))){front.push(k);has.add(String(k))}});(cur.front||[]).forEach(k=>{if(/^m\d+$/.test(String(k))&&!(NOTES[k]&&NOTES[k].ko))return;if(!has.has(String(k))){front.push(k);has.add(String(k))}});cur.front=front;return cur};
      const save=()=>{try{const o={settings:S.settings,pend:S.pend,mineDb:S.mineDb,exam:examSave(),xr:S.xr&&!S.xr.res?S.xr:undefined};PF.forEach(f=>{o[f]={};const prev=(window.__PROGPREV&&window.__PROGPREV[f])||{};Object.keys(prev).forEach(k=>{if(String(k).slice(0,2)==="m:")o[f][k]=prev[k]});Object.keys(S[f]).forEach(id=>{o[f][toK(id)]=S[f][id]})});window.__PROGPREV=o;const js=JSON.stringify(o);localStorage.setItem(PK,js);if(PK!==OLDK)localStorage.setItem(OLDK,js)}catch(e){}};
      setInterval(save,1500);addEventListener("pagehide",save);document.addEventListener("visibilitychange",save);
    }catch(e){}
  }
})().then(()=>{render();loadExp();crsKeep();if(window.__classKick)window.__classKick()}).catch(()=>{dispatchEvent(new Event("error"))});   // T136an A06-F18: 받기 실패와 첫 그리기 오류 모두 오류 화면

;

/* ===== v2 MOTION glue (T062). Adds/removes animation classes only. App logic (act, data-a handlers, session flow) is not changed:
   render/back are wrapped, and 몰랐어요/알았어요 taps run the original act() 200ms later so the card can slide out first. ===== */
(function(){
  const scr=$("#screen"),ph=$("#phone"),ft=$("#foot");
  const RM=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
  const key=()=>[S.screen,S.screen==="vocab"?S.vocabView+"|"+S.vf.a+"|"+S.vf.b:"",S.session?S.session.i:"",(S.params&&S.params.graded)||""];
  let last=key(),lastPct=null,dir=0,pending=null;
  /* run the delayed 몰랐어요/알았어요 now (used when the timer ends, or when another tap comes in first — nothing is dropped) */
  const flush=()=>{if(!pending)return;const p=pending;pending=null;clearTimeout(p.timer);act(p.a,p.tg);setTimeout(()=>ph.classList.remove("swipe-ok","swipe-bad"),120)};
  const _render=render;
  render=function(){
    const prev=last;_render.apply(this,arguments);const now=last=key();
    let cls="";
    if(now[0]!==prev[0])cls=(/^[qa]$/.test(now[0])&&/^[qa]$/.test(prev[0]))?"enter-f":dir<0?"enter-l":"enter-r";
    else if(now[1]!==prev[1])cls=dir<0?"enter-l":"enter-r";
    else if(now[2]!==prev[2]||now[3]!==prev[3])cls="enter-f";
    dir=0;
    scr.classList.remove("enter-r","enter-l","enter-f","out-r","out-l");ft.classList.remove("out");
    if(cls){void scr.offsetWidth;scr.classList.add(cls)}
    /* progress bar grows from where it was (the bar element is new after every render) */
    const bar=document.querySelector("#top .prog>i");
    if(bar){const to=bar.style.width;if(lastPct!==null&&lastPct!==to&&!RM()){bar.style.transition="none";bar.style.width=lastPct;void bar.offsetWidth;bar.style.transition="";bar.style.width=to}lastPct=to}else lastPct=null;
  };
  const _back=back;back=function(){dir=-1;return _back.apply(this,arguments)};
  window.addEventListener("click",e=>{const tg=e.target.closest("[data-a]");if(!tg||!ph.contains(tg))return;
    if(pending){const same=pending.tg===tg;flush();if(same||!ph.contains(tg)){e.stopImmediatePropagation();return}} /* double tap = one answer; a tap on a button that is gone after the flush does nothing */
    const a=tg.dataset.a;
    if(a==="v2tab"||a==="vview"){const sib=[...tg.parentElement.children],on=sib.findIndex(b=>b.getAttribute("aria-selected")==="true"||b.getAttribute("aria-pressed")==="true");dir=on>=0&&sib.indexOf(tg)<on?-1:1;return}
    if(a!=="self"&&a!=="noteSelf")return;
    e.stopImmediatePropagation();const ok=tg.dataset.v==="ok";
    scr.classList.remove("enter-r","enter-l","enter-f");scr.classList.add(ok?"out-r":"out-l");ft.classList.add("out");ph.classList.add(ok?"swipe-ok":"swipe-bad");
    pending={a,tg,timer:setTimeout(flush,RM()?150:200)};
  },true);
  /* leaving the page inside the 200ms window must not lose the answer */
  addEventListener("pagehide",flush);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)flush()});
})();

;
BOOT.then(function(){if(!STU)try{applyTest({step:"demo",country:"",job:"",who:"",lang:"",all:true})}catch(e){}})