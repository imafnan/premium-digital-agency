'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Lock, Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useAuth } from '../../../contexts/AuthContext';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';

const loginSchema = z.object({
  email: z.string().email({ message: 'Provide a valid administrator email' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function AdminLoginPage() {
  const router = useRouter();
  const { login, isAuthenticated, loading } = useAuth();
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.push('/admin/dashboard');
    }
  }, [isAuthenticated, loading, router]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    setIsLoggingIn(true);
    try {
      await login(values.email, values.password);
      toast.success('Successfully logged in! Opening Admin Dashboard...');
      router.push('/admin/dashboard');
    } catch (error: any) {
      toast.error(error.customMessage || 'Invalid email or password. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-zinc-400">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-t-transparent border-[#10b981]" />
          <span className="text-sm font-semibold tracking-wider animate-pulse">Initializing Portal Security...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] relative flex flex-col items-center justify-center p-6 bg-dot-grid overflow-hidden select-none">
      {/* Background blobs */}
      <div className="glow-blob w-[350px] h-[350px] bg-emerald-950/35 top-10 left-1/2 -translate-x-1/2" />

      {/* Back button */}
      <div className="absolute top-8 left-8">
        <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-[#10b981] text-sm font-semibold group transition-colors">
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Agency Site</span>
        </Link>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo and header */}
        <div className="text-center flex flex-col items-center gap-2 mb-10">
          <div className="h-12 w-12 rounded-xl bg-zinc-950 border border-zinc-850 flex items-center justify-center text-[#10b981] shadow-lg mb-2">
            <Lock className="h-5 w-5 animate-pulse" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white uppercase">Admin Portal</h1>
          <p className="text-zinc-500 text-xs sm:text-sm max-w-xs leading-relaxed mt-0.5">
            Log in with administrator credentials to manage sections, projects, and incoming client reviews.
          </p>
        </div>

        {/* Login glass card */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/10 p-8 glass-panel shadow-2xl">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 text-left">
            <Input
              label="Admin Email Address"
              placeholder="admin@agency.com"
              type="email"
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              label="Security Password"
              placeholder="••••••••"
              type="password"
              error={errors.password?.message}
              {...register('password')}
            />

            <Button
              type="submit"
              variant="primary"
              isLoading={isLoggingIn}
              className="w-full justify-center shadow-lg font-bold py-3 text-base mt-2"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Sign In to Dashboard
            </Button>
          </form>
        </div>

        {/* Hints */}
        <div className="text-center text-zinc-650 text-[10px] mt-6 select-none leading-relaxed">
          Authorized personnel only. Sessions are monitored and encrypted.<br />
          Default Credentials: <span className="text-zinc-500 font-semibold">admin@agency.com</span> / <span className="text-zinc-500 font-semibold">admin123</span>
        </div>
      </div>
    </div>
  );
}
