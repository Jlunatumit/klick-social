// TODO: Change routes for real routes from the endpoints
export const PATHS = {
  HOME: "/",
  LOGIN: "/login",
  UNAUTHORIZED: "/403",
  ADMIN: {
    DASHBOARD: "admin/dashboard",
  },
  WORKER: {
    WORKER_ROUTE: "worker/route",
  },
  CLIENT: {
    FEED: "/feed",
  },
} as const;
