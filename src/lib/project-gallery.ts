export interface ProjectPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectGallery {
  href: string;
  name: string;
  category: "Custom homes" | "Remodels" | "Additions";
  summary: string;
  title: string;
  description: string;
  cover: ProjectPhoto;
  photos: ProjectPhoto[];
  progressPhotos?: ProjectPhoto[];
  additionalSections?: { title: string; description: string; photos: ProjectPhoto[] }[];
}

export type ProjectCardInfo = Pick<ProjectGallery, "href" | "name" | "category" | "summary" | "cover">;

function photo(directory: string, filename: string, alt: string, portrait = false, longSide = 1900): ProjectPhoto {
  return {
    src: `/images/projects/${directory}/${filename}`,
    alt,
    width: portrait ? longSide * 3 / 4 : longSide,
    height: portrait ? longSide : longSide * 3 / 4,
  };
}

export const espalierDriveCard: ProjectCardInfo = {
  href: "/projects/espalier-drive",
  name: "Espalier Drive",
  category: "Custom homes",
  summary: "A white farmhouse with a welcoming covered porch, distinctive timber details, and refined interiors.",
  cover: {
    src: "/images/espalier-hero.jpg",
    alt: "Finished white farmhouse at Espalier Drive with covered front porch and black windows",
    width: 4032,
    height: 3024,
  },
};

export const shadyLane: ProjectGallery = {
  href: "/projects/shady-lane",
  name: "Shady Lane (Clark Custom)",
  category: "Custom homes",
  summary: "A custom home with a basement, showcasing finished interior details and the construction process from the foundation through the exterior.",
  title: "Shady Lane — Clark Custom.",
  description: "Take a closer look at this custom home with a basement, from foundation and framing work to the finished kitchen and tiled shower.",
  cover: photo("shady-lane", "kitchen-wide.jpg", "Shady Lane custom home's finished kitchen with white cabinetry, island, pendant lighting, and wood flooring"),
  photos: [
    photo("shady-lane", "kitchen-island.jpg", "Shady Lane custom kitchen with centered island and pendant lights"),
    photo("shady-lane", "tile-shower.jpg", "Finished tiled walk-in shower at the Clark custom home", true),
  ],
  progressPhotos: [
    photo("shady-lane", "basement-foundation-preparation.jpg", "Basement foundation preparation with wall forms and reinforcing material at Shady Lane"),
    photo("shady-lane", "concrete-placement.jpg", "Concrete placement at the basement foundation using a pump truck"),
    photo("shady-lane", "framed-rear-elevation.jpg", "Rear elevation of the Shady Lane custom home during construction"),
    photo("shady-lane", "framed-front-elevation.jpg", "Framed front elevation of the Clark custom home during construction"),
    photo("shady-lane", "roof-and-rear-elevation.jpg", "Two-story rear elevation with roofing and wall sheathing during construction"),
  ],
};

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
  additionalSections: [
    {
      title: "Owner-performed renovation",
      description: "A residential kitchen renovation performed by the owner of Resolute Homes, showing the updated island, countertops, backsplash, and lighting alongside an earlier cabinetry installation photo.",
      photos: [
        photo("kitchen-remodel", "owner-island-and-pendants.jpg", "Updated kitchen with a dark island, light countertops, white cabinetry, and glass pendant lights", true, 1536),
        photo("kitchen-remodel", "owner-cabinet-installation.jpg", "Kitchen remodel during installation of white shaker cabinets and the contrasting island, before countertops were installed", false, 1536),
      ],
    },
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
  additionalSections: [
    {
      title: "Owner-performed renovation",
      description: "A residential bathroom renovated by the owner of Resolute Homes, featuring a double vanity, brass-tone fixtures, a glass-enclosed shower, and coordinated marble-look tile.",
      photos: [
        photo("bathroom-remodel", "owner-double-vanity.jpg", "Remodeled bathroom with a muted green double vanity, round mirrors, brass-tone fixtures, and a glass-enclosed shower", true, 1536),
        photo("bathroom-remodel", "owner-tile-shower.jpg", "Close view of the renovated shower with marble-look tile, mosaic floor and recessed niche, and brass-tone fixtures", true, 1536),
      ],
    },
  ],
};

export const sunroomAddition: ProjectGallery = {
  href: "/projects/sunroom-addition",
  name: "Sunroom Addition",
  category: "Additions",
  summary: "A look at the construction of a sunroom addition, from the raised masonry foundation to the roof framing and brick exterior.",
  title: "A sunroom addition from the ground up.",
  description: "Follow the construction of a sunroom addition, including the masonry foundation, concrete placement, framing, roofing, and brickwork that tie the new space into the existing home. These photos document the construction stages; finished project photography will be added when available.",
  cover: photo("sunroom-addition", "exterior-progress.jpg", "Sunroom addition with a shingled roof and brick exterior during construction, before window installation", true, 1536),
  photos: [],
  progressPhotos: [
    photo("sunroom-addition", "foundation-concrete.jpg", "Concrete placement over the raised masonry foundation of the sunroom addition", false, 1536),
    photo("sunroom-addition", "roof-framing.jpg", "Framed walls and roof rafters tying the sunroom addition into the existing home", true, 1536),
    photo("sunroom-addition", "wall-framing.jpg", "Another view of the sunroom wall framing and roof sheathing over the masonry foundation", true, 1536),
    photo("sunroom-addition", "brickwork.jpg", "Brickwork underway on the sunroom addition with roof shingles installed", true, 1536),
  ],
};
