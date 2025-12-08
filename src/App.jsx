import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Routes, Route, useLocation, Navigate, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/toaster';
import { toast } from '@/components/ui/use-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Dashboard from '@/components/Dashboard';
import Interventions from '@/components/Interventions';
import Assessments from '@/components/Assessments';
import Progress from '@/components/Progress';
import Community from '@/components/Community';
import UserGuide from '@/components/UserGuide';
import PrivacyPolicy from '@/components/PrivacyPolicy';
import InterventionDetail from '@/components/InterventionDetail';
import AssessmentDetail from '@/components/AssessmentDetail';
import WorkplaceStressIntro from '@/components/assessments/WorkplaceStressIntro';
import WorkplaceStressQuestions from '@/components/assessments/WorkplaceStressQuestions';
import WorkplaceStressScoring from '@/components/assessments/WorkplaceStressScoring';
import JobSatisfactionIntro from '@/components/assessments/JobSatisfactionIntro';
import JobSatisfactionQuestions from '@/components/assessments/JobSatisfactionQuestions';
import JobSatisfactionScoring from '@/components/assessments/JobSatisfactionScoring';
import Reports from '@/components/Reports';
import WelcomeModal from '@/components/WelcomeModal';
// REMOVE auth for now
// import { useAuth } from '@/contexts/SupabaseAuthContext';
// import ProtectedRoute from '@/components/ProtectedRoute';
// import Login from '@/pages/Login';
// import SignUp from '@/pages/SignUp';

const AppLayout = () => {
  return (
    <>
      <Header />
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 w-full">
        <Outlet />
      </main>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-40"
      >
        <Button
          size="icon"
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 shadow-2xl pulse-glow"
          onClick={() =>
            toast({
              title: "🚧 Feature Coming Soon!",
              description:
                "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
              duration: 3000,
            })
          }
        >
          <Zap className="w-6 h-6" />
        </Button>
      </motion.div>
      <Footer />
    </>
  );
};

function App() {
  const location = useLocation();
  const [completedInterventions, setCompletedInterventions] = useState(0);
  const [stressAnswers, setStressAnswers] = useState(null);
  const [satisfactionAnswers, setSatisfactionAnswers] = useState(null);
  const [scores, setScores] = useState({ stress: null, satisfaction: null });
  const [moodLog, setMoodLog] = useState([]);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);

  // FAKE session so WelcomeModal and data loading still work
  const session = true;
  const loading = false;

  useEffect(() => {
    if (session) {
      const isDisabled = localStorage.getItem('welcomeModalDisabled') === 'true';
      if (isDisabled) {
        setShowWelcomeModal(false);
      } else {
        const lastShownString = localStorage.getItem('welcomeModalLastShown');
        const lastShown = lastShownString ? new Date(parseInt(lastShownString, 10)) : null;
        const now = new Date();
        const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000;

        if (!lastShown || now.getTime() - lastShown.getTime() > sevenDaysInMs) {
          setShowWelcomeModal(true);
          localStorage.setItem('welcomeModalLastShown', now.getTime().toString());
        }
      }

      const storedScores = JSON.parse(localStorage.getItem('wellbeingScores'));
      if (storedScores) {
        setScores(storedScores);
      }
      const storedMoodLog = JSON.parse(localStorage.getItem('moodLog') || '[]');
      setMoodLog(storedMoodLog);
      setCompletedInterventions(12);
    }
  }, [session]);

  const handleStressAssessmentComplete = (answers) => {
    setStressAnswers(answers);
  };

  const handleSatisfactionAssessmentComplete = (answers) => {
    setSatisfactionAnswers(answers);
  };

  const handleScoreUpdate = (type, score) => {
    const updatedScores = { ...scores, [type]: score };
    setScores(updatedScores);
    localStorage.setItem('wellbeingScores', JSON.stringify(updatedScores));
  };

  const handleMoodLogUpdate = (newLog) => {
    setMoodLog(newLog);
    localStorage.setItem('moodLog', JSON.stringify(newLog));
  };

  const handleFeatureClick = () => {
    toast({
      title: "🚧 Feature Coming Soon!",
      description:
        "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
      duration: 3000,
    });
  };

  const handleDisableWelcomeModal = () => {
    localStorage.setItem('welcomeModalDisabled', 'true');
    setShowWelcomeModal(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Loading application...</p>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Workplace Wellness Buddy</title>
        <meta
          name="description"
          content="Personalized positive psychology interventions for workplace well-being. Reduce stress, increase satisfaction, and build resilience with evidence-based tools."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="flex-grow flex flex-col"
          >
            <Routes location={location}>
              {/* NO login/signup routes for now */}

              {/* All main app routes now unprotected */}
              <Route element={<AppLayout />}>
                <Route
                  path="/"
                  element={
                    <Dashboard
                      scores={scores}
                      handleFeatureClick={handleFeatureClick}
                      onMoodLogUpdate={handleMoodLogUpdate}
                    />
                  }
                />
                <Route path="/interventions" element={<Interventions />} />
                <Route path="/interventions/:category" element={<InterventionDetail />} />
                <Route path="/assessments" element={<Assessments />} />
                <Route path="/assessments/stress/intro" element={<WorkplaceStressIntro />} />
                <Route
                  path="/assessments/stress/questions"
                  element={<WorkplaceStressQuestions onComplete={handleStressAssessmentComplete} />}
                />
                <Route
                  path="/assessments/stress/scoring"
                  element={
                    <WorkplaceStressScoring
                      answers={stressAnswers}
                      onScoreCalculated={(score) => handleScoreUpdate('stress', score)}
                    />
                  }
                />
                <Route path="/assessments/satisfaction/intro" element={<JobSatisfactionIntro />} />
                <Route
                  path="/assessments/satisfaction/questions"
                  element={<JobSatisfactionQuestions onComplete={handleSatisfactionAssessmentComplete} />}
                />
                <Route
                  path="/assessments/satisfaction/scoring"
                  element={
                    <JobSatisfactionScoring
                      answers={satisfactionAnswers}
                      onScoreCalculated={(score) => handleScoreUpdate('satisfaction', score)}
                    />
                  }
                />
                <Route path="/assessments/:assessmentId" element={<AssessmentDetail />} />
                <Route
                  path="/progress"
                  element={<Progress completedInterventions={completedInterventions} moodLog={moodLog} />}
                />
                <Route path="/community" element={<Community />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/guide" element={<UserGuide />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Route>
            </Routes>
          </motion.div>
        </AnimatePresence>
        <Toaster />
        {session && (
          <WelcomeModal
            open={showWelcomeModal}
            onOpenChange={setShowWelcomeModal}
            onDisable={handleDisableWelcomeModal}
          />
        )}
      </div>
    </>
  );
}

export default App;
