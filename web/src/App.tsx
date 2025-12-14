import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { RootLayout } from "./layouts/RootLayout";
import { CaseGlance } from "./app/routes/CaseGlance";
import { Timeline } from "./app/routes/Timeline";
import { Evidence } from "./app/routes/Evidence";
import { Injustice } from "./app/routes/Injustice";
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
        path: "evidence",
        element: <Evidence />,
      },
      {
        path: "injustice",
        element: <Injustice />,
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
