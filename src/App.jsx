import './App.css'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Academics from './pages/Academics'
import Contact from './pages/Contact'
import MandatoryDisclosure from './pages/MandatoryDisclosure'
import PrivacyPolicy from './pages/PrivacyPolicy'
import AdmissionPolicy from './pages/AdmissionPolicy'
import RefundCancellation from './pages/RefundCancellation'
import TermsConditions from './pages/TermsConditions'
import NotFound from './pages/NotFound'
import Admission from './pages/Admission'
import AdmissionPage from './pages/AdmissionPage'
import CampusLife from './pages/CampusLife'
import PrincipalMessage from './pages/PrincipalMessage'
import DirectorMessage from './pages/DirectorMessage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/principal-message" element={<PrincipalMessage />} />
        <Route path="/director-message" element={<DirectorMessage />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/mandatory-disclosure" element={<MandatoryDisclosure />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/admission-policy" element={<AdmissionPolicy />} />
        <Route path="/refund-cancellation" element={<RefundCancellation />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/admissions" element={<AdmissionPage/>}/>
        <Route path="/campus" element={<CampusLife/>}/>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
