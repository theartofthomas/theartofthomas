// Project data. Dates use YYYY-MM-DD; the website formats them for display.
const collections=[
  {
    "id": "ava",
    "name": "After Dark",
    "type": "Styling & photography",
    "filters": [
      "styling",
      "photography"
    ],
    "date": "2026-08-18",
    "credits": [
      {
        "label": "Photography",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Styling",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      }
    ],
    "featured": true,
    "photos": [
      {
        "src": "assets/projects/07.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/08.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/09.webp",
        "width": 1200,
        "height": 1800
      }
    ],
    "cover": "assets/projects/07.webp",
    "coverZoom": 1,
    "coverPosition": "center 12%"
  },
  {
    "id": "aroon",
    "name": "Out of Transit",
    "type": "Styling & photography",
    "filters": [
      "styling",
      "photography"
    ],
    "date": "2026-11-01",
    "credits": [
      {
        "label": "Photography",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Styling",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      }
    ],
    "featured": true,
    "photos": [
      {
        "src": "assets/projects/03.webp",
        "width": 1440,
        "height": 1800
      },
      {
        "src": "assets/projects/04.webp",
        "width": 1440,
        "height": 1800
      },
      {
        "src": "assets/projects/05.webp",
        "width": 1440,
        "height": 1800
      },
      {
        "src": "assets/projects/06.webp",
        "width": 1440,
        "height": 1800
      }
    ],
    "cover": "assets/projects/03.webp",
    "coverZoom": 2.4,
    "coverPosition": "32% center",
    "editions": [
      {
        "label": "Color",
        "photos": [
          {
            "src": "assets/projects/03.webp",
            "width": 1440,
            "height": 1800
          },
          {
            "src": "assets/projects/04.webp",
            "width": 1440,
            "height": 1800
          },
          {
            "src": "assets/projects/05.webp",
            "width": 1440,
            "height": 1800
          },
          {
            "src": "assets/projects/06.webp",
            "width": 1440,
            "height": 1800
          }
        ]
      },
      {
        "label": "Black & white",
        "photos": [
          {
            "src": "assets/projects/01.webp",
            "width": 1440,
            "height": 1800
          },
          {
            "src": "assets/projects/02.webp",
            "width": 1440,
            "height": 1800
          }
        ]
      }
    ]
  },
  {
    "id": "a-study-of-character",
    "name": "A Study of Character",
    "type": "Styling",
    "filters": [
      "styling",
      "editorial"
    ],
    "date": "2026-11-30",
    "credits": [
      {
        "label": "Stylist",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Photographer",
        "name": "William Upkins",
        "instagram": "thecreatorwill"
      }
    ],
    "featured": true,
    "photos": [
      {
        "src": "assets/projects/study-of-character-dsc07789.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/study-of-character-dsc07784.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/study-of-character-dsc07899.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/study-of-character-dsc07660.webp",
        "width": 1200,
        "height": 1800
      }
    ],
    "cover": "assets/projects/study-of-character-dsc07789.webp",
    "coverZoom": 1,
    "coverPosition": "center 12%"
  },
  {
    "id": "martavious",
    "name": "Martavious Williams",
    "type": "Assistant styling",
    "filters": [
      "styling",
      "editorial"
    ],
    "date": "2026-10-16",
    "credits": [
      {
        "label": "Assistant stylist",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Lead stylist",
        "name": "Amunhotep"
      },
      {
        "label": "Photographer",
        "name": "Shamayim"
      }
    ],
    "featured": true,
    "photos": [
      {
        "src": "assets/projects/51.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/46.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/47.webp",
        "width": 1201,
        "height": 1800
      },
      {
        "src": "assets/projects/48.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/49.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/50.webp",
        "width": 1200,
        "height": 1800
      }
    ],
    "cover": "assets/projects/51.webp",
    "coverZoom": 1,
    "coverPosition": "center 18%"
  },
  {
    "id": "sophia",
    "name": "Softly, Sophia",
    "type": "Styling",
    "filters": [
      "styling",
      "editorial"
    ],
    "date": "2026-09-16",
    "credits": [
      {
        "label": "Styling",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Photographer",
        "name": "William Upkins",
        "instagram": "thecreatorwill"
      }
    ],
    "featured": true,
    "photos": [
      {
        "src": "assets/projects/73.webp",
        "width": 1316,
        "height": 1800
      },
      {
        "src": "assets/projects/74.webp",
        "width": 1369,
        "height": 1800
      },
      {
        "src": "assets/projects/softly-sophia-img_6359.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/softly-sophia-img_6360.webp",
        "width": 1200,
        "height": 1800
      }
    ],
    "cover": "assets/projects/74.webp",
    "coverZoom": 1,
    "coverPosition": "center 15%"
  },
  {
    "id": "neither-here-nor-there",
    "name": "Neither Here Nor There",
    "type": "Styling & photography",
    "filters": [
      "styling",
      "photography"
    ],
    "date": "2026-12-18",
    "credits": [
      {
        "label": "Photography",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Styling",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      }
    ],
    "featured": true,
    "photos": [
      {
        "src": "assets/projects/neither-3791.webp",
        "width": 1440,
        "height": 1800
      },
      {
        "src": "assets/projects/neither-3790.webp",
        "width": 1440,
        "height": 1800
      },
      {
        "src": "assets/projects/neither-3241.webp",
        "width": 1440,
        "height": 1800
      }
    ],
    "cover": "assets/projects/neither-3241.webp",
    "coverZoom": 2.36,
    "coverPosition": "9% center"
  },
  {
    "id": "out-of-frame",
    "name": "Out of Frame",
    "type": "Styling",
    "filters": [
      "styling",
      "editorial"
    ],
    "date": "2026-11-14",
    "credits": [
      {
        "label": "Stylist",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Photographer",
        "name": "William Upkins",
        "instagram": "thecreatorwill"
      }
    ],
    "featured": true,
    "photos": [
      {
        "src": "assets/projects/out-of-frame-img_8245.webp",
        "width": 1350,
        "height": 1800
      },
      {
        "src": "assets/projects/out-of-frame-img_8243.webp",
        "width": 1350,
        "height": 1800
      },
      {
        "src": "assets/projects/out-of-frame-img_8244.webp",
        "width": 1350,
        "height": 1800
      },
      {
        "src": "assets/projects/out-of-frame-img_8246.webp",
        "width": 1350,
        "height": 1800
      },
      {
        "src": "assets/projects/out-of-frame-img_4020.webp",
        "width": 1185,
        "height": 1600
      }
    ],
    "cover": "assets/projects/out-of-frame-img_8245.webp",
    "coverZoom": 1,
    "coverPosition": "center 15%"
  },
  {
    "id": "benjamin",
    "name": "BENJAMIN DADDIO DEFILE SS27",
    "type": "Wardrobe assistant · Runway",
    "filters": [
      "runway",
      "styling"
    ],
    "date": "2026-09-11",
    "credits": [
      {
        "label": "Wardrobe assistant",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      }
    ],
    "featured": true,
    "photos": [
      {
        "src": "assets/projects/55.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/56.webp",
        "width": 1201,
        "height": 1800
      },
      {
        "src": "assets/projects/57.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/58.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/59.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/60.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/61.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/62.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/63.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/64.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/65.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/66.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/67.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/68.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/69.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/70.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/72.webp",
        "width": 1200,
        "height": 1800
      }
    ],
    "cover": "assets/projects/56.webp",
    "coverZoom": 1,
    "coverPosition": "center 32%"
  },
  {
    "id": "nya",
    "name": "Can't I Always Be A Hider",
    "type": "Styling · Passion project",
    "filters": [
      "editorial",
      "styling"
    ],
    "date": "2026-06-28",
    "credits": [
      {
        "label": "Stylist",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      }
    ],
    "featured": false,
    "photos": [
      {
        "src": "assets/projects/53.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/52.webp",
        "width": 1435,
        "height": 1800
      },
      {
        "src": "assets/projects/54.webp",
        "width": 1337,
        "height": 1800
      }
    ],
    "cover": "assets/projects/53.webp",
    "coverZoom": 1,
    "coverPosition": "center 35%"
  },
  {
    "id": "portrait",
    "name": "Portraits",
    "type": "Portrait styling",
    "filters": [
      "styling",
      "editorial"
    ],
    "date": "2026-08-23",
    "credits": [
      {
        "label": "Stylist",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Photographer",
        "name": "William Upkins",
        "instagram": "thecreatorwill"
      }
    ],
    "featured": false,
    "photos": [
      {
        "src": "assets/projects/76.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/75.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/13.webp",
        "width": 1200,
        "height": 1800
      }
    ],
    "cover": "assets/projects/13.webp",
    "coverZoom": 1,
    "coverPosition": "center 20%"
  },
  {
    "id": "chambered-2",
    "name": "Chambered Inseams — Catalog, Part 2",
    "type": "Styling & modeling · Lookbook",
    "filters": [
      "lookbook",
      "styling"
    ],
    "date": "2026-10-08",
    "credits": [
      {
        "label": "Stylist",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Model",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Photographer",
        "name": "William Upkins",
        "instagram": "thecreatorwill"
      }
    ],
    "featured": false,
    "photos": [
      {
        "src": "assets/projects/44.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/45.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/35.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/36.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/37.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/38.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/39.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/40.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/41.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/42.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/43.webp",
        "width": 1200,
        "height": 1800
      }
    ],
    "cover": "assets/projects/35.webp",
    "coverZoom": 1,
    "coverPosition": "center 27%"
  },
  {
    "id": "kelly",
    "name": "Somewhere in Between",
    "type": "Styling & photography",
    "filters": [
      "styling",
      "photography"
    ],
    "date": "2026-10-05",
    "credits": [
      {
        "label": "Photography",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Styling",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      }
    ],
    "featured": false,
    "photos": [
      {
        "src": "assets/projects/24.webp",
        "width": 1440,
        "height": 1800
      },
      {
        "src": "assets/projects/22.webp",
        "width": 1440,
        "height": 1800
      },
      {
        "src": "assets/projects/23.webp",
        "width": 1440,
        "height": 1800
      },
      {
        "src": "assets/projects/25.webp",
        "width": 1440,
        "height": 1800
      }
    ],
    "cover": "assets/projects/24.webp",
    "coverZoom": 2.1,
    "coverPosition": "55% center"
  },
  {
    "id": "avery",
    "name": "Unbound",
    "type": "Styling & photography",
    "filters": [
      "styling",
      "photography"
    ],
    "date": "2026-09-27",
    "credits": [
      {
        "label": "Photography",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Styling",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      }
    ],
    "featured": false,
    "photos": [
      {
        "src": "assets/projects/11.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/10.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/12.webp",
        "width": 1200,
        "height": 1800
      }
    ],
    "cover": "assets/projects/11.webp",
    "coverZoom": 1,
    "coverPosition": "center 19%"
  },
  {
    "id": "gwen",
    "name": "Gwen Test Shoot",
    "type": "Styling",
    "filters": [
      "styling",
      "editorial"
    ],
    "date": "2026-07-31",
    "credits": [
      {
        "label": "Stylist",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Photographer",
        "name": "William Upkins",
        "instagram": "thecreatorwill"
      }
    ],
    "featured": false,
    "photos": [
      {
        "src": "assets/projects/15.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/14.webp",
        "width": 1800,
        "height": 1200
      }
    ],
    "cover": "assets/projects/15.webp",
    "coverZoom": 1,
    "coverPosition": "center 40%"
  },
  {
    "id": "jc-ethan",
    "name": "Boys in Transition",
    "type": "Styling",
    "filters": [
      "styling",
      "editorial"
    ],
    "date": "2026-07-19",
    "credits": [
      {
        "label": "Stylist",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Photographer",
        "name": "William Upkins",
        "instagram": "thecreatorwill"
      }
    ],
    "featured": false,
    "photos": [
      {
        "src": "assets/projects/21.webp",
        "width": 1800,
        "height": 1201
      },
      {
        "src": "assets/projects/19.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/16.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/17.webp",
        "width": 1201,
        "height": 1800
      },
      {
        "src": "assets/projects/18.webp",
        "width": 1800,
        "height": 1200
      },
      {
        "src": "assets/projects/20.webp",
        "width": 1200,
        "height": 1800
      }
    ],
    "cover": "assets/projects/20.webp",
    "coverZoom": 1,
    "coverPosition": "center 35%"
  },
  {
    "id": "chambered-1",
    "name": "Chambered Inseams — Catalog, Part 1",
    "type": "Styling · Lookbook",
    "filters": [
      "lookbook",
      "styling"
    ],
    "date": "2026-09-23",
    "credits": [
      {
        "label": "Stylist",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Photographer",
        "name": "William Upkins",
        "instagram": "thecreatorwill"
      }
    ],
    "featured": false,
    "photos": [
      {
        "src": "assets/projects/28.webp",
        "width": 1800,
        "height": 1200
      },
      {
        "src": "assets/projects/29.webp",
        "width": 1800,
        "height": 1200
      },
      {
        "src": "assets/projects/30.webp",
        "width": 1800,
        "height": 1200
      },
      {
        "src": "assets/projects/31.webp",
        "width": 1800,
        "height": 1200
      },
      {
        "src": "assets/projects/32.webp",
        "width": 1800,
        "height": 1200
      },
      {
        "src": "assets/projects/33.webp",
        "width": 1800,
        "height": 1200
      },
      {
        "src": "assets/projects/34.webp",
        "width": 1800,
        "height": 1200
      }
    ],
    "cover": "assets/projects/28.webp",
    "coverZoom": 1,
    "coverPosition": "center 48%"
  },
  {
    "id": "the-shape-of-him",
    "name": "The Shape of Him",
    "type": "Styling",
    "filters": [
      "styling",
      "editorial"
    ],
    "date": "2026-08-04",
    "credits": [
      {
        "label": "Stylist",
        "name": "Joshua Thomas",
        "instagram": "theartofthomas"
      },
      {
        "label": "Photographer",
        "name": "William Upkins",
        "instagram": "thecreatorwill"
      }
    ],
    "featured": false,
    "photos": [
      {
        "src": "assets/projects/shape-of-him-img_3433.webp",
        "width": 1255,
        "height": 1800
      },
      {
        "src": "assets/projects/shape-of-him-img_3435.webp",
        "width": 1234,
        "height": 1800
      },
      {
        "src": "assets/projects/shape-of-him-img_3436.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/shape-of-him-img_3438.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/shape-of-him-img_3439.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/shape-of-him-img_3440.webp",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "assets/projects/shape-of-him-img_3441.webp",
        "width": 1200,
        "height": 1800
      }
    ],
    "cover": "assets/projects/shape-of-him-img_3433.webp",
    "coverZoom": 1,
    "coverPosition": "center 12%"
  }
];
