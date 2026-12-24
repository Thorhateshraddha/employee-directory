import api from "../api/client";

export const managementService = {
   dashboard: (params) =>
    api.get("/dashboard", { params }).then((r) => r.data.data),
  reports: () => api.get("/reports").then((r) => r.data.data),
   exportReport: (params) =>
    api.get("/reports/export", { params }).then((r) => r.data.data),

  attendance: (params) =>
    api.get("/attendance", { params }).then((r) => r.data.data),
  saveAttendance: (payload) =>
    api.post("/attendance", payload).then((r) => r.data),
  getSettings: () => api.get("/settings").then((r) => r.data.data),
  saveSettings: (payload) => api.put("/settings", payload).then((r) => r.data),
  activities: (limit = 100) =>
    api.get("/activities", { params: { limit } }).then((r) => r.data.data),
};
