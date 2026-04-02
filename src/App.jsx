import HeroSection from "./components/HeroSection";
import ContactSection from "./components/ContactSection";
import Ctasection from "./components/Ctasection";
import FeatureSection from "./components/FeatureSection";
import FooterSection from "./components/FooterSection";
import NavBar from "./components/NavBar";

export default function App() {
    return (
        <>
            <NavBar />
            <HeroSection />
            <ContactSection />
            <Ctasection />
            <FeatureSection />
            <FooterSection />
        </>
    );
}
