export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 p-3">
      <span className="typing-dot w-2 h-2 bg-accent rounded-full"></span>
      <span className="typing-dot w-2 h-2 bg-accent rounded-full"></span>
      <span className="typing-dot w-2 h-2 bg-accent rounded-full"></span>
      <span className="text-neutral text-opacity-60 text-sm ml-2">typing...</span>
    </div>
  );
}