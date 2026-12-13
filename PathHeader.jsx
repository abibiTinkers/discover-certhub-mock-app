function PathHeader() {
  return (
    <div className="path-header">
      <span>Home</span>
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#6b7280"
        strokeWidth="2"
        stroke-width="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="9 18 15 12 9 6" />
      </svg>
      <span >Management</span>
    </div>
  );
}

export default PathHeader;