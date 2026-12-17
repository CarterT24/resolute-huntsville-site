export interface ProjectPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectGallery {
  href: string;
  name: string;
  category: "Custom homes" | "Remodels";
  summary: string;
  title: string;
  description: string;
  cover: ProjectPhoto;
  photos: ProjectPhoto[];
  progressPhotos?: ProjectPhoto[];
}

function photo(directory: string, filename: string, alt: string, portrait = false): ProjectPhoto {
  return {
    src: `/images/projects/${directory}/${filename}`,
    alt,
    width: portrait ? 1425 : 1900,
    height: portrait ? 1900 : 1425,
  };
}

export const kitchenRemodels: ProjectGallery = {
  href: "/projects/kitchen-remodels",
  name: "Kitchen Remodels",
  category: "Remodels",
  summary: "Kitchen renovations featuring custom cabinetry, thoughtful layouts, and inviting gathering spaces.",
  title: "Kitchens designed for the way you live.",
  description: "Explore examples of kitchen remodel work, from statement islands and updated cabinetry to coordinated countertops, lighting, and finishes.",
  cover: photo("kitchen-remodel", "blue-island-kitchen.jpg", "Remodeled kitchen with blue island, white cabinetry, pendant lighting, and wood flooring"),
  photos: [
    photo("kitchen-remodel", "blue-island-angle.jpg", "Angled view of a remodeled kitchen with blue island and wood range hood"),
    photo("kitchen-remodel", "white-cabinet-kitchen.jpg", "Remodeled kitchen with pale cabinetry, a center island, and three pendant lights"),
    photo("kitchen-remodel", "island-and-appliances.jpg", "Kitchen island with built-in microwave, stone counter, and pendant lighting", true),
    photo("kitchen-remodel", "cabinetry-and-counters.jpg", "Kitchen cabinetry, cooktop, and contrasting stone counters", true),
  ],
};

export const bathroomRemodels: ProjectGallery = {
  href: "/projects/bathroom-remodels",
  name: "Bathroom Remodels",
  category: "Remodels",
  summary: "Bathroom renovations with clean tile work, updated showers, and comfortable everyday spaces.",
  title: "Bathrooms built for everyday comfort.",
  description: "Discover bathroom remodel examples featuring freestanding tubs, tiled showers, glass enclosures, and carefully considered finishes.",
  cover: photo("bathroom-remodel", "freestanding-tub-and-shower.jpg", "Renovated bathroom with a freestanding white bathtub and tiled walk-in shower"),
  photos: [
    photo("bathroom-remodel", "marble-look-tile-shower.jpg", "Glass-enclosed shower with marble-look tile, recessed niche, and mosaic floor", true),
  ],
  progressPhotos: [
    photo("bathroom-remodel", "shower-waterproofing-progress.jpg", "Shower waterproofing installation during bathroom remodel construction", true),
  ],
};
