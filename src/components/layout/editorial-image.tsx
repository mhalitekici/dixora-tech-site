import {
  editorialImages,
  editorialImageUrl,
  editorialWidths,
  type EditorialAsset,
} from "@/config/editorial-images";

const defaultSizes = "(max-width: 760px) 91vw, (max-width: 1300px) 51vw, 680px";

export function EditorialImage({
  asset,
  sizes = defaultSizes,
  priority = false,
  decorative = false,
}: {
  asset: EditorialAsset;
  sizes?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  const srcSet = editorialWidths
    .map((width) => `${editorialImageUrl(asset, width)} ${width}w`)
    .join(", ");

  return (
    // Versioned WebP renditions are generated in advance.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={editorialImageUrl(asset, 960)}
      srcSet={srcSet}
      sizes={sizes}
      width={1440}
      height={810}
      alt={decorative ? "" : editorialImages[asset]}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
