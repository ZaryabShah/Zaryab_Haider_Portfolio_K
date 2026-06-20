import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Download } from 'lucide-react';

interface CaseStudy {
  id: number;
  title: string;
  description: string;
  metrics: string;
  image: string;
  csvLink?: string;
  note?: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: 1,
    title: '50k Events & 20M Ticket Prices Daily',
    description:
      'Built high-frequency scrapers for two major ticket platforms, overcoming Cloudflare and DataDome with rotating residential IPs and fingerprint randomization.',
    metrics: '20M+ tickets/day · 99.4% success · <5 min freshness',
    image: '/images/case-study-1.jpg',
    csvLink: 'https://drive.google.com/file/d/1Pg8ACEFsiHZD9uokpkq-BCBpMUJ8hL7D/view',
  },
  {
    id: 2,
    title: '700k Electronic Parts Searches Monthly',
    description:
      'Engineered an async scraper performing 700,000 part searches/month, bypassing session-based rate limits and dynamic tokens.',
    metrics: '700k searches/month · 95% less manual work · Zero IP bans',
    image: '/images/case-study-2.jpg',
    csvLink: 'https://drive.google.com/file/d/1OhKhLgr9NR3BfqnJNXamagDzCRIBmPvo/view',
  },
  {
    id: 3,
    title: '9,000+ Starbucks Stores & 6M Products Weekly',
    description:
      'Monitors full menus & pricing for every US Starbucks location on DoorDash weekly using Playwright with geolocation simulation.',
    metrics: '9,000+ stores · 6M products · 100% coverage',
    image: '/images/case-study-3.jpg',
    csvLink: 'https://drive.google.com/file/d/1GxYyQ9BtfD1TQHaxxwncuiqrKHN4Uy9M/view',
  },
  {
    id: 4,
    title: "Reverse Engineered Fintech App's Private API",
    description:
      'Decoded HMAC-signed requests of a mobile trading app to stream real-time price data. Eliminated a $4k/month vendor subscription.',
    metrics: '<500ms latency · 99.9% uptime · One-time build',
    image: '/images/case-study-4.jpg',
    note: 'Full case study available upon request',
  },
  {
    id: 5,
    title: 'E-commerce Price Monitoring for 200+ Retailers',
    description:
      'Built a unified scraping infrastructure for a price intelligence platform, collecting product prices, availability, and promotions from 200+ e-commerce sites with dynamic content.',
    metrics: '200+ sources · 5M products/day · Real-time alerts',
    image: '/images/case-study-5.jpg',
  },
  {
    id: 6,
    title: 'Large-Scale Job Board Aggregation',
    description:
      'Scraped multiple job boards and company career pages to feed an AI-powered recruitment platform, handling geolocation and session rotation.',
    metrics: '1M+ job listings/month · 95% freshness · Multi-country support',
    image: '/images/case-study-6.jpg',
  },
];

function CaseStudyCard({
  study,
  index,
}: {
  study: CaseStudy;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-80px' });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: isEven ? -80 : 80 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-6 lg:gap-10 items-center`}
    >
      {/* Image */}
      <div className="w-full lg:w-1/2">
        <div className="relative group overflow-hidden rounded-2xl">
          <div className="aspect-video relative">
            <img
              src={study.image}
              alt={study.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-transparent" />
          </div>
          {/* Border glow */}
          <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-magenta/30 transition-colors duration-500" />
        </div>
      </div>

      {/* Content */}
      <div className="w-full lg:w-1/2 space-y-4">
        <h3
          className="text-xl md:text-2xl lg:text-3xl font-bold text-off-white leading-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {study.title}
        </h3>

        <p className="text-sm md:text-base text-slate-gray leading-relaxed">
          {study.description}
        </p>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan/10 border border-cyan/20">
          <span className="text-xs md:text-sm font-mono text-cyan">{study.metrics}</span>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          {study.csvLink && (
            <a
              href={study.csvLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-magenta/10 border border-magenta/30 text-magenta text-sm font-mono hover:bg-magenta/20 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,46,204,0.2)]"
            >
              <Download className="w-4 h-4" />
              Download Sample CSV
            </a>
          )}
          {study.note && (
            <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-slate-gray text-sm font-mono">
              <ExternalLink className="w-4 h-4" />
              {study.note}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function CaseStudies() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="case-studies"
      className="relative py-24 md:py-32 lg:py-40"
      style={{ background: '#05050A' }}
    >
      {/* Subtle top gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, rgba(5,5,10,1), transparent)',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-off-white mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Case Studies
          </h2>
          <p className="text-slate-gray text-base md:text-lg max-w-2xl mx-auto">
            Real-world projects delivering millions of data points daily
          </p>
        </motion.div>

        {/* Case studies list */}
        <div className="space-y-16 md:space-y-24">
          {caseStudies.map((study, index) => (
            <CaseStudyCard key={study.id} study={study} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
