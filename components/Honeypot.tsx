/**
 * Spam honeypot.
 *
 * Automated form fillers tend to complete every field they find, including this
 * visually hidden one. Real visitors never see it and cannot focus it
 * (`tabIndex={-1}`, `aria-hidden`). Submissions where this field is filled are
 * discarded server-side (see `lib/actions/inbox.ts`).
 */
export default function Honeypot() {
  return (
    <div className="sr-only" aria-hidden="true">
      <label htmlFor="kk-website">Website (leave this field empty)</label>
      <input
        id="kk-website"
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        defaultValue=""
      />
    </div>
  );
}
