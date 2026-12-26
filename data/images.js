// ---------------------------------------------------------------------------
// ALL PHOTOS AND VIDEOS OF THE SITE ARE LISTED HERE.
//
// 1. Put the file in /public/images  (e.g. /public/images/home-hero.jpg)
// 2. Replace the matching null below with the path:  "/images/home-hero.jpg"
//
// While a value is null the site shows a grey placeholder with a caption.
// Videos: use a .mp4 path (it plays muted and looping).
// Tip: export photos as .jpg/.webp, about 2000px wide; Next.js resizes them.
// File names are case-sensitive: write them exactly as they appear in the folder.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// JOURNEYS: every journey has its own photos and video.
//
// tour(stageCount, { ...only the things you have })
//   card      big picture on the journey card (4:3)
//   hero      big picture at the top of the journey page (16:9)
//   heroVideo background .mp4 at the top of the journey page (16:9)
//   map       route map image
//   video     YouTube link for the VIDEO thumbnail (opens in a popup)
//   thumbs    3 pictures: [video thumbnail, road, stay]
//   stages    one picture per stage (3:2), same count as stageCount
// Anything you leave out stays null (grey placeholder).
// ---------------------------------------------------------------------------
const tour = (stageCount, o = {}) => ({
  card: o.card ?? null,
  hero: o.hero ?? null,
  heroVideo: o.heroVideo ?? null,
  map: o.map ?? null,
  video: o.video ?? null,
  thumbs: o.thumbs ?? [null, null, null],
  stages: o.stages ?? Array(stageCount).fill(null),
});

// ---- JOURNAL: temporary photo used for every post ----
// ---- JOURNAL: temporary photo used for every post ----
// Check this path against the real file name in public/images/journal/
const JOURNAL_PHOTO = "/images/journal/khardungla-heroo.jpg";


// ---- LADAKH: To the Highest Road on Earth  (JOURNEY PAGE) ----------------------------------
const LADAKH_PHOTO = "/images/journeys/ladakh-heroo.png"; // card + main picture
const LADAKH_VIDEO_THUMB = "/images/journeys/ladakh-heroo.png"; // VIDEO thumbnail
const LADAKH_ROAD = "/images/journeys/ladakh-road.jpg"; // road thumbnail
const LADAKH_CAMP = "/images/journeys/ladakh-camp.jpg"; // camp / stay thumbnail        // camp / stay thumbnail
const LADAKH_VIDEO = "https://youtu.be/4GNGrHnER7g"; // YouTube link, opens in a popup



// -------- ROYAL RAJASTHAN (JOURNEY PAGE) ----------------------------------
const RAJASTHAN_PHOTO = "/images/journeys/rajasthan-hero-photo.png"; // card + main picture
const RAJASTHAN_VIDEO_THUMB = "/images/journeys/rajasthan-hero-photo.png"; // VIDEO thumbnail
const RAJASTHAN_ROAD = "/images/journeys/rajasthan-road.png"; // road thumbnail
const RAJASTHAN_CAMP = null; // stay thumbnail
const RAJASTHAN_VIDEO = "https://youtu.be/XXXXXXXXXXX"; // YouTube link, opens in a popup



// goa and authentic south india (JOURNEY PAGE) ----------------------------------
const GOA_PHOTO = "/images/journeys/goa-hero-photo.jpg"; // card + main picture
const GOA_VIDEO_THUMB = "/images/journeys/goa-hero-photo.jpg"; // VIDEO thumbnail
const GOA_ROAD = "/images/journeys/goa-road.png"; // road thumbnail
const GOA_CAMP =null; // stay thumbnail
const GOA_VIDEO = "https://youtu.be/iM612H8DnrE?si=4012fKdt97RFaGB1"; // YouTube link, opens in a popup




