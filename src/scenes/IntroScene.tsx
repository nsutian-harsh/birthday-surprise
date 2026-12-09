import { useRef, useState } from 'react';
import { ASSETS } from '@/config';
import ScenePlaceholder from './ScenePlaceholder';
import type { SceneProps } from './types';
import './IntroScene.css';

export default function IntroScene({ onNext }: SceneProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [missing, setMissing] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  if (!ASSETS.introVideo || missing) {
    return <ScenePlaceholder number={1} title="The Intro Video" description="The introductory video could not be loaded." actionLabel="Continue to the gifts" onAction={onNext} />;
  }

  const enableSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      void videoRef.current.play();
    }
    setSoundEnabled(true);
  };

  return (
    <div className="intro-scene">
      <video ref={videoRef} className="intro-video" src={ASSETS.introVideo} autoPlay muted playsInline onError={() => setMissing(true)} onEnded={onNext} />
      <div className="intro-actions">
        {!soundEnabled && <button type="button" className="intro-sound-button" onClick={enableSound}>Enable sound</button>}
        <button type="button" className="intro-skip-button" onClick={onNext}>Skip intro</button>
      </div>
    </div>
  );
}
