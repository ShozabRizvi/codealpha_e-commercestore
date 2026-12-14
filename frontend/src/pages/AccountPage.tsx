import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, UserRound } from 'lucide-react';
import { useStore } from '../store/useStore';

const AccountPage: React.FC = () => {
  const userInfo = useStore((state) => state.userInfo);
  const setUserInfo = useStore((state) => state.setUserInfo);
  const navigate = useNavigate();

  if (!userInfo) {
    return (
      <section className="min-h-[55vh] flex flex-col items-center justify-center px-5 text-center">
        <UserRound className="w-10 h-10 text-slate-300 mb-5" />
        <h1 className="font-serif text-3xl font-medium text-stone-900 mb-3">Your account</h1>
        <p className="text-stone-500 mb-7">Sign in to view your account details.</p>
        <Link to="/login" className="btn-primary">Sign in</Link>
      </section>
    );
  }

  const signOut = () => {
    setUserInfo(null);
    navigate('/', { replace: true });
  };

  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-6 py-16 lg:py-24">
      <p className="text-xs uppercase tracking-[0.2em] text-stone-400 mb-3">Your profile</p>
      <h1 className="text-3xl font-semibold text-stone-900 mb-10">Account details</h1>
      <div className="border border-stone-200 p-7 sm:p-9">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center text-stone-700">
            <UserRound size={22} />
          </div>
          <div>
            <h2 className="font-semibold text-stone-900">{userInfo.name}</h2>
            <p className="text-sm text-stone-500">{userInfo.email}</p>
          </div>
        </div>
        <div className="border-t border-stone-200 pt-6 flex flex-col sm:flex-row gap-3">
          <Link to="/shop" className="btn-primary text-center">Continue shopping</Link>
          <button type="button" onClick={signOut} className="btn-secondary inline-flex items-center justify-center gap-2">
            <LogOut size={15} /> Sign out
          </button>
        </div>
      </div>
    </section>
  );
};

export default AccountPage;
