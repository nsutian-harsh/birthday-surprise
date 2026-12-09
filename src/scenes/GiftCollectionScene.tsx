import { useState } from 'react';
import { ASSETS, LETTER } from '@/config';
import type { SceneProps } from './types';
import './GiftCollectionScene.css';

type GiftContent = 'bouquet' | 'memories' | null;

export default function GiftCollectionScene({ onNext }: SceneProps) {
  const [openedGift, setOpenedGift] = useState<GiftContent>(null);

  const closeGift = () => setOpenedGift(null);

  return (
    <div className="gift-collection-scene" style={{ backgroundImage: `url(${ASSETS.livingRoomBackground})` }}>
      <div className="gift-collection-overlay" />
      <div className="gift-introduction">
        <p className="gift-eyebrow">A little surprise is waiting</p>
        <h1>Choose a present beneath the tree</h1>
        <p className="gift-subtitle">Two gifts were wrapped especially for you.</p>
      </div>

      <div className="gift-targets" aria-label="Presents beneath the Christmas tree">
        <button
          type="button"
          className="gift-target gift-target-bouquet"
          aria-label="Open the bouquet gift"
          onClick={() => setOpenedGift('bouquet')}
        >
          <span className="gift-target-label">For you</span>
        </button>
        <button
          type="button"
          className="gift-target gift-target-memories"
          aria-label="Open the memories gift"
          onClick={() => setOpenedGift('memories')}
        >
          <span className="gift-target-label">Open me</span>
        </button>
      </div>

      <p className="gift-hint">Look closely beneath the tree</p>

      {openedGift && (
        <div className="gift-reveal-backdrop" role="presentation" onClick={closeGift}>
          <section
            className={`gift-reveal gift-reveal-${openedGift}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gift-reveal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className="gift-reveal-close" onClick={closeGift}>
              Close
            </button>

            {openedGift === 'bouquet' ? (
              <>
                <p className="gift-reveal-kicker">A bloom just for you</p>
                <h2 id="gift-reveal-title">A bouquet of love</h2>
                <div className="bouquet-frame">
                  <img src={ASSETS.bouquet} alt="A bouquet prepared as a birthday gift" />
                </div>
                <p className="gift-reveal-copy">Something beautiful for someone who makes every day brighter.</p>
              </>
            ) : (
              <>
                <p className="gift-reveal-kicker">A box full of memories</p>
                <h2 id="gift-reveal-title">Pictures and little letters</h2>
                <div className="memory-gallery">
                  {ASSETS.memoryPhotos.map((photo, index) => (
                    <img key={photo} src={photo} alt={`Memory ${index + 1}`} />
                  ))}
                </div>
                <div className="memory-letter">
                  <p className="memory-letter-label">A note from the heart</p>
                  {LETTER.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <p className="memory-letter-signoff">{LETTER.sender}</p>
                </div>
              </>
            )}

            <button type="button" className="gift-continue" onClick={onNext}>
              Continue the surprise
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
