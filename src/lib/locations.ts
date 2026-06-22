export type Location = {
  address: string;
  image: string;
  alt: string;
  maps: string;
  lat: number;
  lng: number;
  notes: string[];
  hours: { weekdays: string; weekend: string };
  area: string;
  teaser: string;
};

export const LOCATIONS: Location[] = [
  {
    address: "Willemsparkweg 8",
    image: "/images/coffee-district/location-willemsparkweg.jpg",
    alt: "Coffee District Willemsparkweg café interior",
    maps: "https://maps.google.com/?q=Willemsparkweg+8+Amsterdam",
    lat: 52.35404,
    lng: 4.87231,
    notes: ["Takeaway only"],
    hours: { weekdays: "7:30 – 16:30", weekend: "8:00 – 17:00" },
    area: "Amsterdam Zuid",
    teaser: "Quick takeaway on Willemsparkweg",
  },
  {
    address: "Olympiaplein 111",
    image: "/images/coffee-district/location-olympiaplein.jpg",
    alt: "Coffee District Olympiaplein location",
    maps: "https://maps.google.com/?q=Olympiaplein+111+Amsterdam",
    lat: 52.34314,
    lng: 4.87487,
    notes: [],
    hours: { weekdays: "7:30 – 16:30", weekend: "8:00 – 17:00" },
    area: "Olympiaplein",
    teaser: "Your neighbourhood morning stop",
  },
  {
    address: "Buitenveldertselaan 98",
    image: "/images/coffee-district/location-buitenveldert.jpg",
    alt: "Coffee District Buitenveldertselaan café",
    maps: "https://maps.google.com/?q=Buitenveldertselaan+98+Amsterdam",
    lat: 52.32591,
    lng: 4.86834,
    notes: ["Seating inside with takeaway", "Laptop-free café"],
    hours: { weekdays: "7:30 – 16:30", weekend: "8:00 – 17:00" },
    area: "Buitenveldert",
    teaser: "Sit down, slow down, stay a while",
  },
];