// ---- KONKAN TO KANYAKUMARI: A Wildlife & Spice Trail (JOURNEY PAGE)  -----------------------
// File names are case-sensitive: note the small "k" in "kanyakumari-hero".
const K2K_PHOTO = "/images/journeys/Konkan-kanyakumari-hero.JPG"; // card + main picture
const K2K_VIDEO_THUMB = "/images/journeys/Konkan-kanyakumari-hero.JPG"; // VIDEO thumbnail
const K2K_ROAD = "/images/journeys/Konkan-Kanyakumari-road.JPG"; // road thumbnail
const K2K_CAMP = "/images/journeys/Konkan-Kanyakumari-camp.JPG"; // stay thumbnail
const K2K_VIDEO = "https://youtu.be/iM612H8DnrE?si=4012fKdt97RFaGB1"; // YouTube link, opens in a popup


// ---- LITTLE TIBET  (JOURNEY PAGE) --------------------------------

const TIBET_PHOTO = "/images/journeys/little-tibet-hero-photo.JPG"; // card + main picture
const TIBET_VIDEO_THUMB = "/images/journeys/little-tibet-hero-photo.JPG"; // VIDEO thumbnail
const TIBET_ROAD = "/images/journeys/little-tibet-road.png"; // road thumbnail
const TIBET_CAMP = null; // stay thumbnail
const TIBET_VIDEO = "https://youtu.be/eSzWG6mh5k4?si=rC7JO2Hkrgbm80DW"; // YouTube link, opens in a popup

//-------------UPPER MUSTANG (JOURNEY PAGE) --------------------------------
const MUSTANG_PHOTO = "/images/journeys/Upper-Mustang-hero-photo.png"; // card + main picture
const MUSTANG_VIDEO_THUMB = "/images/journeys/Upper-Mustang-hero-photo.png"; // VIDEO thumbnail
const MUSTANG_ROAD = "/images/journeys/upper-mustang-road.png"; // road thumbnail
const MUSTANG_CAMP = "/images/journeys/upper-mustang-camp.png"; // stay thumbnail
const MUSTANG_VIDEO = "https://youtu.be/XXXXXXXXXXX"; // YouTube link, opens in a popup

//----------ZANSKAR (JOURNEY PAGE)HIGHWAY THROUGH HEAVEN --------------------------------

const zanskar_PHOTO = "/images/journeys/zanskar-hero-photo.png"; // card + main picture
const zanskar_VIDEO_THUMB = "/images/journeys/zanskar-hero-photo.png"; // VIDEO thumbnail
const zanskar_ROAD = "/images/journeys/zanskar-road.png";
const zanskar_CAMP = "/images/journeys/zanskar-camp.png"; // stay thumbnail
const zanskar_VIDEO = "https://youtu.be/XXXXXXXXXXX"; // YouTube link, opens in a popup


// Bhutan (JOURNEY PAGE) --------------------------------
const bhutan_PHOTO = "/images/journeys/bhutan-hero-photo.png"; // card + main picture
const bhutan_VIDEO_THUMB = "/images/journeys/bhutan-hero-photo.png"; // VIDEO thumbnail
const bhutan_ROAD = "/images/journeys/bhutan-road.png"; // road thumbnail
const bhutan_CAMP = null; // stay thumbnail
const bhutan_VIDEO = "https://youtu.be/XXXXXXXXXXX"; // YouTube link, opens in a popup





// The folder name has spaces, so they are written as %20 (safe for Next.js).
const LADAKH_DIR = "/images/journeys/Highest%20Road%20on%20Earth";
const LADAKH_STAGES = [
  `${LADAKH_DIR}/Stage1-Pass-summit.JPG`, // stage 1
  `${LADAKH_DIR}/Stage2-Monastery-indus.JPG`, // stage 2
  `${LADAKH_DIR}/Stage3-Hunder-dunes-Khardung.JPG`, // stage 3
  `${LADAKH_DIR}/stage-4-Lakeshore-road.JPG`, // stage 4 (small "s", as in the file name)
  `${LADAKH_DIR}/Stage-5-Changpa-camp.JPG`, // stage 5
  `${LADAKH_DIR}/Stage6-Umling-La.JPG`, // stage 6
  `${LADAKH_DIR}/Stage-7-Tso-Morir.JPG`, // stage 7
];

