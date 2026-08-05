import { Request, Response } from "express";

const locations = [
  {
    id: 1,
    name: "Chandaria School of Business",
    category: "School",
    slug: "chandaria-business",
  },
  {
    id: 2,
    name: "School of Science and Technology",
    category: "School",
    slug: "science-technology",
  },
  {
    id: 3,
    name: "School of Humanities and Social Sciences",
    category: "School",
    slug: "humanities-social-sciences",
  },
  {
    id: 4,
    name: "School of Communication, Cinematic and Creative Arts",
    category: "School",
    slug: "communication-cinematic-creative-arts",
  },
  {
    id: 5,
    name: "School of Pharmacy and Health Sciences",
    category: "School",
    slug: "pharmacy-health-sciences",
  },
  {
    id: 6,
    name: "School of Graduate Studies",
    category: "School",
    slug: "graduate-studies",
  },
  {
    id: 7,
    name: "Main Cafeteria",
    category: "Cafeteria",
    slug: "usiu-main-cafeteria",
  },
  {
    id: 8,
    name: "Sironi",
    category: "Cafeteria",
    slug: "sironi",
  },
  {
    id: 9,
    name: "Paul's Caffe",
    category: "Cafeteria",
    slug: "pauls-caffe",
  },
  {
    id: 10,
    name: "Caffe Latta",
    category: "Cafeteria",
    slug: "caffe-latta",
  },
  {
    id: 11,
    name: "Library",
    category: "Facility",
    slug: "library",
  },
  {
    id: 12,
    name: "Auditorium",
    category: "Facility",
    slug: "auditorium",
  },
  {
    id: 13,
    name: "Freida Brown",
    category: "Facility",
    slug: "freida-brown",
  },
  {
    id: 14,
    name: "Athletic Facilities",
    category: "Facility",
    slug: "athletic-facilities",
  },
];

export function getLocations(_req: Request, res: Response) {
  res.json(locations);
}
export function getLocationBySlug(req: Request, res: Response) {
  const { slug } = req.params;

  const location = locations.find(
    (location) => location.slug === slug
  );

  if (!location) {
    return res.status(404).json({
      message: "Location not found",
    });
  }

  res.json(location);
}