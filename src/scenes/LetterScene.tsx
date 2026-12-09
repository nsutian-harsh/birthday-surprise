import { LETTER } from '@/config';
import type { SceneProps } from './types';
import './LetterScene.css';

export default function LetterScene({ onNext }: SceneProps) {
  return (
    <div className="letter-scene">
      <article className="letter-paper">
        <p className="letter-greeting">Dear {LETTER.recipient},</p>
        {LETTER.paragraphs.map((paragraph, index) => (
          <p key={index} className="letter-paragraph">
            {paragraph}
          </p>
        ))}
        <p className="letter-signature">{LETTER.sender}</p>
      </article>
      <button type="button" className="letter-continue" onClick={onNext}>
        There is one more thing…
      </button>
    </div>
  );
}
