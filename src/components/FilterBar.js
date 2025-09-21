import React from 'react';

export default function FilterBar() {
  return (
    <div className="filter-bar">
      <div className="left">
        <button className="btn pill"><span>⏳</span> Filter</button>
        <button className="btn pill"><span>📅</span> Today</button>
      </div>
      <div className="right">
        <button className="btn">Share</button>
        <button className="icon-btn" title="Toggle layout">▦</button>
      </div>
    </div>
  );
}
