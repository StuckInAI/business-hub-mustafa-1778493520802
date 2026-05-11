import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AuthOAuthComplete() {
  const navigate = useNavigate();

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const error = searchParams.get('error');

    if (window.opener) {
      window.opener.postMessage({ type: 'summon-supabase-auth-popup-done', ok: !error }, '*');
      window.opener.focus();
      window.close();
    } else {
      navigate(error ? '/login' : '/dashboard');
    }
  }, [navigate]);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <p>Authentication complete. You may close this window.</p>
    </div>
  );
}