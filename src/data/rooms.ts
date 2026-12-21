export type Room = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  area: string;
  guests: string;
  beds: string;
  view: string;
  highlights: string[];
  amenities: string[];
  gallery: string[];
  floorPlan: string;
  modelPath: string;
};

export const rooms: Room[] = [
  {
    id: "deluxe-room",
    name: "Deluxe Room",
    category: "THE CLASSIC COLLECTION",
    tagline: "A calm retreat shaped by Mediterranean light.",
    description:
      "An intimate and carefully composed retreat, designed around natural textures, soft light and understated comfort. Add the final room description and specifications to match your hotel project.",
    area: "32 m²",
    guests: "2 guests",
    beds: "1 king-size bed",
    view: "Garden or courtyard view",
    highlights: ["Private bathroom", "Natural materials", "Quiet atmosphere"],
    amenities: ["Air conditioning", "Wi-Fi", "Smart TV", "Minibar", "Safe", "Bath amenities"],
    gallery: [
      "/images/rooms/deluxe-room-01.jpg",
      "/images/rooms/deluxe-room-02.jpg",
      "/images/rooms/deluxe-room-03.jpg",
    ],
    floorPlan: "/images/floor-plans/deluxe-room-plan.png",
    modelPath: "/models/deluxe-room.glb",
  },
  {
    id: "junior-suite",
    name: "Junior Suite",
    category: "THE SUITE COLLECTION",
    tagline: "More room to slow down and settle in.",
    description:
      "A generous suite with a relaxed living area and a refined Mediterranean palette. Replace this sample text with the final description and exact details of your room.",
    area: "48 m²",
    guests: "3 guests",
    beds: "1 king-size bed + sofa bed",
    view: "Terrace or sea view",
    highlights: ["Separate sitting area", "Private terrace", "Spacious bathroom"],
    amenities: ["Air conditioning", "Wi-Fi", "Smart TV", "Minibar", "Safe", "Bath amenities", "Coffee machine"],
    gallery: [
      "/images/rooms/junior-suite-01.jpg",
      "/images/rooms/junior-suite-02.jpg",
      "/images/rooms/junior-suite-03.jpg",
    ],
    floorPlan: "/images/floor-plans/junior-suite-plan.png",
    modelPath: "/models/junior-suite.glb",
  },
  {
    id: "presidential-suite",
    name: "Presidential Suite",
    category: "THE SIGNATURE COLLECTION",
    tagline: "A private world of space, comfort and distinction.",
    description:
      "The hotel's signature accommodation, created for an exceptional stay with expansive living spaces and considered details throughout. Update this sample copy with the actual project specifications.",
    area: "86 m²",
    guests: "4 guests",
    beds: "1 king-size bed + 2 sofa beds",
    view: "Panoramic sea view",
    highlights: ["Separate living room", "Private terrace", "Premium bathroom"],
    amenities: ["Air conditioning", "Wi-Fi", "Smart TV", "Minibar", "Safe", "Bath amenities", "Coffee machine", "Dining area"],
    gallery: [
      "/images/presidential-suite-01.jpg",
      "/images/presidential-suite-02.jpg",
      "/images/presidential-suite-03.jpg",
      "/images/presidential-suite-04.jpg",
      "/images/presidential-suite-05.jpg",
      "/images/presidential-suite-06.jpg",
      "/images/presidential-suite-07.jpg",
      "/images/presidential-suite-08.jpg",
    ],
    floorPlan: "/images/presidential-suite-plan.png",
    modelPath: "/models/presidential-suite.glb",
  },
];

export const getRoomById = (id: string) => rooms.find((room) => room.id === id);
