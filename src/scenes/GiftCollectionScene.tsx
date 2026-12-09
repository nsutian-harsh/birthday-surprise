import { useState } from 'react';
import { ASSETS } from '@/config';
import type { SceneProps } from './types';
import './GiftCollectionScene.css';

export default function GiftCollectionScene({ onNext }: SceneProps) {
  const [opening, setOpening] = useState(false);
  const openGift = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onNext, 550);
  };

  return (
    <div className="gift-collection-scene" style={{ backgroundImage: 'url(' + ASSETS.livingRoomBackground + ')' }}>
      <div className="gift-collection-overlay" />
      <p className="gift-instruction">A little surprise is waiting for you...</p>
      <div className="gift-group" aria-label="Christmas gifts">
        <button type="button" className="gift-box gift-box-left" aria-label="A gift" onClick={() => undefined} />
        <button type="button" className="gift-box gift-box-back" aria-label="A gift" onClick={() => undefined} />
        <button type="button" className={'gift-box gift-box-special' + (opening ? ' is-opening' : '')} aria-label="Open the special gift" onClick={openGift} disabled={opening} />
        <button type="button" className="gift-box gift-box-right" aria-label="A gift" onClick={() => undefined} />
      </div>
      <span className="gift-hint">Tap the glowing gift</span>
    </div>
  );
}
