import { ButtonLink } from "@/components/layout/ui";

export default function NotFound() {
  return (
    <div className="wrap error-panel">
      <h1>Sayfa bulunamadı.</h1>
      <p>Bağlantı değişmiş veya sayfa kaldırılmış olabilir.</p>
      <ButtonLink href="/">Ana sayfaya dönün</ButtonLink>
    </div>
  );
}
