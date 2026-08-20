
import { Request, Response } from "express";
import prisma from "../lib/prisma";

export async function getLocations(_req: Request, res: Response) {
  try {
    const locations = await prisma.location.findMany({
      orderBy: {
        id: "asc",
      },
    });

    res.json(locations);
  } catch (error) {
    console.error("Error fetching locations:", error);

    res.status(500).json({
      message: "Failed to fetch locations",
    });
  }
}

export async function getLocationBySlug(
  req: Request,
  res: Response
) {
  try {
    const slug = req.params.slug as string;

    const location = await prisma.location.findUnique({
      where: {
        slug,
      },
    });

    if (!location) {
      return res.status(404).json({
        message: "Location not found",
      });
    }

    res.json(location);
  } catch (error) {
    console.error("Error fetching location:", error);

    res.status(500).json({
      message: "Failed to fetch location",
    });
  }
}