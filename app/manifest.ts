import type { MetadataRoute } from "next";
export default function manifest():MetadataRoute.Manifest {
  return {name:"LIFE OS — Personal Life Operating System",short_name:"LIFE OS",
    description:"Seu centro de comando pessoal.",start_url:"/dashboard",display:"standalone",
    background_color:"#09090b",theme_color:"#09090b",
    icons:[{src:"/icon.svg",sizes:"any",type:"image/svg+xml",purpose:"any"}]};
}
