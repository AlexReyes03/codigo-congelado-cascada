// 5 dots: filled red for "spent" attempts (wrong answers so far),
// hollow gray for the attempts the player still has.
// In the mockup, attempts go from left -> right: leftmost dots get consumed first.
export default function LivesDisplay({ remaining, total = 5 }) {
  const lost = Math.max(0, total - remaining);
  return (
    <div className="flex items-center gap-1.5" aria-label={`${remaining} de ${total} intentos restantes`}>
      {Array.from({ length: total }).map((_, i) => {
        const isLost = i < lost;
        return (
          <span
            key={i}
            className={
              'inline-block h-2.5 w-2.5 rounded-full ' +
              (isLost
                ? 'bg-wrong'
                : 'border border-text-secondary/60 bg-transparent')
            }
          />
        );
      })}
    </div>
  );
}
