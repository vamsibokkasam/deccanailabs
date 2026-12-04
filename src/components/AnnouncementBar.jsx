import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Megaphone } from "lucide-react";
import { getAnnouncements } from "../services/api";

function AnnouncementItem({ item }) {
  const content = (
    <>
      <span className="announcement-mark" aria-hidden="true" />
      <span className="announcement-text">{item.text}</span>
      {item.link ? <ArrowUpRight size={12} className="announcement-arrow" aria-hidden="true" /> : null}
    </>
  );

  if (!item.link) {
    return <span className="announcement-item">{content}</span>;
  }

  if (item.link.startsWith("/")) {
    return (
      <Link to={item.link} className="announcement-item">
        {content}
      </Link>
    );
  }

  return (
    <a href={item.link} className="announcement-item">
      {content}
    </a>
  );
}

function AnnouncementBar() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    let cancelled = false;

    getAnnouncements()
      .then((result) => {
        if (cancelled) return;
        const list = Array.isArray(result.data) ? result.data : [];
        setItems(list.filter((item) => item?.text?.trim()));
      })
      .catch(() => {
        if (!cancelled) setItems([]);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!items.length) return null;

  const duration = Math.max(16, items.reduce((total, item) => total + item.text.length, 0) * 0.16);

  return (
    <div className="announcement-bar" role="region" aria-label="Announcements">
      <div className="announcement-label">
        <Megaphone size={12} aria-hidden="true" />
        <span>Updates</span>
      </div>
      <div className="announcement-viewport">
        <div className="announcement-marquee" style={{ animationDuration: `${duration}s` }}>
          {items.map((item) => (
            <AnnouncementItem key={item._id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default AnnouncementBar;
