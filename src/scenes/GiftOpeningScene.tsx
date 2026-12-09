import ScenePlaceholder from './ScenePlaceholder';
import type { SceneProps } from './types';
import './GiftOpeningScene.css';

export default function GiftOpeningScene({ onNext }: SceneProps) {
  return (
    <div className="gift-opening-scene">
      <ScenePlaceholder
        number={3}
        title="Opening the Gift"
        description="An animated gift-opening moment will play here, leading you to the letter inside."
        actionLabel="Read the letter"
        onAction={onNext}
      />
    </div>
  );
}
