export const editorialWidths = [640, 960, 1440, 2160, 3840] as const;
export type EditorialAsset = "apertura" | "pos" | "wifi" | "service" | "menu";

export const editorialImages = {
  apertura:
    "Gün ışığı alan bir işletmede temsili adisyon terminali ve ağ cihazı",
  pos: "Sıcak tonlu bir restoran tezgâhında temsili dokunmatik adisyon terminali",
  wifi: "Konaklama alanında bir raf üzerinde temsili Wi-Fi ağ geçidi",
  service:
    "Bir kafede servis tezgâhında tablet kullanan ekip üyesinin temsili görünümü",
  menu: "Bir kafe masasında basılı menü ile karekod levhasının temsili görünümü",
} satisfies Record<EditorialAsset, string>;

export function editorialImageUrl(
  asset: EditorialAsset,
  width: (typeof editorialWidths)[number] = 1440,
) {
  return `/images/editorial/v2/${asset}-${width}.webp`;
}
