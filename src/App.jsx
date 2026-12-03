import React, { Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import ScrollToTop from "./components/ScrollToTop";
import Layout from "@/components/Layout";

// Code splitting: lazy-load all pages
const Inicio = React.lazy(() => import("@/pages/Inicio"));
const Explora = React.lazy(() => import("@/pages/Explora"));
const Atomo3D = React.lazy(() => import("@/pages/Atomo3D"));
const Constructor = React.lazy(() => import("@/pages/Constructor"));
const Moleculas = React.lazy(() => import("@/pages/Moleculas"));
const Laboratorio = React.lazy(() => import("@/pages/Laboratorio"));
const Herramientas = React.lazy(() => import("@/pages/Herramientas"));
const Aprendizaje = React.lazy(() => import("@/pages/Aprendizaje"));
const Retos = React.lazy(() => import("@/pages/Retos"));
const Fabrica = React.lazy(() => import("@/pages/Fabrica"));
const Guia = React.lazy(() => import("@/pages/Guia"));
const NotFound = React.lazy(() => import("@/lib/PageNotFound"));

function LoadingSpinner() {
  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -30 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        <Routes location={location}>
          <Route element={<Layout />}>
            <Route path="/" element={<Inicio />} />
            <Route path="/explora" element={<Explora />} />
            <Route path="/atomo-3d" element={<Atomo3D />} />
            <Route path="/constructor" element={<Constructor />} />
            <Route path="/moleculas" element={<Moleculas />} />
            <Route path="/laboratorio" element={<Laboratorio />} />
            <Route path="/herramientas" element={<Herramientas />} />
            <Route path="/aprendizaje" element={<Aprendizaje />} />
            <Route path="/retos" element={<Retos />} />
            <Route path="/fabrica" element={<Fabrica />} />
            <Route path="/guia" element={<Guia />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Suspense fallback={<LoadingSpinner />}>
        <AnimatedRoutes />
      </Suspense>
      <Toaster />
    </Router>
  );
}

export default App;
