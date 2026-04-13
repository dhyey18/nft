import CssBugFixes from "@/css-bug-fixs";
import { Outlet } from "react-router-dom";
import Header from "./header";
import Footer from "./footer";
import Progress from "@/components/ui/nprogress";
import { ScrollArea, ScrollAreaViewport } from "@/components/ui/scroll-area";
import { lazy } from "react";

const ModalUI = lazy(() => import("./modal-ui"));
const ToastWrapper = lazy(() => import("./toast-wrapper"));

interface Props {}

const MainLayout: React.FC<Props> = () => {
  return (
    <ScrollArea
      type="scroll"
      className="relative h-screen w-screen overflow-hidden bg-background"
    >
      <CssBugFixes />
      <Progress />

      <Header />
      <ScrollAreaViewport
        type="vertical"
        className="mt-header-md !flex h-full w-full flex-col md:mt-header"
        asChild
      >
        <main className="flex h-full w-full flex-col">
          <Outlet />
          <Footer />
        </main>
      </ScrollAreaViewport>
      <ToastWrapper />
      <ModalUI />
    </ScrollArea>
  );
};

export default MainLayout;
