
import api from "../api/client";

export const onboardingService = {
  getAll: () => api.get("/onboarding").then((res) => res.data.data),

  getByEmployee: (employeeId) =>
    api.get(`/onboarding/${employeeId}`).then((res) => res.data.data),

  update: (employeeId, payload) =>
    api.put(`/onboarding/${employeeId}`, payload).then((res) => res.data),
};
