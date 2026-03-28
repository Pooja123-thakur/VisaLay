/**
 * consulate-data.js
 * VisaIQ Pro — Consulate & Embassy Data
 *
 * Structure: CONSULATE_DATA[destinationCountry][residenceCountry] = [ ...consulates ]
 *
 * Each consulate object:
 * {
 *   city        : string   — City name
 *   type        : string   — "Embassy" | "Consulate General" | "Consulate"
 *   lat         : number   — Latitude
 *   lng         : number   — Longitude
 *   address     : string   — Street address
 *   tel         : string   — Phone number
 *   bookingUrl  : string   — Appointment booking URL
 *   covers      : string[] — States / Emirates / Provinces covered
 *   coversLabel : string   — Human-readable coverage summary
 * }
 *
 * To add a new country:
 *   1. Add a new residence-country key under the destination country.
 *   2. Add one or more consulate objects in an array.
 *   3. No other code changes required.
 */

window.CONSULATE_DATA = {

  /* ═══════════════════════════════════════════════════════
     FRANCE
  ═══════════════════════════════════════════════════════ */
  "France": {

    "United States": [
      { city:"New York",     type:"Consulate General", lat:40.7752,  lng:-73.9628,  address:"934 Fifth Ave, New York, NY 10021",                   tel:"+1 212-606-3600", bookingUrl:"https://fr.tlscontact.com/", covers:["New York","New Jersey","Pennsylvania","Delaware","Maryland","Virginia","West Virginia","Washington D.C."],                                                                                                    coversLabel:"NY, NJ, PA, DE, MD, VA, WV, DC" },
      { city:"Los Angeles",  type:"Consulate General", lat:34.0635,  lng:-118.3586, address:"10990 Wilshire Blvd, Los Angeles, CA 90024",           tel:"+1 310-235-3200", bookingUrl:"https://fr.tlscontact.com/", covers:["Arizona","Nevada"],                                                                                                                                                                    coversLabel:"CA (South), AZ, NV" },
      { city:"San Francisco",type:"Consulate General", lat:37.7906,  lng:-122.4128, address:"88 Kearny St, San Francisco, CA 94108",                tel:"+1 415-397-4330", bookingUrl:"https://fr.tlscontact.com/", covers:["California","Oregon","Washington","Idaho","Montana","Wyoming","Alaska","Hawaii"],                                                                                                           coversLabel:"CA (North), OR, WA, ID, MT, WY, AK, HI" },
      { city:"Chicago",      type:"Consulate General", lat:41.8858,  lng:-87.6181,  address:"205 N Michigan Ave, Chicago, IL 60601",                tel:"+1 312-327-5200", bookingUrl:"https://fr.tlscontact.com/", covers:["Illinois","Indiana","Ohio","Michigan","Wisconsin","Minnesota","Iowa","Missouri","North Dakota","South Dakota","Nebraska","Kansas"],                                                         coversLabel:"IL, IN, OH, MI, WI, MN, IA, MO + Midwest" },
      { city:"Houston",      type:"Consulate General", lat:29.7543,  lng:-95.3677,  address:"777 Post Oak Blvd, Houston, TX 77056",                 tel:"+1 713-572-2799", bookingUrl:"https://fr.tlscontact.com/", covers:["Texas","Oklahoma","Arkansas","Louisiana","Mississippi"],                                                                                                                                  coversLabel:"TX, OK, AR, LA, MS" },
      { city:"Miami",        type:"Consulate General", lat:25.7751,  lng:-80.1940,  address:"1395 Brickell Ave, Miami, FL 33131",                   tel:"+1 305-403-4150", bookingUrl:"https://fr.tlscontact.com/", covers:["Florida","Puerto Rico","US Virgin Islands"],                                                                                                                                             coversLabel:"FL, Puerto Rico, US VI" },
      { city:"Atlanta",      type:"Consulate General", lat:33.7490,  lng:-84.3880,  address:"285 Peachtree Center Ave NE, Atlanta, GA 30303",       tel:"+1 404-495-1660", bookingUrl:"https://fr.tlscontact.com/", covers:["Georgia","South Carolina","North Carolina","Tennessee","Alabama"],                                                                                                                        coversLabel:"GA, SC, NC, TN, AL" },
      { city:"Boston",       type:"Consulate General", lat:42.3601,  lng:-71.0589,  address:"Park Square Building, Boston, MA 02116",               tel:"+1 617-542-7374", bookingUrl:"https://fr.tlscontact.com/", covers:["Massachusetts","Connecticut","Rhode Island","Vermont","New Hampshire","Maine"],                                                                                                            coversLabel:"MA, CT, RI, VT, NH, ME" }
    ],

    "India": [
      { city:"New Delhi",  type:"Embassy / Consular Section", lat:28.5965, lng:77.1889, address:"2/50E Shantipath, Chanakyapuri, New Delhi 110021",            tel:"+91 11 4319 6100", bookingUrl:"https://fr.tlscontact.com/", covers:["Delhi","Punjab","Haryana","Himachal Pradesh","Uttarakhand","Rajasthan","Jammu and Kashmir","Ladakh","Chandigarh","Uttar Pradesh"], coversLabel:"Delhi, Punjab, Haryana, HP, UK, RJ, J&K, Chandigarh, UP" },
      { city:"Mumbai",     type:"Consulate General",          lat:19.0618, lng:72.8654, address:"Wockhardt Towers, BKC, Mumbai 400051",                         tel:"+91 22 6619 6100", bookingUrl:"https://fr.tlscontact.com/", covers:["Maharashtra","Goa","Gujarat","Madhya Pradesh","Chhattisgarh","Dadra and Nagar Haveli"],                                     coversLabel:"Maharashtra, Goa, Gujarat, MP, CG" },
      { city:"Bangalore",  type:"Consulate General",          lat:12.9767, lng:77.5713, address:"Prestige Obelisk, 3 Kasturba Rd, Bengaluru 560001",            tel:"+91 80 4123 5200", bookingUrl:"https://fr.tlscontact.com/", covers:["Karnataka","Andhra Pradesh","Telangana"],                                                                                        coversLabel:"Karnataka, AP, Telangana" },
      { city:"Chennai",    type:"Consulate General",          lat:13.0524, lng:80.2494, address:"75 Dr Radhakrishnan Salai, Chennai 600004",                    tel:"+91 44 4024 5444", bookingUrl:"https://fr.tlscontact.com/", covers:["Tamil Nadu","Kerala","Puducherry"],                                                                                               coversLabel:"Tamil Nadu, Kerala, Puducherry" },
      { city:"Kolkata",    type:"Consulate General",          lat:22.5488, lng:88.3308, address:"26 Park Mansions, Park Street, Kolkata 700016",                tel:"+91 33 4001 9800", bookingUrl:"https://fr.tlscontact.com/", covers:["West Bengal","Odisha","Assam","Bihar","Jharkhand","Manipur","Meghalaya","Mizoram","Nagaland","Tripura","Arunachal Pradesh","Sikkim"], coversLabel:"West Bengal, Odisha, Assam + NE States" }
    ],

    "United Arab Emirates": [
      { city:"Abu Dhabi", type:"Embassy",            lat:24.4539, lng:54.3773, address:"PO Box 4014, Abu Dhabi",                                                 tel:"+971 2 613 1100", bookingUrl:"https://ae.tlscontact.com/", covers:["Abu Dhabi","Al Ain"],                                                       coversLabel:"Abu Dhabi Emirate" },
      { city:"Dubai",     type:"Consulate General",  lat:25.2048, lng:55.2708, address:"Jumeirah Rd, near Satwa Roundabout, Dubai",                             tel:"+971 4 408 4900", bookingUrl:"https://ae.tlscontact.com/", covers:["Dubai","Sharjah","Ajman","Umm Al-Quwain","Ras Al Khaimah","Fujairah"], coversLabel:"Dubai, Sharjah, Ajman, RAK, Fujairah" }
    ],

    "United Kingdom": [
      { city:"London", type:"Embassy / Consular Section", lat:51.4952, lng:-0.1762, address:"21 Cromwell Road, London SW7 2EN", tel:"+44 20 7073 1200", bookingUrl:"https://fr.tlscontact.com/", covers:["England","Scotland","Wales","Northern Ireland"], coversLabel:"England, Scotland, Wales, Northern Ireland" }
    ],

    "Canada": [
      { city:"Ottawa",    type:"Embassy / Consular Section", lat:45.4291, lng:-75.6911, address:"42 Sussex Drive, Ottawa, ON K1M 2C9",               tel:"+1 613-789-1795", bookingUrl:"https://fr.tlscontact.com/", covers:["Ontario","Quebec","New Brunswick","Nova Scotia","Prince Edward Island","Newfoundland and Labrador"], coversLabel:"Ontario, Quebec, Atlantic Provinces" },
      { city:"Montreal",  type:"Consulate General",          lat:45.5017, lng:-73.5667, address:"1501 McGill College Ave, Montréal, QC H3A 3M8",      tel:"+1 514-878-4385", bookingUrl:"https://fr.tlscontact.com/", covers:["Quebec"],                                                                              coversLabel:"Quebec" },
      { city:"Vancouver", type:"Consulate General",          lat:49.2827, lng:-123.1207,address:"1130 W Pender St, Vancouver, BC V6E 4A4",            tel:"+1 604-681-2301", bookingUrl:"https://fr.tlscontact.com/", covers:["British Columbia","Alberta","Saskatchewan","Manitoba","Yukon","Northwest Territories","Nunavut"], coversLabel:"BC, Alberta, Saskatchewan, Manitoba + Territories" }
    ],

    "Australia": [
      { city:"Sydney",    type:"Consulate General", lat:-33.8688, lng:151.2093, address:"Level 26, 31 Market St, Sydney NSW 2000",              tel:"+61 2 9268 2400", bookingUrl:"https://au.tlscontact.com/", covers:["New South Wales","Queensland","Australian Capital Territory"], coversLabel:"NSW, QLD, ACT" },
      { city:"Melbourne", type:"Consulate General", lat:-37.8136, lng:144.9631, address:"Level 14, 553 St Kilda Rd, Melbourne VIC 3004",         tel:"+61 3 9690 9111", bookingUrl:"https://au.tlscontact.com/", covers:["Victoria","Tasmania","South Australia"],                    coversLabel:"VIC, TAS, SA" },
      { city:"Perth",     type:"Consulate",         lat:-31.9505, lng:115.8605, address:"1 William St, Perth WA 6000",                          tel:"+61 8 9321 3311", bookingUrl:"https://au.tlscontact.com/", covers:["Western Australia","Northern Territory"],                  coversLabel:"WA, NT" }
    ],

    "China": [
      { city:"Beijing",   type:"Embassy",           lat:39.9380, lng:116.4603, address:"3 Sanlitun Dongsanjie, Chaoyang District, Beijing 100600",    tel:"+86 10 8532 8080", bookingUrl:"https://cn.tlscontact.com/", covers:["Beijing","Tianjin","Hebei","Shanxi","Inner Mongolia","Liaoning","Jilin","Heilongjiang","Shandong","Henan","Gansu","Qinghai","Ningxia","Xinjiang","Tibet"], coversLabel:"Beijing + North/Northeast/Northwest China" },
      { city:"Shanghai",  type:"Consulate General", lat:31.1975, lng:121.4326, address:"2 Jiali Alley, Wanshan Rd, Changning, Shanghai 200336",       tel:"+86 21 6208 5200", bookingUrl:"https://cn.tlscontact.com/", covers:["Shanghai","Jiangsu","Zhejiang","Anhui"],                                                                                                         coversLabel:"Shanghai, Jiangsu, Zhejiang, Anhui" },
      { city:"Guangzhou", type:"Consulate General", lat:23.1460, lng:113.3330, address:"8F China Hotel Office Tower, Liu Hua Rd, Guangzhou",           tel:"+86 20 8330 1000", bookingUrl:"https://cn.tlscontact.com/", covers:["Guangdong","Fujian","Hainan","Guangxi","Jiangxi","Hunan","Hubei","Hong Kong SAR","Macao SAR"],                                                       coversLabel:"Guangdong, Fujian, HK, Macau + South China" },
      { city:"Chengdu",   type:"Consulate General", lat:30.6595, lng:104.0659, address:"No. 5, Section 4, Renmin S Rd, Chengdu 610041",               tel:"+86 28 8666 4661", bookingUrl:"https://cn.tlscontact.com/", covers:["Sichuan","Chongqing","Yunnan","Guizhou"],                                                                                                           coversLabel:"Sichuan, Chongqing, Yunnan, Guizhou" }
    ],

    "Pakistan": [
      { city:"Islamabad", type:"Embassy",           lat:33.6938, lng:73.0651, address:"Diplomatic Enclave, G-5, Islamabad",    tel:"+92 51 201 5000", bookingUrl:"https://pk.tlscontact.com/", covers:["Islamabad Capital Territory","Punjab","Khyber Pakhtunkhwa","Azad Kashmir","Gilgit-Baltistan"], coversLabel:"Islamabad, Punjab, KPK, AJK" },
      { city:"Karachi",   type:"Consulate General", lat:24.8418, lng:67.0297, address:"115 Clifton, Karachi 75600",            tel:"+92 21 3587 9002", bookingUrl:"https://pk.tlscontact.com/", covers:["Sindh","Balochistan"],                                                                    coversLabel:"Sindh, Balochistan" }
    ],

    "Bangladesh": [
      { city:"Dhaka", type:"Embassy", lat:23.7946, lng:90.4031, address:"Road 108, House 18, Gulshan-2, Dhaka 1212", tel:"+880 2 8881790", bookingUrl:"https://bd.tlscontact.com/", covers:["Dhaka","Chittagong","Rajshahi","Khulna","Barisal","Sylhet","Rangpur","Mymensingh"], coversLabel:"All Bangladesh" }
    ],

    "Saudi Arabia": [
      { city:"Riyadh", type:"Embassy",            lat:24.6912, lng:46.6944, address:"Diplomatic Quarter, Riyadh 11544",      tel:"+966 11 488 1255", bookingUrl:"https://sa.tlscontact.com/", covers:["Riyadh","Qassim","Medina","Ha'il","Tabuk","Najran","Al-Bahah","Al-Jawf","Northern Borders"], coversLabel:"Riyadh + Central/North Saudi Arabia" },
      { city:"Jeddah", type:"Consulate General",  lat:21.5433, lng:39.1729, address:"Al-Rawdah District, Jeddah 21451",     tel:"+966 12 641 3720", bookingUrl:"https://sa.tlscontact.com/", covers:["Mecca","Asir","Jizan"],                                                                   coversLabel:"Mecca, Asir, Jizan" }
    ],

    "Nigeria": [
      { city:"Lagos", type:"Consulate General", lat:6.4481,  lng:3.3958, address:"1 Oyinkan Abayomi Drive, Ikoyi, Lagos",           tel:"+234 1 450 9140", bookingUrl:"https://ng.tlscontact.com/", covers:["Lagos","Ogun","Oyo","Ondo","Ekiti","Osun","Kwara","Kogi","Edo","Delta","Anambra","Imo","Enugu","Ebonyi","Cross River","Bayelsa","Rivers","Akwa Ibom","Abia"], coversLabel:"Lagos + Southwest, South-South, Southeast" },
      { city:"Abuja", type:"Embassy",           lat:9.0765,  lng:7.3986, address:"Plot 1470, Olusegun Obasanjo Way, Abuja",          tel:"+234 9 461 0200", bookingUrl:"https://ng.tlscontact.com/", covers:["FCT Abuja","Kano","Katsina","Kebbi","Sokoto","Zamfara","Borno","Bauchi","Jigawa","Kaduna","Niger","Plateau","Nasarawa","Benue","Taraba","Adamawa","Gombe","Yobe"], coversLabel:"Abuja + North Nigeria" }
    ],

    "South Africa": [
      { city:"Pretoria",   type:"Embassy",           lat:-25.7699, lng:28.2293, address:"250 Melk St, New Muckleneuk, Pretoria 0181",  tel:"+27 12 425 1600", bookingUrl:"https://za.tlscontact.com/", covers:["Gauteng","Limpopo","Mpumalanga","North West","Free State","Northern Cape","KwaZulu-Natal"], coversLabel:"Gauteng, Limpopo, NW, FS, NC, KZN" },
      { city:"Cape Town",  type:"Consulate General", lat:-33.9249, lng:18.4241, address:"78 Queen Victoria St, Cape Town 8000",        tel:"+27 21 423 1575", bookingUrl:"https://za.tlscontact.com/", covers:["Western Cape","Eastern Cape"],                                                         coversLabel:"Western Cape, Eastern Cape" }
    ],

    "Turkey": [
      { city:"Ankara",   type:"Embassy",           lat:39.9135, lng:32.8597, address:"Paris Caddesi No. 70, Kavaklidere, Ankara 06680",         tel:"+90 312 455 4545", bookingUrl:"https://tr.tlscontact.com/", covers:["Ankara","Other Provinces"],                                                coversLabel:"Ankara + Central/East Turkey" },
      { city:"Istanbul", type:"Consulate General", lat:41.0482, lng:28.9932, address:"Büyükdere Cad. No.12, Levent, Istanbul 34330",            tel:"+90 212 334 8730", bookingUrl:"https://tr.tlscontact.com/", covers:["Istanbul","Bursa","Izmir","Antalya","Konya","Adana","Mersin","Trabzon"], coversLabel:"Istanbul + Western/Coastal Turkey" }
    ],

    "Kenya":       [{ city:"Nairobi",       type:"Embassy",           lat:-1.2683,   lng:36.8121,   address:"Barclays Plaza, Loita St, Nairobi",                             tel:"+254 20 277 8000", bookingUrl:"https://ke.tlscontact.com/",  covers:[], coversLabel:"All Kenya & East Africa" }],
    "Ghana":       [{ city:"Accra",         type:"Embassy",           lat:5.5717,    lng:-0.1969,   address:"Blvd du Maréchal Leclerc, Cantonment, Accra",                  tel:"+233 30 277 4480", bookingUrl:"https://gh.tlscontact.com/",  covers:[], coversLabel:"All Ghana & West Africa" }],
    "Egypt":       [{ city:"Cairo",         type:"Embassy",           lat:30.0617,   lng:31.2208,   address:"29 Guizeh St, Giza, Cairo",                                    tel:"+20 2 3567 2000",  bookingUrl:"https://eg.tlscontact.com/",  covers:[], coversLabel:"All Egypt" }],
    "Philippines": [{ city:"Manila",        type:"Embassy",           lat:14.5547,   lng:121.0244,  address:"16F Pacific Star Building, Sen. Gil Puyat Ave, Makati",        tel:"+63 2 8857 6900",  bookingUrl:"https://ph.tlscontact.com/",  covers:[], coversLabel:"All Philippines" }],
    "Indonesia":   [{ city:"Jakarta",       type:"Embassy",           lat:-6.1869,   lng:106.8326,  address:"Jl. M.H. Thamrin 20, Jakarta 10350",                          tel:"+62 21 2355 7600", bookingUrl:"https://id.tlscontact.com/",  covers:[], coversLabel:"All Indonesia" }],
    "Vietnam":     [{ city:"Hanoi",         type:"Embassy",           lat:21.0318,   lng:105.8392,  address:"49 Ba Trieu St, Hoan Kiem District, Hanoi",                    tel:"+84 24 3944 5700", bookingUrl:"https://vn.tlscontact.com/",  covers:[], coversLabel:"Vietnam (apply at nearest office)" }],
    "Thailand":    [{ city:"Bangkok",       type:"Embassy",           lat:13.7267,   lng:100.5438,  address:"35 Wireless Rd (Witthayu), Lumpini, Bangkok 10330",            tel:"+66 2 657 5100",   bookingUrl:"https://th.tlscontact.com/",  covers:[], coversLabel:"All Thailand" }],
    "Brazil":      [
      { city:"Brasília",   type:"Embassy",           lat:-15.7801, lng:-47.9292, address:"SES, Av. das Nações, Lote 4, Brasília - DF",             tel:"+55 61 3222 0700", bookingUrl:"https://br.tlscontact.com/", covers:[], coversLabel:"All Brazil (embassy)" },
      { city:"São Paulo",  type:"Consulate General", lat:-23.5505, lng:-46.6333, address:"Av. Paulista 1842, 18º Andar, São Paulo SP",             tel:"+55 11 3371 5400", bookingUrl:"https://br.tlscontact.com/", covers:[], coversLabel:"São Paulo state + South Brazil" }
    ],
    "Mexico":      [{ city:"Mexico City",   type:"Embassy",           lat:19.4326,   lng:-99.1332,  address:"Campos Elíseos 339, Polanco, Mexico City 11560",               tel:"+52 55 9171 9700", bookingUrl:"https://mx.tlscontact.com/",  covers:[], coversLabel:"All Mexico" }],
    "Singapore":   [{ city:"Singapore",     type:"Embassy",           lat:1.3051,    lng:103.8316,  address:"101-103 Cluny Park Rd, Singapore 259595",                     tel:"+65 6880 7800",    bookingUrl:"https://sg.tlscontact.com/",  covers:[], coversLabel:"Singapore & Surrounding Region" }],
    "Malaysia":    [{ city:"Kuala Lumpur",  type:"Embassy",           lat:3.1542,    lng:101.7090,  address:"196 Jalan Ampang, Kuala Lumpur 50450",                        tel:"+60 3 2053 5500",  bookingUrl:"https://my.tlscontact.com/",  covers:[], coversLabel:"All Malaysia" }],
    "Japan":       [{ city:"Tokyo",         type:"Embassy",           lat:35.6405,   lng:139.7259,  address:"4-11-44 Minami-Azabu, Minato-ku, Tokyo 106-8514",             tel:"+81 3 5798 6000",  bookingUrl:"https://jp.tlscontact.com/",  covers:[], coversLabel:"All Japan" }],
    "South Korea": [{ city:"Seoul",         type:"Embassy",           lat:37.5384,   lng:126.9654,  address:"30 Hap-dong, Seodaemun-gu, Seoul 03732",                      tel:"+82 2 3149 4300",  bookingUrl:"https://kr.tlscontact.com/",  covers:[], coversLabel:"All South Korea" }],
    "Morocco": [
      { city:"Rabat",       type:"Embassy",           lat:34.0174, lng:-6.8428, address:"3 Rue Sahnoun, Agdal, Rabat 10100",                  tel:"+212 5 377 8922", bookingUrl:"https://ma.tlscontact.com/", covers:[], coversLabel:"Rabat, Casablanca + North Morocco" },
      { city:"Casablanca",  type:"Consulate General", lat:33.5892, lng:-7.6033, address:"Rond-Point Hassan II, Casablanca",                  tel:"+212 5 222 2800", bookingUrl:"https://ma.tlscontact.com/", covers:[], coversLabel:"Casablanca + South Morocco" }
    ],
    "Sri Lanka":   [{ city:"Colombo",       type:"Embassy",           lat:6.9108,    lng:79.8555,   address:"89 Rosmead Place, Colombo 07",                                 tel:"+94 11 269 8815",  bookingUrl:"https://lk.tlscontact.com/",  covers:[], coversLabel:"All Sri Lanka" }],
    "Nepal":       [{ city:"Kathmandu",     type:"Embassy",           lat:27.7293,   lng:85.3147,   address:"Lazimpat, Kathmandu 44600",                                    tel:"+977 1 441 2332",  bookingUrl:"https://np.tlscontact.com/",  covers:[], coversLabel:"All Nepal" }],
    "Qatar":       [{ city:"Doha",          type:"Embassy",           lat:25.2854,   lng:51.5310,   address:"Al Luqta St, Diplomatic Area, Doha",                           tel:"+974 4483 9700",   bookingUrl:"https://qa.tlscontact.com/",  covers:[], coversLabel:"All Qatar" }],
    "Kuwait":      [{ city:"Kuwait City",   type:"Embassy",           lat:29.3759,   lng:47.9774,   address:"Block 1, Istiqlal St, Kuwait City",                            tel:"+965 2257 1061",   bookingUrl:"https://kw.tlscontact.com/",  covers:[], coversLabel:"All Kuwait" }]
  },

  /* ═══════════════════════════════════════════════════════
     GERMANY
  ═══════════════════════════════════════════════════════ */
  "Germany": {

    "United States": [
      { city:"New York",      type:"Consulate General", lat:40.7484,  lng:-73.9967,  address:"871 United Nations Plaza, New York, NY 10017",          tel:"+1 212-610-9700", bookingUrl:"https://new-york.diplo.de/",     covers:["New York","New Jersey","Connecticut","Rhode Island","Massachusetts","Vermont","New Hampshire","Maine","Pennsylvania","Delaware"],                                                                                                     coversLabel:"NY, NJ, CT, MA, RI, VT, NH, ME, PA, DE" },
      { city:"Washington DC", type:"Embassy",           lat:38.9173,  lng:-77.0530,  address:"4645 Reservoir Rd NW, Washington, DC 20007",             tel:"+1 202-298-4000", bookingUrl:"https://washington.diplo.de/",  covers:["Washington D.C.","Maryland","Virginia","West Virginia"],                                                                                                                                                                     coversLabel:"DC, MD, VA, WV" },
      { city:"Chicago",       type:"Consulate General", lat:41.8858,  lng:-87.6181,  address:"676 N Michigan Ave, Chicago, IL 60611",                  tel:"+1 312-202-0480", bookingUrl:"https://chicago.diplo.de/",     covers:["Illinois","Indiana","Ohio","Michigan","Wisconsin","Minnesota","Iowa","Missouri","North Dakota","South Dakota","Nebraska","Kansas","Kentucky"],                                                                                          coversLabel:"IL, IN, OH, MI, WI, MN, IA, MO + Midwest" },
      { city:"Houston",       type:"Consulate General", lat:29.7543,  lng:-95.3677,  address:"1330 Post Oak Blvd, Houston, TX 77056",                  tel:"+1 713-627-7770", bookingUrl:"https://houston.diplo.de/",     covers:["Texas","Oklahoma","Arkansas","Louisiana","Mississippi"],                                                                                                                                                                      coversLabel:"TX, OK, AR, LA, MS" },
      { city:"Atlanta",       type:"Consulate General", lat:33.7490,  lng:-84.3880,  address:"3520 Piedmont Rd NE, Atlanta, GA 30305",                 tel:"+1 404-659-4760", bookingUrl:"https://atlanta.diplo.de/",     covers:["Georgia","Florida","South Carolina","North Carolina","Tennessee","Alabama"],                                                                                                                                                      coversLabel:"GA, FL, SC, NC, TN, AL" },
      { city:"Los Angeles",   type:"Consulate General", lat:34.0635,  lng:-118.3586, address:"6222 Wilshire Blvd, Los Angeles, CA 90048",              tel:"+1 323-930-2703", bookingUrl:"https://losangeles.diplo.de/",  covers:["Arizona","Nevada","Hawaii"],                                                                                                                                                                                                  coversLabel:"CA (South), AZ, NV, HI" },
      { city:"San Francisco", type:"Consulate General", lat:37.7906,  lng:-122.4128, address:"1960 Jackson St, San Francisco, CA 94109",               tel:"+1 415-775-1061", bookingUrl:"https://san-francisco.diplo.de/",covers:["California","Oregon","Washington","Idaho","Montana","Wyoming","Alaska","Utah","Colorado","New Mexico"],                                                                                                                          coversLabel:"CA (North), OR, WA, ID, MT, WY, AK, UT, CO, NM" }
    ],

    "India": [
      { city:"New Delhi",  type:"Embassy",           lat:28.5979, lng:77.1713, address:"6/50G Shantipath, Chanakyapuri, New Delhi 110021",              tel:"+91 11 4419 9199", bookingUrl:"https://india.diplo.de/", covers:["Delhi","Punjab","Haryana","Himachal Pradesh","Uttarakhand","Rajasthan","Jammu and Kashmir","Ladakh","Chandigarh"], coversLabel:"Delhi, Punjab, Haryana, HP, UK, RJ, J&K" },
      { city:"Mumbai",     type:"Consulate General", lat:18.9220, lng:72.8347, address:"10F Hoechst House, Nariman Point, Mumbai 400021",               tel:"+91 22 2283 2422", bookingUrl:"https://india.diplo.de/", covers:["Maharashtra","Goa","Gujarat","Madhya Pradesh","Chhattisgarh"],                                       coversLabel:"Maharashtra, Goa, Gujarat, MP, CG" },
      { city:"Bangalore",  type:"Consulate General", lat:12.9737, lng:77.5929, address:"Prestige Nebula, 9 Cubbon Rd, Bengaluru 560001",               tel:"+91 80 2558 7979", bookingUrl:"https://india.diplo.de/", covers:["Karnataka","Andhra Pradesh","Telangana"],                                                             coversLabel:"Karnataka, AP, Telangana" },
      { city:"Chennai",    type:"Consulate General", lat:13.0473, lng:80.2481, address:"9 Boat Club Rd, R.A. Puram, Chennai 600028",                    tel:"+91 44 2811 2381", bookingUrl:"https://india.diplo.de/", covers:["Tamil Nadu","Kerala","Puducherry"],                                                                  coversLabel:"Tamil Nadu, Kerala, Puducherry" },
      { city:"Kolkata",    type:"Consulate General", lat:22.5192, lng:88.3400, address:"1 Hastings Park Road, Alipore, Kolkata 700027",                 tel:"+91 33 4047 3000", bookingUrl:"https://india.diplo.de/", covers:["West Bengal","Odisha","Assam","Bihar","Jharkhand"],                                                  coversLabel:"West Bengal, Odisha, Bihar + NE States" }
    ],

    "United Arab Emirates": [
      { city:"Abu Dhabi", type:"Embassy",           lat:24.4710, lng:54.3643, address:"PO Box 2591, Abu Dhabi",                         tel:"+971 2 644 4693", bookingUrl:"https://www.germany.info/", covers:["Abu Dhabi","Al Ain"],                                                       coversLabel:"Abu Dhabi Emirate" },
      { city:"Dubai",     type:"Consulate General", lat:25.2276, lng:55.2962, address:"German Consulate General, Dubai Business Bay",   tel:"+971 4 397 2333", bookingUrl:"https://www.germany.info/", covers:["Dubai","Sharjah","Ajman","Umm Al-Quwain","Ras Al Khaimah","Fujairah"], coversLabel:"Dubai, Sharjah, Ajman, RAK, Fujairah" }
    ],

    "United Kingdom": [
      { city:"London",    type:"Embassy",           lat:51.4994, lng:-0.1549, address:"23 Belgrave Square, London SW1X 8PZ",         tel:"+44 20 7824 1300", bookingUrl:"https://uk.diplo.de/", covers:["England","Wales","Northern Ireland"], coversLabel:"England, Wales, NI" },
      { city:"Edinburgh", type:"Consulate General", lat:55.9533, lng:-3.1883, address:"16 Eglinton Crescent, Edinburgh EH12 5DG",    tel:"+44 131 337 2323", bookingUrl:"https://uk.diplo.de/", covers:["Scotland"],                           coversLabel:"Scotland" }
    ],

    "Canada": [
      { city:"Ottawa",    type:"Embassy",           lat:45.4215, lng:-75.6927, address:"1 Waverley Street, Ottawa ON K2P 0T8",                       tel:"+1 613-232-1101", bookingUrl:"https://kanada.diplo.de/", covers:["Ontario","Manitoba","Saskatchewan","New Brunswick","Nova Scotia","Prince Edward Island","Newfoundland and Labrador","Northwest Territories","Nunavut"], coversLabel:"Ontario + East & Central Canada" },
      { city:"Toronto",   type:"Consulate General", lat:43.6532, lng:-79.3832, address:"2 Bloor St East, Suite 1410, Toronto ON M4W 1A8",            tel:"+1 416-925-2813", bookingUrl:"https://kanada.diplo.de/", covers:["Ontario"],                                                                                                                                         coversLabel:"Ontario" },
      { city:"Vancouver", type:"Consulate General", lat:49.2827, lng:-123.1207,address:"Suite 704, 999 Canada Place, Vancouver BC V6C 3E1",          tel:"+1 604-684-8377", bookingUrl:"https://kanada.diplo.de/", covers:["British Columbia","Alberta","Yukon"],                                                                                                              coversLabel:"BC, Alberta, Yukon" }
    ],

    "Australia": [
      { city:"Canberra",  type:"Embassy",           lat:-35.3081, lng:149.1243, address:"119 Empire Circuit, Yarralumla, ACT 2600",             tel:"+61 2 6270 1911", bookingUrl:"https://australien.diplo.de/", covers:["Australian Capital Territory","New South Wales","Queensland","Northern Territory"], coversLabel:"ACT, NSW, QLD, NT" },
      { city:"Sydney",    type:"Consulate General", lat:-33.8688, lng:151.2093, address:"Level 13, 100 William St, Sydney NSW 2000",            tel:"+61 2 9328 7733", bookingUrl:"https://australien.diplo.de/", covers:["New South Wales","Queensland"],                                                coversLabel:"NSW, QLD" },
      { city:"Melbourne", type:"Consulate General", lat:-37.8136, lng:144.9631, address:"Level 25, 360 Collins St, Melbourne VIC 3000",         tel:"+61 3 9642 0181", bookingUrl:"https://australien.diplo.de/", covers:["Victoria","Tasmania","South Australia","Western Australia"],                    coversLabel:"VIC, TAS, SA, WA" }
    ],

    "China": [
      { city:"Beijing",   type:"Embassy",           lat:39.9502, lng:116.4737, address:"17 Dongzhimenwai Dajie, Chaoyang District, Beijing 100600", tel:"+86 10 8532 9000", bookingUrl:"https://china.diplo.de/", covers:["Beijing","Tianjin","Hebei","Shanxi","Inner Mongolia","Liaoning","Jilin","Heilongjiang","Shandong","Henan"], coversLabel:"Beijing + North/Northeast China" },
      { city:"Shanghai",  type:"Consulate General", lat:31.2097, lng:121.4589, address:"181 Yongfu Lu, Shanghai 200031",                             tel:"+86 21 3401 0106", bookingUrl:"https://china.diplo.de/", covers:["Shanghai","Jiangsu","Zhejiang","Anhui","Jiangxi","Fujian"],                                             coversLabel:"Shanghai + East China" },
      { city:"Guangzhou", type:"Consulate General", lat:23.1400, lng:113.3020, address:"19F Teem Tower, 208 Tianhe Rd, Guangzhou",                   tel:"+86 20 8565 1088", bookingUrl:"https://china.diplo.de/", covers:["Guangdong","Hainan","Guangxi","Hong Kong SAR","Macao SAR"],                                               coversLabel:"Guangdong, Hainan, Guangxi, HK, Macau" },
      { city:"Chengdu",   type:"Consulate General", lat:30.5728, lng:104.0668, address:"No.3 Zongfu Rd, Jinjiang District, Chengdu 610016",          tel:"+86 28 8526 7069", bookingUrl:"https://china.diplo.de/", covers:["Sichuan","Chongqing","Yunnan","Guizhou","Tibet","Qinghai","Gansu","Ningxia","Xinjiang"],                    coversLabel:"Sichuan, CQ, Yunnan + West/Southwest China" }
    ],

    "Pakistan": [
      { city:"Islamabad", type:"Embassy",           lat:33.6941, lng:73.0617, address:"Diplomatic Enclave, Ramna 5, Islamabad 44000",   tel:"+92 51 208 0174", bookingUrl:"https://pakistan.diplo.de/", covers:["Islamabad Capital Territory","Punjab","Khyber Pakhtunkhwa","Azad Kashmir","Gilgit-Baltistan"], coversLabel:"Islamabad, Punjab, KPK, AJK" },
      { city:"Karachi",   type:"Consulate General", lat:24.8145, lng:67.0333, address:"Khayaban-e-Roomi 8, Clifton, Karachi 75600",     tel:"+92 21 3530 0516", bookingUrl:"https://pakistan.diplo.de/", covers:["Sindh","Balochistan"],                                                                    coversLabel:"Sindh, Balochistan" }
    ],

    "Bangladesh": [{ city:"Dhaka", type:"Embassy", lat:23.7984, lng:90.4115, address:"Road 24, House 1, Baridhara, Dhaka 1212",  tel:"+880 2 885 3521", bookingUrl:"https://dhaka.diplo.de/",     covers:[], coversLabel:"All Bangladesh" }],

    "Saudi Arabia": [
      { city:"Riyadh", type:"Embassy",            lat:24.6866, lng:46.7201, address:"PO Box 94001, Riyadh 11693",          tel:"+966 11 488 0700", bookingUrl:"https://saudi-arabien.diplo.de/", covers:[], coversLabel:"All Saudi Arabia (embassy)" },
      { city:"Jeddah", type:"Consulate General",  lat:21.5651, lng:39.1767, address:"Al-Hamra District, Jeddah",          tel:"+966 12 667 1000", bookingUrl:"https://saudi-arabien.diplo.de/", covers:["Mecca","Asir","Jizan"], coversLabel:"Jeddah, Mecca, Asir, Jizan" }
    ],

    "Nigeria": [
      { city:"Abuja", type:"Embassy",           lat:9.0491,  lng:7.4884, address:"9 Terrace Hill Crescent, Asokoro, Abuja",               tel:"+234 9 461 9800", bookingUrl:"https://nigeria.diplo.de/", covers:[], coversLabel:"All Nigeria" },
      { city:"Lagos", type:"Consulate General", lat:6.4295,  lng:3.4374, address:"Walter Carrington Crescent, Victoria Island, Lagos",    tel:"+234 1 277 2100", bookingUrl:"https://nigeria.diplo.de/", covers:[], coversLabel:"Lagos + Southwest Nigeria" }
    ],

    "South Africa": [
      { city:"Pretoria",  type:"Embassy",           lat:-25.7531, lng:28.2372, address:"180 Blackwood Street, Arcadia, Pretoria 0083",   tel:"+27 12 427 8900", bookingUrl:"https://southafrica.diplo.de/", covers:["Gauteng","Limpopo","Mpumalanga","North West","Free State","KwaZulu-Natal","Northern Cape"], coversLabel:"Gauteng, Limpopo, KZN + North SA" },
      { city:"Cape Town", type:"Consulate General", lat:-33.9189, lng:18.4233, address:"2nd Floor, Mutual Square, Cape Town 8000",       tel:"+27 21 405 3000", bookingUrl:"https://southafrica.diplo.de/", covers:["Western Cape","Eastern Cape"],                                                          coversLabel:"Western Cape, Eastern Cape" }
    ],

    "Turkey": [
      { city:"Ankara",   type:"Embassy",           lat:39.9028, lng:32.8655, address:"Atatürk Bulvarı No.114, Kavaklidere, Ankara 06680",    tel:"+90 312 455 5100", bookingUrl:"https://tuerkei.diplo.de/", covers:["Ankara","Other Provinces"],                                                 coversLabel:"Ankara + Central/East Turkey" },
      { city:"Istanbul", type:"Consulate General", lat:41.0322, lng:28.9764, address:"Inönü Cad.16-18, Taksim, Istanbul 34437",             tel:"+90 212 334 6100", bookingUrl:"https://tuerkei.diplo.de/", covers:["Istanbul","Bursa","Izmir","Antalya","Other Provinces"], coversLabel:"Istanbul + Western/Coastal Turkey" }
    ],

    "Philippines": [{ city:"Manila",      type:"Embassy", lat:14.5561,  lng:121.0154, address:"25F Tower 2, RCBC Plaza, Ayala Ave, Makati",                  tel:"+63 2 702 9000",   bookingUrl:"https://manila.diplo.de/",     covers:[], coversLabel:"All Philippines" }],
    "Indonesia":   [{ city:"Jakarta",     type:"Embassy", lat:-6.2028,  lng:106.8212, address:"Jl. M.H. Thamrin 1, Jakarta 10310",                          tel:"+62 21 3985 5000", bookingUrl:"https://jakarta.diplo.de/",    covers:[], coversLabel:"All Indonesia" }],
    "Brazil":      [
      { city:"Brasília",  type:"Embassy",           lat:-15.8101, lng:-47.9106, address:"SES Av. das Nações Lote 25, Brasília DF",   tel:"+55 61 3442 7280", bookingUrl:"https://brasilia.diplo.de/",   covers:[], coversLabel:"All Brazil (embassy)" },
      { city:"São Paulo", type:"Consulate General", lat:-23.5629, lng:-46.6544, address:"Rua Prof. Atilio Innocenti 110, SP",        tel:"+55 11 3094 2644", bookingUrl:"https://saopaulo.diplo.de/",   covers:[], coversLabel:"São Paulo + South Brazil" }
    ],
    "Mexico":      [{ city:"Mexico City", type:"Embassy", lat:19.4374,  lng:-99.1820, address:"Horacio 1506, Col. Los Morales, Mexico City 11510",           tel:"+52 55 5283 2200", bookingUrl:"https://mexiko-stadt.diplo.de/",covers:[], coversLabel:"All Mexico" }],
    "Singapore":   [{ city:"Singapore",   type:"Embassy", lat:1.3243,   lng:103.8136, address:"50 Raffles Place #29-10, Singapore 048623",                  tel:"+65 6533 6002",    bookingUrl:"https://singapur.diplo.de/",   covers:[], coversLabel:"Singapore" }],
    "Malaysia":    [{ city:"Kuala Lumpur",type:"Embassy", lat:3.1539,   lng:101.7036, address:"3 Jalan U Thant, Kuala Lumpur 55000",                        tel:"+60 3 2170 9666",  bookingUrl:"https://kuala-lumpur.diplo.de/",covers:[], coversLabel:"All Malaysia" }],
    "Japan":       [
      { city:"Tokyo", type:"Embassy",           lat:35.6476, lng:139.7340, address:"4-5-10 Minami-Azabu, Minato-ku, Tokyo 106-0047",                         tel:"+81 3 5791 7700", bookingUrl:"https://japan.diplo.de/", covers:[], coversLabel:"All Japan (embassy)" },
      { city:"Osaka", type:"Consulate General", lat:34.6937, lng:135.5022, address:"3F Daibiru Honkan, 2-1-61 Nakanoshima, Osaka 530-0005",                 tel:"+81 6 6440 5070", bookingUrl:"https://japan.diplo.de/", covers:[], coversLabel:"Osaka, Kobe, Kyoto + West Japan" }
    ],
    "South Korea": [{ city:"Seoul",       type:"Embassy", lat:37.5382,  lng:126.9736, address:"308-5 Dongbinggo-dong, Yongsan-gu, Seoul 04350",              tel:"+82 2 748 4114",   bookingUrl:"https://seoul.diplo.de/",      covers:[], coversLabel:"All South Korea" }],
    "Kenya":       [{ city:"Nairobi",     type:"Embassy", lat:-1.2800,  lng:36.8170,  address:"Ludwig-Krapf-Strasse, Upper Hill, Nairobi",                   tel:"+254 20 426 2100", bookingUrl:"https://nairobi.diplo.de/",    covers:[], coversLabel:"All Kenya & East Africa" }],
    "Egypt":       [{ city:"Cairo",       type:"Embassy", lat:30.0622,  lng:31.2219,  address:"8 Hassan Sabri St, Zamalek, Cairo 11211",                     tel:"+20 2 2728 2000",  bookingUrl:"https://kairo.diplo.de/",      covers:[], coversLabel:"All Egypt" }],
    "Vietnam":     [{ city:"Hanoi",       type:"Embassy", lat:21.0283,  lng:105.8343, address:"29 Tran Phu Street, Ba Dinh, Hanoi",                          tel:"+84 24 3845 3836", bookingUrl:"https://hanoi.diplo.de/",      covers:[], coversLabel:"All Vietnam" }],
    "Thailand":    [{ city:"Bangkok",     type:"Embassy", lat:13.7257,  lng:100.5425, address:"9 South Sathorn Rd, Bangkok 10120",                           tel:"+66 2 287 9000",   bookingUrl:"https://bangkok.diplo.de/",    covers:[], coversLabel:"All Thailand" }],
    "Morocco":     [{ city:"Rabat",       type:"Embassy", lat:34.0195,  lng:-6.8428,  address:"7 Zanqat Madnine, Agdal, Rabat",                              tel:"+212 5 377 3950",  bookingUrl:"https://rabat.diplo.de/",      covers:[], coversLabel:"All Morocco" }]
  },

  /* ═══════════════════════════════════════════════════════
     NORWAY
  ═══════════════════════════════════════════════════════ */
  "Norway": {

    "United States": [
      { city:"New York",      type:"Consulate General", lat:40.7484,  lng:-73.9967,  address:"825 Third Ave, New York, NY 10022",          tel:"+1 212-421-7333", bookingUrl:"https://www.vfsglobal.com/", covers:["New York","New Jersey","Pennsylvania","Delaware","Maryland","Virginia","West Virginia","Washington D.C.","Massachusetts","Connecticut","Rhode Island","Vermont","New Hampshire","Maine","Ohio","Indiana","Michigan","Wisconsin","Minnesota","Iowa","Missouri","Illinois","North Dakota","South Dakota","Nebraska","Kansas","Kentucky"], coversLabel:"East & Midwest USA" },
      { city:"San Francisco", type:"Consulate General", lat:37.7906,  lng:-122.4128, address:"20 California St, San Francisco, CA 94111",   tel:"+1 415-986-0766", bookingUrl:"https://www.vfsglobal.com/", covers:["California","Oregon","Washington","Idaho","Montana","Wyoming","Alaska","Hawaii","Arizona","Nevada","New Mexico","Colorado","Utah","Texas","Oklahoma","Arkansas","Louisiana","Mississippi","Alabama","Georgia","Florida","South Carolina","North Carolina","Tennessee"],                                                                 coversLabel:"West, South & Pacific USA" }
    ],

    "India": [
      { city:"New Delhi", type:"Embassy",           lat:28.5917, lng:77.1762, address:"50C Shantipath, Chanakyapuri, New Delhi 110021",  tel:"+91 11 4600 4600", bookingUrl:"https://www.vfsglobal.com/", covers:["Delhi","Punjab","Haryana","Himachal Pradesh","Uttarakhand","Rajasthan","Jammu and Kashmir","Ladakh","Chandigarh","Uttar Pradesh"], coversLabel:"Delhi, Punjab, Haryana + North India" },
      { city:"Mumbai",    type:"Consulate General", lat:18.9387, lng:72.8284, address:"Naman Centre, BKC, Mumbai 400051",               tel:"+91 22 2281 4567", bookingUrl:"https://www.vfsglobal.com/", covers:["Maharashtra","Goa","Gujarat","Madhya Pradesh","Chhattisgarh","Karnataka","Andhra Pradesh","Telangana","Tamil Nadu","Kerala","Odisha","West Bengal","Bihar","Jharkhand","Assam"], coversLabel:"Mumbai + South/East India" }
    ],

    "United Arab Emirates": [
      { city:"Abu Dhabi", type:"Embassy",           lat:24.4635, lng:54.3682, address:"Norwegian Embassy, Abu Dhabi",                  tel:"+971 2 627 5800", bookingUrl:"https://www.vfsglobal.com/", covers:["Abu Dhabi","Al Ain"],                                                       coversLabel:"Abu Dhabi Emirate" },
      { city:"Dubai",     type:"Consulate General", lat:25.1908, lng:55.2786, address:"Norwegian Consulate General, Dubai",            tel:"+971 4 430 9400", bookingUrl:"https://www.vfsglobal.com/", covers:["Dubai","Sharjah","Ajman","Umm Al-Quwain","Ras Al Khaimah","Fujairah"], coversLabel:"Dubai + Northern Emirates" }
    ],

    "United Kingdom": [
      { city:"London", type:"Embassy", lat:51.4979, lng:-0.1619, address:"25 Belgrave Square, London SW1X 8QD", tel:"+44 20 7591 5500", bookingUrl:"https://www.vfsglobal.com/", covers:["England","Scotland","Wales","Northern Ireland"], coversLabel:"England, Scotland, Wales, Northern Ireland" }
    ],

    "Canada": [
      { city:"Ottawa",    type:"Embassy",           lat:45.4273, lng:-75.7031, address:"150 Metcalfe St, Ottawa ON K2P 1P1",           tel:"+1 613-238-6571", bookingUrl:"https://www.vfsglobal.com/", covers:["Ontario","Quebec","New Brunswick","Nova Scotia","Prince Edward Island","Newfoundland and Labrador","Manitoba","Saskatchewan"], coversLabel:"East & Central Canada" },
      { city:"Vancouver", type:"Consulate General", lat:49.2827, lng:-123.1207,address:"1090 W Georgia St, Vancouver BC V6E 3V7",     tel:"+1 604-682-7977", bookingUrl:"https://www.vfsglobal.com/", covers:["British Columbia","Alberta","Yukon","Northwest Territories","Nunavut"],                                           coversLabel:"BC, Alberta, Territories" }
    ],

    "Australia": [
      { city:"Canberra", type:"Embassy",  lat:-35.3125, lng:149.1220, address:"17 Hunter Street, Yarralumla, ACT 2600",      tel:"+61 2 6273 3444", bookingUrl:"https://www.vfsglobal.com/", covers:["Australian Capital Territory","New South Wales","Queensland","Northern Territory","Western Australia","South Australia","Tasmania","Victoria"], coversLabel:"All Australia (embassy)" },
      { city:"Sydney",   type:"Consulate",lat:-33.8688, lng:151.2093, address:"Level 5, 10 Shelley St, Sydney NSW 2000",    tel:"+61 2 9241 1380", bookingUrl:"https://www.vfsglobal.com/", covers:["New South Wales","Queensland"],                                                                                                   coversLabel:"NSW, QLD" }
    ],

    "China":       [{ city:"Beijing",     type:"Embassy", lat:39.9542,  lng:116.4478, address:"1 Sanlitun Dongyi Jie, Chaoyang District, Beijing 100600",   tel:"+86 10 8531 6000", bookingUrl:"https://www.vfsglobal.com/", covers:[], coversLabel:"All China (embassy)" }],
    "Pakistan":    [{ city:"Islamabad",   type:"Embassy", lat:33.7032,  lng:73.0578,  address:"Street 19, Diplomatic Enclave, Islamabad",                    tel:"+92 51 209 3400",  bookingUrl:"https://www.vfsglobal.com/", covers:[], coversLabel:"All Pakistan" }],
    "Bangladesh":  [{ city:"Dhaka",       type:"Embassy", lat:23.7834,  lng:90.4092,  address:"House 9, Road 111, Gulshan-2, Dhaka 1212",                   tel:"+880 2 8831803",   bookingUrl:"https://www.vfsglobal.com/", covers:[], coversLabel:"All Bangladesh" }],
    "Saudi Arabia":[{ city:"Riyadh",      type:"Embassy", lat:24.6774,  lng:46.6793,  address:"Diplomatic Quarter, Riyadh",                                  tel:"+966 11 488 1904", bookingUrl:"https://www.vfsglobal.com/", covers:[], coversLabel:"All Saudi Arabia" }],
    "Nigeria":     [{ city:"Abuja",       type:"Embassy", lat:9.0558,   lng:7.5113,   address:"Plot 1303, IBB Way, Abuja",                                   tel:"+234 9 314 6477",  bookingUrl:"https://www.vfsglobal.com/", covers:[], coversLabel:"All Nigeria" }],
    "South Africa":[{ city:"Pretoria",    type:"Embassy", lat:-25.7744, lng:28.2041,  address:"Olifantsfontein Rd, Menlyn, Pretoria",                        tel:"+27 12 342 6100",  bookingUrl:"https://www.vfsglobal.com/", covers:[], coversLabel:"All South Africa" }],
    "Turkey": [
      { city:"Ankara",   type:"Embassy",           lat:39.9078, lng:32.8525, address:"Kirmizi Gül Sokak No. 17, Gaziosmanpasa, Ankara",        tel:"+90 312 405 7600", bookingUrl:"https://www.vfsglobal.com/", covers:[], coversLabel:"All Turkey (embassy)" },
      { city:"Istanbul", type:"Consulate General", lat:41.0492, lng:29.0176, address:"Postane Mah. Istiklal Cad. No. 374, Beyoglu, Istanbul",  tel:"+90 212 334 7700", bookingUrl:"https://www.vfsglobal.com/", covers:[], coversLabel:"Istanbul + Western Turkey" }
    ],
    "Philippines": [{ city:"Manila",      type:"Embassy", lat:14.5540,  lng:121.0183, address:"21st Floor, Petron MegaPlaza, Sen. Gil Puyat Ave, Makati",   tel:"+63 2 8887 8500",  bookingUrl:"https://www.vfsglobal.com/", covers:[], coversLabel:"All Philippines" }],
    "Indonesia":   [{ city:"Jakarta",     type:"Embassy", lat:-6.2145,  lng:106.8093, address:"Jl. Diponegoro 47, Menteng, Jakarta 10310",                  tel:"+62 21 3190 0100", bookingUrl:"https://www.vfsglobal.com/", covers:[], coversLabel:"All Indonesia" }],
    "Malaysia":    [{ city:"Kuala Lumpur",type:"Embassy", lat:3.1566,   lng:101.7210, address:"53 Jalan Utama, Kuala Lumpur 50480",                         tel:"+60 3 2168 4444",  bookingUrl:"https://www.vfsglobal.com/", covers:[], coversLabel:"All Malaysia" }],
    "Kenya":       [{ city:"Nairobi",     type:"Embassy", lat:-1.2607,  lng:36.8127,  address:"Riverside Drive, Nairobi",                                    tel:"+254 20 421 5000", bookingUrl:"https://www.vfsglobal.com/", covers:[], coversLabel:"All Kenya & East Africa" }]
  }

}; // end CONSULATE_DATA