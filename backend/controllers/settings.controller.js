import CompanySettings from "../models/CompanySettings.js";
import { logActivity } from "../utils/logActivity.js";

export const getSettings = async (_req, res, next) => {
  try {
    let settings = await CompanySettings.findOne();
    if (!settings) settings = await CompanySettings.create({});
    res.json({ success: true, data: settings });
  } catch (error) {
    next(error);
  }
};
export const updateSettings = async (req, res, next) => {
  try {
    const allowed = ["companyName", "email", "phone", "address", "timezone"];
    const data = {};
    allowed.forEach((key) => {
      if (req.body[key] !== undefined) data[key] = String(req.body[key]).trim();
    });
    if (data.companyName !== undefined && data.companyName.length < 2)
      return res
        .status(400)
        .json({
          success: false,
          message: "Company name must contain at least 2 characters",
        });
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      return res
        .status(400)
        .json({ success: false, message: "Enter a valid email address" });
    const settings = await CompanySettings.findOneAndUpdate({}, data, {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    });
    await logActivity(
      "Updated company settings",
      "Settings",
      settings.companyName,
    );
    res.json({
      success: true,
      message: "Settings saved successfully",
      data: settings,
    });
  } catch (error) {
    next(error);
  }
};
