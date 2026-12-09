import { useCallback, useState } from 'react';
import IntroScene from '@/scenes/IntroScene';
import GiftCollectionScene from '@/scenes/GiftCollectionScene';
import GiftOpeningScene from '@/scenes/GiftOpeningScene';
import LetterScene from '@/scenes/LetterScene';
import FinalSurpriseScene from '@/scenes/FinalSurpriseScene';
import './App.css';

const SCENES = [
  { key: 'intro', label: 'Intro video', component: IntroScene },
  { key: 'gift-collection', label: 'Gift collection', component: GiftCollectionScene },
  { key: 'gift-opening', label: 'Gift opening', component: GiftOpeningScene },
  { key: 'letter', label: 'Birthday letter', component: LetterScene },
  { key: 'final-surprise', label: 'Final surprise', component: FinalSurpriseScene },
] as const;

export default function App() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const current = SCENES[sceneIndex];
  const Scene = current.component;

  const goToNext = useCallback(() => {
    setSceneIndex((index) => Math.min(index + 1, SCENES.length - 1));
  }, []);

  return (
    <main className="scene-stage">
      <div key={current.key} className="scene-transition">
        <Scene onNext={goToNext} />
      </div>
      <nav className={sceneIndex === 0 ? 'scene-dots scene-dots-hidden' : 'scene-dots'} aria-label="Scene navigation">
        {SCENES.map((scene, index) => (
          <button
            key={scene.key}
            type="button"
            className={index === sceneIndex ? 'scene-dot active' : 'scene-dot'}
            aria-label={`Go to: ${scene.label}`}
            onClick={() => setSceneIndex(index)}
          />
        ))}
      </nav>
    </main>
  );
}
