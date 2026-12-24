
import api from "../api/client";

export const profileService = {
  getProfile: () =>
    api.get("/profile").then((response) => response.data.data),

  updateProfile: (payload) =>
    api.put("/profile", payload).then((response) => response.data),
};
