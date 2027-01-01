/** Every demo says the same thing about its numbers. */
export default function SampleNote({ className = 'text-text-secondary' }: { className?: string }) {
  return (
    <p className={`mt-4 text-[14px] ${className}`}>
      Sample data. For education only, not investment advice.
    </p>
  );
}
