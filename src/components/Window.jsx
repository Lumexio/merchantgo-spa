import React from 'react';
import { useI18n } from '../locales/index.jsx';

/**
 * A program window: striped title bar, an optional sticker slapped on the corner, a body that can be
 * collapsed, and a status bar of sunken cells. Pass `open` and `onToggle` to make the body collapsible.
 */
export default function Window({ id, title, icon, sticker, stickerColor, status, open = true, onToggle, children, className = '' }) {
  const { t } = useI18n();
  return (
    <section className={`win ${className}`.trim()} id={id} aria-labelledby={`${id}-title`}>
      <div className="win-titlebar">
        {icon && <span className="win-icon" aria-hidden="true">{icon}</span>}
        <h2 className="win-title" id={`${id}-title`}>{title}</h2>
        {onToggle && (
          <button
            type="button"
            className="btn95 win-btn"
            aria-expanded={open}
            aria-controls={`${id}-body`}
            aria-label={open ? t.ui.collapse : t.ui.expand}
            onClick={onToggle}
          >
            <span aria-hidden="true" className={open ? 'glyph-min' : 'glyph-max'} />
          </button>
        )}
      </div>
      {sticker && <span className="sticker" style={{ '--sticker': stickerColor }} aria-hidden="true">{sticker}</span>}
      <div className="win-body" id={`${id}-body`} hidden={!open}>{children}</div>
      {status && open && (
        <div className="win-status">
          {status.map(cell => <span key={cell} className="win-cell">{cell}</span>)}
        </div>
      )}
    </section>
  );
}
