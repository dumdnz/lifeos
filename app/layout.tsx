import type {Metadata,Viewport} from "next";
import {GeistSans} from "geist/font/sans";
import {ServiceWorkerRegister} from "@/components/pwa/service-worker-register";
import "./globals.css";
export const metadata:Metadata={
  title:"LIFE OS",description:"Personal Life Operating System",applicationName:"LIFE OS",
  manifest:"/manifest.webmanifest",appleWebApp:{capable:true,statusBarStyle:"black-translucent",title:"LIFE OS"},
  icons:{icon:"/icon.svg",apple:"/icon.svg"}
};
export const viewport:Viewport={themeColor:"#09090b",width:"device-width",initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="pt-BR"><body className={GeistSans.className}>{children}<ServiceWorkerRegister/></body></html>;
}
