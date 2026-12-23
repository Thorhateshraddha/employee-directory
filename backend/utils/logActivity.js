import ActivityLog from '../models/ActivityLog.js';
export async function logActivity(action, entityType, entityName = '', details = '') {
  try { await ActivityLog.create({ action, entityType, entityName, details }); }
  catch (error) { console.error('Activity log failed:', error.message); }
}
