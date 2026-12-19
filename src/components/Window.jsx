import React from 'react';

/**
 * A panel with a Windows-style title strip: an icon, a monospace label, the CPM logo's parallel stripes, an
 * optional die-cut sticker, and optional status cells at the bottom. `tone` colours the strip.
 */
export default function Window({ id, title, icon, meta, sticker, tone, status, children, className = '' }) {
  return (
    <section className={`win ${className}`.trim()} id={id} aria-labelledby={`${id}-title`} style={tone ? { '--tone': tone } : undefined}>
      <div className="win-titlebar">
        {icon && <span className="win-icon" aria-hidden="true">{icon}</span>}
        <h2 className="win-title" id={`${id}-title`}>{title}</h2>
        {meta && <span className="win-meta">{meta}</span>}
      </div>
      {sticker && <span className="sticker" aria-hidden="true">{sticker}</span>}
      <div className="win-body">{children}</div>
      {status && (
        <div className="win-status">
          {status.map(cell => <span key={cell} className="win-cell">{cell}</span>)}
        </div>
      )}
    </section>
  );
}
