import { useState } from 'react';
import { SITE_IMAGES, type SiteImageKey } from '../config/images';

interface PhotoFrameProps {
  imageKey: SiteImageKey;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  /** Optional subtle note shown inside the frame bottom for illustrative preview photos */
  showPreviewLabel?: boolean;
  /** Override label text when no image src is configured */
  placeholderTitle?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Renders either the configured photograph from src/config/images.ts or a refined
 * Rajasthani architectural placeholder plate when the slot awaits an original upload.
 */
export function PhotoFrame({
  imageKey,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  showPreviewLabel = false,
  placeholderTitle,
  loading = 'lazy',
}: PhotoFrameProps) {
  const asset = SITE_IMAGES[imageKey];
  const [failed, setFailed] = useState(false);

  const hasValidImage = Boolean(asset.src && asset.src.trim().length > 0 && !failed);

  if (!hasValidImage) {
    return (
      <div
        className={`relative w-full ${aspectClass} heritage-plate-pattern border border-[#ddd0bc] flex flex-col items-center justify-center p-6 text-center overflow-hidden ${className}`}
        role="img"
        aria-label={asset.alt}
      >
        {/* Minimal Rajasthani cusped arch line ornament */}
        <svg
          viewBox="0 0 120 84"
          className="w-20 h-14 text-[#a7823a]/55 mb-3 shrink-0"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 78V40C12 24 34 22 60 6C86 22 108 24 108 40V78"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M24 78V44C24 32 41 30 60 18C79 30 96 32 96 44V78"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="2 2"
          />
          <line x1="6" y1="78" x2="114" y2="78" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="60" cy="48" r="5" stroke="currentColor" strokeWidth="1" />
        </svg>
        <p className="font-display text-lg sm:text-xl font-medium text-[#3e2418] max-w-[240px]">
          {placeholderTitle ?? asset.alt.split('—')[0].trim()}
        </p>
        <p className="text-[12px] text-[#614b3e] mt-1.5 max-w-[260px]">
          Photograph placeholder · Config key: <span className="font-mono text-[#856527]">{asset.slotKey}</span>
        </p>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#efe7da] ${className}`}>
      <img
        src={asset.src}
        alt={asset.alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={
          'objectPosition' in asset && asset.objectPosition
            ? { objectPosition: asset.objectPosition }
            : undefined
        }
        className={`w-full h-full object-cover transition-transform duration-500 ${imgClassName}`}
      />
      {showPreviewLabel && asset.isPreview && (
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#1f120b]/80 via-[#1f120b]/45 to-transparent px-4 pt-8 pb-3">
          <p className="text-[11px] tracking-wide text-[#f5eee2]/95">
            Illustrative preview · Replace via <span className="font-mono">{asset.slotKey}</span>
          </p>
        </div>
      )}
    </div>
  );
}
