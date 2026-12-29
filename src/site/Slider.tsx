type Props = {
  id: string; label: string; value: number; min: number; max: number; step?: number;
  text: string; onChange: (value: number) => void;
};

export default function Slider({ id, label, value, min, max, step = 1, text, onChange }: Props) {
  return (
    <div className="h-slide">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{text}</output>
      <input
        id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={text}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ backgroundSize: `${((value - min) / (max - min)) * 100}% 100%` }}
      />
    </div>
  );
}