// stages -------------------------------------------
const UPPER_MUSTANG_DIR = "/images/journeys/Upper%20Mustang%20&%20Manang"; // 7 photos
const UPPER_MUSTANG_STAGES = [
  `${UPPER_MUSTANG_DIR}/stage1.png`, // stage 1
  `${UPPER_MUSTANG_DIR}/stage2.png`, // stage 2
  `${UPPER_MUSTANG_DIR}/stage3.png`, // stage 3
  `${UPPER_MUSTANG_DIR}/stage4.png`, // stage 4
  `${UPPER_MUSTANG_DIR}/Stage 5 Kora La border marker.png`, // stage 5
];


// stages -------------------------------------------
const RAJASTHAN_DIR = "/images/journeys/Royal%20Rajasthan%20Ride"; // 6 photos
const RAJASTHAN_STAGES = [
  `${RAJASTHAN_DIR}/stage1.png`, // stage 1
  `${RAJASTHAN_DIR}/stage2.png`, // stage 2
  `${RAJASTHAN_DIR}/stage3.png`, // stage 3
  `${RAJASTHAN_DIR}/stage4.png`, // stage 4
  `${RAJASTHAN_DIR}/stage5.png`, // stage 5
  `${RAJASTHAN_DIR}/stage6.png`, // stage 6
];

//stages goa and authentic south india (JOURNEY PAGE) ----------------------------------
const GOA_DIR = "/images/journeys/Goa%20and%20Authentic%20South%20India"; // 6 photos
const GOA_STAGES = [
  `${GOA_DIR}/stage1.png`, // stage 1
  `${GOA_DIR}/stage2.png`, // stage 2
  `${GOA_DIR}/stage3.png`, // stage 3
  `${GOA_DIR}/stage4.png`, // stage 4
  `${GOA_DIR}/stage5.png`, // stage 5
  `${GOA_DIR}/stage6.png`, // stage 6
];

//---------stages for litte tibet (spiti kinnor) ----------------
const little_tibet_DIR = "/images/journeys/Little%20Tibet"; // 5 photos
const little_tibet_STAGES = [
  `${little_tibet_DIR}/stage1.png`,
  `${little_tibet_DIR}/stage2.png`,
  `${little_tibet_DIR}/stage3.png`,
  `${little_tibet_DIR}/stage4.png`,
  `${little_tibet_DIR}/stage5.png`,
];

//---------zanskar stages (highway through heaven) ----------------
const zanskar_DIR = "/images/journeys/Highway%20through%20Heaven"; // 6 photos
const zanskar_STAGES = [
  `${zanskar_DIR}/stage1.png`,
  `${zanskar_DIR}/stage2.png`,
  `${zanskar_DIR}/stage3.png`,
  `${zanskar_DIR}/stage4.png`,
  `${zanskar_DIR}/stage5.png`,
  `${zanskar_DIR}/stage6.png`,
];

// bhutan stages (the land of the thunder ) ----------------

const bhutan_DIR = "/images/journeys/Land%20of%20the%20Thunder"; // 5 photos
const bhutan_STAGES = [
  `${bhutan_DIR}/stage1.png`,
  `${bhutan_DIR}/stage2.png`,
  `${bhutan_DIR}/stage3.png`,
  `${bhutan_DIR}/stage4.png`,
  `${bhutan_DIR}/stage5.png`,
];
//----- wildlife and spice trail stages (konkan to kanyakumari) ----------------
const K2K_DIR = "/images/journeys/A%20Wildlife%20&%20Spice%20Trail"; // 6 photos
const K2K_STAGES = [
  `${K2K_DIR}/stage1.png`,
  `${K2K_DIR}/stage2.png`,
  `${K2K_DIR}/stage3.png`,
  `${K2K_DIR}/stage4.png`,
  `${K2K_DIR}/stage5.png`,
  `${K2K_DIR}/stage6.png`,
];

