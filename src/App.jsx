import { BrowserRouter } from "react-router-dom";

import { About, Partners, Contact, Experience, Hero, Navbar, Tech, Works, Packages, Footer } from "./components";

const App = () => {
  return (
    <BrowserRouter>
      <div className='relative z-0 bg-gradient-to-b from-bg-primary to-bg-secondary min-h-screen overflow-x-clip'>
        <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center relative overflow-hidden'>
          <Navbar />
          <Hero />
        </div>
        <About />
        <Partners />
        <Experience />
        <Tech />
        <Works />
        <Packages />
        <div className='relative z-0'>
          <Contact />
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
