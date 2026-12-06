const VERIFIED='2026-12-06';
const statuses=['Da cercare','In valutazione','Da prenotare','Prenotato','Acconto versato','Pagato','Completato','Annullato'];
const categories=['Tre voli e bagagli','Due auto e assicurazioni','Alloggi','Alimentazione','Carburante','Attrazioni, calcio e festival','Trasporti, traghetti e parcheggi','ETA','Imprevisti'];
const amounts=[1500,1250,2480,1400,300,650,300,120,380];
const places=[
['Dublino',53.3498,-6.2603,'Città','https://www.visitdublin.com/','Passeggiata in centro e musica tradizionale',120],
['Guinness Storehouse',53.3419,-6.2867,'Attrazione','https://www.guinness-storehouse.com/','Esperienza birrificio; verificare biglietto minorenne',120],
['Blarney Castle e Stone',51.929,-8.5708,'Castello','https://blarneycastle.ie/','Castello e pietra; code possibili',120],
['Killarney',52.0599,-9.5044,'Città','https://www.discoverireland.ie/killarney','Base per Kerry',60],
['Ring of Kerry',51.984,-10.077,'Panorama','https://www.discoverireland.ie/','Anello panoramico',180],
['Kerry Cliffs',51.868,-10.365,'Panorama','https://www.kerrycliffs.ie/','Scogliere; vento e meteo',60],
['Skellig Ring',51.829,-10.31,'Panorama','https://www.discoverireland.ie/','Strada costiera',60],
['Dingle Peninsula',52.1409,-10.2689,'Panorama','https://www.dingle-peninsula.ie/','Penisola atlantica',90],
['Slea Head Drive',52.105,-10.449,'Panorama','https://www.dingle-peninsula.ie/','Strada panoramica',90],
['Dunquin Pier',52.127,-10.458,'Panorama','https://www.dingle-peninsula.ie/','Vista sul porto',45],
['Cliffs of Moher',52.9715,-9.4309,'Panorama','https://www.cliffsofmoher.ie/','Scogliere; seguire percorsi aperti',120],
['Burren',53.035,-9.03,'Trekking','https://www.nationalparks.ie/burren/','Paesaggio carsico',60],
['Galway',53.2707,-9.0568,'Città','https://www.discoverireland.ie/galway','Centro e serata',90],
['Connemara',53.55,-9.94,'Panorama','https://www.discoverireland.ie/','Paesaggi selvaggi',90],
['Sky Road',53.497,-10.09,'Panorama','https://www.discoverireland.ie/','Anello panoramico Clifden',45],
['Dublino aeroporto',53.4264,-6.2499,'Aeroporto','https://www.dublinairport.com/','Restituzione auto',60],
['Glasgow',55.8642,-4.2518,'Città','https://www.visitscotland.com/','Città, calcio o musica',120],
['Loch Lomond',56.1,-4.62,'Panorama','https://www.lochlomond-trossachs.org/','Sosta sul lago',60],
['Glencoe',56.682,-5.103,'Trekking','https://www.nts.org.uk/visit/places/glencoe','Valle; scegli sentiero in base al meteo',90],
['Rannoch Moor',56.63,-4.76,'Panorama','https://www.visitscotland.com/','Brughiera panoramica',25],
['Fort William',56.8198,-5.1052,'Città','https://www.visitscotland.com/','Base Highlands',45],
['Glenfinnan Viaduct',56.876,-5.431,'Panorama','https://www.nts.org.uk/visit/places/glenfinnan-monument','Viadotto; parcheggio e orari da verificare',90],
['Loch Shiel',56.868,-5.443,'Panorama','https://www.nts.org.uk/','Sosta sul lago',30],
['Isle of Skye – Portree',57.412,-6.194,'Città','https://www.isleofskye.com/','Base per esplorazione',60],
['Quiraing',57.643,-6.267,'Trekking','https://www.isleofskye.com/','Percorso secondo meteo e visibilità',120],
['Old Man of Storr',57.507,-6.183,'Trekking','https://www.isleofskye.com/','Salita su sentiero',120],
['Kilt Rock',57.612,-6.17,'Panorama','https://www.isleofskye.com/','Cascata e scogliera',25],
['Neist Point',57.423,-6.788,'Panorama','https://www.isleofskye.com/','Faro e scogliere',90],
['Fairy Pools',57.25,-6.255,'Trekking','https://www.isleofskye.com/','Alternativa a Neist Point',90],
['Talisker Bay',57.29,-6.46,'Panorama','https://www.isleofskye.com/','Spiaggia alternativa',60],
['Eilean Donan Castle',57.274,-5.516,'Castello','https://www.eileandonancastle.com/','Castello lungo il trasferimento',60],
['Fort Augustus / Loch Ness',57.145,-4.68,'Panorama','https://www.visitinvernesslochness.com/','Canale e lago',60],
['Edimburgo',55.9533,-3.1883,'Città','https://edinburgh.org/','Centro storico',90],
['Edinburgh Castle',55.9486,-3.1999,'Castello','https://www.edinburghcastle.scot/','Visita con fascia oraria',120],
['Victoria Street',55.948,-3.192,'Città','https://edinburgh.org/','Passeggiata',30],
['Greyfriars Kirkyard',55.947,-3.192,'Città','https://edinburgh.org/','Visita rispettosa',30],
['Edinburgh Airport',55.95,-3.3725,'Aeroporto','https://www.edinburghairport.com/','Volo rientro',180],
['Wild Atlantic Way',52.14,-10.27,'Panorama','https://www.discoverireland.ie/wild-atlantic-way','Itinerario costiero',60],
['Pub tradizionali',53.345,-6.264,'Pub','https://www.visitdublin.com/','Verificare accesso minorenne e orari',60],
['Highlands',56.82,-5.1,'Panorama','https://www.visitscotland.com/','Paesaggi montani',60]
];
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const activity=(p)=>({id:uid(),name:p[0],lat:p[1],lon:p[2],category:p[3],url:p[4],notes:p[5],duration:p[6],time:'09:00',address:p[0],cost:0,actual:0,status:'Da cercare',priority:'Alta',done:false,alternative:'',photo:''});
const dayRows=[
['Dublino','Dublino',0,0,[0,38],'Arrivo: adattare tutto al volo'],
['Dublino','Dublino',0,0,[1,0],'Guinness e città'],
['Blarney → Kerry','Killarney',330,4.5,[2,3],'Ritiro mattutino; evitare altre deviazioni'],
['Ring of Kerry','Killarney',180,4,[4,5,6],'Soste flessibili'],
['Dingle Peninsula','Dingle',125,3,[7,8,9],'Soste lungo Slea Head'],
['Cliffs of Moher → Galway','Galway',250,4.5,[10,11,12],'Partenza presto; eventuale traghetto Shannon da verificare'],
['Connemara → aeroporto','Swords',350,5.5,[13,15],'Sky Road solo se partenza molto presto; alternativa: Oughterard e rientro diretto'],
['Trasferimento → Glasgow','Glasgow',0,0,[16],'Nessuna auto oggi; volo mattutino consigliato per la finale dei Worlds a Glasgow Green'],
['Loch Lomond → Glencoe','Fort William',175,3.5,[17,19,18,20],'Trekking breve; margine meteo'],
['Glenfinnan → Skye','Portree',200,4,[21,22,23],'Via ponte; traghetto Mallaig opzionale da prenotare'],
['Skye nord','Portree',90,2,[24,25,26],'Un solo trekking lungo se maltempo'],
['Skye ovest → Loch Ness','Fort Augustus',245,5,[27,30,31],'Partire presto; Fairy Pools alternativa, non aggiunta'],
['Loch Ness → Edimburgo','Edimburgo',260,4,[31,32],'Via A9, pausa e rilascio auto; evitare Inverness se non necessario'],
['Edimburgo','Edimburgo',0,0,[33,34,35],'Fringe 6–30 agosto e Tattoo 6–28 agosto confermati; biglietti da verificare'],
['Edimburgo → Napoli','',0,0,[36],'Visite solo se orario volo permette']
];
const dayDate=i=>'2027-08-'+String(i+7).padStart(2,'0');
const groups=[['Dublino','Drumcondra',0,2,360],['Killarney','Killorglin, Beaufort',2,4,380],['Dingle','Annascaul',4,5,180],['Galway','Oranmore',5,6,180],['Swords','Dublin Airport',6,7,140],['Glasgow','Paisley',7,8,150],['Fort William','Onich, Ballachulish',8,9,170],['Portree','Broadford, Staffin, Uig',9,11,420],['Fort Augustus','Invermoriston',11,12,170],['Edimburgo','Leith, Musselburgh',12,14,330]];
const links={voli:[['Ryanair','https://www.ryanair.com/'],['Aer Lingus','https://www.aerlingus.com/'],['Google Flights','https://www.google.com/travel/flights'],['Skyscanner','https://www.skyscanner.it/']],auto:[['Discover Cars','https://www.discovercars.com/'],['Rentalcars','https://www.rentalcars.com/'],['Auto Europe','https://www.autoeurope.it/'],['Enterprise','https://www.enterprise.com/'],['Sixt','https://www.sixt.com/'],['Europcar','https://www.europcar.com/'],['Hertz','https://www.hertz.com/'],['Avis','https://www.avis.com/']],transfer:[['Stena Line','https://www.stenaline.co.uk/rail-and-sail/to-britain'],['Hannon Coach','https://hannoncoach.com/'],['Translink','https://www.translink.co.uk/'],['Aircoach','https://www.aircoach.ie/']],eventi:[['Fringe','https://www.edfringe.com/'],['Military Tattoo','https://www.edintattoo.co.uk/'],['International Festival','https://www.eif.co.uk/'],['World Pipe Band Championships','https://www.theworlds.co.uk/']],calcio:[['SPFL','https://spfl.co.uk/'],['Celtic','https://www.celticfc.com/'],['Rangers','https://www.rangers.co.uk/'],['Hearts','https://www.heartsfc.co.uk/'],['Hibernian','https://www.hibernianfc.co.uk/'],['Partick Thistle','https://ptfc.co.uk/'],['Queen’s Park','https://queensparkfc.co.uk/'],['Aberdeen','https://www.afc.co.uk/'],['Dundee United','https://www.dundeeunitedfc.co.uk/'],['League of Ireland','https://www.leagueofireland.ie/']]};
const checklist=['Passaporti','ETA per tutti','Patenti','Carte di pagamento e deposito','Assicurazione viaggio','Prenotazioni','Bagagli','Impermeabili','Scarpe trekking','Adattatori UK/IE','Repellente midges','Farmaci personali','Documenti auto','Mappe offline','Power bank','Guida a sinistra'];
function initial(){return {schema:1,people:5,target:8500,rate:1.18,rateDate:'',rateSource:'Cambio ipotetico, modificabile',scenario:'Equilibrato',days:dayRows.map((r,i)=>({id:uid(),date:dayDate(i),destination:r[0],sleep:r[1],km:r[2],hours:r[3],notes:r[5],activities:r[4].map(n=>activity(places[n]))})),budget:categories.map((name,i)=>({name,planned:amounts[i],quote:0,booked:0,paid:0,actual:0,source:'Stima fornita nel brief; non preventivo',date:'2026-12-06'})),flights:['Napoli → Dublino','Dublino → Glasgow','Edimburgo → Napoli'].map((name,i)=>({name,date:dayDate([0,7,14][i]),items:[]})),transfer:[{name:'A · Volo diretto',price:0,hours:0,notes:'Verificare volo e bagagli'},{name:'B · Belfast–Cairnryan + bus',price:0,hours:0,notes:'ETA anche via Belfast; coordinare le coincidenze'},{name:'C · Alternativa',price:0,hours:0,notes:''}],cars:[{name:'Irlanda',start:dayDate(2),end:dayDate(6),items:[]},{name:'Scozia · one-way',start:dayDate(8),end:dayDate(12),items:[]}],hotels:groups.map(g=>({name:g[0],alternatives:g[1],start:dayDate(g[2]),end:dayDate(g[3]),target:g[4],rooms:2,guests:5,notes:'5 ospiti; verificare età esatta al check-in',items:[]})),bookings:['Voli','Auto Irlanda','Auto Scozia','Alloggi','Traghetti','Attrazioni','Calcio','Festival','Documenti'].map(name=>({id:uid(),name,status:'Da cercare',deadline:'',notes:'',reference:'',cancel:''})),expenses:[],journal:[],checklist:checklist.map(name=>({name,done:false})),fuel:{km:2200,consumption:7,price:1.8}}}
const lodgingCatalog=[
[['Dublin Skylon Hotel','https://www.dublinskylonhotel.com/family-rooms.html','Drumcondra: family room da 4 posti, aggiungere una camera; parcheggio a pagamento.']],
[['Gleneagle River Apartments','https://www.destinationkillarney.ie/hotel/the-gleneagle-apartments/','Appartamenti per cinque, due camere, cucina e due bagni.'],['Rookery Mews','https://killarneyselfcatering.com/','Appartamenti e parcheggio; verificare composizione 5 adulti/giovani.']],
[['StayDingle – Boatshed / Boatyard','https://www.staydingle.ie/houses','Case da 6 persone, tre camere, a pochi minuti dal centro.']],
[['University of Galway Apartments','https://stay.universityofgalway.ie/family-holidays.html','Self-catering estivo: verificare date precise e capienza.']],
[['Forty Four Swords','https://www.thefortyfour.ie/rooms/','Camere family e triple vicino aeroporto; valutare due camere.']],
[['Adagio Glasgow Central','https://www.adagio-city.com/gb/hotel-b472-aparthotel-adagio-glasgow-central.shtml','Appartamenti con cucina; verificare due unità per cinque.']],
[['Calluna Self Catering','https://www.fortwilliamholiday.co.uk/','The Flat: 6 posti, 2 camere; parcheggio privato.']],
[['Portree Self Catering','https://portree-selfcatering.co.uk/','Struttura self-catering a Portree; verificare capienza, soggiorno minimo e disponibilità.']],
[['Highland Club','https://www.thehighlandclub.co.uk/apartment-options','Appartamenti da 5 o più posti; verificare soggiorno minimo.']],
[['Staycity Edinburgh West End','https://www.staycity.com/edinburgh/west-end','Appartamenti due camere per 5–6 persone con cucina; parcheggio da verificare.']]
];
