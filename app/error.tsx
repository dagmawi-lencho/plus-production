"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="page wrap not-found">
      <p className="kicker">Error</p>
      <h1>
        Something
        <br />
        went wrong.
      </h1>
      <button type="button" className="btn btn-primary" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
