export type VenueCategory = "Castle" | "Lakeside" | "Alpine" | "Vineyard";

export interface WeddingVenue {
  id: string;
  name: string;
  location: string;
  region: string;
  category: VenueCategory;
  image: string;
  imageAlt: string;
  description: string;
  detail: string;
  enquiryUrl: string;
  sourceName: string;
}

export const weddingVenues: WeddingVenue[] = [
  {
    id: "oberhofen",
    name: "Oberhofen Castle",
    location: "Oberhofen · Lake Thun",
    region: "Bernese Oberland",
    category: "Castle",
    image: "https://cdn.reisenaktuell.com/files/bb-plugin/cache/berner-oberland-schloss-oberhofen_175861869_lp_1290x645px-panorama.jpg",
    imageAlt: "Oberhofen Castle on the shore of Lake Thun with the Swiss Alps behind it",
    description: "A storybook castle on the water, with a historic chapel, garden and lake-facing terraces.",
    detail: "Castle chapel · lakeside setting",
    enquiryUrl: "https://www.thunerseeschloesser.ch/en/offers/weddings-seminars-and-events",
    sourceName: "Interlaken Tourism",
  },
  {
    id: "burgenstock",
    name: "Bürgenstock Resort",
    location: "Obbürgen · Lake Lucerne",
    region: "Central Switzerland",
    category: "Alpine",
    image: "https://burgenstockresort.com/uploads/media/1568x800/08/638-Day%201-95.jpg?v=1-0",
    imageAlt: "A couple at a wedding on a terrace overlooking Lake Lucerne",
    description: "A high-altitude luxury resort with expansive lake views, grand interiors and dedicated wedding planning.",
    detail: "Luxury resort · panoramic terraces",
    enquiryUrl: "https://burgenstockresort.com/en/wedding",
    sourceName: "Bürgenstock Resort",
  },
  {
    id: "villa-honegg",
    name: "Hotel Villa Honegg",
    location: "Ennetbürgen · Lake Lucerne",
    region: "Central Switzerland",
    category: "Lakeside",
    image: "https://villa-honegg.ch/static/images/Hotel-Villa-Honegg.62c28e2140ff.jpg",
    imageAlt: "Hotel Villa Honegg overlooking Lake Lucerne and the Swiss Alps",
    description: "An intimate hillside hideaway with an open-air ceremony lawn and sweeping lake-and-mountain views.",
    detail: "Intimate celebrations · up to 60 guests",
    enquiryUrl: "https://villa-honegg.ch/en/meetings-events/wedding-at-villa-honegg/",
    sourceName: "Hotel Villa Honegg",
  },
  {
    id: "schadau",
    name: "Schadau Castle",
    location: "Thun · Lake Thun",
    region: "Bernese Oberland",
    category: "Castle",
    image: "https://media.myswitzerland.com/image/fetch/c_lfill%2Cg_auto%2Cw_3200%2Ch_1800/f_auto%2Cq_80%2Cfl_keep_iptc/https%3A/media-v2.discover.swiss/rawmedia/hs-st/WEDDING_10dbbbd.jpg",
    imageAlt: "A garden wedding reception at Schadau Castle beside Lake Thun",
    description: "A romantic lakeside estate with English-style gardens, castle rooms and outdoor reception spaces.",
    detail: "Garden ceremony · up to 100 guests",
    enquiryUrl: "https://www.thunerseeschloesser.ch/en/offers/weddings-seminars-and-events",
    sourceName: "thunerseeSCHLÖSSER",
  },
  {
    id: "spiez",
    name: "Spiez Castle",
    location: "Spiez · Lake Thun",
    region: "Bernese Oberland",
    category: "Vineyard",
    image: "https://cdn.shopify.com/s/files/1/0569/2365/2170/files/swissWEDDING_2025-1_RZ_HIGH-321.jpg?v=1736504872&width=1200",
    imageAlt: "Spiez Castle surrounded by vineyards on a peninsula beside Lake Thun",
    description: "A medieval castle framed by vineyards, a historic church and a beautiful lakefront bay.",
    detail: "Vineyard views · garden ceremony",
    enquiryUrl: "https://www.thunerseeschloesser.ch/en/offers/weddings-seminars-and-events",
    sourceName: "thunerseeSCHLÖSSER",
  },
];
