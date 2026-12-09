import ScenePlaceholder from './ScenePlaceholder';
import type { SceneProps } from './types';
import './FinalSurpriseScene.css';

export default function FinalSurpriseScene(_props: SceneProps) {
  return (
    <div className="final-surprise-scene">
      <ScenePlaceholder
        number={5}
        title="The Final Surprise"
        description="A rooftop at night with fireworks will light up here, revealing your birthday message and photo."
        actionLabel="Replay from the beginning"
        onAction={() => window.location.reload()}
      />
    </div>
  );
}