// ---- PAST JOURNEYS: To the Highest Road on Earth (6 photos) ----------------
// The folder name has spaces, so they are written as %20 (safe for Next.js).
const HR_DIR = "/images/past%20journeys/highest%20road%20on%20earth";
const HIGHEST_ROAD_PHOTOS = [
  `${HR_DIR}/HR1.jpeg`,
  `${HR_DIR}/HR2.png`,
  `${HR_DIR}/HR3.png`,
  `${HR_DIR}/HR4.png`,
  `${HR_DIR}/HR5.png`,
  `${HR_DIR}/HR6.png`,
];

// ---- PAST JOURNEYS: GHATS AND GOA (6 photos) ----
const GG_DIR = "/images/past%20journeys/ghats%20and%20goa";
const GHATS_AND_GOA_PHOTOS = [
  `${GG_DIR}/GG1.png`,
  `${GG_DIR}/GG2.png`,
  `${GG_DIR}/GG3.png`,
  `${GG_DIR}/GG4.jpeg`,
  `${GG_DIR}/GG5.png`,
  `${GG_DIR}/GG6.png`,
];

// ---- PAST JOURNEYS: HIGHEST ROAD IN EARTH 2025(6 photos) ----
const HRE_DIR = "/images/past%20journeys/highest%20road%20on%20earth%202025";
const HIGHEST_ROAD_PHOTOS_2025 = [
  `${HRE_DIR}/HRE1.png`,
  `${HRE_DIR}/HRE2.png`,
  `${HRE_DIR}/HRE3.png`,
  `${HRE_DIR}/HRE4.png`,
  `${HRE_DIR}/HRE5.png`,
  `${HRE_DIR}/HRE6.png`,
];

//------------PAST JOURNEYS: WILDLIFE and SPICE TRAIL (6 photos) ----

const WST_DIR = "/images/past%20journeys/wildlife%20and%20spice%20trail";
const WILDLIFE_AND_SPICE_TRAIL_PHOTOS = [
  `${WST_DIR}/spice-trail-hero-photo.png`,
  `${WST_DIR}/camp.JPG`,
  `${WST_DIR}/road.png`,
  `${WST_DIR}/pass.png`,
  `${WST_DIR}/view.png`,
  `${WST_DIR}/view2.png`,
];



//

// ---- CUSTOM TOURS: photos for each card (tap opens the gallery) ------


// ---- ISRAELI FATHER AND 7 SONS (CUSTOM TOUR) --------------------------------
const IF_DIR = "/images/custom-tour/isareil-father-7sons"; // spelled exactly like your folder
const ISRAELI_FATHER_PHOTOS = [
  `${IF_DIR}/photo1.jpeg`,
  `${IF_DIR}/photo2.jpeg`,
  `${IF_DIR}/photo3.jpeg`,
  `${IF_DIR}/photo4.jpeg`,
  `${IF_DIR}/photo5.jpeg`,
  `${IF_DIR}/photo6.jpeg`,
];

/* Example: how to fill another journey later (copy this, change the names).
   Put its files in  public/images/journeys/mustang/  and use it below as  mustang: MUSTANG

   const MUSTANG = tour(5, {
     card: "/images/journeys/mustang/card.jpg",
     heroVideo: "/videos/journeys/Mustang-hero-video.mp4",
     video: "https://youtu.be/XXXXXXXXXXX",
     thumbs: [
       "/images/journeys/mustang/video.jpg",
       "/images/journeys/mustang/road.jpg",
       "/images/journeys/mustang/stay.jpg",
     ],
     stages: [
       "/images/journeys/mustang/stage-1.jpg",
       "/images/journeys/mustang/stage-2.jpg",
       "/images/journeys/mustang/stage-3.jpg",
       "/images/journeys/mustang/stage-4.jpg",
       "/images/journeys/mustang/stage-5.jpg",
     ],
   });
*/



