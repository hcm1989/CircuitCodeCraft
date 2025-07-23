import { Counter } from "./components/Counter";
import { FetchData } from "./components/FetchData";
import { Home } from "./components/Home";
import { MainProjects } from "./components/MainProjects";
import {OgooueHvac} from "./components/projects/computer/OgooueHvac";

const AppRoutes = [
  {
    index: true,
    element: <Home />
  },
  {
    path: '/counter',
    element: <Counter />
  },
  {
    path: '/fetch-data',
    element: <FetchData />
  },
  {
    path: '/main-projects',
    element: <MainProjects />
  },
  {
    path: '/OgooueHvac',
    element: <OgooueHvac />
  }
];

export default AppRoutes;
