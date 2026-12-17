import { bathroomRemodels, kitchenRemodels, sunroomAddition } from "@/lib/project-gallery";
import type { ProjectCardInfo } from "@/lib/project-gallery";

type RemodelServicePath = "/kitchen-remodeling" | "/bathroom-remodeling" | "/home-additions";

export interface RemodelService {
  href: RemodelServicePath;
  name: string;
  heading: string;
  intro: string;
  scope: string[];
  planningTitle: string;
  planning: string[];
  questions: { question: string; answer: string }[];
  project: ProjectCardInfo;
  projectCaption: string;
}

export const kitchenService: RemodelService = {
  href: "/kitchen-remodeling",
  name: "Kitchen Remodeling",
  heading: "Kitchen remodeling in Huntsville, AL.",
  intro: "A better kitchen starts with the way you actually use it. Resolute Homes helps homeowners in Huntsville, Madison, and surrounding areas plan substantial kitchen renovations that improve everyday flow, storage, and the quality of the finished space.",
  scope: [
    "Full kitchen renovations and layout changes",
    "Cabinetry, pantry storage, and kitchen islands",
    "Countertops, backsplashes, flooring, and finishes",
    "Lighting, appliance placement, and coordination of utilities",
    "Kitchen and adjoining living-area renovations",
  ],
  planningTitle: "A kitchen that works for your home",
  planning: [
    "Before selecting finishes, consider how people move through the kitchen, where appliances and prep areas belong, and how the space connects to dining and living areas. A beautiful island matters less if it leaves too little room to walk or open drawers.",
    "We approach material selections and construction sequencing together. Existing walls, flooring, electrical service, plumbing locations, and cabinet lead times can all influence the scope, so those decisions belong in the conversation early.",
  ],
  questions: [
    {
      question: "Can we change the layout instead of keeping the same cabinets and appliances?",
      answer: "Layout changes can be part of a larger kitchen renovation. We start by evaluating the existing home and the proposed changes, including utilities and any structural considerations, before defining the construction scope.",
    },
    {
      question: "What affects the cost of a kitchen remodel?",
      answer: "The size of the room, cabinetry, countertop materials, appliances, flooring, and the extent of plumbing, electrical, or layout changes all influence the budget. The starting point is understanding your priorities and existing space rather than quoting a one-size-fits-all price.",
    },
    {
      question: "How should I prepare before the first consultation?",
      answer: "Bring photos of your current kitchen, a few examples of what you like, your budget range, and the changes that would make the biggest difference to your daily routine. Existing plans are helpful but not required for an initial conversation.",
    },
    {
      question: "Can I stay in my home during construction?",
      answer: "Depending on the scope, it may be possible. We discuss temporary kitchen arrangements, daily access, site protection, and project sequencing during planning so you can prepare for the disruption.",
    },
  ],
  project: kitchenRemodels,
  projectCaption: "Explore kitchen remodel examples, including before, during, and after photos.",
};

export const bathroomService: RemodelService = {
  href: "/bathroom-remodeling",
  name: "Bathroom Remodeling",
  heading: "Bathroom remodeling in Huntsville, AL.",
  intro: "From primary suites to guest baths, a well-planned bathroom renovation should make the room more comfortable, functional, and easier to live with. Resolute Homes serves homeowners planning substantial bathroom remodels in Huntsville, Madison, and nearby communities.",
  scope: [
    "Complete bathroom and primary suite renovations",
    "Walk-in showers, tubs, and glass enclosures",
    "Tile, vanity cabinetry, countertops, and storage",
    "Bathroom layout, lighting, and fixture updates",
    "Waterproofing and moisture-conscious construction planning",
  ],
  planningTitle: "The details behind a better bathroom",
  planning: [
    "The finished tile and fixtures are only part of the story. A bathroom remodel also depends on thoughtful drainage, ventilation, waterproofing, and the condition of the existing structure. Those details can be especially important when a renovation changes the layout or exposes concealed conditions.",
    "We consider the room as a whole: shower access, storage, lighting around the vanity, and how materials will feel and function day to day. Planning selections together helps avoid conflicts between fixtures, finishes, and the construction schedule.",
  ],
  questions: [
    {
      question: "Can I replace a bathtub with a walk-in shower?",
      answer: "A tub-to-shower conversion can be considered as part of a bathroom remodel. The available dimensions, drainage, waterproofing, and surrounding conditions help determine the layout and scope that make sense.",
    },
    {
      question: "Can we update a primary bathroom without keeping the existing layout?",
      answer: "Yes, a larger renovation can explore different shower, vanity, tub, and storage layouts. We evaluate how changes would affect the existing floor plan and the related construction work before committing to a design.",
    },
    {
      question: "Why is waterproofing important in a bathroom renovation?",
      answer: "Showers and wet areas need a properly planned assembly behind the visible finish. Moisture management, drainage, and compatible materials deserve attention before tile and fixtures are installed.",
    },
    {
      question: "What information should I have before discussing the project?",
      answer: "Share photos of the existing bathroom, the problems you want to solve, any preferred fixtures or finishes, and your budget range. We can use that information to discuss the likely scope and next planning steps.",
    },
  ],
  project: bathroomRemodels,
  projectCaption: "See finished tile showers, vanities, tubs, and a look at the construction process.",
};

export const additionService: RemodelService = {
  href: "/home-additions",
  name: "Home Additions",
  heading: "Home additions in Huntsville, AL.",
  intro: "More living space does not have to mean leaving the home and neighborhood you love. Resolute Homes helps homeowners in Huntsville, Madison, and surrounding areas plan home additions that make sense for the property, the existing structure, and the way the family wants to live.",
  scope: [
    "Sunroom and family room additions",
    "Primary suite expansions and additional living space",
    "Kitchen and living-area extensions",
    "Additions with coordinated exterior materials and rooflines",
    "Structural, foundation, and building-system integration planning",
  ],
  planningTitle: "Make the new space feel like part of the home",
  planning: [
    "An addition is more than a new room. The site, foundation, roofline, exterior finishes, existing floor elevations, and connections to the original house all need to be considered together.",
    "Early planning also helps identify questions about drainage, utilities, heating and cooling, natural light, and how the new space will connect to the rooms you already use. Our focus is a thoughtful addition with lasting function, not an isolated space that feels tacked on.",
  ],
  questions: [
    {
      question: "Can an addition match the existing exterior of my house?",
      answer: "That is an important design goal. We discuss the existing brick or siding, roof, trim, window proportions, and transitions so the proposed addition can complement the original home. Exact matching depends on material availability and the house's construction.",
    },
    {
      question: "Can I add a sunroom or expand my main living area?",
      answer: "Both are examples of addition projects we can discuss. We start with the intended use, the existing floor plan, available space on the property, and any constraints that affect how a new room could tie into the house.",
    },
    {
      question: "What influences the cost of a home addition?",
      answer: "Size, site access, foundation and structural conditions, roof connections, exterior materials, building systems, and finishes all affect the scope. A useful budget starts with understanding the property and the actual work involved.",
    },
    {
      question: "Do I need drawings before contacting Resolute Homes?",
      answer: "You can begin with an idea and photos of the existing home. If you already have drawings or a survey, they are useful. We can discuss what further planning, professional design, and approvals may be needed for the specific project.",
    },
  ],
  project: sunroomAddition,
  projectCaption: "Follow a sunroom addition through its construction stages. Finished photography is not yet available.",
};

export const remodelServices = [kitchenService, bathroomService, additionService] as const;
