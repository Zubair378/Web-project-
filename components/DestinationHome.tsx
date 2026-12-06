import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { weddingVenues, type WeddingVenue } from "@/data/venues";

export interface DestinationHomeProps {
  featuredVenues?: WeddingVenue[];
}

const gallery = [
  {
    src: "https://jku4tlmhuftdeonz.public.blob.vercel-storage.com/blog-thumbnails/switzerland-destination-wedding-alpine-romance-JvdaXQDD4bFHJ4d6DA6DNtzqy0EFJ0.jpeg",
    alt: "An alpine lakeside ceremony setup with snowy mountains in the distance",
    label: "THE LAKESIDE CEREMONY",
    place: "Swiss Alps",
    size: "gallery-tall",
  },
  {
    src: "https://burgenstockresort.com/uploads/media/768x984/05/635-Day%201-60-2-min.jpg?v=1-0",
    alt: "An elegant wedding couple at Bürgenstock overlooking Lake Lucerne",
    label: "A VIEW ABOVE THE LAKE",
    place: "Bürgenstock",
    size: "",
  },
  {
    src: "https://images.squarespace-cdn.com/content/v1/5f66233d5a92157dd17878c5/ee61c785-c591-48c4-b16b-b0d8a9e63578/Destination-Wedding-Castle-de-Aigle-Switzerland-5.jpg",
    alt: "A couple walking through a vineyard beside a historic Swiss castle",
    label: "VINEYARD AFTERNOON",
    place: "Aigle, Switzerland",
    size: "",
  },
  {
    src: "https://images.squarespace-cdn.com/content/v1/61b2ff0036a67f7f8fcdd8c5/1719496281251-CGNMINP2OPBVS5EKT7OR/ivana_claudio-sa-0166.jpg",
    alt: "A bride and groom beside an alpine lake in St Moritz",
    label: "MOUNTAIN AIR & OPEN SKIES",
    place: "St. Moritz",
    size: "",
  },
  {
    src: "https://media.myswitzerland.com/image/fetch/c_lfill,g_auto,w_1600,h_1000/f_auto,q_80,fl_keep_iptc/https://www.myswitzerland.com/-/media/dam/experiences/wedding/wedding-locations/meta%20page%20image%20all%20season/39198_32001800.jpeg",
    alt: "A romantic Swiss lakeside and alpine setting prepared for a wedding celebration",
    label: "GARDEN BY THE WATER",
    place: "Swiss Lakes",
    size: "",
  },
];

export default function DestinationHome({
  featuredVenues = weddingVenues.slice(0, 3),
}: DestinationHomeProps) {
  return (
    <main className="destination-home">
      <section className="destination-hero">
        <Image
          src="https://cdn.reisenaktuell.com/files/bb-plugin/cache/berner-oberland-schloss-oberhofen_175861869_lp_1290x645px-panorama.jpg"
          alt="Oberhofen Castle on the blue waters of Lake Thun with the Swiss Alps behind it"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="hero-photo"
        />
        <div className="hero-wash" />
        <div className="hero-copy">
          <span className="hero-location">
            <MapPin size={13} /> SWITZERLAND · THE ALPINE EDIT
          </span>
          <p className="hero-kicker">DESTINATION WEDDINGS, BEAUTIFULLY FOUND</p>
          <h1>
            Your day.
            <br />
            <em>Your somewhere.</em>
          </h1>
          <p className="hero-description">
            Explore lakeside castles, mountain hideaways and vineyard estates for a celebration worth travelling for.
          </p>
          <div className="hero-actions">
            <Link href="/venues" className="button-light">
              Explore venues <ArrowUpRight size={16} />
            </Link>
            <a href="#inspiration" className="button-glass">
              View the gallery <ArrowDown size={15} />
            </a>
          </div>
        </div>
        <div className="hero-caption">
          <span>01 / SWISS DESTINATIONS</span>
          <span>OBERHOFEN · LAKE THUN</span>
        </div>
        <div className="hero-scroll">
          SCROLL TO EXPLORE <span />
        </div>
      </section>

      <section className="intro-band">
        <div className="intro-index">
          01 <span>—</span> THE DESTINATION EDIT
        </div>
        <div className="intro-main">
          <p className="section-eyebrow">A DIFFERENT KIND OF WEDDING DIRECTORY</p>
          <h2>
            Find a place that
            <br />
            <em>takes your breath away.</em>
          </h2>
        </div>
        <p className="intro-copy">
          From a castle on Lake Thun to a terrace above Lake Lucerne, explore real places, compare the setting and contact the venue directly.
        </p>
      </section>

      <section className="featured-venues" id="venues-preview">
        <div className="section-heading">
          <div>
            <p className="section-eyebrow">HANDPICKED PLACES · SWITZERLAND</p>
            <h2>Places worth the journey</h2>
          </div>
          <Link className="text-link" href="/venues">
            View all venues <ArrowRight size={16} />
          </Link>
        </div>
        <div className="featured-grid">
          {featuredVenues.map((venue, index) => (
            <Link
              href="/venues"
              className={`featured-card featured-card-${index + 1}`}
              key={venue.id}
            >
              <Image
                src={venue.image}
                alt={venue.imageAlt}
                fill
                unoptimized
                sizes="(max-width: 760px) 100vw, 33vw"
              />
              <div className="card-image-shade" />
              <span className="venue-number">0{index + 1} / FEATURED</span>
              <div className="featured-card-copy">
                <span>
                  {venue.region} · {venue.category}
                </span>
                <h3>{venue.name}</h3>
                <p>{venue.location}</p>
              </div>
              <span className="card-arrow">
                <ArrowUpRight size={19} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="inspiration-section" id="inspiration">
        <div className="section-heading inspiration-heading">
          <div>
            <p className="section-eyebrow">A LITTLE VISUAL RESEARCH</p>
            <h2>Save the scenery.</h2>
          </div>
          <p>
            Castle silhouettes, clear blue water, mountain air and beautiful outdoor settings. Start with the feeling; find the venue that fits.
          </p>
        </div>
        <div className="inspiration-gallery">
          {gallery.map((item) => (
            <figure className={`inspiration-tile ${item.size}`} key={item.src}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                unoptimized
                sizes="(max-width: 760px) 100vw, 50vw"
              />
              <figcaption>
                <span>{item.label}</span>
                <b>{item.place}</b>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="gallery-footnote">
          IMAGE INSPIRATION FROM SWISS VENUES, TOURISM &amp; WEDDING PHOTOGRAPHY SOURCES · SEE README FOR CREDITS
        </div>
      </section>

      <section className="planning-studio">
        <div className="planning-studio-copy">
          <p className="section-eyebrow">AFTER YOU FIND THE PLACE</p>
          <h2>
            Bring every detail
            <br />
            into one clear plan.
          </h2>
          <p>
            Keep the guest list, vendors, budget and day-of checklist together while you shape the celebration.
          </p>
          <Link href="/dashboard" className="button-dark">
            Open the planning studio <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="planning-links">
          <Link href="/guests">
            <span>01</span>
            <b>Guest list</b>
            <ArrowUpRight size={17} />
          </Link>
          <Link href="/vendors">
            <span>02</span>
            <b>Vendor directory</b>
            <ArrowUpRight size={17} />
          </Link>
          <Link href="/budget">
            <span>03</span>
            <b>Budget tracker</b>
            <ArrowUpRight size={17} />
          </Link>
          <Link href="/checklist">
            <span>04</span>
            <b>Planning checklist</b>
            <ArrowUpRight size={17} />
          </Link>
          <Link href="/rsvp">
            <span>05</span>
            <b>RSVP form</b>
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
