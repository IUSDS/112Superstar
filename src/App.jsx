import { Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/layout/Layout";
import { NOT_FOUND_ROUTE, ROUTES, matchRoute } from "./routes";

export default function App() {
  const { pathname } = useLocation();

  return (
    <Layout route={matchRoute(pathname)}>
      <Suspense fallback={null}>
        <Routes>
          {ROUTES.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<NOT_FOUND_ROUTE.Component />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}
