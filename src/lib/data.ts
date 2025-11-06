
import type { Attraction, Food, Guide, Event, User, Badge, Culture } from './types';

const DISTRICTS: string[] = [
  "Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Boudh", "Cuttack", "Deogarh", 
  "Dhenkanal", "Gajapati", "Ganjam", "Jagatsinghpur", "Jajpur", "Jharsuguda", "Kalahandi", 
  "Kandhamal", "Kendrapara", "Kendujhar", "Khordha", "Koraput", "Malkangiri", "Mayurbhanj", 
  "Nabarangpur", "Nayagarh", "Nuapada", "Puri", "Rayagada", "Sambalpur", "Subarnapur", "Sundargarh"
];

// Mock Data
const ATTRACTIONS: Attraction[] = [
  // Angul
  {
    id: 'attraction-deulajhari', name: 'Deulajhari Temple', type: 'temple',
    location: { lat: 20.97, lng: 84.8, district: 'Angul' },
    images: ['https://upload.wikimedia.org/wikipedia/commons/3/38/Deulajhari_Angul.JPG',
      'https://tripxl.com/blog/wp-content/uploads/2024/09/Taptapani-Hot-Spring.jpg'
    ], short_desc: 'Famous for its hot springs and ancient Shiva temple complex.',
    best_time: 'October to March', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'The temple has 24 hot springs, and bathing in them is believed to cure skin diseases.',
    impact: { households_supported: 50 }, related_foods: [],
  },
  {
    id: 'attraction-tikarpada', name: 'Tikarpada Wildlife Sanctuary', type: 'wildlife',
    location: { lat: 20.64, lng: 84.78, district: 'Angul' },
    images: ['https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/ca/ce/5e/caption.jpg?w=1400&h=-1&s=1',
      'https://media-cdn.tripadvisor.com/media/photo-s/07/8c/78/a0/seeing-a-giant-crocodile.jpg'
    ], short_desc: 'Home to the Gharial crocodile and the Satkosia gorge on the Mahanadi river.',
    best_time: 'November to April', avg_stay_mins: 240, difficulty: 'Moderate',
    local_story: 'The Satkosia gorge is a stunning 22 km long canyon, perfect for boating and wildlife spotting.',
    impact: { households_supported: 80 }, related_foods: [],
  },
  {
    id: 'attraction-saila-srikhetra', name: 'Saila Srikhetra', type: 'temple',
    location: { lat: 20.85, lng: 85.1, district: 'Angul' },
    images: ['https://pbs.twimg.com/media/FerShKCaAAAFsDz.jpg:large',
      'https://files.yappe.in/place/full/sailashreekhetra-angul-3483949.webp'
    ], short_desc: 'A revered temple in Angul, known as a replica of the famous Puri Jagannath Temple.',
    best_time: 'October to March', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'Built as a smaller-scale replica of the grand Jagannath Temple in Puri, Saila Srikhetra allows devotees in the region to feel connected to Lord Jagannath. The temple complex is a center for spiritual and cultural activities.',
    impact: { households_supported: 60 }, related_foods: [],
  },
  {
    id: 'attraction-hingula-temple', name: 'Hingula Temple', type: 'temple',
    location: { lat: 21.05, lng: 85.15, district: 'Angul' },
    images: ['https://thumbs.dreamstime.com/b/hingula-temple-talcher-odisha-241426113.jpg',
      'https://img3.boatcdn.com/review_img/3340e8472fa497b15fcfe35af0226166'
    ], short_desc: 'A famous Shakti Peetha located in Talcher, known for its unique fire ritual without any fuel.',
    best_time: 'March to April (during Hingula Yatra)', avg_stay_mins: 75, difficulty: 'Easy',
    local_story: 'The goddess Hingula is believed to manifest as a flame. The annual Hingula Yatra is a major festival that attracts thousands of pilgrims from across the state.',
    impact: { households_supported: 90 }, related_foods: [],
  },
  {
    id: 'attraction-ramachandi-temple-angul', name: 'Ramachandi Temple', type: 'temple',
    location: { lat: 20.8, lng: 84.85, district: 'Angul' },
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSngOkWju3QEbNEZzJ4XewJkowatUzoHcaH0A&s',
      'https://content.jdmagicbox.com/v2/comp/angul/s3/9999p6764.6764.220308210642.m6s3/catalogue/maa-ramachandi-temple-kosala-angul-temples-mdb2O8ohtN.jpg'
    ], short_desc: 'An ancient shrine dedicated to Goddess Ramachandi, located amidst serene natural surroundings.',
    best_time: 'October to March', avg_stay_mins: 45, difficulty: 'Easy',
    local_story: 'Local legend says that the deity was originally worshipped inside a cave and was later moved to the current temple. It is a peaceful spot for worship and meditation.',
    impact: { households_supported: 25 }, related_foods: [],
  },
  
  // Balangir 
  {
    id: 'attraction-ranipur-jharial', name: 'Ranipur-Jharial', type: 'heritage',
    location: { lat: 20.31, lng: 82.63, district: 'Balangir' },
    images: ['https://blogger.googleusercontent.com/img/a/AVvXsEjt6nI2-fSD_ocbk4SpXzUCi-uiCEhLabpwRGaIQ6EmJtSmbKf1S1cUZCSsrhX9E1tW_dY5lNiyQDMIdGdRNjOONKM-r0t0XyHAvDCOtwEjgYEp_qS9pBx6w79plbNVtdTbe1lTPeCYmvEIbm0pryRjKIzXIuQazHsubd14J919qgIE-0i_XL17A6nj=w640-h480',
      'https://apps.odishatourism.gov.in/Application/uploadDocuments/UserContribution/user20200409084821132'
    ], short_desc: 'Known as "Soma Tirtha," it features 64 Yogini temples and other ancient shrines.',
    best_time: 'October to March', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'This archaeological site is a confluence of Saivism, Vaisnavism, Tantrism, and Saktism.',
    impact: { households_supported: 30 }, related_foods: [],
  },
  {
    id: 'attraction-gaikhai-dam', name: 'Gaikhai Dam', type: 'local-spot',
    location: { lat: 20.8, lng: 83.5, district: 'Balangir' },
    images: ['https://i.ytimg.com/vi/ORv4oioifvc/maxresdefault.jpg',
      'https://content.jdmagicbox.com/comp/balangir/t6/9999p6652.6652.220519224622.j1t6/catalogue/gaikhai-dam-balangir-tourist-attraction-l83peho2bg.jpg'
    ], short_desc: 'A scenic dam and reservoir offering beautiful panoramic views of the surrounding hills.',
    best_time: 'September to March', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'A perfect place for picnics and nature lovers, the tranquility of the reservoir is its main draw.',
    impact: { households_supported: 20 }, related_foods: [],
  },
  {
    id: 'attraction-turekela-wildlife', name: 'Turekela Wildlife Sanctuary', type: 'wildlife',
    location: { lat: 20.5, lng: 83.2, district: 'Balangir' },
    images: ['https://mytourismguide.com/TouristImage/20200503025540-.jpg',
       'https://i2.wp.com/orissaguide.com/wp-content/uploads/2023/12/Turekela-Wildlife-Sanctuary_0000s_0002_Layer-45-1-1024x768.jpg?ssl=1'],
    short_desc: 'A sanctuary known for its rich flora and fauna, including bears, leopards, and various bird species.',
    best_time: 'November to April', avg_stay_mins: 180, difficulty: 'Moderate',
    local_story: 'Turekela offers a rugged, natural landscape for wildlife enthusiasts and trekkers. It\'s a key habitat for several important species in Western Odisha.',
    impact: { households_supported: 25 }, related_foods: [],
  },
  {
    id: 'attraction-dharapgarh', name: 'Dharapgarh Picnic Spot', type: 'local-spot',
    location: { lat: 20.44, lng: 83.47, district: 'Balangir' },
    images: ['https://content.jdmagicbox.com/v2/comp/balangir/p2/9999p6652.6652.240603194533.a8p2/catalogue/bandupala-small-water-project-titilagarh-balangir-tourist-attraction-APpblHyViJ.jpg',
       'https://content.jdmagicbox.com/comp/balangir/j2/9999p6652.6652.220314010731.m1j2/catalogue/waza-waterfall-balangir-tourist-attraction-AQ5t15H0ox.jpg'],
    short_desc: 'A serene picnic spot featuring a beautiful water body and natural surroundings.',
    best_time: 'September to March', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'A popular weekend getaway for local residents, Dharapgarh offers a peaceful retreat with its tranquil reservoir and scenic beauty.',
    impact: { households_supported: 15 }, related_foods: [],
  },
  {
    id: 'attraction-bhima-dunguri', name: 'Bhima Dunguri', type: 'heritage',
    location: { lat: 20.65, lng: 83.25, district: 'Balangir' },
    images: ['https://pbs.twimg.com/media/FX2RJaVaIAAx8s0.jpg',
       'https://tourmyodisha.com/wp-content/uploads/2021/07/131926612_2706630829551815_5602531350511074389_n-e1627755551838-600x600.jpg'],
    short_desc: 'A historical site with caves and rock formations, believed to be a shelter for the Pandavas.',
    best_time: 'October to February', avg_stay_mins: 90, difficulty: 'Moderate',
    local_story: 'The name "Bhima Dunguri" refers to Bhima, the second Pandava brother. It is said that he and his brothers took refuge in these caves during their exile.',
    impact: { households_supported: 10 }, related_foods: [],
  },

  // Balasore
  {
    id: 'attraction-chandipur-beach', name: 'Chandipur Beach', type: 'beach',
    location: { lat: 21.43, lng: 87.02, district: 'Balasore' },
    images: ['https://images.nativeplanet.com/img/2016/08/1chandipur-29-1472453774.jpg',
      'https://sandpebblestours.com/wp-content/uploads/2018/08/Odisha-beach-tour.jpg'
    ], short_desc: 'A unique beach where the sea recedes up to 5 kilometers during low tide.',
    best_time: 'October to March', avg_stay_mins: 180, difficulty: 'Easy',
    local_story: 'The disappearing sea offers a chance to walk on the seabed and explore marine life.',
    impact: { households_supported: 120 }, related_foods: ['food-seafood'],
  },
  {
    id: 'attraction-panchalingeswar', name: 'Panchalingeswar Temple', type: 'temple',
    location: { lat: 21.41, lng: 86.72, district: 'Balasore' },
    images: ['https://media-cdn.tripadvisor.com/media/photo-p/1b/cc/b1/6a/panchalingeshwar-temple.jpg',
      'https://www.odiaweb.in/wp-content/uploads/2020/12/Panchalingeswar-Temple2-516x450.jpg'
    ], short_desc: 'A scenic hilltop temple where five Shiva lingas are worshipped under a perennial stream.',
    best_time: 'October to April', avg_stay_mins: 120, difficulty: 'Moderate',
    local_story: 'Devotees must lie flat on a rock to touch and worship the lingams, which are constantly bathed by the stream.',
    impact: { households_supported: 60 }, related_foods: [],
  },
  {
    id: 'attraction-langaleswar', name: 'Langaleswar Haraparbati Temple', type: 'temple',
    location: { lat: 21.64, lng: 87.12, district: 'Balasore' },
    images: ['https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/0c/86/88/caption.jpg?w=900&h=500&s=1',
       'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/0c/86/87/caption.jpg?w=1200&h=1200&s=1'],
    short_desc: 'A serene temple dedicated to Lord Shiva, located in a peaceful village environment.',
    best_time: 'October to March', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'This ancient temple is a significant site for local devotees and is known for its tranquil atmosphere, away from the city bustle.',
    impact: { households_supported: 25 }, related_foods: [],
  },
  {
    id: 'attraction-sarisua-waterfall', name: 'Sarisua Waterfall', type: 'waterfall',
    location: { lat: 21.45, lng: 86.65, district: 'Balasore' },
    images: ['https://content3.jdmagicbox.com/v2/comp/balasore/k4/9999p6782.6782.250306015152.v1k4/catalogue/sari-sua-water-fall-kupari-balasore-tourist-attraction-ce3i6i659o.jpg', 'https://pbs.twimg.com/media/F5yG-zfaAAA4k7n.jpg',
      'https://tourmyodisha.com/wp-content/uploads/2025/08/One-of-the-most-amazing-waterfall-sarisua-819x1024.jpg'
    ],
    short_desc: 'A hidden gem in the hills of Balasore, offering a refreshing and picturesque natural escape.',
    best_time: 'September to February', avg_stay_mins: 120, difficulty: 'Moderate',
    local_story: 'Sarisua is a beautiful cascade surrounded by lush greenery, popular among locals for picnics and treks.',
    impact: { households_supported: 10 }, related_foods: [],
  },
  {
    id: 'attraction-blue-lake', name: 'Blue Lake, Mitrapur', type: 'local-spot',
    location: { lat: 21.40, lng: 86.82, district: 'Balasore' },
    images: ['https://content3.jdmagicbox.com/v2/comp/balasore/r3/9999p6782.6782.220321204401.d4r3/catalogue/new-blue-lake-mitrapur-balasore-lodging-services-Fv6hvyOq0f.jpg', 
      'https://content.jdmagicbox.com/v2/comp/balasore/r3/9999p6782.6782.220321204401.d4r3/catalogue/new-blue-lake-mitrapur-balasore-lodging-services-zaHzE1jQQ4.jpg'],
    short_desc: 'A stunningly beautiful lake with clear blue water, formed in an abandoned quarry.',
    best_time: 'October to March', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'This man-made wonder has become a popular spot for photography enthusiasts due to its surreal turquoise waters against the backdrop of rocky cliffs.',
    impact: { households_supported: 5 }, related_foods: [],
  },

  // Bargarh
  {
    id: 'attraction-nrusinghanath', name: 'Nrusinghanath Temple', type: 'temple',
    location: { lat: 20.9, lng: 82.8, district: 'Bargarh' },
    images: ['https://upload.wikimedia.org/wikipedia/commons/1/1b/Nrusinghanath_Temple.JPG',
      'https://media-cdn.tripadvisor.com/media/photo-s/0d/56/f7/10/scenic.jpg'
    ], short_desc: 'A temple at the foot of Gandhamardan Hills, dedicated to a form of Lord Vishnu.',
    best_time: 'All year round', avg_stay_mins: 120, difficulty: 'Moderate',
    local_story: 'The site is mentioned in the Ramayana, and the nearby waterfalls are a major attraction.',
    impact: { households_supported: 60 }, related_foods: [],
  },
  {
    id: 'attraction-aapkhol-waterfall', name: 'Aapkhol Waterfalls', type: 'waterfall',
    location: { lat: 21.23, lng: 82.95, district: 'Bargarh' },
    images: ['https://d34vm3j4h7f97z.cloudfront.net/original/3X/d/3/d3a0adadba95450750a95da885e870e44ad96148.jpeg',
       'https://cdn.tripuntold.com/media/photos/location/2023/07/11/64346fc3-c631-4267-a17d-a7b1e5f537b8.jpg'],
    short_desc: 'A series of beautiful cascading waterfalls located inside the Debrigarh Wildlife Sanctuary.',
    best_time: 'September to February', avg_stay_mins: 150, difficulty: 'Moderate',
    local_story: 'The trek to Aapkhol waterfalls is a rewarding experience for nature lovers, offering pristine jungle scenery and tranquil pools.',
    impact: { households_supported: 15 }, related_foods: [],
  },
  {
    id: 'attraction-debrigarh-sanctuary', name: 'Debrigarh Wildlife Sanctuary', type: 'wildlife',
    location: { lat: 21.50, lng: 83.75, district: 'Bargarh' },
    images: ['https://content.jdmagicbox.com/comp/bargarh/h9/9999p6646.6646.180327033820.a9h9/catalogue/debrigarh-wildlife-sanctuary-bargarh-wildlife-sanctuary-xhosrinrdz.jpg',
       'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/af/c9/3f/waterfall-of-kapildhara.jpg?w=1200&h=-1&s=1'],
    short_desc: 'A wildlife sanctuary flanking the Hirakud Reservoir, famous for its population of Indian Bison (Gaur).',
    best_time: 'November to April', avg_stay_mins: 240, difficulty: 'Easy',
    local_story: 'Freedom fighter Veer Surendra Sai used this dense forest as his hideout during his rebellion against the British.',
    impact: { households_supported: 60 }, related_foods: [],
  },
  {
    id: 'attraction-patharasini-temple', name: 'Patharasini Temple', type: 'temple',
    location: { lat: 21.27, lng: 83.60, district: 'Bargarh' },
    images: ['https://odishatour.in/wp-content/uploads/2021/09/PatharaSini-Temple-Bargarh-2.jpg',
       'https://odishatour.in/wp-content/uploads/2021/09/PatharaSini-Temple-Bargarh-1.jpg'],
    short_desc: 'A unique temple dedicated to Goddess Patharasini, located at the foothills.',
    best_time: 'All year round', avg_stay_mins: 45, difficulty: 'Easy',
    local_story: 'The goddess is revered as the protector of travelers passing through the dense forests, and truck drivers often stop here to pray for a safe journey.',
    impact: { households_supported: 30 }, related_foods: [],
  },
  {
    id: 'attraction-buddha-temple-bargarh', name: 'Buddha Temple, Ganiapali', type: 'temple',
    location: { lat: 21.05, lng: 83.43, district: 'Bargarh' },
    images: ['https://i0.wp.com/www.tusktravel.com/blog/wp-content/uploads/2020/01/Travel-Guide-Buddha-temple-Bodhgaya-Bihar.jpg?fit=950%2C754&ssl=1',
       'https://odishatourism.gov.in/content/dam/tourism/home/discover/attractions/buddhist-sites/buddhist-sites-category/Buddhist%20Sites%20-STB-1.jpg'],
    short_desc: 'A serene Buddhist temple and monastery, reflecting the region\'s historical connection with Buddhism.',
    best_time: 'October to March', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'This site is an active center for Buddhist philosophy and meditation, offering a peaceful retreat.',
    impact: { households_supported: 20 }, related_foods: [],
  },

  // Bhadrak
  {
    id: 'attraction-akhandalamani', name: 'Akhandalamani Temple', type: 'temple',
    location: { lat: 20.73, lng: 86.43, district: 'Bhadrak' },
    images: ['https://static.where-e.com/India/Odisha_State/Akhandalamani-Templearadi_9360d466afda8e37c19a9f0453289bb8.jpg',
      'https://apps.odishatourism.gov.in/Application/uploadDocuments/UserContribution/Thumb20210516_215204.jpg'
    ], short_desc: 'A famous temple dedicated to Lord Shiva, located on the banks of the Baitarani River.',
    best_time: 'All year round', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'The temple is a major pilgrimage site, especially during the festival of Mahashivaratri.',
    impact: { households_supported: 80 }, related_foods: [],
  },
  {
    id: 'attraction-dhamra-port', name: 'Dhamra Port', type: 'local-spot',
    location: { lat: 20.79, lng: 86.97, district: 'Bhadrak' },
    images: ['https://content.jdmagicbox.com/comp/kendrapara/f8/9999p6272.6272.230201223555.q9f8/catalogue/pentha-sea-beach-kendrapara-tourist-attraction-xHP7mQq8xz.jpg',
      'https://www.adaniports.com/-/media/Project/Ports/PortsAndTerminals/PortImage/Dhamra-Port/ALOK8239.jpg?iar=0&hash=73DE80651D7DE4EA90C6F86ECC6333F2'
    ], short_desc: 'A deep-water port that offers a glimpse into modern maritime trade and infrastructure.',
    best_time: 'October to March', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'Located near the confluence of the Dhamra and Baitarani rivers, it is an important commercial hub.',
    impact: { households_supported: 100 }, related_foods: ['food-seafood'],
  },
  {
    id: 'attraction-bhadrakali-temple', name: 'Bhadrakali Temple', type: 'temple',
    location: { lat: 21.06, lng: 86.50, district: 'Bhadrak' },
    images: ['https://tourmyodisha.com/wp-content/uploads/2021/03/93567055_103486071341252_3764722388961329152_o.jpg',
       'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgIKLjgnIhoKChYhjtb_x1BsPbUPz4xC-oHTc3ebs747hxNeQLbXFGPWaeVJCdf2P8pq2blOQj9NgxEZvMLfbgPfJPwr_cpLzo1ouIYiH9bz781LZV9jTfstQvQAmjJIxEpaIswPvSakxC0/w1600/'],
    short_desc: 'A famous Shakti Peetha where Goddess Bhadrakali is worshipped. The district gets its name from this deity.',
    best_time: 'All year round', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'It is believed that a piece of Sati\'s body fell here. The temple is a major pilgrimage center, especially during Kali Puja.',
    impact: { households_supported: 90 }, related_foods: [],
  },
  {
    id: 'attraction-dhamarai-temple', name: 'Dhamarai Temple', type: 'temple',
    location: { lat: 20.78, lng: 86.97, district: 'Bhadrak' },
    images: ['https://tourmyodisha.com/wp-content/uploads/2023/01/dhamarai-temple.jpg',
       'https://knewsodisha.com/wp-content/uploads/2025/01/maa-dhamarai.jpg'],
    short_desc: 'The presiding deity of the Dhamra region, Goddess Dhamarai is worshipped by the fishing community for safety at sea.',
    best_time: 'All year round', avg_stay_mins: 45, difficulty: 'Easy',
    local_story: 'The temple is located near the mouth of the Dhamra river and is an important spiritual site for the local seafaring communities.',
    impact: { households_supported: 50 }, related_foods: [],
  },
  {
    id: 'attraction-biranchi-narayan-temple', name: 'Biranchi Narayan Temple', type: 'temple',
    location: { lat: 21.01, lng: 86.78, district: 'Bhadrak' },
    images: ['https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEirG7EN2P3ZxlJqdJQgmA3m_ukAPkWTQh7tvYYjZoP-RvKPlro8YJmMF1syvU4P8nXhtmKAoW7UP_gNooOoXmkH7m3POCYWTLHDDymmHMFuIEYaZJ9grC2JQ1q56GJZeahcOIxI4RzOvXPnVjeVem7DA6wLYxOesdY7N0_p0fKi0p-j4VDS0JGBeH4A/s1024/2020-12-06.jpg',
       'https://tourmyodisha.com/wp-content/uploads/2021/03/Maa-Dakshineswar-Kali-Temple-Bhadrak-Near-Bhadrak-Bus-Stand-Maa-Bhadrakali-Temple-BhadrakBhadr-2.jpg'],
    short_desc: 'A unique temple dedicated to Biranchi Narayan (another name for Lord Brahma), the creator god.',
    best_time: 'October to March', avg_stay_mins: 45, difficulty: 'Easy',
    local_story: 'This is one of the few temples in India dedicated to Lord Brahma, featuring exquisite wood carvings and architecture.',
    impact: { households_supported: 30 }, related_foods: [],
  },
  
  // Boudh
  {
    id: 'attraction-boudh-buddha', name: 'Boudh Buddha Statue', type: 'heritage',
    location: { lat: 20.83, lng: 84.32, district: 'Boudh' },
    images: ['https://pbs.twimg.com/media/F3u1-2NaEAAh4L3.jpg',
      'https://pbs.twimg.com/media/GMc_XRIbEAA4fkP.jpg:large'
    ], short_desc: 'A colossal seated Buddha statue from the 9th century, signifying the region\'s Buddhist past.',
    best_time: 'October to March', avg_stay_mins: 45, difficulty: 'Easy',
    local_story: 'This statue is a testament to the patronage of Buddhism by the Bhauma-Kara dynasty.',
    impact: { households_supported: 20 }, related_foods: [],
  },
  {
    id: 'attraction-charisambhu-temple', name: 'Chari Sambhu Temple', type: 'temple',
    location: { lat: 20.84, lng: 84.32, district: 'Boudh' },
    images: ['https://upload.wikimedia.org/wikipedia/commons/c/c6/Chari_Sambhu_Temple.jpg',
      'https://tourmyodisha.com/wp-content/uploads/2021/07/16299954_1815629688692649_207838658006126625_o.jpg'
    ], short_desc: 'A 9th-century temple complex dedicated to Lord Shiva with four lingams.',
    best_time: 'October to March', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'These temples showcase early Odishan temple architecture and are a testament to the region\'s rich history.',
    impact: { households_supported: 25 }, related_foods: [],
  },
  {
    id: 'attraction-rameswar-temple', name: 'Rameswar Temple', type: 'temple',
    location: { lat: 20.84, lng: 84.33, district: 'Boudh' },
    images: ['https://live-core-api.travalour.com/common/v1/thumbnail/b508e9a0-32e1-11ea-a2af-0ec82d6f8976?format=webp&width=960',
       'https://tourmyodisha.com/wp-content/uploads/2021/07/53831_199666590165976_2129809414_o.jpg'],
    short_desc: 'A group of three ancient temples on the banks of the Mahanadi River, dedicated to Lord Shiva.',
    best_time: 'October to March', avg_stay_mins: 75, difficulty: 'Easy',
    local_story: 'These temples are excellent examples of the early Kalinga architectural style and are known for their intricate stone carvings.',
    impact: { households_supported: 30 }, related_foods: [],
  },
  {
    id: 'attraction-bhairabi-temple', name: 'Bhairabi Temple', type: 'temple',
    location: { lat: 20.85, lng: 84.20, district: 'Boudh' },
    images: ['https://boudh.odisha.gov.in/sites/default/files/2023-09/1_0.jpg',
       'https://content3.jdmagicbox.com/comp/boudh/d2/9999p6843.6843.141226164350.n3d2/catalogue/devi-bhairabi-pitha-purunakatak-boudh-temples-fj6fudm.jpg'],
    short_desc: 'A powerful Shakti shrine located in a serene setting, dedicated to Goddess Bhairabi.',
    best_time: 'All year round', avg_stay_mins: 45, difficulty: 'Easy',
    local_story: 'The temple attracts devotees from all over the region, especially during Durga Puja and other major festivals.',
    impact: { households_supported: 25 }, related_foods: [],
  },
  {
    id: 'attraction-nayak-pada-cave', name: 'Nayak Pada Cave', type: 'cave',
    location: { lat: 20.75, lng: 84.45, district: 'Boudh' },
    images: ['https://content3.jdmagicbox.com/comp/boudh/v5/9999p6843.6843.220130215447.t9v5/catalogue/nayakpada-cave-birigarh-boudh-tourist-attraction-aabpxqthqx.jpg',
       'https://pbs.twimg.com/media/FB4KljLUUAEG2z9.jpg'],
    short_desc: 'An ancient cave with rock paintings and carvings, offering a glimpse into prehistoric life.',
    best_time: 'October to February', avg_stay_mins: 60, difficulty: 'Moderate',
    local_story: 'This archaeological site is significant for understanding the early human settlements in the region.',
    impact: { households_supported: 10 }, related_foods: [],
  },


  // Cuttack
  {
    id: 'attraction-barabati-fort', name: 'Barabati Fort', type: 'heritage',
    location: { lat: 20.483, lng: 85.883, district: 'Cuttack' },
    images: ['https://upload.wikimedia.org/wikipedia/commons/d/d6/Barabati_Fort_%2C_Cuttack_01.jpg',
      'https://cdn.sanity.io/images/nlpqts3z/production/b88fd4ba3018af490eeb1313d101343b00905f6f-2048x1152.jpg'
    ], short_desc: 'A 13th-century fort ruins with a moat, gate, and the earthen mound of a nine-storied palace.',
    best_time: 'October to March', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'The fort was the center of power in Odisha for centuries, witnessing many historical battles.',
    impact: { households_supported: 40 }, related_foods: ['food-dahibara'],
  },
   {
    id: 'attraction-netaji-museum', name: 'Netaji Birth Place Museum', type: 'heritage',
    location: { lat: 20.47, lng: 85.87, district: 'Cuttack' },
    images: ['https://media-cdn.tripadvisor.com/media/photo-s/16/48/14/b3/the-museum-netaji-birth.jpg',
      'https://indiano.travel/wp-content/uploads/2024/08/Netaji-Birth-Place-Museum.jpg'
    ], short_desc: 'The ancestral home of Subhas Chandra Bose, converted into a museum showcasing his life and the freedom struggle.',
    best_time: 'All year round', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'Explore the galleries filled with photographs, letters, and artifacts from Netaji\'s life.',
    impact: { households_supported: 30 }, related_foods: ['food-dahibara'],
  },
  {
    id: 'attraction-maritime-museum', name: 'Odisha State Maritime Museum', type: 'heritage',
    location: { lat: 20.48, lng: 85.89, district: 'Cuttack' },
    images: ['https://s7ap1.scene7.com/is/image/incredibleindia/odisha-state-maritime-museum-cuttack-odisha-3-attr-hero?qlt=82&ts=1726663545071', 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/c6/22/07/odisha-maritime-museum.jpg?w=1200&h=-1&s=1'], 
    short_desc: 'Located at the site of a historic workshop on the banks of the Mahanadi river, it showcases Odisha\'s rich maritime history.',
    best_time: 'October to March', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'The museum has galleries displaying ancient navigation tools, boats, and artifacts from Odisha\'s trade with Southeast Asia.',
    impact: { households_supported: 50 }, related_foods: ['food-dahibara'],
  },
  {
    id: 'attraction-cuttack-chandi', name: 'Cuttack Chandi Temple', type: 'temple',
    location: { lat: 20.46, lng: 85.86, district: 'Cuttack' },
    images: ['https://s7ap1.scene7.com/is/image/incredibleindia/cuttack-chandi-temple-cuttack-odisha-chandi-temple1-attr-hero?qlt=82&ts=1726663557866', 'https://orissatourism.org/wp-content/uploads/2021/04/Cuttack-Chandi-Temple.jpg'], 
    short_desc: 'The temple of the presiding deity of Cuttack, Goddess Chandi. A major pilgrimage site.',
    best_time: 'All year round', avg_stay_mins: 45, difficulty: 'Easy',
    local_story: 'The temple is especially crowded during the annual Durga Puja festival, which is celebrated with great fervor in Cuttack.',
    impact: { households_supported: 60 }, related_foods: ['food-dahibara'],
  },
  {
    id: 'attraction-dhabaleswar-temple', name: 'Dhabaleswar Temple', type: 'temple',
    location: { lat: 20.57, lng: 85.95, district: 'Cuttack' },
    images: ['https://upload.wikimedia.org/wikipedia/commons/5/5c/Dhabaleswara_temple_Cuttack_Odisha.jpg',
       'https://eastindiantraveller.com/wp-content/uploads/2020/08/dhabaleswar.jpg?w=1024'],
    short_desc: 'A unique island temple dedicated to Lord Shiva, accessible by a long suspension bridge.',
    best_time: 'October to March', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'Located on an island in the Mahanadi river, the temple offers a spiritual experience combined with scenic beauty. The walk across the hanging bridge is an attraction in itself.',
    impact: { households_supported: 70 }, related_foods: ['food-dahibara'],
  },


  // Deogarh
  {
    id: 'attraction-pradhanpat', name: 'Pradhanpat Waterfall', type: 'waterfall',
    location: { lat: 21.49, lng: 84.76, district: 'Deogarh' },
    images: ['https://pbs.twimg.com/media/FR51IDdXoAAafCI.jpg', 'https://www.tourmyindia.com/states/odisha/images/pradhanpat-falls1-1.jpg'], 
    short_desc: 'A picturesque waterfall with stunning natural beauty, a popular picnic spot.',
    best_time: 'October to February', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'The water from this fall was once used for the private use of the royal family of Bamanda.',
    impact: { households_supported: 25 }, related_foods: ['food-dahi-bada','food-daam-aalu','food-machha-ghanta'],
  },
  {
    id: 'attraction-kailash-palace', name: 'Kailash Palace', type: 'heritage',
    location: { lat: 21.48, lng: 84.77, district: 'Deogarh' },
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXPEPl_EulgSQWXfn753GE_iMsi0FcVHxXihIKepIQjgs5eRa5eHMTBt6AcigIo21A3zc&usqp=CAU', 'https://i.ytimg.com/vi/qf-12k5Yg_I/maxresdefault.jpg'], 
    short_desc: 'The former royal residence of the kings of Bamanda, showcasing colonial-era architecture.',
    best_time: 'October to March', avg_stay_mins: 45, difficulty: 'Easy',
    local_story: 'Though now in a state of neglect, the palace reflects the grandeur of the erstwhile princely state.',
    impact: { households_supported: 10 }, related_foods: ['food-dahi-bada','food-daam-aalu','food-machha-ghanta'],
  },
  {
    id: 'attraction-katasar-ghat', name: 'Katasar Ghat', type: 'local-spot',
    location: { lat: 21.35, lng: 84.75, district: 'Deogarh' },
    images: ['https://static.toiimg.com/thumb/msid-70605706,width-550,height-433/70605706.jpg',
       'https://tourmyodisha.com/wp-content/uploads/2021/07/13256319_1410919065601128_6372280743503283618_n-e1625602381957.jpg'],
    short_desc: 'A scenic spot on the river, known for its natural beauty and tranquil environment.',
    best_time: 'October to March', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'A perfect place for picnics and enjoying the serenity of nature. The rocky riverbed adds to its charm.',
    impact: { households_supported: 15 }, related_foods: ['food-dahi-bada','food-daam-aalu','food-machha-ghanta'],
  },
  {
    id: 'attraction-gohira-dam', name: 'Gohira Dam', type: 'local-spot',
    location: { lat: 21.32, lng: 84.58, district: 'Deogarh' },
    images: ['https://www.holidaylandmark.com/india/odisha/assets/images/OdishaImageGallery/dams/gohira-dam/gohira-dam2.jpg',
       'https://www.holidaylandmark.com/india/odisha/assets/images/OdishaImageGallery/dams/gohira-dam/gohira-dam3.jpg'],
    short_desc: 'A picturesque dam offering stunning panoramic views and a peaceful atmosphere for visitors.',
    best_time: 'September to March', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'The vast expanse of the reservoir against the backdrop of hills makes it a popular spot for local tourists and photographers.',
    impact: { households_supported: 20 }, related_foods: ['food-dahi-bada','food-daam-aalu','food-machha-ghanta'],
  },
  {
    id: 'attraction-daragadi-stream', name: 'Daragadi Stream', type: 'local-spot',
    location: { lat: 21.40, lng: 84.80, district: 'Deogarh' },
    images: ['https://content3.jdmagicbox.com/v2/comp/debagarh/i1/9999p6641.6641.220317201738.c6i1/catalogue/daragadi-stream-barkote-debagarh-tourist-attraction-qBSaU9O2B5.jpg',
       'https://content3.jdmagicbox.com/v2/comp/debagarh/i1/9999p6641.6641.220317201738.c6i1/catalogue/daragadi-stream-barkote-debagarh-tourist-attraction-qBSaU9O2B5.jpg'],
    short_desc: 'A serene stream flowing through a rocky landscape, creating small cascades and pools.',
    best_time: 'September to February', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'A lesser-known natural spot perfect for those seeking peace and quiet away from crowded tourist destinations.',
    impact: { households_supported: 5 }, related_foods: ['food-dahi-bada','food-daam-aalu','food-machha-ghanta'],
  },

  // Dhenkanal
  {
    id: 'attraction-kapilash', name: 'Kapilash Temple', type: 'temple',
    location: { lat: 20.9, lng: 85.8, district: 'Dhenkanal' },
    images: ['https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/28/a9/5d/caption.jpg?w=1200&h=1200&s=1',
       'https://content.jdmagicbox.com/comp/dhenkanal/l7/9999p6762.6762.171220225256.h3l7/catalogue/kapilash-dhenkanal-town-dhenkanal-temples-5v2MoJnyxh.jpg'], 
    short_desc: 'Known as the "Kailash of Odisha," a hilltop shrine dedicated to Lord Shiva.',
    best_time: 'October to March', avg_stay_mins: 150, difficulty: 'Moderate',
    local_story: 'One has to climb 1,352 steps or take the winding ghat road to reach the temple.',
    impact: { households_supported: 70 }, related_foods: ['food-bara'],
  },
  {
    id: 'attraction-saptasajya', name: 'Saptasajya', type: 'local-spot',
    location: { lat: 20.73, lng: 85.79, district: 'Dhenkanal' },
    images: ['https://orissatourism.org/wp-content/uploads/2021/04/Saptasajya.jpg', 'https://dhenkanal.nic.in/wp-content/uploads/2018/09/saptasajya-1.jpg'], 
    short_desc: 'A scenic spot with a mythological connection, believed to be the Pandavas\' place of hiding.',
    best_time: 'October to March', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'The name "Saptasajya" means "Seven Beds," referring to the seven hills in the area and the seven sages.',
    impact: { households_supported: 40 }, related_foods: ['food-bara'],
  },
  {
    id: 'attraction-joranda-temple', name: 'Joranda Temple', type: 'temple',
    location: { lat: 20.78, lng: 85.72, district: 'Dhenkanal' },
    images: ['https://live.staticflickr.com/65535/49795195777_8d1d9f61a4_h.jpg',
       'https://apps.odishatourism.gov.in/Application/uploadDocuments/TravelTrailDoc/Thumb_Other20190329_145038.jpg'],
    short_desc: 'The main religious center for the Mahima Dharma, a unique monotheistic faith that originated in Odisha.',
    best_time: 'All year round, especially during Joranda Mela (Jan-Feb)', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'The temple is known for its unique architecture and the eternal flame that is kept burning. Followers practice a simple, non-idolatrous form of worship.',
    impact: { households_supported: 80 }, related_foods: ['food-bara'],
  },
  {
    id: 'attraction-raghunath-temple', name: 'Raghunath Temple', type: 'temple',
    location: { lat: 20.66, lng: 85.85, district: 'Dhenkanal' },
    images: ['https://odishatour.in/wp-content/uploads/2021/04/Raghunath-Jew-Temple-Odagaon-Nayagarh1.jpg',
       'https://files.yappe.in/place/full/raghunath-temple-saptasajya-5057852.webp'],
    short_desc: 'An important temple dedicated to Lord Rama, part of the group of temples in the Saptasajya hills.',
    best_time: 'October to March', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'This temple is part of a larger complex believed to have been the resting place of the Pandavas. The serene location adds to its spiritual appeal.',
    impact: { households_supported: 35 }, related_foods: ['food-bara'],
  },
  {
    id: 'attraction-vishnu-temple', name: 'Vishnu Temple, Saranga', type: 'temple',
    location: { lat: 20.95, lng: 85.60, district: 'Dhenkanal' },
    images: ['https://static2.tripoto.com/media/filter/tst/img/379021/TripDocument/1490861695_bishnu.jpg.webp',
       'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0a/12/c3/46/20160104-113642-largejpg.jpg?w=900&h=-1&s=1'],
    short_desc: 'Features one of the largest reclining statues of Lord Vishnu in India, carved on a riverbed.',
    best_time: 'October to March', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'The massive image of Vishnu, known as Anantasayana, is carved on the rocky bed of the Brahmani river, presenting a magnificent sight.',
    impact: { households_supported: 45 }, related_foods: ['food-bara'],
  },
  
  // Gajapati
  {
    id: 'attraction-jiranga-monastery', name: 'Jiranga Monastery', type: 'heritage',
    location: { lat: 19.11, lng: 84.14, district: 'Gajapati' },
    images: ['https://www.buddhagroove.com/wp-content/uploads/2022/10/Jiranga-Stupa.jpg', 'https://www.esamskriti.com/e/ES-Gallery/3-Padmasambhava-Mahavihara-Monastery-Jirang-Orissa-3.jpg'], 
    short_desc: 'The largest Buddhist monastery in Eastern India, a beautiful center of Tibetan culture.',
    best_time: 'All year round', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'Inaugurated by the Dalai Lama, this monastery is often called the "Little Tibet of Odisha".',
    impact: { households_supported: 50 }, related_foods: ['food-machha-ambila','food-masala-dosa'],
  },
  {
    id: 'attraction-gandahati-waterfall', name: 'Gandahati Waterfall', type: 'waterfall',
    location: { lat: 19.3, lng: 84.3, district: 'Gajapati' },
    images: ['https://gajapati.nic.in/wp-content/uploads/2018/09/gandahati.jpg', 'https://i.ytimg.com/vi/DqfB3i1-12c/maxresdefault.jpg'], 
    short_desc: 'A charming waterfall set amidst lush green forests, known for its scenic beauty.',
    best_time: 'September to March', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'The name "Gandahati" translates to "Elephant Tusk," possibly referring to the shape of the rocks or the presence of elephants in the area.',
    impact: { households_supported: 20 }, related_foods: ['food-machha-ambila','food-masala-dosa'],
  },

  // Ganjam
  {
    id: 'attraction-gopalpur', name: 'Gopalpur-on-Sea', type: 'beach',
    location: { lat: 19.263, lng: 84.896, district: 'Ganjam' },
    images: ['https://preview.redd.it/amazing-view-of-sea-beach-anyone-guess-the-location-v0-axsmn1z1xfid1.jpeg?auto=webp&s=8ef83e4e93270153481e2e0a2c70a425b5a051f5', 'https://toursinodisha.com/wp-content/uploads/2021/04/Gopalpur-tour-package-2.jpg'], 
    short_desc: 'A tranquil beach town that was once a bustling seaport.',
    best_time: 'October to March', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'The old jetty and lighthouse are remnants of its glorious maritime past.',
    impact: { households_supported: 100 }, related_foods: ['food-seafood'],
  },
  {
    id: 'attraction-tara-tarini', name: 'Tara Tarini Temple', type: 'temple',
    location: { lat: 19.48, lng: 84.89, district: 'Ganjam' },
    images: ['https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Maa_Tara_Tarini_Temple.jpg/1200px-Maa_Tara_Tarini_Temple.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Tara-Tarini-Temple.jpg'], 
    short_desc: 'One of the four major ancient Shakti Peethas, located on a hilltop.',
    best_time: 'All year round', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'The temple is dedicated to the twin goddesses Tara and Tarini, considered manifestations of Adi Shakti.',
    impact: { households_supported: 70 }, related_foods: [],
  },
  
  // Jagatsinghpur
  {
    id: 'attraction-paradeep-port', name: 'Paradeep Port & Beach', type: 'beach',
    location: { lat: 20.26, lng: 86.67, district: 'Jagatsinghpur' },
    images: ['https://content.jdmagicbox.com/comp/paradeep/y9/9999p6272.6272.180424174317.s3y9/catalogue/paradip-sea-beach-paradeep-tourist-attraction-wpxz0t721m.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Paradip-Port.jpg'], 
    short_desc: 'A major seaport with a lovely beach and a marine aquarium.',
    best_time: 'October to March', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'It is one of the busiest ports on the East Coast of India, with a charming beach ideal for evening strolls.',
    impact: { households_supported: 150 }, related_foods: ['food-seafood'],
  },
  {
    id: 'attraction-sarala-temple', name: 'Sarala Temple', type: 'temple',
    location: { lat: 20.22, lng: 86.32, district: 'Jagatsinghpur' },
    images: ['https://i.pinimg.com/736x/7e/7b/e9/7e7be95e5bdf8f8c22c8c0631ed8b8a6.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Sarala-Temple.jpg'], 
    short_desc: 'A famous Shakti Peetha dedicated to Goddess Sarala, the patron deity of Odia literature.',
    best_time: 'All year round', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'The temple is closely associated with Sarala Das, the author of the Odia Mahabharata.',
    impact: { households_supported: 40 }, related_foods: ['food-seafood'],
  },
  
  // Jajpur
  {
    id: 'attraction-ratnagiri-buddhist', name: 'Ratnagiri Buddhist Excavations', type: 'heritage',
    location: { lat: 20.644, lng: 86.335, district: 'Jajpur' },
    images: ['https://kevinstandagephotography.wordpress.com/wp-content/uploads/2020/03/ksp_7413.jpg', 'https://odishatourism.gov.in/content/dam/tourism/home/discover/destinations/buddhist-sites/ratnagiri/gallery/2.jpg'], 
    short_desc: 'Part of the "Diamond Triangle" of Buddhist sites, with ancient monasteries and stupas.',
    best_time: 'October to March', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'This was a major center for Buddhist learning and philosophy (Vajrayana).',
    impact: { households_supported: 50 }, related_foods: ['food-chungdi-malai','food-khakra-pitha'],
  },
  {
    id: 'attraction-lalitgiri', name: 'Lalitgiri', type: 'heritage',
    location: { lat: 20.58, lng: 86.26, district: 'Jajpur' },
    images: ['https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Lalitgiri_-_Odisha_-_001.jpg/1280px-Lalitgiri_-_Odisha_-_001.jpg', 'https://odishatourism.gov.in/content/dam/tourism/home/discover/destinations/buddhist-sites/lalitgiri/gallery/2.jpg'], 
    short_desc: 'The earliest Buddhist complex in Odisha, dating back to the 1st century AD.',
    best_time: 'October to March', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'Recent excavations have revealed relics of Buddha within a stupa, making it a major pilgrimage site.',
    impact: { households_supported: 45 }, related_foods: ['food-chungdi-malai','food-khakra-pitha'],
  },
  {
    id: 'attraction-udayagiri-jajpur', name: 'Udayagiri Buddhist Complex', type: 'heritage',
    location: { lat: 20.64, lng: 86.26, district: 'Jajpur' },
    images: ['https://odishatour.in/wp-content/uploads/2021/08/Udayagiri-Buddhist-Complex-Jajpur2.jpg', 'https://odishatourism.gov.in/content/dam/tourism/home/discover/destinations/buddhist-sites/udayagiri/gallery/2.jpg'], 
    short_desc: 'The largest of the "Diamond Triangle" sites, with monasteries, stupas, and intricate sculptures.',
    best_time: 'October to March', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'Udayagiri means "Hill of the Sunrise" and was a prominent Buddhist center of learning.',
    impact: { households_supported: 50 }, related_foods: ['food-chungdi-malai','food-khakra-pitha'],
  },


  // Jharsuguda
  {
    id: 'attraction-koilighughar', name: 'Koilighughar Waterfall', type: 'waterfall',
    location: { lat: 21.89, lng: 84.4, district: 'Jharsuguda' },
    images: ['https://pbs.twimg.com/media/FJTyBwGagAEyd5w?format=jpg&name=large', 'https://orissatourism.org/wp-content/uploads/2021/04/Koilighugar-Waterfall.jpg'], 
    short_desc: 'A beautiful waterfall in a forest setting, with a Shiva lingam inside.',
    best_time: 'October to March', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'The waterfall cascades into a pool and disappears into the ground through a fissure.',
    impact: { households_supported: 20 }, related_foods: ['food-pakhala-with-fish','food-prawn-masala'],
  },
  {
    id: 'attraction-jhadeswar-temple', name: 'Jhadeswar Temple', type: 'temple',
    location: { lat: 21.82, lng: 84.03, district: 'Jharsuguda' },
    images: ['https://content.jdmagicbox.com/v2/comp/jharsuguda/g5/9999p6645.6645.140222211030.z2g5/catalogue/jhadeswar-temple-purani-basti-jharsuguda-temples-zlnV0dkZVL-250.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Jhadeswar-Temple.jpg'], 
    short_desc: 'An ancient Shiva temple located inside a cave, drawing devotees from nearby areas.',
    best_time: 'All year round', avg_stay_mins: 45, difficulty: 'Easy',
    local_story: 'The temple is known for a self-emerged (Swayambhu) Shiva lingam.',
    impact: { households_supported: 15 }, related_foods: ['food-pakhala-with-fish','food-prawn-masala'],
  },

  // Kalahandi
  {
    id: 'attraction-phurlijharan', name: 'Phurlijharan Waterfall', type: 'waterfall',
    location: { lat: 19.85, lng: 83.1, district: 'Kalahandi' },
    images: ['https://content3.jdmagicbox.com/comp/kalahandi/g4/9999p6670.6670.190817231819.v4g4/catalogue/phurlijharan-waterfall-kalahandi-tourist-attraction-BBoohlO9sA.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Phurlijharan-Waterfall.jpg'], 
    short_desc: 'A perennial waterfall known for its multi-colored rainbows in the sunlight.',
    best_time: 'October to March', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'The name means "Falling Flower" in the local language.',
    impact: { households_supported: 20 }, related_foods: ['food-atkel','food-suan-kheer'],
  },
  {
    id: 'attraction-asurgarh', name: 'Asurgarh Fort', type: 'heritage',
    location: { lat: 20.2, lng: 82.8, district: 'Kalahandi' },
    images: ['https://d3sftlgbtusmnv.cloudfront.net/blog/wp-content/uploads/2024/11/Asurgarh-Fort-cp-840x425.jpg', 'https://www.orissapost.com/wp-content/uploads/2021/06/Asurgarh.jpg'], 
    short_desc: 'The ruins of a very old fort dating back to the 5th century BC, one of the oldest in India.',
    best_time: 'October to March', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'Excavations have revealed circular structures, pottery, and beads, indicating a sophisticated early urban settlement.',
    impact: { households_supported: 15 }, related_foods: ['food-atkel','food-suan-kheer'],
  },


  // Kandhamal
  {
    id: 'attraction-daringbadi', name: 'Daringbadi', type: 'local-spot',
    location: { lat: 19.9, lng: 84.13, district: 'Kandhamal' },
    images: ['https://im.whatshot.in/img/2019/Sep/d4-1568787037.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Daringbadi.jpg'], 
    short_desc: 'Known as the "Kashmir of Odisha," a hill station with pine forests and coffee gardens.',
    best_time: 'September to May', avg_stay_mins: 1440, difficulty: 'Easy',
    local_story: 'It is the only place in Odisha that experiences snowfall during winter.',
    impact: { households_supported: 100 }, related_foods: ['food-dry-fish-curry','Kandhamal'],
  },

  // Kendrapara
  {
    id: 'attraction-bhitarkanika', name: 'Bhitarkanika National Park', type: 'wildlife',
    location: { lat: 20.733, lng: 86.89, district: 'Kendrapara' },
    images: ['https://static.toiimg.com/photo/68065158.cms', 'https://orissatourism.org/wp-content/uploads/2021/04/Bhitarkanika-National-Park.jpg'], 
    short_desc: 'A unique mangrove ecosystem and home to giant saltwater crocodiles.',
    best_time: 'October to February', avg_stay_mins: 240, difficulty: 'Easy',
    local_story: 'It hosts one of the largest heronries in India, attracting thousands of nesting birds.',
    impact: { households_supported: 120 }, related_foods: ['food-rasabali'],
  },
  {
    id: 'attraction-gahirmatha', name: 'Gahirmatha Marine Sanctuary', type: 'wildlife',
    location: { lat: 20.73, lng: 87.05, district: 'Kendrapara' },
    images: ['https://animeshmitra.in/theme/wp-content/uploads/2020/12/Gahirmatha-Orissa-2.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Gahirmatha-Marine-Sanctuary.jpg'], 
    short_desc: 'The world\'s largest nesting beach for Olive Ridley Turtles.',
    best_time: 'November to March (for turtle nesting)', avg_stay_mins: 180, difficulty: 'Easy',
    local_story: 'Witnessing the mass nesting, or "arribada," of thousands of turtles is a once-in-a-lifetime experience.',
    impact: { households_supported: 90 }, related_foods: ['food-rasabali'],
  },

  // Kendujhar (Keonjhar)
  {
    id: 'attraction-sanaghagara', name: 'Sanaghagara Waterfall', type: 'waterfall',
    location: { lat: 21.57, lng: 85.66, district: 'Kendujhar' },
    images: ['https://www.tourmyindia.com/states/odisha/images/sanaghagara-waterfall1-1.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Sanaghagara-Waterfall.jpg'], 
    short_desc: 'A beautiful, small waterfall in a serene environment, perfect for a short trek.',
    best_time: 'October to March', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'The name means "small waterfall," and its bigger counterpart, Badaghagara, is nearby.',
    impact: { households_supported: 25 }, related_foods: [],
  },
  {
    id: 'attraction-gundichaghai', name: 'Gundichaghai Waterfall', type: 'waterfall',
    location: { lat: 21.32, lng: 85.45, district: 'Kendujhar' },
    images: ['https://dynamic-media-cdn.tripadvisor.com/media/photo-o/14/4d/e1/f0/gundichaghai-waterfall.jpg?w=1200&h=-1&s=1', 'https://orissatourism.org/wp-content/uploads/2021/04/Gundichaghai-Waterfall.jpg'], 
    short_desc: 'A scenic waterfall on the Mundira river, surrounded by lush green forest.',
    best_time: 'October to March', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'A popular picnic spot, known for its pristine natural environment.',
    impact: { households_supported: 30 }, related_foods: [],
  },
  {
    id: 'attraction-ghatgaon-tarini',name: 'Ghatgaon Tarini Temple',type: 'temple',
    location: {lat: 21.133,lng: 85.633,district: 'Kendujhar'},
    images: ['https://assets.odishabytes.com/wp-content/uploads/2018/05/800px-Maa_Tarini_Temple_1-e1640099674590.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Ghatgaon-Tarini-Temple.jpg'], 
    short_desc: 'A famous Shakti Peetha dedicated to Maa Tarini, revered as the presiding goddess of Keonjhar district.',
    best_time: 'Year-round, especially during Chaitra Mela (March April)', avg_stay_mins: 90,
    difficulty: 'Easy',local_story: 'According to legend, Maa Tarini accompanied the king of Keonjhar from Puri and agreed to stay at Ghatgaon. Since then, she is worshipped as the guardian deity of the region.',
    impact: { households_supported: 200}, related_foods: ['Local sweets like Chhena Poda' ]
  },
  
  
  

  // Khordha
  {
    id: 'attraction-lingaraj', name: 'Lingaraj Temple', type: 'temple',
    location: { lat: 20.2444, lng: 85.833, district: 'Khordha' },
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/4/4d/Lingaraj_temple_Bhubaneswar.jpg',
      'https://s7ap1.scene7.com/is/image/incredibleindia/lingaraj-temple-bhubaneshwar-odisha-2-attr-hero?qlt=82&ts=1742165154990',
    ], short_desc: 'An ancient temple dedicated to Shiva, a masterpiece of Kalinga architecture.',
    best_time: 'October to March', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'Built by the Somavamsi dynasty, this temple is a symbol of Bhubaneswar, the "Temple City of India".',
    impact: { households_supported: 200 }, related_foods: ['food-dahibara', 'food-chhena-gaja','food-mansa-tarkari','food-dalma'],
  },
  {
    id: 'attraction-udayagiri-khandagiri', name: 'Udayagiri & Khandagiri Caves', type: 'cave',
    location: { lat: 20.2585, lng: 85.782, district: 'Khordha' },
    images: [
      'https://www.odishatourism.co/wp-content/uploads/2020/02/khandagiri-udaygiri-in-bhubaneswar.jpg',
      'https://placenameswallah.com/wp-content/uploads/2024/02/Khandagiri-Caves.jpg',
    ], short_desc: 'Ancient rock-cut caves that served as residential blocks for Jain monks.',
    best_time: 'All year round', avg_stay_mins: 150, difficulty: 'Easy',
    local_story: 'These caves were patronized by King Kharavela and contain inscriptions telling tales of his reign.',
    impact: { households_supported: 80 }, related_foods: ['food-mansa-tarkari','food-dalma'],
  },
   {
    id: 'attraction-nandankanan', name: 'Nandankanan Zoological Park', type: 'wildlife',
    location: { lat: 20.395, lng: 85.818, district: 'Khordha' },
    images: ['https://res.cloudinary.com/kmadmin/image/upload/v1724317768/kiomoi/Nandankanan_Zoological_Park_6871.jpg',
      'https://t3.ftcdn.net/jpg/03/03/30/72/360_F_303307227_S3xGigaXHKMoTaUHow48bHuhaMoDe3Nx.jpg'
    ], short_desc: 'A premier large zoo and botanical garden, famous for its white tigers.',
    best_time: 'October to March', avg_stay_mins: 240, difficulty: 'Easy',
    local_story: 'The name "Nandankanan" literally means "The Garden of Heaven".',
    impact: { households_supported: 300 }, related_foods: ['food-dahibara', 'food-chhena-gaja','food-mansa-tarkari','food-dalma'],
  },
  {
    id: 'attraction-dhauli-shanti-stupa', name: 'Dhauli Shanti Stupa', type: 'heritage',
    location: { lat: 20.191, lng: 85.840, district: 'Khordha' },
    images: [
      'https://www.dhauli.net/images/about-dhauli.jpg',
      'https://images.unsplash.com/photo-1597232230495-31a8a2ac46d5?q=80&w=2070&auto=format&fit=crop',
    ], short_desc: 'A peace pagoda on the site of the Kalinga War, marking Emperor Ashoka\'s transformation.',
    best_time: 'All year round', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'The stupa was built by the Japan Buddha Sangha to promote world peace and stands as a symbol of non-violence.',
    impact: { households_supported: 50 }, related_foods: ['food-dahibara', 'food-chhena-gaja','food-mansa-tarkari','food-dalma'],
  },
  {
    id: 'attraction-anantavasudeva-temple', name: 'Anantavasudeva Temple', type: 'temple',
    location: { lat: 20.243, lng: 85.834, district: 'Khordha' },
    images: ['https://kevinstandagephotography.wordpress.com/wp-content/uploads/2020/04/ksp_9542.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Ananta-Vasudeva-Temple.jpg'], 
    short_desc: 'A complete Vaishnava temple where Vishnu, Balarama, and Subhadra are worshipped.',
    best_time: 'October to March', avg_stay_mins: 45, difficulty: 'Easy',
    local_story: 'This 13th-century temple is unique because the deities are complete, unlike the ones in Puri.',
    impact: { households_supported: 30 }, related_foods: ['food-dahibara', 'food-chhena-gaja','food-mansa-tarkari','food-dalma'],
  },
  {
    id: 'attraction-esplanade-mall', name: 'Esplanade One Mall', type: 'shopping',
    location: { lat: 20.315, lng: 85.82, district: 'Khordha' },
    images: ['https://content.jdmagicbox.com/comp/bhubaneshwar/s9/0674px674.x674.220418004549.p8s9/catalogue/esplanade-one-gardens-industrial-area-bhubaneshwar-parks-LR7iwxvzIN.jpg',
      'https://www.nexusselecttrust.com/resources/assets/images/nexus-esplanade/exterior/exterior-2.jpg'
    ], short_desc: 'The largest shopping mall in Bhubaneswar, with a variety of international and national brands.',
    best_time: 'All year round', avg_stay_mins: 180, difficulty: 'Easy',
    local_story: 'A popular spot for shopping, dining, and entertainment, featuring a large food court and a multiplex cinema.',
    impact: { households_supported: 400 }, related_foods: ['food-dahibara', 'food-chhena-gaja','food-mansa-tarkari','food-dalma'],
  },
  {
    id: 'attraction-mukteshwar-temple', name: 'Mukteshwar Temple', type: 'temple',
    location: { lat: 20.246, lng: 85.836, district: 'Khordha' },
    images: ['https://kevinstandagephotography.wordpress.com/wp-content/uploads/2020/03/ksp_9784.jpg?w=1024', 'https://orissatourism.org/wp-content/uploads/2021/04/Mukteshwar-Temple.jpg'], 
    short_desc: 'Known as the "Gem of Odisha Architecture" for its intricate carvings and stone archway.',
    best_time: 'October to March', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'This 10th-century temple is a transition point between early and later phases of Kalinga architecture.',
    impact: { households_supported: 30 }, related_foods: ['food-dahibara', 'food-chhena-gaja','food-mansa-tarkari','food-dalma'],
  },
  {
    id: 'attraction-rajarani-temple', name: 'Rajarani Temple', type: 'temple',
    location: { lat: 20.248, lng: 85.839, district: 'Khordha' },
    images: ['https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Rajarani_Temple_2.jpg/1200px-Rajarani_Temple_2.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Rajarani-Temple.jpg'], 
    short_desc: 'Famous for its beautiful, ornate carvings of female figures. Known as the "Love Temple".',
    best_time: 'October to March', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'The temple has no presiding deity and is maintained by the Archaeological Survey of India.',
    impact: { households_supported: 25 }, related_foods: ['food-dahibara', 'food-chhena-gaja','food-mansa-tarkari','food-dalma'],
  },
  {
    id: 'attraction-state-museum', name: 'Odisha State Museum', type: 'heritage',
    location: { lat: 20.25, lng: 85.83, district: 'Khordha' },
    images: ['https://odishatour.in/wp-content/uploads/2022/12/Bhubaneswar-musuem.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Odisha-State-Museum.jpg'], 
    short_desc: 'Home to a rich collection of archaeological artefacts, sculptures, manuscripts, and tribal art.',
    best_time: 'All year round (closed on Mondays)', avg_stay_mins: 150, difficulty: 'Easy',
    local_story: 'The museum has a notable collection of palm-leaf manuscripts, some dating back centuries.',
    impact: { households_supported: 100 }, related_foods: ['food-dahibara', 'food-chhena-gaja','food-mansa-tarkari','food-dalma'],
  },
  {
    id: 'attraction-kala-bhoomi', name: 'Kala Bhoomi - Odisha Crafts Museum', type: 'heritage',
    location: { lat: 20.30, lng: 85.81, district: 'Khordha' },
    images: ['https://www.odishacraftsmuseum.odisha.gov.in/image/da3449a5-8060-414e-9bd9-5aa5272b075c', 'https://orissatourism.org/wp-content/uploads/2021/04/Kala-Bhoomi.jpg'], 
    short_desc: 'A contemporary museum celebrating the handicrafts and handlooms of Odisha.',
    best_time: 'All year round (closed on Mondays)', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'The museum is divided into galleries for different crafts like Pattachitra, Tarakasi, and tribal crafts, offering a deep dive into the state\'s artistic heritage.',
    impact: { households_supported: 80 }, related_foods: ['food-dahibara', 'food-chhena-gaja','food-mansa-tarkari','food-dalma'],
  },
  {
    id: 'attraction-ekamra-haat', name: 'Ekamra Haat', type: 'market',
    location: { lat: 20.26, lng: 85.83, district: 'Khordha' },
    images: ['https://odisha.plus/wp-content/uploads/2022/03/DSC_6538-scaled.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Ekamra-Haat.jpg'], 
    short_desc: 'A permanent marketplace for Odishan handicrafts and handlooms, offering a variety of authentic products.',
    best_time: 'All year round', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'It\'s a great place to buy souvenirs like Sambalpuri sarees, Pattachitra paintings, and dhokra metalwork directly from artisans.',
    impact: { households_supported: 200 }, related_foods: ['food-chhena-poda', 'food-dahibara','food-dahibara', 'food-chhena-gaja','food-mansa-tarkari','food-dalma'],
  },
   {
    id: 'attraction-bindusagar-lake', name: 'Bindusagar Lake', type: 'local-spot',
    location: { lat: 20.24, lng: 85.83, district: 'Khordha' },
    images: ['https://www.patratravels.com/images/places/bhubaneswar/bindusagar-pond.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Bindusagar-Lake.jpg'], 
    short_desc: 'A sacred lake in the heart of Bhubaneswar\'s old town, surrounded by hundreds of temples.',
    best_time: 'October to March', avg_stay_mins: 30, difficulty: 'Easy',
    local_story: 'It is believed that this lake contains drops of water from every sacred river in India.',
    impact: { households_supported: 20 }, related_foods: ['food-dahibara', 'food-chhena-gaja','food-mansa-tarkari','food-dalma'],
  },


  // Koraput
  {
    id: 'attraction-duduma', name: 'Duduma Waterfall', type: 'waterfall',
    location: { lat: 18.423, lng: 82.443, district: 'Koraput' },
    images: ['https://s7ap1.scene7.com/is/image/incredibleindia/duduma-koraput-odisha-2-attr-hero?qlt=82&ts=1726663694381', 'https://orissatourism.org/wp-content/uploads/2021/04/Duduma-Waterfall.jpg'], 
    short_desc: 'A majestic 175-meter waterfall on the Machkund river.',
    best_time: 'September to November', avg_stay_mins: 150, difficulty: 'Moderate',
    local_story: 'The area is inhabited by the Bonda tribe, known for their unique culture and traditions.',
    impact: { households_supported: 40 }, related_foods: ['food-simba-manji-alu-tiana','food-mandia-tampa'],
  },
  {
    id: 'attraction-gupteswar', name: 'Gupteswar Cave', type: 'cave',
    location: { lat: 18.816, lng: 82.166, district: 'Koraput' },
    images: ['https://upload.wikimedia.org/wikipedia/commons/5/53/Gupteshwara_Shiva-lingam.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Gupteswar-Cave.jpg'], 
    short_desc: 'A limestone cave enshrining a giant Shiva Lingam, a significant pilgrimage site.',
    best_time: 'October to February', avg_stay_mins: 120, difficulty: 'Moderate',
    local_story: 'The cave is believed to be connected to other caves through secret passages.',
    impact: { households_supported: 50 }, related_foods: ['food-simba-manji-alu-tiana','food-mandia-tampa'],
  },

  // Malkangiri
  {
    id: 'attraction-balimela-dam', name: 'Balimela Dam &amp; Reservoir', type: 'local-spot',
    location: { lat: 18.14, lng: 82.12, district: 'Malkangiri' },
    images: ['https://media.newindianexpress.com/TNIE/import/2019/8/20/original/Balimel.jpg?w=1200&h=675&auto=format%2Ccompress&fit=max&enlarge=true', 'https://orissatourism.org/wp-content/uploads/2021/04/Balimela-Dam.jpg'], 
    short_desc: 'A large reservoir on the Sileru River, offering stunning scenic beauty.',
    best_time: 'October to March', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'The reservoir is dotted with islands and is a picturesque spot for boating and relaxation.',
    impact: { households_supported: 60 }, related_foods: ['food-badi-chura'],
  },
  {
    id: 'attraction-bonda-hills', name: 'Bonda Hills', type: 'heritage',
    location: { lat: 18.3, lng: 82.3, district: 'Malkangiri' },
    images: ['https://www.indianetzone.com/public/admin/uploadImage/Tourism_of_Malkangiri_1.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Bonda-Hills.jpg'], 
    short_desc: 'Home to the Bonda tribe, one of India\'s most ancient and primitive tribes.',
    best_time: 'October to March (requires permit)', avg_stay_mins: 240, difficulty: 'Hard',
    local_story: 'Visiting the Bonda Hills offers a rare glimpse into a unique, preserved culture. A permit from the district administration is required.',
    impact: { households_supported: 10 }, related_foods: ['food-badi-chura'],
  },

  // Mayurbhanj
  {
    id: 'attraction-simlipal', name: 'Simlipal National Park', type: 'safari',
    location: { lat: 21.9333, lng: 86.3833, district: 'Mayurbhanj' },
    images: ['https://www.odikala.com/cdn/shop/articles/SIMLIPAL-NATIONAL-PARK_500x.jpg?v=1522907890', 'https://orissatourism.org/wp-content/uploads/2021/04/Simlipal-National-Park.jpg'], 
    short_desc: 'A vast tiger reserve and national park with stunning waterfalls.',
    best_time: 'November to June', avg_stay_mins: 480, difficulty: 'Moderate',
    local_story: 'Home to the elusive black tiger, a rare melanistic variant of the Bengal tiger.',
    impact: { households_supported: 200 }, related_foods: ['food-mudhi-mansa'],
  },
  {
    id: 'attraction-barehipani', name: 'Barehipani Falls', type: 'waterfall',
    location: { lat: 21.9333, lng: 86.3833, district: 'Mayurbhanj' },
    images: ['https://live.staticflickr.com/7291/9099257206_31d3cfb6b3_b.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Barehipani-Falls.jpg'], 
    short_desc: 'India\'s second-highest waterfall, located within Simlipal National Park.',
    best_time: 'October to June', avg_stay_mins: 120, difficulty: 'Moderate',
    local_story: 'The two-tiered waterfall cascades from a height of 399 metres, a breathtaking sight.',
    impact: { households_supported: 30 }, related_foods: ['food-mudhi-mansa'],
  },
  {
    id: 'attraction-khiching-temple', name: 'Khiching Kichakeswari Temple', type: 'temple',
    location: { lat: 21.91, lng: 85.83, district: 'Mayurbhanj' },
    images: ['https://upload.wikimedia.org/wikipedia/commons/4/4e/Maa_Kichakeswari_temple%2C_Khiching%2C_Mayurbhanj%2C_Odisha2.jpg', 'https://thetempleguru.com/wp-content/uploads/2023/11/Kichakeswari-Temple-8.jpg'], 
    short_desc: 'An ancient temple built entirely of chlorite slabs, dedicated to Goddess Kichakeswari.',
    best_time: 'October to March', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'The temple was constructed in the 9th century and is a fine example of temple architecture in the region.',
    impact: { households_supported: 40 }, related_foods: ['food-mudhi-mansa'],
  },
  
  // Nabarangpur
  {
    id: 'attraction-podagarh', name: 'Podagarh', type: 'heritage',
    location: { lat: 19.33, lng: 82.55, district: 'Nabarangpur' },
    images: ['https://scontent.fbbi5-1.fna.fbcdn.net/v/t1.6435-9/122922098_1922221707918105_5891926223064146748_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=o2Sg-wLYDRsQ7kNvwHqESL4&_nc_oc=AdlnmSIqt3BroP8PnEDHuZ20qY4eMUmdGBe2UEU-haAfUqPTzCcniqyyMupZMdL0o5u23EOdyHkliXp9WjBto_7z&_nc_zt=23&_nc_ht=scontent.fbbi5-1.fna&nc_gid=Vl7nayG-jpx_k_XUDG01hg&oh=00_AfYSGwIH_lWsG6sR7gkL8JE2jBGbUBsREQ7RgSFRhD_31Q&oe=68ECD1DC', 'https://orissatourism.org/wp-content/uploads/2021/04/Podagarh.jpg'], 
    short_desc: 'A historical site with rock inscriptions and ruins of an ancient fort.',
    best_time: 'October to March', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'The site is believed to have been a part of the ancient Nala dynasty.',
    impact: { households_supported: 15 }, related_foods: ['food-machha-ghanta'],
  },
  {
    id: 'attraction-hirli-dangar', name: 'Hirli Dangar', type: 'heritage',
    location: { lat: 19.23, lng: 82.4, district: 'Nabarangpur' },
    images: ['https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiq8j65lwMz2zQavyHcB9aH5zhk7GBLliCIbddKxnuvGVzHbZruhOVqUUM7fx5DExqIXvkaTjLprmISpPB0HAAYREz_ldOdpJoGltrSeMlabCEJiCcg3n9SsSwnSmPeQ5YEAYFvPmbAEaK7/s320/Hirli+Dangar+Nabarangpur.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Hirli-Dangar.jpg'], 
    short_desc: 'Hills known for their ancient art and caves, believed to be from the prehistoric period.',
    best_time: 'October to March', avg_stay_mins: 90, difficulty: 'Moderate',
    local_story: 'The paintings depict hunting scenes and daily life, offering a window into an ancient civilization.',
    impact: { households_supported: 10 }, related_foods: ['food-machha-ghanta'],
  },

  // Nayagarh
  {
    id: 'attraction-odagaon-raghunath', name: 'Odagaon Raghunath Temple', type: 'temple',
    location: { lat: 20.01, lng: 84.97, district: 'Nayagarh' },
    images: ['https://orissatourism.org/wp-content/uploads/2021/04/Odagaon-Raghunath-Temple.jpg', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9J-8ouRLexdw0LriXHuRuQiAuo0hqnb10YA&s'], 
    short_desc: 'A famous temple dedicated to Lord Rama, known for the Ramanavami festival.',
    best_time: 'All year round', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'It is considered one of the most important Rama temples in Odisha, with beautiful carvings.',
    impact: { households_supported: 50 }, related_foods: ['food-chhena-poda'],
  },
  {
    id: 'attraction-satkosia-sanctuary', name: 'Satkosia Gorge Sanctuary', type: 'wildlife',
    location: { lat: 20.55, lng: 84.95, district: 'Nayagarh' },
    images: ['https://s7ap1.scene7.com/is/image/incredibleindia/satkosia-gorge-wildlife-sanctuary-bhubaneshwar-odisha-2-attr-hero?qlt=82&ts=1742156610865', 'https://orissatourism.org/wp-content/uploads/2021/04/Satkosia-Gorge-Sanctuary.jpg'], 
    short_desc: 'The southern part of the Satkosia Tiger Reserve, offering eco-tourism and nature camps.',
    best_time: 'November to April', avg_stay_mins: 300, difficulty: 'Easy',
    local_story: 'A great place for spotting wildlife and experiencing the tranquility of the Mahanadi river gorge.',
    impact: { households_supported: 70 }, related_foods: ['food-chhena-poda'],
  },

  // Nuapada
  {
    id: 'attraction-patora-dam', name: 'Patora Dam', type: 'local-spot',
    location: { lat: 20.85, lng: 82.68, district: 'Nuapada' },
    images: ['https://pbs.twimg.com/media/F6DPiAtboAAZeFE?format=jpg&name=large', 'https://orissatourism.org/wp-content/uploads/2021/04/Patora-Dam.jpg'], 
    short_desc: 'A scenic dam on the Jonk river, surrounded by hills.',
    best_time: 'October to March', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'The area is a popular picnic spot, known for its tranquil atmosphere and natural beauty.',
    impact: { households_supported: 40 }, related_foods: ['food-chuda-kadamba'],
  },
  {
    id: 'attraction-yogimath', name: 'Yogimath', type: 'heritage',
    location: { lat: 20.7, lng: 82.6, district: 'Nuapada' },
    images: ['https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Rock_Shelter_8%2C_Bhimbetka_02.jpg/1100px-Rock_Shelter_8%2C_Bhimbetka_02.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Yogimath.jpg'], 
    short_desc: 'A prehistoric rock art site dating back to the Neolithic period.',
    best_time: 'October to March', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'The paintings, made from hematite, depict bulls, humans, and geometric shapes, offering a glimpse into ancient life.',
    impact: { households_supported: 10 }, related_foods: ['food-chuda-kadamba'],
  },

  // Puri
  {
    id: 'attraction-jagannath', name: 'Jagannath Temple', type: 'temple',
    location: { lat: 19.8049, lng: 85.8183, district: 'Puri' },
    images: [
      'https://www.tripsavvy.com/thmb/CqvMyrnnVy5fNLFYTr5zW13s-XE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/_DSC0713_Snapseed_Darkroom-819d0b229974460e8141622c4494e2ed.jpg',
      'https://shrijagannathmandirdelhi.in/wp-content/uploads/2024/01/puri-tour.jpeg',
    ], short_desc: 'A sacred Hindu temple famous for the Ratha Yatra festival.',
    best_time: 'All year round', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'The temple kitchen is one of the largest in the world, serving thousands of devotees daily.',
    impact: { households_supported: 500 }, related_foods: ['food-mahaprasad','food-khaja'],
  },
  {
    id: 'attraction-konark', name: 'Konark Sun Temple', type: 'heritage',
    location: { lat: 19.8876, lng: 86.0945, district: 'Puri' },
    images: [
      'https://travelsetu.com/apps/uploads/new_destinations_photos/destination/2024/01/04/5d230d794b688392478853cc6db89130_1000x1000.jpg',
      'https://media.newindianexpress.com/TNIE/import/2020/1/25/original/Konark_Sun_temple.jpg?w=1200&h=675&auto=format%2Ccompress&fit=max&enlarge=true',
    ], short_desc: 'A 13th-century UNESCO World Heritage site shaped like a giant chariot.',
    best_time: 'October to March', avg_stay_mins: 180, difficulty: 'Easy',
    local_story: 'Known as the "Black Pagoda", its intricate carvings and grand scale are legendary.',
    impact: { households_supported: 150 }, related_foods: ['food-mahaprasad','food-khaja'],
  },
  {
    id: 'attraction-chilika', name: 'Chilika Lake', type: 'wildlife',
    location: { lat: 19.783, lng: 85.35, district: 'Puri' },
    images: [
      'https://www.chilika.com/images/birds-island-thumbnail.jpg',
      'https://images.unsplash.com/photo-1597637246092-35e17af351cf?q=80&w=800&auto=format&fit=crop',
    ], short_desc: 'Asia\'s largest brackish water lagoon, a haven for migratory birds and dolphins.',
    best_time: 'November to February', avg_stay_mins: 300, difficulty: 'Easy',
    local_story: 'The lake is home to the Kalijai Temple, dedicated to a goddess revered by local fishermen.',
    impact: { households_supported: 1000 }, related_foods: ['food-crab', 'food-prawn'],
  },
  {
    id: 'attraction-puri-beach', name: 'Puri Beach', type: 'beach',
    location: { lat: 19.8073, lng: 85.8314, district: 'Puri' },
    images: ['https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/45/18/4e/sunrise-from-puri-beach.jpg?w=1200&h=-1&s=1', 'https://orissatourism.org/wp-content/uploads/2021/04/Puri-Beach.jpg'], 
    short_desc: 'A vibrant beach known for its golden sands and sacred significance.',
    best_time: 'All year round', avg_stay_mins: 180, difficulty: 'Easy',
    local_story: 'Famous for the annual Puri Beach Festival and sand art by artist Sudarshan Pattnaik.',
    impact: { households_supported: 300 }, related_foods: ['food-seafood','food-khaja'],
  },
  {
    id: 'attraction-raghurajpur', name: 'Raghurajpur Heritage Village', type: 'heritage',
    location: { lat: 19.88, lng: 85.82, district: 'Puri' },
    images: ['https://travelsetu.com/apps/uploads/new_destinations_photos/destination/2024/01/04/7248732780e25a45c9173980ed56c181_1000x1000.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Raghurajpur-Heritage-Village.jpg'], 
    short_desc: 'A village famous for Pattachitra paintings and Gotipua dance troupes.',
    best_time: 'All year round', avg_stay_mins: 180, difficulty: 'Easy',
    local_story: 'Every family in this village is engaged in some form of craft, making it a living museum.',
    impact: { households_supported: 150 }, related_foods: ['food-seafood','food-khaja'],
  },
   {
    id: 'attraction-puri-market', name: 'Grand Road Market', type: 'market',
    location: { lat: 19.806, lng: 85.82, district: 'Puri' },
    images: ['https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Grand_Road%2C_Puri_01.jpg/2560px-Grand_Road%2C_Puri_01.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Grand-Road-Market.jpg'], 
    short_desc: 'The bustling main street leading to Jagannath Temple, lined with shops and vendors.',
    best_time: 'All year round', avg_stay_mins: 120, difficulty: 'Easy',
    local_story: 'This is the best place to buy local handicrafts, souvenirs, and religious items. The energy during the evening is palpable.',
    impact: { households_supported: 300 }, related_foods: ['food-mahaprasad', 'food-chhena-poda','food-seafood','food-mahaprasad','food-khaja'],
  },
  {
    id: 'attraction-gundicha-temple', name: 'Gundicha Temple', type: 'temple',
    location: { lat: 19.81, lng: 85.83, district: 'Puri' },
    images: ['https://pbs.twimg.com/media/Ebz9h_3VAAAqrly.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Gundicha-Temple.jpg'], 
    short_desc: 'Known as the Garden House of Lord Jagannath. The deities reside here for nine days during the Ratha Yatra festival.',
    best_time: 'All year round', avg_stay_mins: 45, difficulty: 'Easy',
    local_story: 'The temple is set within a beautiful garden and is a significant site in the Jagannath tradition.',
    impact: { households_supported: 70 }, related_foods: ['food-mahaprasad','food-khaja'],
  },
  {
    id: 'attraction-loknath-temple', name: 'Loknath Temple', type: 'temple',
    location: { lat: 19.79, lng: 85.80, district: 'Puri' },
    images: ['https://www.indiadivine.org/wp-content/uploads/2019/01/lokanath-03.jpg', 'https://orissatourism.org/wp-content/uploads/2021/04/Loknath-Temple.jpg'], 
    short_desc: 'An 11th-century temple dedicated to Lord Shiva, where the lingam is submerged in water.',
    best_time: 'All year round', avg_stay_mins: 30, difficulty: 'Easy',
    local_story: 'The lingam is only visible once a year on the night of Pankoddhar Ekadasi, when the water is bailed out.',
    impact: { households_supported: 40 }, related_foods: ['food-khaja'],
  },
  {
    id: 'attraction-puri-beach-market', name: 'Puri Beach Market', type: 'market',
    location: { lat: 19.80, lng: 85.84, district: 'Puri' },
    images: ['https://files.yappe.in/place/full/puri-beach-market-129588.webp', 'https://orissatourism.org/wp-content/uploads/2021/04/Puri-Beach-Market.jpg'], 
    short_desc: 'A bustling market along the sea beach road, perfect for buying shells, handicrafts, and souvenirs.',
    best_time: 'Evenings', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'This market comes alive in the evening, offering a wide array of goods from local artisans and vendors.',
    impact: { households_supported: 250 }, related_foods: ['food-seafood','food-seafood','food-khaja'],
  },

  // Rayagada
  {
    id: 'attraction-hanging-bridge', name: 'Hanging Bridge, Chekaguda', type: 'local-spot',
    location: { lat: 19.29, lng: 83.42, district: 'Rayagada' },
    images: ['https://pbs.twimg.com/media/Ep1ANWVUwAAo5cM.jpg',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgikauERCILcXY5M5m1xglTiCKojbgfrnCCKAZjPxAm1IQ_NPwJ-9nvthQ9r0FDsVzylk4ULPwAsl4p7rdxkbqb4EFYWzklZ7rq7IeBzLiYnLWh8_7rTDm4c7Kpxl3iSJzGfIcbfMI8NEP-/w1200-h630-p-k-no-nu/IMG_1546.JPG'], short_desc: 'A suspension bridge over the Nagavali River, offering scenic views.',
    best_time: 'All year round', avg_stay_mins: 30, difficulty: 'Easy',
    local_story: 'The second of its kind in Odisha, it connects the town with rural villages on the other side.',
    impact: { households_supported: 20 }, related_foods: ['food-bhendi-khatta','food-kheeri'],
  },
  {
    id: 'attraction-chatikona-falls', name: 'Chatikona Waterfalls', type: 'waterfall',
    location: { lat: 19.29, lng: 83.29, district: 'Rayagada' },
    images: ['https://www.holidify.com/images/cmsuploads/compressed/1024px-Water_fall_at_Chatikona_Rayagada_20190322154233.jpg',
      'https://odishatour.in/wp-content/uploads/2021/04/Gadgada-Waterfall-Chatikona-Rayagada2.jpg'
    ], short_desc: 'A series of cascading waterfalls surrounded by lush greenery.',
    best_time: 'September to February', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'A Shiva temple at the base of the falls is a popular pilgrimage site for the Dongria Kondh tribe.',
    impact: { households_supported: 30 }, related_foods: ['food-bhendi-khatta','food-kheeri'],
  },

  // Sambalpur
  {
    id: 'attraction-hirakud', name: 'Hirakud Dam', type: 'heritage',
    location: { lat: 21.57, lng: 83.87, district: 'Sambalpur' },
    images: ['https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg-yBzL73kKf79tMxX2c4igaXfyny7PTm8sMMdwUQqALTCaAAelNmlMAmidqr05Hq_o6s15CdXIXPlh8gnjnAEzXoRPhyphenhyphen2ln3S4aZE5YPRo2oV3lU82PbhDZ2BZQpiOj4nWvDGPKGA18szO/w1200-h630-p-k-no-nu/IMG_4792.JPG',
      'https://upload.wikimedia.org/wikipedia/commons/0/00/Hirakud_Dam.jpg'
    ], short_desc: 'One of the longest man-made dams in the world, built on the Mahanadi River.',
    best_time: 'October to March', avg_stay_mins: 90, difficulty: 'Easy',
    local_story: 'The dam forms a huge reservoir, and the rotating minaret "Gandhi Minar" offers panoramic views.',
    impact: { households_supported: 100 }, related_foods: ['food-kukra-jhol','food-ruguda-chhati'],
  },
  {
    id: 'attraction-samaleswari', name: 'Samaleswari Temple', type: 'temple',
    location: { lat: 21.47, lng: 83.97, district: 'Sambalpur' },
    images: ['https://i.pinimg.com/736x/91/cc/e5/91cce5627ea13ea467dc9b3717c4d08a.jpg',
      'https://www.orissapost.com/wp-content/uploads/2024/01/Samaleswari-temple.jpg'
    ], short_desc: 'A major Hindu shrine dedicated to Goddess Samaleswari, the presiding deity of Western Odisha.',
    best_time: 'All year round', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'The temple is famous for the "Nuakhai" festival, a harvest celebration offered to the goddess.',
    impact: { households_supported: 150 }, related_foods: ['food-kukra-jhol','food-ruguda-chhati'],
  },
  {
    id: 'attraction-leaning-temple-huma', name: 'Leaning Temple of Huma', type: 'temple',
    location: { lat: 21.3, lng: 83.92, district: 'Sambalpur' },
    images: ['https://orissatourism.org/wp-content/uploads/2021/04/Leaning-Temple-of-Huma.jpg',
      'https://odishaheritage.com/wp-content/uploads/2024/02/IMG-20240213-WA0009.jpg'
    ], short_desc: 'One of the very few leaning temples in the world, dedicated to Lord Shiva.',
    best_time: 'October to March', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'While the temple leans, the pinnacle is perpendicular to the ground. The reason for the lean is still a mystery.',
    impact: { households_supported: 40 }, related_foods: ['food-kukra-jhol','food-ruguda-chhati'],
  },

  // Subarnapur (Sonepur)
  {
    id: 'attraction-sonepur-temples', name: 'Sonepur Temples', type: 'temple',
    location: { lat: 20.85, lng: 83.91, district: 'Subarnapur' },
    images: ['https://content.jdmagicbox.com/v2/comp/sonepur/b2/9999p6654.6654.250305231218.d1b2/catalogue/maa-metakani-temple-ulunda-ullunda-sonepur-temples-hOOBQy8UPV.jpg',
      'https://content.jdmagicbox.com/comp/sonepur/c4/9999p6654.6654.171206105500.c4c4/catalogue/gundicha-temple-sonepur-bazar-sonepur-temples-0pe6dcucxq.jpg'
    ], short_desc: 'A town known for its numerous ancient temples, often called the "Second Varanasi".',
    best_time: 'October to March', avg_stay_mins: 180, difficulty: 'Easy',
    local_story: 'The town is home to many temples like Subarnameru, Rameswar, and Lankeswari, showcasing rich architectural heritage.',
    impact: { households_supported: 60 }, related_foods: ['food-lanka-podi'],
  },
  
  // Sundargarh
   {
    id: 'attraction-vedvyas', name: 'Vedvyas Temple', type: 'temple',
    location: { lat: 22.25, lng: 84.78, district: 'Sundargarh' },
    images: ['https://upload.wikimedia.org/wikipedia/commons/5/56/Ved_Vyas%2C_Rourkela_-_2.jpg',
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/24/0e/83/d2/caption.jpg?w=1200&h=-1&s=1'], short_desc: 'A pilgrimage site where Vyasa is believed to have written the Mahabharata.',
    best_time: 'October to March', avg_stay_mins: 60, difficulty: 'Easy',
    local_story: 'The confluence of Shankha, Koel, and Saraswati rivers creates the Brahmani river here.',
    impact: { households_supported: 40 }, related_foods: ["food-kardi-curry"],
  },
  {
    id: 'attraction-khandadhar', name: 'Khandadhar Waterfall', type: 'waterfall',
    location: { lat: 21.79, lng: 85.12, district: 'Sundargarh' },
    images: ['https://www.tourmyindia.com/states/odisha/images/khandadhar-waterfall1-1.jpg',
      'https://content3.jdmagicbox.com/v2/comp/sundargarh/x8/9999p6622.6622.250122204416.j7x8/catalogue/khandadhar-small-waterfall-barsuan-sundargarh-tourist-attraction-tEAD7aA2D9.jpg'], short_desc: 'A spectacular 244-meter high waterfall that looks like a hanging sword.',
    best_time: 'October to February', avg_stay_mins: 120, difficulty: 'Moderate',
    local_story: 'The area is rich in iron ore and is surrounded by lush green forests, making it a popular picnic spot.',
    impact: { households_supported: 35 }, related_foods: ['food-kardi-curry'],
  },
];

const FOODS: Food[] = [
  {
    id: 'food-pakhala-bhata', name: 'Pakhala Bhata', origin: 'Entire Odisha',
    description: 'Fermented rice served with water, a cooling staple during summer, accompanied by various side dishes.',
    images: ['https://www.bruitemagazine.com/wp-content/uploads/2023/03/Pakhala-Thali-e1679324498673.jpg'], recommended_stalls: ['Hotel Odianee', 'Dalma'],
    ingredients: ['1 cup cooked rice', '2 cups water', '1/2 cup curd (optional)', 'Salt to taste', 'Side dishes like fried fish, badi chura, saga bhaja'],
    recipe: '1. Let cooked rice cool to room temperature. \n2. In a bowl, add the rice and water. You can lightly mash the rice. \n3. Add salt and curd (if using) and mix well. \n4. Let it rest for at least 3-4 hours (or overnight for more fermentation). \n5. Serve chilled with your favorite side dishes like fried fish, mashed potatoes (aloo bharta), or fried leafy greens (saga bhaja).'
  },
  {
    id: 'food-chhena-poda', name: 'Chhena Poda', origin: 'Nayagarh',
    description: 'The "Indian Cheesecake," a baked dessert made from fresh cottage cheese, sugar, and nuts.',
    images: ['https://www.secondrecipe.com/wp-content/uploads/2017/10/chenna-poda-2020.jpg'], recommended_stalls: ['Pahala Market', 'Nimapada Sweets'],
    ingredients: ['500g Chhena (fresh paneer)', '1 cup sugar', '2 tbsp semolina (suji)', '1/4 cup chopped cashews and raisins', '1/2 tsp cardamom powder', '1 tbsp ghee'],
    recipe: '1. Knead the chhena until it is smooth and there are no lumps. \n2. Add sugar, semolina, cardamom powder, and half of the nuts. Mix everything well to form a soft dough. \n3. Grease a baking pan with ghee. Line it with banana leaves if available for an authentic flavor. \n4. Transfer the mixture to the pan and sprinkle the remaining nuts on top. \n5. Bake in a preheated oven at 180°C (350°F) for 40-50 minutes, or until the top is beautifully browned. \n6. Let it cool completely before slicing and serving.'
  },
  {
    id: 'food-mahaprasad', name: 'Mahaprasad', origin: 'Puri',
    description: 'The holy food offered to Lord Jagannath, cooked in the temple\'s giant kitchen. Consists of 56 items (Chhappan Bhog).',
    images: ['https://odishanewslens.com/english/news_gallery/2064_1726229143.jpg'], recommended_stalls: ['Ananda Bazar inside Jagannath Temple'],
    ingredients: ['Various lentils, rice, vegetables, spices.'],
    recipe: 'The authentic recipe is a closely guarded secret of the Jagannath Temple. It is cooked in earthen pots stacked over a wood fire. Key items include different types of rice preparations (Kanika, Ghee Anna), dal dishes (Dalma, Muga Dali), various vegetable curries (Besara, Mahura), and sweets (Khaja, Gaja). Obtaining it from Ananda Bazar in Puri is the only way to taste the authentic version.'
  },
  {
    id: 'food-dahibara', name: 'Dahibara Aloodum', origin: 'Cuttack',
    description: 'The iconic street food of Cuttack - lentil dumplings in yogurt served with spicy potato curry.',
    images: ['https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhzCiY3jxyNGslK4naJvtBfFT9YkkPKI9pCPyUNmqRvgEv35Y8mHEVNFRDjzjC6NOovqkthDTP6mHO1uZFVJgoubt3SbI8fbaA5xWvPicAXsmon81QOZcXyc4f1IVQrXQ0-XFyqZPn4q_4/w1200-h630-p-k-no-nu/DSC03945.JPG'], recommended_stalls: ['Street vendors at Bidanasi, Cuttack'],
    ingredients: ['For Dahibara: 1 cup urad dal, salt. For Aloodum: 4 boiled potatoes, onion, ginger-garlic paste, tomato, spices. For serving: Yogurt, black salt, roasted cumin powder, sev.'],
    recipe: '1. Soak urad dal overnight, then grind to a fine paste. Add salt and whip until fluffy. \n2. Make small flat vadas and deep fry until golden. Soak them in water and then squeeze out the excess water. \n3. For Aloodum, make a spicy curry with boiled potatoes, onions, tomatoes, and spices. \n4. To serve, place the dahibaras in a bowl, top with the hot aloodum, a dollop of yogurt, and sprinkle with black salt, cumin powder, and sev.'
  },
  {
    id: 'food-seafood', name: 'Fresh Seafood Curry', origin: 'Coastal Odisha',
    description: 'Spicy, tangy curries made from fresh prawns, crabs, and fish from the Bay of Bengal and Chilika Lake.',
    images: ['https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj7x4ePGPQ2IHo5o0rHMa101f79q1VjLHhuvfBdGs7lKiUXVk6e-yyzkZLlfSM30dG82BvDREdLy5vP5EAldC6BGdDTQk99sLHX6a9vBc4wB1yPAKCc6FBigV6aHTD0ovOgI6oou18q-0c/s1600/Marinated+Fish.jpg'], recommended_stalls: ['Chilika Dhaba', 'Puri Beach Market'],
    ingredients: ['500g fish/prawns/crab', '2 onions, chopped', '1 tbsp ginger-garlic paste', '1 tomato, pureed', '1 tsp mustard paste', 'Turmeric powder, chili powder, salt', 'Mustard oil'],
    recipe: '1. Marinate the seafood with salt and turmeric. Lightly fry in mustard oil and set aside. \n2. In the same oil, add chopped onions and fry until golden. Add ginger-garlic paste and cook for a minute. \n3. Add tomato puree, mustard paste, turmeric, and chili powder. Cook until oil separates. \n4. Add water to form a gravy and bring to a boil. Add the fried seafood and simmer for 5-7 minutes. \n5. Garnish with coriander leaves and serve hot with rice.'
  },
   {
    id: 'food-crab', name: 'Kankada Jhola (Crab Curry)', origin: 'Chilika',
    description: 'A spicy and aromatic crab curry, a delicacy for seafood lovers visiting the Chilika region.',
    images: ['https://i.ytimg.com/vi/Dkq5zEAdK1k/sddefault.jpg'], recommended_stalls: ['OTDC Panthanivas, Barkul'],
    ingredients: ['500g crabs, cleaned', '2 potatoes, cubed', '2 onions, finely chopped', '1 tbsp ginger-garlic paste', '1 large tomato, chopped', 'Spices: turmeric, chili powder, garam masala'],
    recipe: '1. Clean the crabs thoroughly. Marinate with salt and turmeric. \n2. Heat mustard oil in a pan, fry the potato cubes until golden and set aside. \n3. In the same oil, add chopped onions and fry until translucent. Add ginger-garlic paste and sauté. \n4. Add chopped tomatoes and cook until soft. Add all spice powders and cook the masala well. \n5. Add the crabs and fried potatoes. Stir gently to coat with masala. Add water for gravy, cover and cook for 15-20 minutes until crabs are cooked through. \n6. Finish with a sprinkle of garam masala and fresh coriander.'
  },
  {
    id: 'food-prawn', name: 'Chingudi Malai Curry', origin: 'Coastal Odisha',
    description: 'A creamy and flavorful prawn curry cooked in coconut milk, showcasing coastal influence.',
    images: ['https://www.easycookingwithmolly.com/wp-content/uploads/2015/09/Chingri-Malai-Curry-video.jpg'], recommended_stalls: ['Wildgrass Restaurant, Puri'],
    ingredients: ['300g prawns, deveined', '1 cup thick coconut milk', '1 onion, finely pasted', '1 tsp ginger-garlic paste', 'Whole spices: cinnamon, cardamom, cloves', 'Ghee or oil'],
    recipe: '1. Marinate prawns with salt and turmeric. \n2. Heat ghee in a pan, add whole spices. Add onion paste and sauté until golden. \n3. Add ginger-garlic paste and cook for a minute. \n4. Add the prawns and cook for 2-3 minutes until they turn pink. \n5. Lower the heat and slowly add the coconut milk. Stir gently and simmer for 5-7 minutes. Do not boil. \n6. Season with salt and a pinch of sugar. Serve hot with steamed rice.'
  },
  {
    id: 'food-rasabali', name: 'Rasabali', origin: 'Kendrapara',
    description: 'Deep-fried, flattened patties of chhena that are soaked in thickened, sweetened milk (rabri).',
    images: ['https://img-cdn.publive.online/fit-in/1200x675/filters:format(webp)/sambad-english/media/post_banners/wp-content/uploads/2021/08/rasabali.jpg'], recommended_stalls: ['Baladevjew Temple, Kendrapara'],
    ingredients: ['250g Chhena (paneer)', '1 litre full-fat milk', '1/2 cup sugar', '1 tbsp all-purpose flour', 'Cardamom powder', 'Oil for frying'],
    recipe: '1. Knead the chhena with flour until very smooth. Make small, flat patties. \n2. Deep fry the patties on low-medium heat until golden brown. \n3. In another pan, boil the milk until it reduces to about half its quantity. Add sugar and cardamom powder to make a thick rabri. \n4. Soak the fried chhena patties in the warm rabri for at least 2-3 hours. \n5. Serve chilled, garnished with chopped nuts.'
  },
  {
    id: 'food-dalma', name: 'Dalma', origin: 'Khordha',
    description: 'A traditional Odia dish made from dal and vegetables, cooked together without any frying, making it very nutritious.',
    images: ['https://www.seema.com/wp-content/uploads/2022/04/Dalma-recipe.jpg'], recommended_stalls: ['Dalma Restaurants (various locations)'],
    ingredients: ['1 cup toor dal', '2 cups mixed vegetables (pumpkin, raw banana, papaya, potato)', '1 tsp turmeric powder', 'Salt to taste', 'For tempering: Ghee, cumin seeds, dry red chili, grated coconut'],
    recipe: '1. Wash the dal and vegetables. \n2. In a pressure cooker, add dal, vegetables, turmeric powder, salt, and enough water. Cook for 2-3 whistles until everything is soft. \n3. Heat ghee in a small pan for tempering. Add cumin seeds and dry red chili. Let them splutter. \n4. Pour this tempering over the cooked dal and vegetables. \n5. Add freshly grated coconut, mix well, and serve hot with rice.'
  },
  {
    id: 'food-gupchup', name: 'Gupchup', origin: 'Bhadrak',
    description: 'The Odia version of Panipuri or Golgappa, featuring a spicy and tangy water filling that is unique to the region.',
    images: ['https://bisaldelicacy.wordpress.com/wp-content/uploads/2017/05/gupchup-2.jpg?w=700'], recommended_stalls: ['Street vendors across cities'],
    ingredients: ['For puri: Semolina (suji). For filling: Boiled yellow peas, mashed potato. For water: Tamarind, mint leaves, green chilies, black salt, spices.'],
    recipe: 'The art of Gupchup is in its water. \n1. Blend mint leaves, green chilies, ginger, and tamarind pulp with water to make a concentrate. \n2. Dilute this with cold water. Season with black salt, roasted cumin powder, and chaat masala. \n3. For the filling, mix boiled yellow peas (matar) and mashed potatoes with salt and spices. \n4. Crack a small hole in a puri, stuff it with the filling, dip it in the spicy water, and enjoy immediately.'
  },
  {
    id: 'food-chhena-gaja', name: 'Chhena Gaja', origin: 'Pahala, Bhubaneswar',
    description: 'A dessert made from chhena (cottage cheese), fried and soaked in sugar syrup. It has a drier texture than Rasgulla.',
    images: ['https://akm-img-a-in.tosshub.com/aajtak/images/story/202107/chhena-gaja-sixteen_nine.jpg?size=1200:675'], recommended_stalls: ['Pahala Market'],
    ingredients: ['250g Chhena (paneer)', '2 tbsp all-purpose flour', '1 tsp semolina', 'A pinch of baking powder', 'For syrup: 1 cup sugar, 1 cup water'],
    recipe: '1. Knead the chhena with flour, semolina, and baking powder until smooth. \n2. Shape the mixture into rectangular "gajas". \n3. Deep fry on low heat until golden brown and cooked through. \n4. Meanwhile, prepare a sugar syrup by boiling sugar and water until it reaches a one-string consistency. \n5. Soak the fried gajas in the warm sugar syrup for about an hour. \n6. Take them out and let them dry slightly before serving.'
  },
  {
    id: 'food-mudhi-mansa', name: 'Mudhi Mansa', origin: 'Mayurbhanj',
    description: 'A popular street food combining puffed rice (mudhi) with a spicy mutton curry (mansa). A true local delicacy.',
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXmc1VTUBXnu5-V7mvecn8dDRChUHmrKKrdQ&s'], recommended_stalls: ['Street vendors in Baripada'],
    ingredients: ['For Mansa Kassa: 500g mutton, onion, ginger-garlic paste, tomatoes, potatoes, and a blend of Odia spices. For serving: Mudhi (puffed rice), chopped onions, green chilies, and sev.'],
    recipe: '1. Prepare a thick, spicy mutton curry (Mansa Kassa) by slow-cooking mutton with potatoes and a rich blend of spices until the meat is tender and the gravy is almost dry. \n2. To serve, take a generous amount of mudhi in a bowl. \n3. Pour the hot Mansa Kassa over the mudhi. \n4. Top with finely chopped onions, green chilies, coriander leaves, and a sprinkle of sev. \n5. Mix it all together and eat immediately before the mudhi gets soggy.'
  },
  {
    id: 'food-kakara-pitha', name: 'Kakara Pitha', origin: 'Entire Odisha',
    description: 'A sweet, deep-fried pancake made of semolina or wheat flour, filled with sweetened coconut.',
    images: ['https://i.ytimg.com/vi/cUnZAkQVfUc/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDl7RrwtSvWceUw3IQ6sFRuZs7pew'], recommended_stalls: ['Home-made, available in sweet shops during festivals'],
    ingredients: ['1 cup semolina (suji)', '1/2 cup grated coconut', '1/4 cup sugar', 'Cardamom powder', 'Oil for frying'],
    recipe: '1. In a pan, roast the semolina lightly. Add 2 cups of water and cook until it forms a thick dough. Let it cool. \n2. For the filling, cook grated coconut with sugar and cardamom powder until it thickens. \n3. Knead the semolina dough. Take a small portion, flatten it, and place a spoonful of coconut filling in the center. \n4. Seal it and flatten it into a small disc. \n5. Deep fry on medium heat until golden brown on both sides.'
  },
  {
    id: 'food-enduri-pitha', name: 'Enduri Pitha', origin: 'Entire Odisha',
    description: 'A traditional pitha made of rice flour and black gram batter, steamed in turmeric leaves, giving it a unique aroma.',
    images: ['https://pbs.twimg.com/media/FEIFWA9VQAI483M.jpg:large'], recommended_stalls: ['Made at home, especially during Prathamastami festival'],
    ingredients: ['1 cup rice flour', '1/2 cup urad dal batter', 'Grated coconut and jaggery for filling', 'Fresh turmeric leaves'],
    recipe: '1. Mix rice flour and urad dal batter to form a thick batter. Let it ferment for a few hours. \n2. Prepare a filling with grated coconut and jaggery. \n3. Take a turmeric leaf and spread a layer of batter on it. \n4. Place a line of the filling in the middle and fold the leaf in half. \n5. Steam the folded leaves for 10-15 minutes. \n6. The pitha is ready when it separates easily from the leaf. Serve hot.'
  },
  {
    id: 'food-chakuli-pitha', name: 'Chakuli Pitha', origin: 'Entire Odisha',
    description: 'A soft, savory pancake made from rice flour and black gram, similar to a dosa. Often served with dalma or ghugni.',
    images: ['https://upload.wikimedia.org/wikipedia/commons/d/d5/Chuda_chakuli_pitha.jpg'], recommended_stalls: ['Breakfast stalls across Odisha'],
    ingredients: ['1 cup raw rice', '1/2 cup urad dal', 'Salt to taste', 'Oil for cooking'],
    recipe: '1. Soak rice and urad dal separately for 4-5 hours. \n2. Grind them into a smooth batter, then mix them together. Add salt and let the batter ferment overnight. \n3. Heat a tawa or flat pan. Grease it lightly with oil. \n4. Pour a ladleful of batter in the center and spread it into a thin circle, like a pancake. \n5. Drizzle some oil around the edges. Cook for a minute or two until the base is light brown. Flip and cook the other side. \n6. Serve hot with dalma or aloo dum.'
  },
  {
    id: 'food-kanika', name: 'Kanika', origin: 'Angul',
    description: 'A traditional sweet and aromatic rice dish, often prepared during festivals and offered as prasad.',
    images: ['https://i0.wp.com/odiafoods.in/wp-content/uploads/2023/08/kanika-1.jpg'], recommended_stalls: [],
    ingredients: ['1 cup Basmati rice', 'Ghee', 'Sugar or Jaggery', 'Cinnamon, cloves, cardamom', 'Cashews and raisins'],
    recipe: '1. Wash and soak rice for 30 minutes. \n2. Heat ghee, add whole spices, cashews, and raisins. \n3. Add the drained rice and sauté for a few minutes. \n4. Add water, sugar/jaggery, and a pinch of salt. Cook until rice is fluffy and done.'
  },
  {
    id: 'food-chaula-bara', name: 'Chaula Bara', origin: 'Balangir',
    description: 'Crispy fritters made from rice and urad dal batter, a popular snack in Western Odisha.',
    images: ['https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjQCCfNxQXzCyD5FNW4TYSnkQ1FcGGM70IzaBSSws2VAZ41SScp3qr4xt2IccuIbSxmPrgN6_6UIkMJNmW4RLpkf4z4-rFpxYg9OsP9JO4eWfx1BqVM3621Cjxy5RS4GEV9hzBzahRRFiwoYNMVRF05111LXmn5FePhEhUeiIonqCfqTIxp4YpLj0UOaA/s2048/Homemade%20Chaula%20Bara%20from%20western%20Odisha%20shared%20by%20Dr%20Chandra%20Sekhar%20Khuntia.jpg'], recommended_stalls: [],
    ingredients: ['1 cup rice', '1/2 cup urad dal', 'Ginger, green chilies', 'Salt', 'Oil for frying'],
    recipe: '1. Soak rice and dal for 4-5 hours. \n2. Grind into a coarse batter with ginger and chilies. \n3. Add salt and whip the batter well. \n4. Drop small portions into hot oil and fry until golden and crisp.'
  },
  {
    id: 'food-arisa-pitha', name: 'Arisa Pitha', origin: 'Balangir',
    description: 'A traditional sweet pitha made from rice flour and jaggery, deep-fried to perfection.',
    images: ['https://odishatour.in/wp-content/uploads/2024/02/Arisha-Pitha-Recipe.jpg'], recommended_stalls: [],
    ingredients: ['1 cup rice flour', '1 cup jaggery', 'Water', 'Oil for frying'],
    recipe: '1. Make a thick syrup with jaggery and water. \n2. Slowly add rice flour to the syrup, stirring continuously to form a dough. \n3. Make small, flat discs from the dough. \n4. Deep fry on low heat until dark brown.'
  },
  {
    id: 'food-masala-mudhi', name: 'Masala Mudhi', origin: 'Bargarh',
    description: 'A quintessential street food snack made from puffed rice mixed with spices, onions, and other savory ingredients.',
    images: ['https://img-global.cpcdn.com/recipes/9f9290bb9e44c6bc/680x781cq80/mudhi-mansa-recipe-main-photo.jpg'], recommended_stalls: [],
    ingredients: ['Puffed rice (mudhi)', 'Chopped onion, tomato, green chili', 'Boiled potato', 'Spices', 'Mustard oil'],
    recipe: '1. In a large bowl, mix all ingredients except puffed rice. \n2. Just before serving, add the puffed rice and toss everything together quickly. \n3. Serve immediately to retain crispness.'
  },
  {
    id: 'food-chuna-machha-tarkari', name: 'Chuna Machha Tarkari', origin: 'Balasore',
    description: 'A savory curry made with small, whole fish, cooked in a mustard-based gravy.',
    images: ['https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiHZePcCg1bRLcfIr49a2B6XNIQ3vbuLsX4OjMxLFQBYwXr2MwM3FK4U7BZRKPcE7Yjo_DfiiUgOsYXfTx8x2MQaIv3nQ3OOaLfRb63SzvDr3fU7OOyTawB-8M85bn8UcA-nYzaoOuL82OP/s1600/chuna+machha+thukuthuka2.JPG'], recommended_stalls: [],
    ingredients: ['Small fish', 'Mustard paste', 'Potatoes, brinjal', 'Onion, tomato', 'Panch phoron (five-spice blend)'],
    recipe: '1. Fry the small fish until crisp and set aside. \n2. Make a gravy with mustard paste, vegetables, and spices. \n3. Add the fried fish to the gravy and simmer for a few minutes.'
  },
  {
    id: 'food-palua-laduu', name: 'Palua Laduu', origin: 'Bhadrak',
    description: 'A unique sweet laddu made from arrowroot flour (palua), known for its smooth, melt-in-the-mouth texture.',
    images: ['https://pragativadi.com/wp-content/uploads/2025/05/i7drtgyr.png'], recommended_stalls: [],
    ingredients: ['Arrowroot flour (Palua)', 'Sugar', 'Ghee', 'Cardamom'],
    recipe: '1. Roast the arrowroot flour in ghee until aromatic. \n2. Make a sugar syrup. \n3. Mix the roasted flour with the syrup to form a mixture that can be shaped. \n4. Roll into laddus while still warm.'
  },
  {
    id: 'food-bara-ghuguni', name: 'Bara Ghuguni', origin: 'Cuttack',
    description: 'A popular breakfast or snack, combining crispy lentil vadas (bara) with a spicy yellow pea curry (ghuguni).',
    images: ['https://cookspan.com/wp-content/uploads/2015/04/Bara-Ghuguni-11.jpg'], recommended_stalls: [],
    ingredients: ['Urad dal for bara', 'Dried yellow peas for ghuguni', 'Onion, tomato, spices'],
    recipe: '1. Prepare crispy vadas (bara) from urad dal. \n2. Cook a spicy curry (ghuguni) from soaked yellow peas. \n3. To serve, place a few baras in a bowl and pour the hot ghuguni over them.'
  },
  {
    id: 'food-kadali-manja-rai', name: 'Kadali Manja Rai', origin: 'Dhenkanal',
    description: 'A distinctive Odia dish made from the tender core of a banana stem, cooked in a mustard-based gravy.',
    images: ['https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjL-VpFckbpbtVxrTUQHL9t2Eu7GDqTzlxG1lZxKGOxi9Z_Fzybwf_4RckWujr1hhVzRQr9KhTo10SZj9vCvJMVHvhcTjPTm8dCunEg2aZybKebFWZgO_0zF-922om0epGPLojeZR3IBMQ/s1600/DSC_0731.JPG'], recommended_stalls: [],
    ingredients: ['Banana stem (kadali manja)', 'Mustard paste', 'Yogurt', 'Garlic', 'Panch Phoron'],
    recipe: '1. Finely chop the banana stem and boil until tender. \n2. Make a gravy with mustard paste, yogurt, and spices. \n3. Add the boiled banana stem and simmer.'
  },
  {
    id: 'food-khaja', name: 'Khaja', origin: 'Puri',
    description: 'A classic sweet from Puri, made of layered dough that is deep-fried until crisp and then soaked in sugar syrup.',
    images: ['https://c.ndtvimg.com/2020-09/0etfpubg_khaja_625x300_12_September_20.jpg'], recommended_stalls: ['Shops along Grand Road, Puri'],
    ingredients: ['All-purpose flour (maida)', 'Ghee', 'Sugar', 'Oil for frying'],
    recipe: '1. Make a stiff dough from flour and ghee. \n2. Roll it out thin, brush with ghee, and form multi-layered strips. \n3. Deep fry on low heat until golden and crispy. \n4. Dip the fried khajas in a thick sugar syrup.'
  },
  {
    id: 'food-kai-chutney', name: 'Kai Chutney', origin: 'Mayurbhanj',
    description: 'A unique and tangy chutney made from red weaver ants and their eggs, a delicacy of the tribal communities.',
    images: ['https://odishaheritage.com/wp-content/uploads/2024/02/red-ant-chutney-.jpg'], recommended_stalls: [],
    ingredients: ['Red weaver ants and their eggs', 'Ginger, garlic, chilies', 'Salt'],
    recipe: '1. The ants and eggs are mashed together with ginger, garlic, chilies, and salt to form a pungent and flavorful paste. \n2. It is often served with rice or as a side dish.'
  },
  {
    id: 'food-sita-bhog',
    name: 'Sita Bhog',
    origin: 'Balangir',
    description: 'A sweet rice-based dish, often served as a dessert.',
    images: [ 'https://mistiana.com/wp-content/uploads/2024/04/sitabhog.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-chaka-pitha',
    name: 'Chaka Pitha',
    origin: 'Balangir',
    description: 'A type of pancake, can be sweet or savory.',
    images: [ 'https://i.ytimg.com/vi/gpksWqFsRKI/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCKcJlWl_YxtiOIa_xppHAp4cvpcg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-rasa-bara',
    name: 'Rasa-bara',
    origin: 'Bargarh',
    description: 'Lentil vadas soaked in a sweet syrup.',
    images: [ 'https://odiafoods.in/wp-content/uploads/2021/10/rasabara-500x375.webp' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-sarsatia',
    name: 'Sarsatia',
    origin: 'Bargarh',
    description: 'A crispy, net-like sweet made from rice flour.',
    images: [ 'https://blogger.googleusercontent.com/img/a/AVvXsEhHX0NkB6Jhyh5JL-AfAPf5huXTZh56gaDobC3L6tApW0EUypS6D787Cvu1csYK3OeUjLb3O53GIVr64p8Ya-C7BPH9grZ-bEMDFqUsfqcGN9pyLThVC2zojbxohPAcM5BHK_0ojEawHJgF10gZe4m29r99pIASXMg7U6Rxj5R28fDcdB1cnxAy96k1TA=w640-h480' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-khira-gaja',
    name: 'Khira Gaja',
    origin: 'Balasore',
    description: 'A sweet made from milk solids, fried and soaked in syrup.',
    images: [ 'https://moaahar.com/wp-content/uploads/2025/03/khira20Gaja-247x247.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-macha-besara',
    name: 'Macha Besara',
    origin: 'Balasore',
    description: 'Fish cooked in a tangy mustard gravy.',
    images: [ 'https://images.squarespace-cdn.com/content/v1/578753d7d482e9c3a909de40/1686566852840-YDF0IBYLOPN6IUNSG1RN/Maacha+besara.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-ghuguni',
    name: 'Ghuguni',
    origin: 'Bhadrak',
    description: 'A spicy curry made from dried yellow peas.',
    images: [ 'https://media-assets.swiggy.com/swiggy/image/upload/f_auto,q_auto,fl_lossy/617e093f51e1ca27500fd5cdcd25710a' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-thunka-puri',
    name: 'Thunka Puri',
    origin: 'Cuttack',
    description: 'A large, deep-fried fluffy bread, often eaten during festivals.',
    images: [ 'https://live.staticflickr.com/7565/27733324682_02aeefa337_b.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-dahi-bada',
    name: 'Dahi Bada',
    origin: 'Deogarh',
    description: 'Lentil vadas soaked in yogurt.',
    images: [ 'https://coox-new.s3.ap-south-1.amazonaws.com/images/d/dishes/Dahi%20Vada-4-dish-img.jpeg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-daam-aalu',
    name: 'Daam Aalu',
    origin: 'Deogarh',
    description: 'A spicy potato curry.',
    images: [ 'https://c.ndtvimg.com/2018-09/q5dcf9mg_dum-aloo_625x300_10_September_18.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-machha-ghanta',
    name: 'Machha Ghanta',
    origin: 'Deogarh, Nabarangpur',
    description: 'A mixed vegetable curry cooked with fish head.',
    images: [ 'https://i.pinimg.com/736x/29/67/a9/2967a96424972a07befda96efff95aa6.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-bara',
    name: 'Bara',
    origin: 'Dhenkanal',
    description: 'Crispy lentil fritters.',
    images: [ 'https://thatfijitaste.com/wp-content/uploads/2016/12/fiji-indian-bara.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-puri-upma',
    name: 'Puri Upma',
    origin: 'Ganjam',
    description: 'A savory breakfast dish made with puffed puris and semolina.',
    images: [ 'https://assets.cntraveller.in/photos/64ec480dba19d675c7b4e1b6/16:9/w_1280,c_limit/seero_malpuro2.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-charupani',
    name: 'Charupani',
    origin: 'Ganjam',
    description: 'A spicy water used in gupchup.',
    images: [ 'https://img-global.cpcdn.com/steps/abfa17218456fc00/160x128cq80/tomato-charu-charupani-rasam-recipe-step-5-photo.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-machha-ambila',
    name: 'Machha Ambila',
    origin: 'Gajapati',
    description: 'A sweet and sour fish curry.',
    images: [ 'https://img-global.cpcdn.com/recipes/bdd277095d286dab/1200x630cq80/photo.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-masala-dosa',
    name: 'Masala Dosa',
    origin: 'Gajapati',
    description: 'A popular South Indian dish with a local Odia twist.',
    images: [ 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhneBBXh2cJN3evaMfrgrnwGmSEetG5qp7NFnOvyzDj6aAdfO86Rh0y4dOUcYuGFLZSYFeSET3MmKKyrgrE968C4TofFYFr4POaTwuqDzOHg9YImyk8HGcFx5-sfI_nBDQVnPzew3b5P249yP-ViVDpQDgUt17d2CIBcoovlxxywPxx7dtMConFoL7DiWw/w480-h640/5B31672D-555D-436D-BD50-CCCD8DA97176.jpeg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-prawn-masala',
    name: 'Prawn Masala',
    origin: 'Jharsuguda',
    description: 'Spicy prawn curry.',
    images: [ 'https://tiffinandteaofficial.com/wp-content/uploads/2020/11/IMG_9894-1-480x640.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-khakra-pitha',
    name: 'Khakra Pitha',
    origin: 'Jajpur',
    description: 'A crispy, fried pitha.',
    images: [ 'https://mycookingcanvas.com/wp-content/uploads/2016/06/993221A7-BA7F-4707-9BDF-DC43457B7022.jpeg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-chungdi-malai',
    name: 'Chungdi Malai',
    origin: 'Jajpur',
    description: 'Creamy prawn curry, similar to Chingudi Malai.',
    images: [ 'https://media.assettype.com/outlooktraveller%2F2024-07%2F86099870-a56a-4266-a3b9-92c48c66b47a%2Fmalai_curry_1.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-machha-jhola',
    name: 'Machha Jhola',
    origin: 'Jagatsinghpur',
    description: 'A classic Odia fish curry with a thin, flavorful gravy.',
    images: [ 'https://cbx-prod.b-cdn.net/COLOURBOX61660550.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-mansa-tarkari',
    name: 'Mansa Tarkari',
    origin: 'Khordha',
    description: 'A hearty mutton curry.',
    images: [ 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzRB1No0IIdgeEVpD3bRVHsI-mEy2u0YDa7g&s' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-badi',
    name: 'Badi',
    origin: 'Keonjhar',
    description: 'Sun-dried lentil dumplings, often fried and eaten as a side.',
    images: [ 'https://odishatour.in/wp-content/uploads/2022/12/odia-rashi-badi-kakharu-badhi.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-coconut-ladoo',
    name: 'Coconut Ladoo',
    origin: 'Keonjhar',
    description: 'Sweet balls made from grated coconut and sugar or jaggery.',
    images: [ 'https://cook2nourish.com/wp-content/uploads/2024/10/IMG_7322.jpeg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-suan-kheer',
    name: 'Suan kheer',
    origin: 'Kalahandi',
    description: 'A type of kheer (pudding) made from little millet.',
    images: [ 'https://img.freepik.com/free-photo/semiya-payasam-shewai-sewai-khir-seviyan-kheer-is-indian-sweet-made-with-vermicelli-milk-ghee-sugar-jaggery-raisins-nuts_466689-75455.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-atkel',
    name: 'Atkel',
    origin: 'Kalahandi',
    description: 'A local delicacy, often a type of pitha.',
    images: [ 'https://altesgewuerzamt.de/cdn/shop/articles/20250825090837-img_0137-5730538.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-mandia-tampa',
    name: 'Mandia Tampa',
    origin: 'Koraput',
    description: 'A healthy and traditional dish made from ragi (finger millet).',
    images: [ 'https://mahaprasada.home.blog/wp-content/uploads/2020/04/img_9346.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-simba-manji-alu-tiana',
    name: 'Simba Manji alu Tiana',
    origin: 'Koraput',
    description: 'A curry made with broad beans seeds and potatoes.',
    images: [ 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmkmDogzU3agWD8jTLgC3cCAnD3oulZokHmA&s' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-badi-chura',
    name: 'Badi Chura',
    origin: 'Malkangiri',
    description: 'Crushed fried badi (lentil dumplings) mixed with onion, garlic, and mustard oil.',
    images: [ 'https://firsttimercook.com/wp-content/uploads/2017/01/Badi2Bchura2B1.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-chuda-kadamba',
    name: 'Chuda Kadamba',
    origin: 'Nuapada',
    description: 'A dish made from flattened rice (chuda).',
    images: [ 'https://moaahar.com/wp-content/uploads/2025/03/chuda20kadamba.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-bhendi-khatta',
    name: 'Bhendi Khatta',
    origin: 'Rayagada',
    description: 'A sweet and sour curry made with okra (ladyfinger).',
    images: [ 'https://i0.wp.com/kitchenflavours.net/wp-content/uploads/2011/06/5858805605_6f32888b56_z-1.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-kheeri',
    name: 'Kheeri',
    origin: 'Rayagada',
    description: 'A rice pudding or kheer.',
    images: [ 'https://i0.wp.com/mayuris-jikoni.com/wp-content/uploads/2018/06/makhana-and-dried-fruit-kheer-1.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-ruguda-chhati',
    name: 'Ruguda Chhati',
    origin: 'Sambalpur',
    description: 'A curry made from a type of wild mushroom.',
    images: [ 'https://pbs.twimg.com/media/E3SzITzWQAcKC7M.png' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-kukra-jhol',
    name: 'Kukra Jhol',
    origin: 'Sambalpur',
    description: 'A local-style chicken curry.',
    images: [ 'https://pikturenama.com/wp-content/uploads/2025/02/kakrar-jhol-8.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-lanka-podi',
    name: 'Lanka Podi',
    origin: 'Subarnapur',
    description: 'A spicy chili powder mix.',
    images: [ 'https://cdn.myportfolio.com/fb82885b-43aa-4781-985d-5c09e1993293/e41e1fd4-bb7b-40c3-8007-9f745b4a6dad_rwc_0x621x1200x900x1200.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-saru-patra-magura',
    name: 'Saru Patra Magura',
    origin: 'Sundergarh',
    description: 'A fish curry cooked with colocasia leaves.',
    images: [ 'https://static1.squarespace.com/static/578753d7d482e9c3a909de40/578756a859cc6802a0ce9dfd/6114f41e7f0eec3b3bbe9e37/1688554344197/4.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-kardi-curry',
    name: 'Kardi Curry',
    origin: 'Sundergarh',
    description: 'A curry made from bamboo shoots.',
    images: [ 'https://i0.wp.com/flavoursofmykitchen.com/wp-content/uploads/2021/11/MG_9777-2-1.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-karadi',
    name: 'Karadi',
    origin: 'Kandhamal',
    description: 'Bamboo shoots, often used in various curries.',
    images: [ 'https://www.karkarafoods.com/media/items/Kara%20Boondi/telangana-snack-kara-boondi-main.jpeg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-dry-fish-curry',
    name: 'Dry Fish Curry',
    origin: 'Kandhamal',
    description: 'A pungent and flavorful curry made with dried fish.',
    images: [ 'https://vbrands.hk/cdn/shop/files/ChilliFriedKeeramin.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-rice-dishes',
    name: 'Rice Dishes',
    origin: 'Jagatsinghpur',
    description: 'Various traditional rice preparations, forming the staple diet.',
    images: [ 'https://www.seriouseats.com/thmb/tuMCogfAOy2zNdVqE7ydUwuru9Q=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/easy-vegetable-fried-rice-recipe-hero-2-fed2a62b8bce4c51b945d9c24c2edb68.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  },
  {
    id: 'food-pakhala-with-fish',
    name: 'Pakhala with Fish',
    origin: 'Jharsuguda',
    description: 'The classic fermented rice dish served with a side of fried fish.',
    images: [ 'https://apps.odishatourism.gov.in/Application/uploadDocuments/UserContribution/coverImg/pakhla1.jpg' ],
    recommended_stalls: [],
    ingredients: [],
    recipe: ''
  }
];

const GUIDES: Guide[] = [
  {
    id: 'guide-1', name: 'Manoj Maharana', photoURL: 'https://picsum.photos/seed/guide3/400/400',
    bio: 'A local guide from Puri offering authentic experiences of Jagannath culture, beaches, and heritage sites.',
    languages: ['Odia', 'Hindi', 'English'], specialties: ['Jagannath Temple', 'Beaches', 'Heritage Walks'], rating: 4.7,
  },
  {
    id: 'guide-2', name: 'Silu Kumar', photoURL: 'https://picsum.photos/seed/guide1/400/400',
    bio: 'An avid historian and storyteller, specializing in temple architecture. Based in Bhubaneswar.',
    languages: ['Odia', 'English', 'Hindi'], specialties: ['Temples', 'Heritage'], rating: 4.9,
  },
  {
    id: 'guide-3', name: 'Anjali Mohanty', photoURL: 'https://picsum.photos/seed/guide2/400/400',
    bio: 'A passionate naturalist with deep knowledge of Odisha\'s national parks. Based in Mayurbhanj.',
    languages: ['Odia', 'English'], specialties: ['Safaris', 'Waterfalls'], rating: 4.8,
  },
  {
    id: 'guide-4', name: 'Suresh Bonda', photoURL: 'https://picsum.photos/seed/guide4/400/400',
    bio: 'A local guide from Koraput offering authentic experiences of tribal culture and landscapes.',
    languages: ['Odia', 'Kui'], specialties: ['Tribal Culture', 'Waterfalls'], rating: 4.7,
  }
];

const EVENTS: Event[] = [
    {
        id: 'event-1', title: 'Ratha Yatra', dateStart: '2026-07-07T00:00:00Z', dateEnd: '2026-07-16T00:00:00Z',
        location: 'Puri', description: 'The world-famous Car Festival of Lord Jagannath.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Rath_Yatra_Puri_2019.jpg/1920px-Rath_Yatra_Puri_2019.jpg',
    },
    {
        id: 'event-2', title: 'Konark Dance Festival', dateStart: '2026-12-01T00:00:00Z', dateEnd: '2026-12-05T00:00:00Z',
        location: 'Konark', description: 'A celebration of classical Indian dance with the Sun Temple as a backdrop.',
        image: 'https://odishatourism.gov.in/content/dam/tourism/home/discover/events-festivals/konark-dance-festival/kdf-banner.jpg',
    },
    {
        id: 'event-3', title: 'Dhanu Jatra', dateStart: '2026-01-01T00:00:00Z', dateEnd: '2026-01-11T00:00:00Z',
        location: 'Bargarh', description: 'The world\'s largest open-air theatre, enacting mythological tales of Lord Krishna.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Kansa_in_Dhanu_Yatra.jpg',
    },
    {
      id: 'event-4', title: 'Nuakhai', dateStart: '2026-09-08T00:00:00Z', dateEnd: '2026-09-08T00:00:00Z',
      location: 'Western Odisha', description: 'The major harvest festival of Western Odisha, where the newly harvested rice is offered to the deities.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Nuakhai_Bhetghat_in_Bengaluru_2016_-_Main_event.jpg',
    },
    {
      id: 'event-5', title: 'Bali Jatra', dateStart: '2026-11-15T00:00:00Z', dateEnd: '2026-11-23T00:00:00Z',
      location: 'Cuttack', description: 'Commemorates the ancient maritime trade links with Bali. It is Asia\'s largest open trade fair.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/3/36/Bali_Jatra%2C_Cuttack.jpg',
    },
]

const BADGES: Badge[] = [
    { id: 'temple-seeker', name: 'Temple Seeker', description: 'Visit a temple.', type: 'temple' },
    { id: 'waterfall-wanderer', name: 'Waterfall Wanderer', description: 'Visit a waterfall.', type: 'waterfall' },
    { id: 'safari-ranger', name: 'Safari Ranger', description: 'Go on a safari.', type: 'safari' },
    { id: 'cave-explorer', name: 'Cave Explorer', description: 'Explore a cave.', type: 'cave' },
    { id: 'food-fan', name: 'Food Fan', description: 'Try local food.', type: 'food' },
    { id: 'beach-comber', name: 'Beach Comber', description: 'Visit a beach.', type: 'beach' },
    { id: 'eco-tourist', name: 'Eco-Tourist', description: 'Visit a wildlife sanctuary.', type: 'wildlife' },
    { id: 'history-buff', name: 'History Buff', description: 'Visit a heritage site.', type: 'heritage' },
];

const CULTURE: Culture[] = [
  {
    id: 'culture-1', name: 'Languages of Odisha',
    description: 'Odia, an official classical language, is the primary language. A multitude of tribal languages like Santali and Kui reflect the state\'s diverse ethnic tapestry.',
    relatedLinks: []
  },
  {
    id: 'culture-2', name: 'Odissi Dance & Music',
    description: 'Odissi is one of India\'s eight classical dance forms, known for its lyrical grace and expressive storytelling. The accompanying music is a distinct classical tradition.',
    relatedLinks: []
  },
  {
    id: 'culture-3', name: 'Pattachitra Painting',
    description: 'A traditional cloth-based scroll painting known for intricate mythological narratives and vibrant, natural colors.',
    relatedLinks: []
  },
  {
    id: 'culture-4', name: 'Sambalpuri Saree',
    description: 'A traditional handwoven ikat saree where the warp and weft are tie-dyed before weaving, creating unique, intricate patterns.',
    relatedLinks: [],
    famousFigure: 'Radhashyam Meher',
    famousFigureLink: 'https://en.wikipedia.org/wiki/Radhashyam_Meher'
  },
   {
    id: 'culture-5', name: 'Sand Art',
    description: 'The beaches of Puri are famous for sand art, a unique type of sculpture that is both beautiful and ephemeral.',
    relatedLinks: [],
    famousFigure: 'Sudarshan Pattnaik',
    famousFigureLink: 'https://en.wikipedia.org/wiki/Sudarshan_Pattnaik'
  },
   {
    id: 'culture-6', name: 'Odia Literature',
    description: 'Odia has a rich literary heritage dating back to the 10th century, with epics, poetry, and prose that have shaped the region\'s culture.',
    relatedLinks: [],
    famousFigure: 'Sarala Das',
    famousFigureLink: 'https://en.wikipedia.org/wiki/Sarala_Das'
  },
  {
    id: 'culture-7', name: 'Silver Filigree (Tarakasi)',
    description: 'The art of Tarakasi, or silver filigree, is a centuries-old craft from Cuttack, known for its delicate and intricate silver jewelry and decorative items.',
    relatedLinks: [],
    famousFigure: 'Cuttack City',
    famousFigureLink: 'https://en.wikipedia.org/wiki/Tarakasi'
  },
  {
    id: 'culture-8', name: 'Applique Work (Pipli)',
    description: 'The village of Pipli is famous for its vibrant applique craft, where pieces of colored cloth are stitched onto a base layer to form decorative patterns.',
    relatedLinks: [],
    famousFigure: 'Pipli Town',
    famousFigureLink: 'https://en.wikipedia.org/wiki/Pipli,_Odisha'
  },
   {
    id: 'culture-9', name: 'Gotipua Dance',
    description: 'An acrobatic dance form and a precursor to Odissi, performed by young boys dressed as girls. It is known for its graceful and fluid movements.',
    relatedLinks: [],
    famousFigure: 'Kelucharan Mohapatra',
    famousFigureLink: 'https://en.wikipedia.org/wiki/Kelucharan_Mohapatra'
  },
  {
    id: 'culture-10', name: 'Chhau Dance',
    description: 'A semi-classical Indian dance with martial, tribal, and folk origins. The Mayurbhanj Chhau is a specific style that does not use masks.',
    relatedLinks: [],
    famousFigure: 'Mayurbhanj District',
    famousFigureLink: 'https://en.wikipedia.org/wiki/Chhau_dance'
  }
];

const MOCK_USER: User = {
    uid: 'user-123', name: 'coderider user', email: 'coderider.user@example.com',
    photoURL: 'https://picsum.photos/seed/avatar/100/100', prefs: ['temple', 'food'],
    visited: ['attraction-lingaraj'], badges: ['temple-seeker'], savedItineraries: [],
};


// Mock API functions
export async function getAttractions(): Promise<Attraction[]> {
  return ATTRACTIONS;
}

export async function getDistricts(): Promise<string[]> {
  return DISTRICTS;
}

export async function getAttractionById(id: string): Promise<Attraction | undefined> {
  return ATTRACTIONS.find(a => a.id === id);
}

export async function getFoods(): Promise<Food[]> {
    return FOODS;
}

export async function getFoodById(id: string): Promise<Food | undefined> {
  return FOODS.find(f => f.id === id);
}

export async function getRelatedFoods(ids: string[]): Promise<Food[]> {
    return FOODS.filter(f => ids.includes(f.id));
}

export async function getGuides(): Promise<Guide[]> {
    return GUIDES;
}

export async function getEvents(): Promise<Event[]> {
    return EVENTS;
}

export async function getBadges(): Promise<Badge[]> {
    return BADGES;
}

export async function getCultureData(): Promise<Culture[]> {
    return CULTURE;
}

export async function getMockUser(): Promise<User> {
    return MOCK_USER;
}

export async function getVisitedAttractions(ids: string[]): Promise<Attraction[]> {
    return ATTRACTIONS.filter(a => ids.includes(a.id));
}

export function deg2rad(deg: number) {
  return deg * (Math.PI/180)
}

// Haversine formula to calculate distance between two lat/lng points
export function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2-lat1);
  const dLon = deg2rad(lon2-lon1); 
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2)
    ; 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  const d = R * c; // Distance in km
  return d;
}


export async function getNearbyAttractionsFromLocation(
  currentAttractionId: string, 
  userLocation: { lat: number; lng: number }
): Promise<Attraction[]> {
  const allAttractions = await getAttractions();
  const currentAttraction = allAttractions.find(a => a.id === currentAttractionId);
  const AVG_SPEED_KMPH = 40;

  if (!currentAttraction) {
    return [];
  }

  // Filter for attractions in the same district, then calculate distance from the *user*.
  const nearby = allAttractions
    .filter(a => 
      a.id !== currentAttractionId && 
      a.location.district === currentAttraction.location.district
    )
    .map(a => {
      const distance = getDistance(
        userLocation.lat,
        userLocation.lng,
        a.location.lat,
        a.location.lng
      );
      const travelTime = (distance / AVG_SPEED_KMPH) * 60; // Travel time in minutes
      return { ...a, distance, travelTime };
    })
    .sort((a, b) => a.distance! - b.distance!);

  return nearby;
}