export const IMAGES = {

  home: {
    heroVideo: "/videos/home/hero-promo.mp4", // 16:9 drone video (.mp4)
    gallery: [
      "/images/home/pangong-shoreline-bikes.png", // 1 wide
      "/images/home/Summit-Celebration-at-Umling-La.png", // portrait
      "/images/home/rider-portrait-home.jpeg", // portrait
      "/images/home/crossing-home.jpeg", // portrait
      "/images/home/group-tso-moriri-camp.png", // portrait
    ], // 5 pictures: 1 wide + 4 portrait
    people: "/images/home/meet-crew-home.png", // Vinod briefing the group (4:5)
    fleetWide: "/images/home/the-fleet.png", // wide photo of the fleet (21:9)
    fleetSlides: [
      // fleet slider on the home page (left/right buttons)
      "/images/home/the-fleet.png",
      "/images/home/the-fleet2.png",
      "/images/home/the-fleet3.png",
      "/images/home/the-fleet4.png",
    ],
    custom: "/images/home/home-buttom.png", // private group on an unmarked road (4:5)
    customSlides: [
      // custom-tours slideshow, changes every 8s
      "/images/home/home-buttom.png",
      "/images/home/home-buttom-2.jpeg",
      "/images/home/home-buttom3.jpg",
      "/images/home/home-buttom4.png", // converted from .heif
      "/images/home/home-buttom5.jpg",
    ],
  },


  journeys: {
    hero: "/images/journeys/journey-hero.png",
    herovideo: "/videos/journeys/Ladakh-hero-video.mp4", // 16:9 drone video (.mp4)
  },

  past: {
    heroVideo: "/videos/Past-journeys/pastjourney-hero.mp4", // 16:9 drone video (.mp4)
    passport:"/images/past_rider_passport.png", // passport image for past journeys
    // one entry per departure in data/past.js, same order (6 now)
    groups: [null, null, null, null, null, null],
    // photos of each departure (open in the lightbox), same order as data/past.js
    photos: [
      HIGHEST_ROAD_PHOTOS, // 1 Aug 2026 Ladakh
      [], // 2 Jul 2024 Little Tibet
      WILDLIFE_AND_SPICE_TRAIL_PHOTOS, // 3 Feb 2026 K2K
      [], // 4 Jan 2026 Rajasthan
      GHATS_AND_GOA_PHOTOS, // 5 Feb 2026 Goa
      HIGHEST_ROAD_PHOTOS_2025, // 6 Aug 2023 Highway through Heaven
    ],
  },
custom: {
  hero: "/images/custom-tour/private-group-remote-road.png",
  cases: [
    ISRAELI_FATHER_PHOTOS,            // Israeli father and his 7 sons
    [],  // K to K Saving Lives 2023 (swap for its own folder later)
    [],                               // K to K WSMBA 2026 (add photos later)
  ],
},

  fleet: {
    hero: "/images/fleet/fleet.png", // top of the /fleet page
    archive: "/images/fleet/REMAIN.png",
    bikes: [
      "/images/fleet/RE450.png", // Himalayan 450
      "/images/fleet/RE411.png", // Himalayan 411
      "/images/fleet/BULLET500.png", // Bullet 500
    ],
    support: "/images/fleet/support-vehicle.png", // support vehicle
  },




  about: { hero: "/images/about/about-hero.png" },

  
  crew: {
    hero: "/images/crew/crew_with_vehicle.png", // top of the /crew page
    // same order as CREW in data/crew.js
    portraits: [
      "/images/crew/vinod.jpeg", // Vinod Kaistha
      "/images/crew/nadia.jpeg", // Nadia Kaistha
      "/images/crew/Uwe-balser.jpeg", // Uwe Balser
      "/images/crew/sahil.jpeg", // Sahil Kaistha
      "/images/crew/jaydeep.jpeg", // Jaydeep Mishra
      "/images/crew/tony.jpeg", // Tony
      "/images/crew/Surya-Kaistha.jpeg", // Surya Kaistha
      "/images/crew/aloo.jpeg", // Aloo
      "/images/crew/ramesh.jpeg", // Ramesh
    ],
  },
  // journal: key = post "id" in data/posts.js (hero) ; the card picture uses card
  
 
    journal: {
    "khardung-la":                    { hero: JOURNAL_PHOTO, card: JOURNAL_PHOTO },
    "altitude-acclimatisation":       { hero: "/images/journal/acclimatise.png", card: "/images/journal/acclimatise.png" },
    "bike-in-ladakh":                 { hero:"/images/journal/the-bike.png", card: "/images/journal/the-bike.png" },
    "shyok-road-nubra-pangong":       { hero: "/images/journal/Shyok-road.png", card: "/images/journal/Shyok-road.png" },
    "licence-idp-permits-insurance":  { hero: JOURNAL_PHOTO, card: JOURNAL_PHOTO },
    "ladakh-or-spiti":                { hero: "/images/journal/laddakh-or-spiti.png", card: "/images/journal/laddakh-or-spiti.png" },
    "ladakh-august-2026-ride-report": { hero: "/images/journal/ladakh-2026.png", card: "/images/journal/ladakh-2026.png" },
    "rajasthan-january-back-roads":   { hero: "/images/journal/royalrajisthan.avif", card: "/images/journal/royalrajisthan.avif" },
    "pack-for-ladakh-july":           { hero: "/images/journal/preperation.png", card: "/images/journal/preperation.png" },
  },



  // Each journey below has its own values. Fill the others the same way as Ladakh.







  //  JOURNEYS KA PART YAHA HAI
  tours:
   {
     tibet: tour(5, {
      card: TIBET_PHOTO,
      heroVideo: "/videos/journeys/Ladakh-hero-video.mp4",
      video: TIBET_VIDEO,
      thumbs: [TIBET_VIDEO_THUMB, TIBET_ROAD, TIBET_CAMP], // video, road, stay
      stages: little_tibet_STAGES,
    }),



    ladakh: tour(7, {
      card: LADAKH_PHOTO,
      heroVideo: "/videos/journeys/Ladakh-hero-video.mp4",
      video: LADAKH_VIDEO,
      thumbs: [LADAKH_VIDEO_THUMB, LADAKH_ROAD, LADAKH_CAMP], // video, road, stay
      stages: LADAKH_STAGES,
    }),

    mustang: tour(5, {
      card: MUSTANG_PHOTO,
      heroVideo: "/videos/journeys/Ladakh-hero-video.mp4",
      video: MUSTANG_VIDEO,
      thumbs: [MUSTANG_VIDEO_THUMB, MUSTANG_ROAD, MUSTANG_CAMP], // video, road, stay
      stages: UPPER_MUSTANG_STAGES,
    }),


    heaven: tour(6, {//ZANSKAR
      card: zanskar_PHOTO,
      heroVideo: "/videos/journeys/Ladakh-hero-video.mp4",
      video: zanskar_VIDEO,
      thumbs: [zanskar_VIDEO_THUMB, zanskar_ROAD, zanskar_CAMP], // video, road, stay
      stages: zanskar_STAGES,
    }),



    bhutan: tour(5,{
      card: bhutan_PHOTO,
      heroVideo: "/videos/journeys/Ladakh-hero-video.mp4",
      video: null,
      thumbs: [null, bhutan_ROAD, null], // video, road, stay
      stages: bhutan_STAGES,

    }),


    rajasthan: tour(6,{
      card: RAJASTHAN_PHOTO,
      heroVideo: "/videos/journeys/Ladakh-hero-video.mp4",
      video: RAJASTHAN_VIDEO,
      thumbs: [RAJASTHAN_VIDEO_THUMB, RAJASTHAN_ROAD, RAJASTHAN_CAMP],
      stages: RAJASTHAN_STAGES,
    }),


    goa: tour(6,{
      card: GOA_PHOTO,
      heroVideo: "/videos/journeys/Ladakh-hero-video.mp4",
      video: GOA_VIDEO,
      thumbs: [GOA_VIDEO_THUMB, GOA_ROAD, GOA_CAMP],
      stages: GOA_STAGES,
    }),



    k2k: tour(6, {
      card: K2K_PHOTO,
      heroVideo: "/videos/journeys/Ladakh-hero-video.mp4",
      video: K2K_VIDEO,
      thumbs: [K2K_VIDEO_THUMB, K2K_ROAD, K2K_CAMP], // video, road, stay
      stages: K2K_STAGES,
    }),
  },
};