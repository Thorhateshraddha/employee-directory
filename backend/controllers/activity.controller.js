import ActivityLog from '../models/ActivityLog.js';
export const listActivities = async (req, res, next) => {
  try { const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 200); const data = await ActivityLog.find().sort({ createdAt:-1 }).limit(limit).lean(); res.json({ success:true, data }); }
  catch (error) { next(error); }
};
