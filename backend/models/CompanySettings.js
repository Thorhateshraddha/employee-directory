import mongoose from 'mongoose';
const companySettingsSchema = new mongoose.Schema({
  companyName: { type: String, default: 'PeopleDesk', trim: true },
  email: { type: String, default: '', trim: true, lowercase: true },
  phone: { type: String, default: '', trim: true },
  address: { type: String, default: '', trim: true },
  timezone: { type: String, default: 'Asia/Kolkata' }
}, { timestamps: true });
export default mongoose.model('CompanySettings', companySettingsSchema);
