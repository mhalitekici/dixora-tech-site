"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="wrap error-panel">
      <h1>Sayfa açılamadı.</h1>
      <p>Sayfayı yeniden yüklemeyi deneyebilirsiniz.</p>
      <button className="button button-primary" onClick={reset}>
        Tekrar deneyin
      </button>
    </div>
  );
}
