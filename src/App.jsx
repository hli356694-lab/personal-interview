import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Interests from './components/Interests/Interests';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Hero />
      <About />
      <Interests />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
