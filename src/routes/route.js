import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

const Dashboard = lazy(() => import("../pages/dashboard"));


const MyRoutes = () => {
  const loaderStyle = {height: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'};
  return (
    <Suspense fallback={<div style={loaderStyle}>
      <figure>
        <figcaption>Book Management Loading...</figcaption>
      </figure>
    </div>}>
      <Routes>
          <Route exact path="/" element={<Dashboard />} />
      </Routes>
    </Suspense>
  );
};

export default MyRoutes;
