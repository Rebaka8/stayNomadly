
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Home from '@/pages/Home';
import HostPortal from '@/pages/HostPortal';
import Auth from '@/pages/Auth';
import PropertyDetails from '@/pages/PropertyDetails';
import AdminDashboard from '@/pages/AdminDashboard';
import GuideDashboard from '@/pages/GuideDashboard';
import Trips from '@/pages/Trips';
import Wishlists from '@/pages/Wishlists';
import Messages from '@/pages/Messages';
import Notifications from '@/pages/Notifications';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans bg-sand overflow-x-hidden selection:bg-sunset/30 selection:text-sunset-dark">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/host" element={<HostPortal />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/room/:id" element={<PropertyDetails />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/guide" element={<GuideDashboard />} />
            <Route path="/trips" element={<Trips />} />
            <Route path="/wishlists" element={<Wishlists />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/notifications" element={<Notifications />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
export default App;
