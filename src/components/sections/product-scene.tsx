import { ReceiptText, Wifi } from "lucide-react";
import { EditorialImage } from "@/components/layout/editorial-image";

const sceneSizes = "(max-width: 760px) 91vw, (max-width: 1360px) 53vw, 735px";

export function ProductScene() {
  return (
    <fieldset className="hero-media product-scene">
      <legend className="visually-hidden">Ürün önizlemesi</legend>
      <input
        id="scene-pos"
        className="scene-input"
        type="radio"
        name="dixora-scene"
        defaultChecked
      />
      <input
        id="scene-wifi"
        className="scene-input"
        type="radio"
        name="dixora-scene"
      />
      <div className="scene-viewport">
        <figure
          className="scene-panel scene-panel-pos"
          aria-describedby="scene-caption-pos"
        >
          <EditorialImage asset="service" sizes={sceneSizes} priority />
        </figure>
        <figure
          className="scene-panel scene-panel-wifi"
          aria-describedby="scene-caption-wifi"
        >
          <EditorialImage asset="wifi" sizes={sceneSizes} />
        </figure>
        <div className="scene-caption scene-caption-pos" id="scene-caption-pos">
          <ReceiptText size={23} aria-hidden="true" />
          <span>
            <strong>Restoran servisi</strong>
            <small>Temsili iş ortamı</small>
          </span>
        </div>
        <div
          className="scene-caption scene-caption-wifi"
          id="scene-caption-wifi"
        >
          <Wifi size={23} aria-hidden="true" />
          <span>
            <strong>Misafir bağlantısı</strong>
            <small>Temsili görsel · Geliştirme aşamasında</small>
          </span>
        </div>
      </div>
      <div className="scene-selector">
        <label htmlFor="scene-pos">
          <ReceiptText size={18} aria-hidden="true" /> Dixora POS
        </label>
        <label htmlFor="scene-wifi">
          <Wifi size={18} aria-hidden="true" /> Dixora WiFi
        </label>
      </div>
    </fieldset>
  );
}
