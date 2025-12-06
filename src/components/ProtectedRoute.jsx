import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';

const ProtectedRoute = ({ children }) => {
  const { user, session, loading: authLoading } = useAuth();
  const location = useLocation();
  const { toast } = useToast();
  const [isSessionValid, setIsSessionValid] = useState(true);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      if (!authLoading) {
        const { data: { session: currentSession } } = await supabase.auth.getSession();
        if (!currentSession) {
          setIsSessionValid(false);
          if (session) { // Only show toast if there was a session before
            toast({
              variant: "destructive",
              title: "Session Expired",
              description: "Your session has expired. Please log in again.",
            });
          }
        } else {
          setIsSessionValid(true);
        }
        setIsChecking(false);
      }
    };

    checkSession();
  }, [location, authLoading, session, toast]);

  if (authLoading || isChecking) {
    return (
        <div className="flex items-center justify-center h-screen">
            <p>Loading...</p>
        </div>
    );
  }

  if (!user || !session || !isSessionValid) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;