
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
      "An intimate and carefully composed Mediterranean retreat, where warm natural materials, olive-green tones and soft ambient lighting create an atmosphere of effortless comfort. From the elegant bedroom to the private outdoor space, every detail invites you to slow down and enjoy a more intimate experience.",
    area: "32 m²",
    guests: "2 guests",
    beds: "1 king-size bed",
    view: "Mediterranean-inspired private retreat",

    highlights: [
      "Private bathroom",
      "Natural materials",
      "Elegant interiors",
      "Mediterranean atmosphere",
      "Private outdoor area",
    ],

    amenities: [
      "Air conditioning",
      "Wi-Fi",
      "Smart TV",
      "Minibar",
      "Safe",
      "Bath amenities",
      "Coffee machine",
    ],

    gallery: [
      "/images/deluxe-room-01.jpg",
      "/images/deluxe-room-02.jpg",
      "/images/deluxe-room-03.jpg",
      "/images/deluxe-room-04.jpg",
      "/images/deluxe-room-05.jpg",
      "/images/deluxe-room-06.jpg",
      "/images/deluxe-room-07.jpg",
      "/images/deluxe-room-08.jpg",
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
      "A generous suite with a relaxed living area and a refined Mediterranean palette. Thoughtfully designed interiors, elegant finishes and carefully selected details create an inviting atmosphere for a memorable stay.",

    area: "48 m²",
    guests: "3 guests",
    beds: "1 king-size bed + sofa bed",
    view: "Terrace or sea view",

    highlights: [
      "Separate sitting area",
      "Private terrace",
      "Spacious bathroom",
      "Elegant interiors",
    ],

    amenities: [
      "Air conditioning",
      "Wi-Fi",
      "Smart TV",
      "Minibar",
      "Safe",
      "Bath amenities",
      "Coffee machine",
    ],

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
      "The hotel's signature accommodation, created for an exceptional stay with expansive living spaces, refined materials and carefully curated details. A private sanctuary where comfort, sophistication and the Mediterranean lifestyle come together.",

    area: "86 m²",
    guests: "4 guests",
    beds: "1 king-size bed + 2 sofa beds",
    view: "Panoramic sea view",

    highlights: [
      "Separate living room",
      "Private terrace",
      "Premium bathroom",
      "Panoramic views",
      "Exclusive interiors",
    ],

    amenities: [
      "Air conditioning",
      "Wi-Fi",
      "Smart TV",
      "Minibar",
      "Safe",
      "Bath amenities",
      "Coffee machine",
      "Dining area",
    ],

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

export const getRoomById = (id: string) =>
  rooms.find((room) => room.id === id);
