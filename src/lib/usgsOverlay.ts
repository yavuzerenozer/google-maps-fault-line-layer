export function createUSGSOverlay(
  bounds: google.maps.LatLngBounds,
  image: string,
): google.maps.OverlayView & {
  show(): void;
  hide(): void;
  toggle(): void;
  isHidden(): boolean;
} {
  class USGSOverlay extends google.maps.OverlayView {
    private bounds: google.maps.LatLngBounds;
    private image: string;
    private div: HTMLDivElement | null = null;

    constructor(bounds: google.maps.LatLngBounds, image: string) {
      super();
      this.bounds = bounds;
      this.image = image;
    }

    override onAdd(): void {
      const div = document.createElement("div");
      div.style.borderStyle = "none";
      div.style.borderWidth = "0px";
      div.style.position = "absolute";

      const img = document.createElement("img");
      img.src = this.image;
      img.style.width = "100%";
      img.style.height = "100%";
      img.style.position = "absolute";
      div.appendChild(img);

      this.div = div;
      const panes = this.getPanes();
      panes?.overlayLayer.appendChild(div);
    }

    override draw(): void {
      if (!this.div) return;
      const projection = this.getProjection();
      if (!projection) return;

      const sw = projection.fromLatLngToDivPixel(this.bounds.getSouthWest());
      const ne = projection.fromLatLngToDivPixel(this.bounds.getNorthEast());
      if (!sw || !ne) return;

      this.div.style.left = `${sw.x}px`;
      this.div.style.top = `${ne.y}px`;
      this.div.style.width = `${ne.x - sw.x}px`;
      this.div.style.height = `${sw.y - ne.y}px`;
    }

    override onRemove(): void {
      if (this.div) {
        this.div.parentNode?.removeChild(this.div);
        this.div = null;
      }
    }

    hide(): void {
      if (this.div) this.div.style.visibility = "hidden";
    }

    show(): void {
      if (this.div) this.div.style.visibility = "visible";
    }

    isHidden(): boolean {
      return this.div?.style.visibility === "hidden";
    }

    toggle(): void {
      if (!this.div) return;
      if (this.isHidden()) this.show();
      else this.hide();
    }
  }

  return new USGSOverlay(bounds, image);
}
