import './ScenePlaceholder.css';

interface ScenePlaceholderProps {
  number: number;
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}

export default function ScenePlaceholder({
  number,
  title,
  description,
  actionLabel,
  onAction,
}: ScenePlaceholderProps) {
  return (
    <div className="placeholder-scene">
      <div className="placeholder-card">
        <span className="placeholder-number">Scene {number} of 5</span>
        <h1 className="placeholder-title">{title}</h1>
        <p className="placeholder-description">{description}</p>
        <button type="button" className="placeholder-button" onClick={onAction}>
          {actionLabel}
        </button>
        <p className="placeholder-note">Placeholder view — this scene will be built with your own assets.</p>
      </div>
    </div>
  );
}
