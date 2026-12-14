import { Analytics } from "@vercel/analytics/react";
import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { Home } from "./pages/Home";
import { Calendar } from "./pages/Calendar";
import { Standings } from "./pages/Standings";
import { Race } from "./pages/Race";
import { RaceResults } from "./pages/RaceResults";
import { NotFound } from "./pages/NotFound";

const RaceStrategy = lazy(() => import("./pages/RaceStrategy").then((module) => ({ default: module.RaceStrategy })));
const RaceLaps = lazy(() => import("./pages/RaceLaps").then((module) => ({ default: module.RaceLaps })));

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/standings" element={<Standings />} />
          <Route path="/race/:round" element={<Race />}>
            <Route index element={<RaceResults />} />
            <Route path="strategy" element={<RaceStrategy />} />
            <Route path="laps" element={<RaceLaps />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <Analytics />
    </>
  );
}

export default App;
