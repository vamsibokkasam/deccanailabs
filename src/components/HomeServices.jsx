import { ArrowRight, LayoutTemplate, MonitorSmartphone, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../data/services";
import { CATEGORY_LABELS, serviceWork } from "../data/serviceWork";
import Reveal from "./Reveal";
import LiveSitePreview from "./services/LiveSitePreview";

const serviceHighlights = [
  {
    title: "Website Design",
    description: "Brand sites and online stores built to convert.",
    to: "/services/website-design",
    Icon: LayoutTemplate,
  },
  {
    title: "Dynamic Sites",
    description: "CMS-managed pages you can update yourself.",
    to: "/services/website-design/dynamic",
    Icon: MonitorSmartphone,
  },
  {
    title: "Ecommerce",
    description: "Catalog, checkout, and payments that sell 24/7.",
    to: "/services/website-design/ecommerce",
    Icon: ShoppingBag,
  },
];

const previewWork = serviceWork.slice(0, 4);

function HomeServices() {
  return (
    <section className="home-services-section theme-section">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-12 md:mb-14">
          <p className="theme-label mb-4">OUR SERVICES</p>
          <h2 className="theme-heading">Digital Solutions That Grow With You</h2>
          <p className="mt-5 text-muted text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            From modern websites to conversion-focused stores — explore what we
            build, then browse a few live demos.
          </p>
        </Reveal>

        <Reveal className="grid md:grid-cols-3 gap-4 md:gap-5 mb-10 md:mb-12">
          {serviceHighlights.map(({ title, description, to, Icon }, index) => (
            <Link
              key={title}
              to={to}
              className="home-reveal-item home-services-tile group theme-card theme-card-hover p-6 flex flex-col"
              style={{ "--i": index }}
            >
              <div className="home-services-tile-icon mb-4">
                <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="card-heading-hover text-lg font-semibold text-fg mb-2 transition-colors duration-300">
                {title}
              </h3>
              <p className="text-muted text-sm leading-relaxed flex-1 mb-4">
                {description}
              </p>
              <span className="inline-flex items-center gap-1.5 text-accent text-sm font-medium">
                Learn more
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </Reveal>

        <Reveal className="mb-4 md:mb-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="theme-label mb-2">SELECTED WORK</p>
              <h3 className="text-xl md:text-2xl font-semibold text-fg tracking-tight">
                Demo projects
              </h3>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-accent text-sm font-medium hover:text-accent-hover transition"
            >
              View all services
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Reveal className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-10">
          {previewWork.map((item, index) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="home-reveal-item home-services-demo group"
              style={{ "--i": index }}
            >
              <div className="home-services-demo-shot service-work-shot-wrap">
                <LiveSitePreview image={item.image} title={item.title} />
                <span
                  className={`home-services-demo-badge${
                    item.kind === "live" ? " is-live" : ""
                  }`}
                >
                  {item.kind === "live" ? "Live" : "Demo"}
                </span>
              </div>
              <div className="home-services-demo-body">
                {CATEGORY_LABELS[item.category] ? (
                  <p className="home-services-demo-kicker">
                    {CATEGORY_LABELS[item.category]}
                  </p>
                ) : null}
                <h4 className="home-services-demo-title">{item.title}</h4>
              </div>
            </a>
          ))}
        </Reveal>

        <Reveal className="flex justify-center">
          <Link
            to={services[0]?.link || "/services"}
            className="theme-btn-primary inline-flex items-center justify-center gap-2 px-6 py-3"
          >
            Explore Website Design
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default HomeServices;
