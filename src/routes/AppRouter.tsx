import { BrowserRouter, Route, Routes } from "react-router-dom";
import { PATHS } from "./paths";
import { FeedPage, HomePage, LoginPage } from "@/pages";
import { ProtectedRoute, RoleRoute } from "@/components";
export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas */}
        <Route path={PATHS.HOME} element={<HomePage />} />
        <Route path={PATHS.LOGIN} element={<LoginPage />} />

        {/* Rutas privadas (Requieren Autenticación y Autorización) */}
        <Route element={<ProtectedRoute />}>
          {/* Rutas del Cliente */}
          <Route element={<RoleRoute allowedRoles={["CLIENT"]} />}>
            <Route path={PATHS.CLIENT.FEED} element={<FeedPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
