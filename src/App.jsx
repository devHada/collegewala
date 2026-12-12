import React, { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import LoginGate from "./components/LoginGate.jsx";
import StreamForm from "./components/StreamForm.jsx";
import Profile from "./pages/Profile.jsx";
import CompareBar from "./components/CompareBar.jsx";
import ApplyModal from "./components/ApplyModal.jsx";
import AiPopup from "./components/AiPopup.jsx";
import { Cursor, Progress, Preloader } from "./components/Fx.jsx";

import Home from "./pages/Home.jsx";
import Colleges from "./pages/Colleges.jsx";
import Detail from "./pages/Detail.jsx";
import Compare from "./pages/Compare.jsx";
import Exams from "./pages/Exams.jsx";
import Abroad from "./pages/Abroad.jsx";
import Counselling from "./pages/Counselling.jsx";
import Gallery from "./pages/Gallery.jsx";
import OnlineUniversities from "./pages/OnlineUniversities.jsx";
import AskAI from "./pages/AskAI.jsx";
import Login from "./pages/Login.jsx";
import Admin from "./pages/Admin.jsx";
import UniversityPortal from "./pages/UniversityPortal.jsx";
import About from "./pages/About.jsx";
import Terms from "./pages/Terms.jsx";
import Privacy from "./pages/Privacy.jsx";
import Cookies from "./pages/Cookies.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";

export default function App() {
  const l = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [l.pathname, l.search]);

  return (
    <>
      <Preloader />
      <Cursor />
      <Progress />
      <LoginGate />
      <StreamForm />
      <Header />
      <motion.div
        key={l.pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <Routes location={l}>
          <Route path="/" element={<Home />} />
          <Route path="/colleges" element={<Colleges />} />
          <Route path="/college/:id" element={<Detail />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/exams" element={<Exams />} />
          <Route
            path="/study-abroad"
            element={<ComingSoon title="Study abroad" />}
          />
          <Route path="/counselling" element={<Counselling />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/online-universities" element={<OnlineUniversities />} />
          <Route path="/ask-ai" element={<AskAI />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/university" element={<UniversityPortal />} />
        </Routes>
      </motion.div>
      <Footer />
      <CompareBar />
      <ApplyModal />
      <AiPopup />
    </>
  );
}
