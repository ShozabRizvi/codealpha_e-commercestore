import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import api, { isShowcaseMode } from '../lib/api';
import { createShowcaseUser } from '../lib/showcase';
import { useStore } from '../store/useStore';

const safeRedirect = (value: string | null) =>
  value && value.startsWith('/') && !value.startsWith('//') ? value : '/';

const RegisterPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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
    if (password.length < 8) {
      setError('Use a password with at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('The passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      const { data } = await api.post('/users/register', {
        name: name.trim(),
        email: email.trim(),
        password,
      });
      setUserInfo(data);
      navigate(redirect, { replace: true });
    } catch (error: unknown) {
      const message = (error as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setError(message || 'We could not create your account. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-[68vh] bg-[#efeee8] px-5 py-16 flex items-center justify-center">
      <div className="w-full max-w-md bg-[#f8f7f3] border border-stone-200 shadow-sm p-8 sm:p-10">
        <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-6 text-stone-700">
          <UserPlus size={22} />
        </div>
        <p className="text-center text-xs uppercase tracking-[0.2em] text-stone-400 mb-3">Join the collection</p>
        <h1 className="font-serif text-4xl font-medium text-stone-900 text-center tracking-tight mb-3 sm:text-5xl">Create your account</h1>
        <p className="text-sm text-stone-500 text-center mb-8">A few details to get started.</p>

        {error && <p role="alert" className="bg-red-50 text-red-700 border border-red-100 p-3 text-sm mb-6">{error}</p>}

        {isShowcaseMode ? (
          <div className="space-y-5">
            <div className="border border-stone-200 bg-[#efeee8] p-4 text-sm leading-6 text-stone-600">
              Account creation is disabled in this public showcase. Continue with a temporary demo visitor session; no email or password is collected.
            </div>
            <button type="button" onClick={startShowcaseSession} className="btn-primary w-full">
              Continue as demo visitor
            </button>
          </div>
        ) : (
          <form onSubmit={submitHandler} autoComplete="off" className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-2">Full name</label>
              <input id="name" type="text" name="new-account-name" autoComplete="off" required minLength={2} value={name}
                onChange={(event) => setName(event.target.value)}
                className="w-full border border-stone-200 px-4 py-3 text-sm outline-none focus:border-stone-800"
                placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="register-email" className="block text-sm font-medium text-stone-700 mb-2">Email address</label>
              <input id="register-email" type="email" name="new-account-email" autoComplete="off" required value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full border border-stone-200 px-4 py-3 text-sm outline-none focus:border-stone-800"
                placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="register-password" className="block text-sm font-medium text-stone-700 mb-2">Password</label>
              <input id="register-password" type="password" name="new-account-password" autoComplete="new-password" required minLength={8} value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full border border-stone-200 px-4 py-3 text-sm outline-none focus:border-stone-800"
                placeholder="At least 8 characters" />
            </div>
            <div>
              <label htmlFor="confirm-password" className="block text-sm font-medium text-stone-700 mb-2">Confirm password</label>
              <input id="confirm-password" type="password" name="confirm-new-account-password" autoComplete="new-password" required value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="w-full border border-stone-200 px-4 py-3 text-sm outline-none focus:border-stone-800"
                placeholder="Enter the password again" />
            </div>
            <button type="submit" disabled={isSubmitting}
              className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed">
              {isSubmitting ? 'Creating account…' : 'Create account'}
            </button>
          </form>
  
          )}

        <p className="text-sm text-stone-500 text-center mt-7">
          {isShowcaseMode ? "This page is part of a read-only hosted showcase." : <>Already registered? <Link to={`/login?redirect=${encodeURIComponent(redirect)}`} className="text-stone-900 underline underline-offset-4">Sign in</Link></>}
        </p>
      </div>
    </section>
  );
};

export default RegisterPage;
