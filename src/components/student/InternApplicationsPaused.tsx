/** Set to false to reopen student/intern applications everywhere. */
export const INTERN_APPLICATIONS_PAUSED: boolean = true;

/** Shown in place of every student/intern apply link and form while paused. */
export function InternApplicationsPaused() {
  return (
    <p className="text-center text-sm text-slate-500">
      Interested in the Devx interns program? Email{" "}
      <a
        href="mailto:david@devxstaffing.com"
        className="font-medium text-brand hover:underline"
      >
        david@devxstaffing.com
      </a>
    </p>
  );
}
