function Sidebar() {
  return (
    <aside className="left-sidebar">
      {/* 1. Top: Document / List Icon */}
      <button type="button" className="sidebar-icon-btn" title="Digital Library">
        <svg
  xmlns="http://w3.org"
  width="20"
  height="20"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="1.8"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7l-5-5z" />
  <polyline points="14 2 14 7 19 7" />
  <line x1="9" y1="11" x2="15" y2="11" />
  <line x1="9" y1="14.5" x2="15" y2="14.5" />
  <line x1="9" y1="18" x2="15" y2="18" />
</svg>

      </button>

      {/* 2. Middle: Document / Form Template Icon */}
      <button type="button" className="sidebar-icon-btn" title="Client Certifications">
        <svg
  xmlns="http://w3.org"
  width="20"
  height="20"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="1.7"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  {/* Curved Top Handle */}
  <path d="M8.5 7C9.5 4.8 14.5 4.8 15.5 7" />
  {/* Main Rectangular Body */}
  <rect x="3" y="7" width="18" height="13" rx="1.5" />
  {/* Horizontal Flap Line & Center Clasp Dot */}
  <line x1="3" y1="12" x2="21" y2="12" />
  <circle cx="12" cy="12" r="1" fill="currentColor" />
</svg>

      </button>

      {/* 3. Bottom (Active): Shield / Badge Icon */}
      <button type="button" className="sidebar-icon-btn active" title="Admin Tasks">
        <svg
  xmlns="http://w3.org"
  width="22"
  height="22"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="1.7"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  {/* Shield Outline */}
  <path d="M12 3L4.5 5.8v5.7c0 5.1 3.2 8.9 7.5 10.5 4.3-1.6 7.5-5.4 7.5-10.5V5.8L12 3z" />
  {/* Inner Rounded Bag / Lock Body */}
  <path d="M8.8 11.2h6.4v1.8a3.2 3.2 0 0 1-6.4 0v-1.8z" />
  {/* Top Handle / Shackle */}
  <path d="M10.2 11.2V9.8a1.8 1.8 0 0 1 3.6 0v1.4" />
</svg>

      </button>
    </aside>
  );
}

export default Sidebar;
