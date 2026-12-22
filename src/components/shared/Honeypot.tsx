/**
 * Bot trap: /api/contact drops any submission where this is filled in. Hidden from sight, screen
 * readers and the Tab key; the data attributes keep password managers from filling it.
 */
export default function Honeypot() {
  return (
    <input
      type="text"
      name="website"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      data-1p-ignore="true"
      data-bwignore="true"
      data-lpignore="true"
      data-form-type="other"
      className="absolute -left-[9999px] h-0 w-0 opacity-0"
    />
  );
}
