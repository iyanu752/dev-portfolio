import "./App.css";
import Navbar from "./pageComponents/nav";
import { Suspense, lazy, useEffect, useMemo, useState } from "react";
import AppLoader from "./pageComponents/appLoader";
import { createBrowserRouter, RouterProvider, Outlet, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import GradualBlur from "./effects/Animations/GradualBlur/GradualBlur";
import { AnimatePresence, motion } from "framer-motion";

const LandingPage = lazy(() => import("./page/landing"));
const Menu = lazy(() => import("./page/menu"));
const Contact = lazy(() => import("./page/contact"));
const About = lazy(() => import("./page/about"));
const SpeedType = lazy(() => import("./page/speedtype"));
const ExpertListing = lazy(() => import("./page/expertlisting"));
const Agromat = lazy(() => import("./page/agromat"));
const Tempo = lazy(() => import("./page/tempo"));
const EcommerceApi = lazy(() => import("./page/ecommerce"));
const Juno = lazy(() => import("./page/juno"));

function Layout() {
  const [showBlur, setShowBlur] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollableDiv = document.querySelector("#scrollable-content");
      if (!scrollableDiv) return;

      const { scrollTop, scrollHeight, clientHeight } = scrollableDiv;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 50;
      setShowBlur(!isAtBottom);
    };

    const scrollableDiv = document.querySelector("#scrollable-content");
    scrollableDiv?.addEventListener("scroll", handleScroll);
    return () => scrollableDiv?.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const scrollableDiv = document.querySelector("#scrollable-content");
    scrollableDiv?.scrollTo({ top: 0, behavior: "instant" });
    setShowBlur(true);
  }, [location.pathname]);

  return (
    <section
      className="tech-shell"
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        backgroundColor: "#101010",
      }}
    >
      {/* Scrollable content */}
      <div
        id="scrollable-content"
        style={{
          height: "100%",
          overflowY: "auto",
          position: "relative",
        }}
      >
        <Navbar />
        <AnimatePresence mode="wait" initial={false}>
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -18, filter: "blur(10px)" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>
      </div>
      {showBlur && (
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            width: "100%",
            pointerEvents: "none",
          }}
        >
          <GradualBlur
            target="parent"
            position="bottom"
            height="6rem"
            strength={2}
            divCount={5}
            curve="bezier"
            exponential={true}
            opacity={1}
          />
        </div>
      )}
    </section>
  );
}

function App() {
  const router = useMemo(
    () =>
      createBrowserRouter([
        {
          element: <Layout />,
          children: [
            {
              path: "/",
              element: <LandingPage />,
            },
            {
              path: "/menu",
              element: <Menu />,
            },
            {
              path: "/contact",
              element: <Contact />,
            },
            {
              path: "/about",
              element: <About />,
            },
            {
              path: "/speedtype",
              element: <SpeedType />,
            },
            {
              path: "/tempo",
              element: <Tempo />,
            },
            {
              path: "/expertlisting",
              element: <ExpertListing />,
            },
            {
              path: "/agromat",
              element: <Agromat />,
            },
            {
              path: "/ecommerceapi",
              element: <EcommerceApi />,
            },
            {
              path: "/juno",
              element: <Juno />,
            },
          ],
        },
      ]),
    []
  );

  return (
    <>
      <Toaster position="top-right" expand={true} />
      <Suspense fallback={<AppLoader />}>
        <RouterProvider router={router} />
      </Suspense>
    </>
  );
}

export default App;
