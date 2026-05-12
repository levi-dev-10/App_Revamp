interface SignalBarsProps {
  /** 0 = no connection, 1 = weak, 2 = fair, 3 = strong */
  strength: 0 | 1 | 2 | 3;
}

const SignalBars = ({ strength }: SignalBarsProps) => {
  const bars = [
    { height: "h-1.5", active: strength >= 1 },
    { height: "h-2.5", active: strength >= 2 },
    { height: "h-3.5", active: strength >= 3 },
  ];

  const color = strength === 0 ? "bg-destructive" : "bg-primary";

  return (
    <div className="flex items-end gap-[2px]">
      {bars.map((bar, i) => (
        <div
          key={i}
          className={`w-[3px] rounded-sm ${bar.height} ${bar.active ? color : "bg-border"}`}
        />
      ))}
    </div>
  );
};

export default SignalBars;
