import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { BookingProvider, useBooking } from './context/BookingContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroBanner from './components/HeroBanner';
import MatchList from './components/MatchList';
import MatchDetails from './components/MatchDetails';
import StadiumSeatSelection from './components/StadiumSeatSelection';
import AddonsSelection from './components/AddonsSelection';
import CheckoutPayment from './components/CheckoutPayment';
import TicketPassModal from './components/TicketPassModal';
import SignInPage from './pages/SignInPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import MyBookingsPage from './pages/MyBookingsPage';
import StadiumsExplorePage from './pages/StadiumsExplorePage';

function MainContent() {
  const { activeTab } = useBooking();

  return (
    <main className="min-h-screen">
      {activeTab === 'matches' && (
        <>
          <HeroBanner />
          <MatchList />
        </>
      )}

      {activeTab === 'match-details' && <MatchDetails />}
      {activeTab === 'seat-selection' && <StadiumSeatSelection />}
      {activeTab === 'addons' && <AddonsSelection />}
      {activeTab === 'checkout' && <CheckoutPayment />}
      {activeTab === 'confirmation' && <TicketPassModal />}
      {activeTab === 'my-bookings' && <MyBookingsPage />}
      {activeTab === 'stadiums' && <StadiumsExplorePage />}
      {activeTab === 'signin' && <SignInPage />}
      {activeTab === 'register' && <RegisterPage />}
      {activeTab === 'forgot-password' && <ForgotPasswordPage />}
    </main>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BookingProvider>
        <div className="bg-slate-950 text-slate-100 min-h-screen flex flex-col justify-between selection:bg-amber-500 selection:text-black">
          <Navbar />
          <MainContent />
          <Footer />
        </div>
      </BookingProvider>
    </AuthProvider>
  );
}
