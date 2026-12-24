
import AdminProfile from "../models/AdminProfile.js";

export const getAdminProfile = async (req, res, next) => {
  try {
    let profile = await AdminProfile.findOne();

    if (!profile) {
      profile = await AdminProfile.create({
        name: "Admin User",
        email: "admin@peopledesk.com",
        designation: "Administrator",
        department: "Administration",
      });
    }

    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

export const updateAdminProfile = async (req, res, next) => {
  try {
    const { name, email, phone, designation, department, avatarUrl } =
      req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Admin name is required.",
      });
    }

    if (!email || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Email address is required.",
      });
    }

    let profile = await AdminProfile.findOne();

    if (!profile) {
      profile = await AdminProfile.create({
        name,
        email,
        phone,
        designation,
        department,
        avatarUrl,
      });
    } else {
      profile.name = name;
      profile.email = email;
      profile.phone = phone || "";
      profile.designation = designation || "Administrator";
      profile.department = department || "Administration";
      profile.avatarUrl = avatarUrl || "";

      await profile.save();
    }

    res.status(200).json({
      success: true,
      message: "Admin profile updated successfully.",
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};
