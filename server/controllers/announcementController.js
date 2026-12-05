import prisma from "../config/prisma.js";
import { serializeAnnouncement } from "../utils/serialize.js";

function parseScheduleDate(value, endOfDay = false) {
  if (value === undefined) return undefined;
  if (value === null || String(value).trim() === "") return null;

  const raw = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    return new Date(`${raw}T${endOfDay ? "23:59:59.999" : "00:00:00.000"}Z`);
  }

  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed;
}

function announcementData(body, { includeMissing = true } = {}) {
  const data = {};

  if (includeMissing || body.text !== undefined) {
    data.text = String(body.text || "").trim();
  }
  if (includeMissing || body.link !== undefined) {
    data.link = String(body.link || "").trim();
  }
  if (includeMissing || body.isActive !== undefined) {
    data.isActive = body.isActive !== false;
  }
  if (includeMissing || body.startsAt !== undefined) {
    data.startsAt = parseScheduleDate(body.startsAt, false);
  }
  if (includeMissing || body.endsAt !== undefined) {
    data.endsAt = parseScheduleDate(body.endsAt, true);
  }

  return data;
}

export const getActiveAnnouncements = async (req, res, next) => {
  try {
    const now = new Date();
    const announcements = await prisma.announcement.findMany({
      where: {
        isActive: true,
        AND: [
          { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
          { OR: [{ endsAt: null }, { endsAt: { gte: now } }] },
        ],
      },
      orderBy: { createdAt: "asc" },
    });

    res.json({
      success: true,
      data: announcements.map(serializeAnnouncement),
    });
  } catch (error) {
    next(error);
  }
};

export const getAllAnnouncements = async (req, res, next) => {
  try {
    const announcements = await prisma.announcement.findMany({
      orderBy: { createdAt: "asc" },
    });

    res.json({
      success: true,
      data: announcements.map(serializeAnnouncement),
    });
  } catch (error) {
    next(error);
  }
};

export const createAnnouncement = async (req, res, next) => {
  try {
    const announcement = await prisma.announcement.create({
      data: announcementData(req.body),
    });

    res.status(201).json({
      success: true,
      message: "Announcement added",
      data: serializeAnnouncement(announcement),
    });
  } catch (error) {
    next(error);
  }
};

export const updateAnnouncement = async (req, res, next) => {
  try {
    const announcement = await prisma.announcement.update({
      where: { id: req.params.id },
      data: announcementData(req.body, { includeMissing: false }),
    });

    res.json({
      success: true,
      message: "Announcement updated",
      data: serializeAnnouncement(announcement),
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Announcement not found",
      });
    }
    next(error);
  }
};

export const deleteAnnouncement = async (req, res, next) => {
  try {
    await prisma.announcement.delete({
      where: { id: req.params.id },
    });

    res.json({
      success: true,
      message: "Announcement deleted",
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Announcement not found",
      });
    }
    next(error);
  }
};
