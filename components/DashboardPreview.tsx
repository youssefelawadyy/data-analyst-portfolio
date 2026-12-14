import type { ProjectImage } from "../content/projects";

export function DashboardPreview({ image, dashboard = false }: { image?: ProjectImage; dashboard?: boolean }) {
  if (!image) return null;
  return (
    <figure>
      <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" />
      <figcaption>{image.caption} <a href={image.src} target="_blank" rel="noopener">Open full-size {dashboard ? "dashboard" : "image"} (new tab)</a></figcaption>
    </figure>
  );
}
