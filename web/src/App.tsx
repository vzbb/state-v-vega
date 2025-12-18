import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { RootLayout } from "./layouts/RootLayout";
import { CaseGlance } from "./app/routes/CaseGlance";
import { Timeline } from "./app/routes/Timeline";
import { Case } from "./app/routes/Case";
import { InjusticeDashboard } from "./app/routes/InjusticeDashboard";
import { StoryMode } from "./app/routes/StoryMode";
import { MedicalImpact } from "./app/routes/MedicalImpact";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <CaseGlance />,
      },
      {
        path: "story",
        element: <StoryMode />,
      },
      {
        path: "timeline",
        element: <Timeline />,
      },
      {
        path: "case",
        element: <Case />,
      },
      {
        path: "injustice",
        element: <InjusticeDashboard />,
      },
      {
        path: "medical",
        element: <MedicalImpact />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
