export function SkillIcon({ id }: { id: string }) {
  switch (id) {
    case "TS":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M3 3h18v18H3V3zm10.7 13.7c.5.3 1.2.5 2 .5 1.5 0 2.5-.8 2.5-2 0-1-.6-1.6-2-2.1l-.7-.3c-.7-.3-1-.5-1-.9 0-.4.4-.7 1-.7.6 0 1 .2 1.4.4l.7-1.2c-.5-.3-1.2-.5-2.1-.5-1.5 0-2.5.8-2.5 2 0 1 .7 1.6 2 2.1l.7.3c.7.3 1 .5 1 .9 0 .5-.4.8-1.1.8-.7 0-1.3-.3-1.8-.6l-.1 1.3zM7 11.2h2.1V17h1.6v-5.8H13V9.8H7v1.4z" />
        </svg>
      );
    case "NX":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm3.5 14.4-5.2-6.7v5.3H8.8V8h1.7l5.3 6.8V8h1.5v8.4z" />
        </svg>
      );
    case "JS":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M3 3h18v18H3V3zm9.5 13.2c0 1.4-.8 2.2-2.1 2.2-.9 0-1.6-.4-2-.9l1-.9c.3.4.6.6 1 .6.5 0 .8-.2.8-.9V11h1.3v5.2zm6.2-.1c0 1.4-.9 2.3-2.5 2.3-1.1 0-1.9-.4-2.5-1.1l1-.9c.4.5.9.8 1.5.8.7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.2-1l-.5-.2c-1.1-.4-1.8-1-1.8-2.1 0-1.2.9-2.1 2.3-2.1 1 0 1.7.3 2.2 1l-.9.8c-.3-.4-.7-.6-1.2-.6-.6 0-.9.3-.9.7 0 .5.3.7 1.1 1l.5.2c1.2.5 1.8 1.1 1.8 2.1z" />
        </svg>
      );
    case "PY":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M11.9 2C8.9 2 9.1 3.3 9.1 3.3v1.4h2.9v.4H6.9S4 4.8 4 8.3s2.5 3.4 2.5 3.4h1.5v-1.6s-.1-2.5 2.4-2.5h4.2s2.3 0 2.3-2.2V3.9S17.3 2 11.9 2zm-1.4 1.3a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2zM12.1 22c3 0 2.8-1.3 2.8-1.3v-1.4H12v-.4h5.1s2.9.3 2.9-3.2-2.5-3.4-2.5-3.4H16v1.6s.1 2.5-2.4 2.5H9.4s-2.3 0-2.3 2.2v1.5S6.7 22 12.1 22zm1.4-1.3a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2z" />
        </svg>
      );
    case "ND":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm4.2 13.4c0 1.5-1.1 2.4-3 2.4-1.5 0-2.6-.5-3.2-1.4l1.1-.8c.4.6 1.1.9 2 .9 1 0 1.6-.4 1.6-1 0-.7-.5-.9-1.8-1.2l-.7-.2c-1.5-.4-2.3-1-2.3-2.3 0-1.4 1.1-2.3 2.8-2.3 1.3 0 2.3.4 2.9 1.2l-1.1.8c-.4-.5-1-.7-1.7-.7-.9 0-1.4.4-1.4.9 0 .6.4.8 1.6 1.1l.7.2c1.6.4 2.5 1 2.5 2.4z" />
        </svg>
      );
    case "FA":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-.6 15.8v-4.6H8.6l4.8-7v4.6h2.8l-4.8 7z" />
        </svg>
      );
    case "GO":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M6.5 8.5A3.5 3.5 0 0 0 3 12a3.5 3.5 0 0 0 3.5 3.5c1.7 0 3-1 3.3-2.6H6.5v-1.8h5.3v1c0 3-2.2 5.2-5.3 5.2A5.3 5.3 0 0 1 1.2 12a5.3 5.3 0 0 1 5.3-5.3c1.9 0 3.5.9 4.4 2.3l-1.6 1c-.6-.9-1.6-1.5-2.8-1.5zm10.8-1.8a5.3 5.3 0 1 1 0 10.6 5.3 5.3 0 0 1 0-10.6zm0 1.8a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" />
        </svg>
      );
    case "PG":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9">
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
          <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
        </svg>
      );
    case "MG":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M12 2.5s4.8 4.4 4.8 9.8c0 3.9-2.2 6.8-4.1 8v1.2h-1.4v-1.2c-1.9-1.2-4.1-4.1-4.1-8 0-5.4 4.8-9.8 4.8-9.8z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9">
          <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      );
  }
}
