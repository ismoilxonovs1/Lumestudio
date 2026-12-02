import { useEffect, useState } from "react";
import BookingForm from "./components/BookingForm";
import DoneModal from "./components/DoneModal";
import Footer from "./components/Footer";
import GallerySection from "./components/GallerySection";
import Hero from "./components/Hero";
import InfoSection from "./components/InfoSection";
import MastersSection from "./components/MastersSection";
import Navbar from "./components/Navbar";
import ReviewsSection from "./components/ReviewsSection";
import ServicesSection from "./components/ServicesSection";
import TeamSection from "./components/TeamSection";
import { TX } from "./data/i18n";
import { useLang } from "./hooks/useLang";
import { useReveal } from "./hooks/useReveal";
import { initTelegram } from "./services/telegram";

const INITIAL_BOOKING = { c: 0, s: null, m: 0, d: null, t: null };

export default function App() {
  const { lang, setLang, k } = useLang();
  const scrolled = useReveal();
  const [st, setSt] = useState(INITIAL_BOOKING);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [doneText, setDoneText] = useState("");

  useEffect(() => {
    initTelegram();
  }, []);

  const t = TX[lang];

  const scrollToBook = () => {
    document.getElementById("book")?.scrollIntoView();
  };

  const handleSelectService = (serviceIndex, categoryIndex) => {
    setSt((prev) => ({ ...prev, s: serviceIndex, c: categoryIndex }));
    scrollToBook();
  };

  const handleSelectMaster = (masterIndex) => {
    setSt((prev) => ({ ...prev, m: masterIndex }));
    scrollToBook();
  };

  const handleCloseDone = () => {
    setDoneText("");
    setSt(INITIAL_BOOKING);
    setName("");
    setPhone("");
    window.scrollTo(0, 0);
  };

  return (
    <>
      <Navbar lang={lang} setLang={setLang} scrolled={scrolled} />
      <main>
        <Hero t={t} onBookClick={scrollToBook} />
        <TeamSection t={t} />
        <ServicesSection t={t} k={k} onSelectService={handleSelectService} />
        <MastersSection t={t} k={k} onSelectMaster={handleSelectMaster} />
        <GallerySection t={t} />
        <ReviewsSection t={t} k={k} />
        <BookingForm
          t={t}
          lang={lang}
          k={k}
          st={st}
          setSt={setSt}
          name={name}
          setName={setName}
          phone={phone}
          setPhone={setPhone}
          onDone={setDoneText}
        />
        <InfoSection t={t} onBookClick={scrollToBook} />
        <Footer t={t} />
      </main>
      <DoneModal t={t} text={doneText} onClose={handleCloseDone} />
    </>
  );
}
