import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { Home } from "./pages/Home";
import { Calendar } from "./pages/Calendar";
import { Standings } from "./pages/Standings";
import { Race } from "./pages/Race";
import { RaceLaps } from "./pages/RaceLaps";
import { RaceResults } from "./pages/RaceResults";
import { RaceStrategy } from "./pages/RaceStrategy";
import { NotFound } from "./pages/NotFound";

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
    </>
  );
}

export default App;
