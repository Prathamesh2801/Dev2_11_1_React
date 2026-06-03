import React from "react";
import Hero from "./components/Hero";
import Header from "./components/Header";
import Logo from "./assets/logo.jpg";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Stats from "./components/Stats";
import Blogs from "./components/Blogs";
import Footer from "./components/Footer";
import Newsletter from "./components/Newsletter";
import {
  aboutData,
  blogsData,
  galleryData,
  headerData,
  homeData,
} from "./data/dummy";
export default function App() {
  return (
    <>
      <Header data={headerData} />
      <Hero data={homeData} />
      <Stats />
      <About data={aboutData} />
      <Blogs data={blogsData} />
      <Gallery data={galleryData} />
      <Newsletter />
      <Footer />
    </>
  );
}
