import { createRoot } from "react-dom/client"
import ClayRobot from "./robot.tsx"

createRoot(document.getElementById("robot")).render(
  <ClayRobot scale={90} style={{ height:290, aspectRatio:"auto" }} />
)