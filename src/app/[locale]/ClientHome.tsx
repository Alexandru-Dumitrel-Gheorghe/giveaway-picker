"use client";

import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import Features from "@/components/Features/Features";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
import Footer from "@/components/Footer/Footer";
import { useState } from "react";
import Picker from "@/components/Picker/Picker";

export default function ClientHome({
  dict,
  locale,
}: {
  dict: any;
  locale: "ro" | "en" | "de";
}) {
  const [names, setNames] = useState<string>("");

  // dacă Hero-ul tău actual are onStart în props, păstrează-l;
  // dacă nu, folosește-l doar ca secțiune de marketing.
  const startDraw = () => {}; // opțional, doar dacă Hero îl cere

  return (
    <>
      <Header dict={dict} locale={locale} />

      {/* Hero pentru prezentare (sau cu onStart dacă versiunea ta îl folosește) */}
      <Hero />

      {/* Picker pentru input funcțional separat */}
      <Picker dict={dict} names={names} setNames={setNames} locale={locale} />

      <Features dict={dict} />
      <HowItWorks dict={dict} />
      <Footer dict={dict} />
    </>
  );
}
