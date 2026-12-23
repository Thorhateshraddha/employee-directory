import Department from '../models/Department.js';
import Employee from '../models/Employee.js';
import { logActivity } from '../utils/logActivity.js';

export const getDepartments = async (_req, res, next) => {
  try {
    const departments = await Department.find({}).select('_id name description').sort({ name: 1 }).lean();
    const counts = await Employee.aggregate([{ $group: { _id: '$department', count: { $sum: 1 } } }]);
    const countMap = new Map(counts.map((x) => [String(x._id), x.count]));
    res.json({ success: true, count: departments.length, data: departments.map(d => ({ ...d, employeeCount: countMap.get(String(d._id)) || 0 })) });
  } catch (error) { next(error); }
};
export const createDepartment = async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    if (name.length < 2) return res.status(400).json({ success: false, message: 'Department name must contain at least 2 characters' });
    const department = await Department.create({ name, description: String(req.body.description || '').trim() });
    await logActivity('Created department', 'Department', department.name);
    res.status(201).json({ success: true, message: 'Department created successfully', data: department });
  } catch (error) { if (error.code === 11000) return res.status(409).json({ success: false, message: 'Department already exists' }); next(error); }
};
export const updateDepartment = async (req, res, next) => {
  try {
    const department = await Department.findByIdAndUpdate(req.params.id, { name: String(req.body.name || '').trim(), description: String(req.body.description || '').trim() }, { new: true, runValidators: true });
    if (!department) return res.status(404).json({ success: false, message: 'Department not found' });
    await logActivity('Updated department', 'Department', department.name);
    res.json({ success: true, message: 'Department updated successfully', data: department });
  } catch (error) { if (error.code === 11000) return res.status(409).json({ success: false, message: 'Department already exists' }); next(error); }
};
export const deleteDepartment = async (req, res, next) => {
  try {
    const department = await Department.findById(req.params.id);
    if (!department) return res.status(404).json({ success: false, message: 'Department not found' });
    const assigned = await Employee.countDocuments({ department: department._id });
    if (assigned) return res.status(409).json({ success: false, message: `Cannot delete: ${assigned} employee(s) belong to this department` });
    await department.deleteOne();
    await logActivity('Deleted department', 'Department', department.name);
    res.json({ success: true, message: 'Department deleted successfully' });
  } catch (error) { next(error); }
};
