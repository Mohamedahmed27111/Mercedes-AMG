import './main.scss';
import './media.scss';

import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import History from './components/History';
import Drivers from './components/Drivers';
import Car from './components/Car';
import Results from './components/Results';
import Partners from './components/Partners';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import { useReveal } from './hooks';

const App = () => {
  useReveal();

  return (
    <div className="app">
      <div className="progress-bar" aria-hidden="true" />
      <Header />

      <main id="top">
        <Hero />
        <Marquee />
        <About />
        <History />
        <Drivers />
        <Car />
        <Results />
        <Partners />
        <Newsletter />
      </main>

      <Footer />
    </div>
  );
};

export default App;
