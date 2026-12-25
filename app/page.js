import generateStylesheetObject from '@/common/generateStylesheetsObject';
import Lines from '@/components/common/Lines';
import ProgressScroll from '@/components/common/ProgressScroll';
import Cursor from '@/components/common/cusor';
import LoadingScreen from '@/components/common/loader';
import Header from '@/components/home-personal/Header';
import Navbar from '@/components/landing/Navbar';
import Script from 'next/script';
import About from '@/components/home-personal/About';
import Portfolio from '@/components/home-personal/Portfolio';
import Services from '@/components/home-personal/Services';
import Skills from '@/components/home-personal/Skills';
import Experience from '@/components/home-personal/Experience';
import Marq from '@/components/home-personal/Marq';
import Contact from '@/components/page-contact/Contact';
import Footer from '@/components/common/Footer';

export const metadata = {
  title: 'Muhammad Sarim | Senior Software Engineer — Backend, Integrations & AI',
  description:
    'Senior Software Engineer in Riyadh with 6+ years building backend systems, event-driven integrations and AI/LLM applications using Node.js, NestJS, Django, Kafka, AWS and LangGraph.',
  icons: {
    icon: '/assets/imgs/favicon.ico',
    shortcut: '/assets/imgs/favicon.ico',
    other: generateStylesheetObject([
      '/assets/css/plugins.css',
      '/landing-preview/css/preview-style.css',
      '/assets/css/style.css',
      'https://fonts.googleapis.com/css?family=Poppins:100,200,300,400,500,600,700,800,900&display=swap',
      'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200;300;400;500;600;700&display=swap',
    ]),
  },
};

export default function Home() {
  return (
    <body>
      <LoadingScreen />
      <Cursor />
      <ProgressScroll />
      <Lines />
      <Navbar />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <Header/>
            <About/>
            <Marq/>
            <Services/>
            <Skills/>
            <Experience/>
            <Portfolio/>
            <Contact/>
            <Footer/>
          </main>
        </div>
      </div>
      <Script
        src="/assets/js/ScrollTrigger.min.js"
        strategy="beforeInteractive"
      />
      <Script
        src="/assets/js/ScrollSmoother.min.js"
        strategy="beforeInteractive"
      />
      <Script strategy="beforeInteractive" src="/assets/js/plugins.js"></Script>
      <Script
        strategy="beforeInteractive"
        src="/assets/js/TweenMax.min.js"
      ></Script>
      <Script
        strategy="beforeInteractive"
        src="/assets/js/charming.min.js"
      ></Script>
      <Script
        strategy="beforeInteractive"
        src="/assets/js/countdown.js"
      ></Script>
      <Script
        strategy="beforeInteractive"
        src="/assets/js/gsap.min.js"
      ></Script>
      <Script
        strategy="beforeInteractive"
        src="/assets/js/splitting.min.js"
      ></Script>
      <Script
        strategy="beforeInteractive"
        src="/assets/js/isotope.pkgd.min.js"
      ></Script>
      <Script
        strategy="beforeInteractive"
        src="/assets/js/imgReveal/imagesloaded.pkgd.min.js"
      ></Script>
      {/* {/* <Script src="/assets/js/smoother-script.js" strategy="lazyOnload" /> */}{' '}
      <Script src="/assets/js/scripts.js"></Script>
    </body>
  );
}
