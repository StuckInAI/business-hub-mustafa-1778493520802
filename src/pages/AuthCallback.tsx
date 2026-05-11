import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function AuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const code = searchParams.get('code');
    const error = searchParams.get('error');
    const errorDescription = searchParams.get('error_description');

    if (error) {
      navigate('/auth/oauth-complete?error=' + error + '&error_description=' + (errorDescription || ''));
      return;
    }

    if (code) {
      supabase.auth.exchangeCodeForSession(code).then(() => {
        navigate('/auth/oauth-complete');
      });
    } else {
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <p>Completing sign in...</p>
    </div>
  );
}
