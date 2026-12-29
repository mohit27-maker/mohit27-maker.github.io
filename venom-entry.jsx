import { createRoot } from "react-dom/client"
import VenomButton from "./venom.tsx"

createRoot(document.getElementById("venom")).render(
  <VenomButton
        label="POV: you click and hire me"
    onClick={e => window.openCover(e)}
    background="transparent"
    textColor="#F5DABF"
    gooColor="#0F3D3A"
    size={81}
    style={{ position:"absolute", left:"50%", top:"50%", transform:"translate(-50%,-50%)",
             width:"100vw", height:420, minWidth:0, minHeight:0 }}
  />
)