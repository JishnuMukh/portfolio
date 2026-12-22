import { Hero } from "@/components/home/Hero";
import { Coursework } from "@/components/home/Coursework";
import { Signal } from "@/components/home/Signal";
import { About } from "@/components/home/About";
import { Work } from "@/components/home/Work";
import { Record } from "@/components/home/Record";
import { Toolkit } from "@/components/home/Toolkit";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Coursework />
      <Signal />
      <About />
      <Record />
      <Toolkit />
      <Contact />
    </>
  );
}
