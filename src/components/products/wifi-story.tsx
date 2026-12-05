"use client";

import {
  Archive,
  Cloud,
  Router,
  ShieldCheck,
  UserRound,
  Wifi,
} from "lucide-react";
import { useState } from "react";

const nodes = [
  { icon: Wifi, label: "Misafir Wi-Fi ağı", desc: "Konuk bağlantısı" },
  { icon: Router, label: "MikroTik ağ geçidi", desc: "Tesis ağ geçidi" },
  { icon: ShieldCheck, label: "Güvenli bağlantı", desc: "Ayrılmış ağlar" },
  { icon: Cloud, label: "Dixora Cloud", desc: "Merkezi altyapı" },
  { icon: Archive, label: "İşletmeye özel arşiv", desc: "Erişim kayıtları" },
  {
    icon: UserRound,
    label: "Yetkili kullanıcı paneli",
    desc: "Rollere göre erişim",
  },
];

export function WifiStory() {
  const [portal, setPortal] = useState(true);
  return (
    <section
      className="section wifi-story"
      id="wifi-akis"
      aria-labelledby="wifi-workflow-title"
    >
      <div className="wrap">
        <div className="split-heading">
          <h2 id="wifi-workflow-title">Planlanan bağlantı akışı</h2>
          <p>
            Misafirin ağa bağlanmasından işletmenin erişim kayıtlarını
            yönetmesine kadar tasarlanan adımlar.
          </p>
        </div>
        <div className="wifi-topology">
          <svg
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path className="network-base" d="M75 50 H925" />
            <path
              key={portal ? "portal" : "archive"}
              className="network-flow"
              pathLength="1"
              d={portal ? "M75 50 H415" : "M585 50 H925"}
            />
          </svg>
          <ol>
            {nodes.map(({ icon: Icon, label, desc }, index) => (
              <li
                key={label}
                data-preview-active={portal ? index < 3 : index >= 3}
              >
                <span className="wifi-icon">
                  <Icon size={23} aria-hidden="true" />
                </span>
                <strong>{label}</strong>
                <small>{desc}</small>
              </li>
            ))}
          </ol>
        </div>
        <div className="wifi-interface">
          <div className="wifi-interface-copy">
            <h3>Misafirden yönetime</h3>
            <p>
              Misafirler işletmeye özel bir ekrandan bağlanır. Yetkili ekip,
              işletmenin kayıtlarını kendi panelinden görüntüleyebilir. Her iki
              ekran da geliştirme planını gösterir.
            </p>
            <div
              className="segmented"
              role="group"
              aria-label="WiFi önizleme seçimi"
            >
              <button
                type="button"
                aria-pressed={portal}
                aria-controls="wifi-preview"
                onClick={() => setPortal(true)}
              >
                Giriş ekranı
              </button>
              <button
                type="button"
                aria-pressed={!portal}
                aria-controls="wifi-preview"
                onClick={() => setPortal(false)}
              >
                Kayıt arşivi
              </button>
            </div>
          </div>
          <figure className="wifi-preview" id="wifi-preview" aria-live="polite">
            {portal ? (
              <div className="portal-preview wifi-preview-content">
                <Wifi size={27} aria-hidden="true" />
                <div>
                  <h4>Misafir interneti</h4>
                  <p>Örnek tesis · Dixora WiFi</p>
                </div>
                <div className="mock-input">
                  <span>Doğrulama yöntemi</span>
                  <strong>SMS kodu</strong>
                </div>
              </div>
            ) : (
              <div className="archive-preview wifi-preview-content">
                <div>
                  <Archive size={20} aria-hidden="true" />
                  <h4>Erişim kayıtları</h4>
                </div>
                <table>
                  <caption className="visually-hidden">
                    Tamamı örnek erişim kayıtları
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Oturum</th>
                      <th scope="col">Ağ</th>
                      <th scope="col">Durum</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Örnek 014</td>
                      <td>Misafir</td>
                      <td>Arşivlendi</td>
                    </tr>
                    <tr>
                      <td>Örnek 015</td>
                      <td>Misafir</td>
                      <td>Arşivlendi</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
            <figcaption>Temsili arayüz · Planlanan özellik</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
