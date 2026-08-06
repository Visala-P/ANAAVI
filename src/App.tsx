import { Route, Routes } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Home } from "@/pages/Home";
import { About } from "@/pages/About";
import { Download } from "@/pages/Download";
import { Research } from "@/pages/Research";
import { ResearchPeople } from "@/pages/people";
import { ResearchGallery } from "@/pages/gallery";
import { Contact } from "@/pages/Contact";
import { Privacy } from "@/pages/Privacy";
import { Terms } from "@/pages/Terms";
import { NotFound } from "@/pages/NotFound";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="download" element={<Download />} />
        <Route path="research" element={<Research />} />
        <Route path="research/people" element={<ResearchPeople />} />
        <Route path="research/gallery" element={<ResearchGallery />} />
        <Route path="contact" element={<Contact />} />
        <Route path="connect" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
