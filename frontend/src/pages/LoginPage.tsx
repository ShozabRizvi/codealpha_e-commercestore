import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import api, { isShowcaseMode } from '../lib/api';
import { createShowcaseUser } from '../lib/showcase';
import { useStore } from '../store/useStore';

const safeRedirect = (value: string | null) =>
  value && value.startsWith('/') && !value.startsWith('//') ? value : '/';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const setUserInfo = useStore((state) => state.setUserInfo);
  const userInfo = useStore((state) => state.userInfo);
  const redirect = safeRedirect(new URLSearchParams(location.search).get('redirect'));

  useEffect(() => {
    if (userInfo) navigate(redirect, { replace: true });
  }, [navigate, userInfo, redirect]);

  const startShowcaseSession = () => {
    setUserInfo(createShowcaseUser());
    navigate(redirect, { replace: true });
  };

  const submitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      const { data } = await api.post('/users/login', { email: email.trim(), password });
      setUserInfo(data);
      navigate(redirect, { replace: true });
    } catch (error: unknown) {
      const message = (error as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setError(message || 'We could not sign you in. Check your details and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-[68vh] bg-[#efeee8] px-5 py-16 flex items-center justify-center">
      <div className="w-full max-w-md bg-[#f8f7f3] border border-stone-200 shadow-sm p-8 sm:p-10">
        <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-6 text-stone-700">
          <LogIn size={22} />
        </div>
        <p className="text-center text-xs uppercase tracking-[0.2em] text-stone-400 mb-3">Welcome back</p>
        <h1 className="font-serif text-4xl font-medium text-stone-900 text-center tracking-tight mb-3 sm:text-5xl">Sign in to Koda</h1>
        <p className="text-sm text-stone-500 text-center mb-8">Access your account and continue shopping.</p>

        {error && <p role="alert" className="bg-red-50 text-red-700 border border-red-100 p-3 text-sm mb-6">{error}</p>}

        {isShowcaseMode ? (
          <div className="space-y-5">
            <div className="border border-stone-200 bg-[#efeee8] p-4 text-sm leading-6 text-stone-600">
              This is the public GitHub Pages showcase. Sign-in is simulated locally in this browser; no real password or account details are needed.
            </div>
            <button type="button" onClick={startShowcaseSession} className="btn-primary w-full">
              Continue as demo visitor
            </button>
          </div>
        ) : (
          <form onSubmit={submitHandler} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">Email address</label>
              <input id="email" type="email" autoComplete="email" required value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full border border-stone-200 px-4 py-3 text-sm outline-none focus:border-stone-800"
                placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-stone-700 mb-2">Password</label>
              <input id="password" type="password" autoComplete="current-password" required value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full border border-stone-200 px-4 py-3 text-sm outline-none focus:border-stone-800"
                placeholder="Enter your password" />
            </div>
            <button type="submit" disabled={isSubmitting}
              className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed">
              {isSubmitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
  
          )}

        <p className="text-sm text-stone-500 text-center mt-7">
          {isShowcaseMode ? "Hosted showcase mode does not create real accounts." : <>New to Koda? <Link to={`/register?redirect=${encodeURIComponent(redirect)}`} className="text-stone-900 underline underline-offset-4">Create an account</Link></>}
        </p>
      </div>
    </section>
  );
};

export default LoginPage;
