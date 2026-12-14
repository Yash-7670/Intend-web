export type ExperienceImage = {
  src: string;
  alt: string;
  position: string;
  source?: string;
};

const unsplashImage = (
  src: string,
  alt: string,
  photo: string,
  position = "center",
): ExperienceImage => ({
  src,
  alt,
  position,
  source: `https://unsplash.com/photos/${photo}`,
});

export const experienceImages = {
  corporate: {
    hero: unsplashImage(
      "/images/corporate/hero-conference.webp",
      "A business conference audience gathered beneath dramatic stage lighting.",
      "crowd-of-people-sitting-on-chairs-inside-room-F2KRf_QfCqw",
      "center 58%",
    ),
    services: {
      meetings: unsplashImage(
        "/images/corporate/meeting-room.webp",
        "A formal boardroom with a long table, carved chairs and chandeliers.",
        "a-large-conference-room-with-a-chandelier-hanging-from-the-ceiling--uFOwkmWMDY",
      ),
      incentives: unsplashImage(
        "/images/corporate/incentive-retreat.webp",
        "An infinity pool overlooking the ocean at a luxury resort.",
        "swimming-pool-near-ocean-2gOxKj594nM",
      ),
      events: unsplashImage(
        "/images/corporate/corporate-gala.webp",
        "A chandelier-lit ballroom arranged for an elegant corporate dinner.",
        "formal-dinner-table-setting-m8YjB0noWiY",
      ),
      exhibitions: unsplashImage(
        "/images/corporate/exhibition-summit.webp",
        "Visitors exploring a large international trade exhibition.",
        "a-group-of-people-standing-around-a-booth-8wKTIZ1KEzY",
        "center 48%",
      ),
      hospitality: unsplashImage(
        "/images/corporate/corporate-hospitality.webp",
        "A hospitality professional standing beside a restaurant dining table.",
        "man-in-white-top-standing-next-to-table-OB7ol699Iww",
      ),
    },
    portfolio: [
      {
        title: "Meetings & conferences",
        number: "01",
        image: unsplashImage(
          "/images/corporate/portfolio-forum.webp",
          "Business leaders in conversation at a conference forum.",
          "people-in-conference-nwLTVwb7DbU",
        ),
      },
      {
        title: "Keynotes & summits",
        number: "02",
        image: unsplashImage(
          "/images/corporate/portfolio-keynote.webp",
          "A keynote speaker addressing an audience at a business conference.",
          "speaker-presenting-on-stage-to-an-audience-AsxOJcsaR4g",
        ),
      },
      {
        title: "Exhibitions",
        number: "03",
        image: unsplashImage(
          "/images/corporate/portfolio-exhibition.webp",
          "Visitors viewing contemporary work in an international exhibition gallery.",
          "people-browse-art-in-a-busy-modern-gallery-RPAkpV5w-6I",
        ),
      },
    ],
  },
  celebrations: {
    hero: {
      src: "/images/homepage/destination-wedding.jpg",
      alt: "A wedding couple holding a bouquet in warm evening light.",
      position: "center 54%",
    },
    services: {
      weddings: unsplashImage(
        "/images/celebrations/luxury-weddings.webp",
        "A couple in traditional wedding attire beneath a flower-covered mandap.",
        "wedding-ceremony-under-floral-canopy-7O422yG_b80",
      ),
      destinations: unsplashImage(
        "/images/celebrations/destination-weddings.webp",
        "A ceremony pavilion set beside the shoreline at a destination venue.",
        "gazebo-and-chairs-on-shore-_D1rKHYi9lc",
        "center 58%",
      ),
      private: unsplashImage(
        "/images/celebrations/private-celebrations.webp",
        "An intimate outdoor dinner setting framed by warm lights and greenery.",
        "long-dining-table-with-festive-flowers-fb0_wj2MZk4",
        "center 48%",
      ),
      birthdays: unsplashImage(
        "/images/celebrations/grand-birthdays.webp",
        "An elegant birthday celebration setting with floral details and balloons.",
        "elegant-birthday-party-setup-with-floral-decorations-and-balloons-Vev3io5WxUY",
        "center 52%",
      ),
      hospitality: unsplashImage(
        "/images/celebrations/wedding-hospitality.webp",
        "A reception room prepared with long rows of white-draped tables.",
        "a-group-of-tables-and-chairs-covered-in-white-cloths-nIW8KdmCDRA",
        "center 55%",
      ),
    },
    portfolio: [
      {
        title: "Wedding ceremonies",
        number: "01",
        image: unsplashImage(
          "/images/celebrations/portfolio-ceremony.webp",
          "A couple performing a wedding ritual beneath a floral canopy in a ballroom.",
          "wedding-couple-performing-ritual-in-ballroom-BEdxXAiRfRM",
        ),
      },
      {
        title: "Reception details",
        number: "02",
        image: unsplashImage(
          "/images/celebrations/portfolio-table-setting.webp",
          "White flowers and a candle arranged beside an elegant reception table.",
          "selective-focus-photography-of-white-flowers-beside-lighted-candle-on-table-hYkOoi7z9sA",
          "center 42%",
        ),
      },
      {
        title: "Private celebrations",
        number: "03",
        image: unsplashImage(
          "/images/celebrations/portfolio-candlelight.webp",
          "A candlelit celebration table arranged with flowers and place settings.",
          "a-table-set-up-for-a-party-with-candles-and-flowers--3pvRUfQc-c",
        ),
      },
    ],
  },
} as const;
