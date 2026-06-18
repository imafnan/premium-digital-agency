'use client';

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Save, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { SettingsData } from '../../types';
import { getPublicSettings, updateAdminSettings } from '../../services/api';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';

const settingsSchema = z.object({
  siteName: z.string().min(2, { message: 'Site Name must be at least 2 characters' }),
  logoText: z.string().min(2, { message: 'Logo Text must be at least 2 characters' }),
  aboutText: z.string().min(10, { message: 'About Text must be at least 10 characters' }),
  copyright: z.string().min(5, { message: 'Copyright line is required' }),
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

export const SettingsManager = () => {
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
  });

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const data = await getPublicSettings();
      
      setValue('siteName', data.siteName);
      setValue('logoText', data.logoText);
      setValue('aboutText', data.aboutText);
      setValue('copyright', data.copyright);
    } catch (error) {
      console.error('Failed to load settings:', error);
      toast.error('Failed to retrieve settings configurations.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const onSubmit = async (values: SettingsFormValues) => {
    setIsSaving(true);
    try {
      await updateAdminSettings(values);
      toast.success('Site configurations saved successfully! Changes are live.');
    } catch (error: any) {
      toast.error(error.customMessage || 'Failed to update settings configurations.');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col gap-6 select-none animate-pulse">
        <div className="h-10 w-1/4 bg-zinc-800 rounded" />
        <div className="h-[250px] bg-zinc-900/50 rounded-xl border border-zinc-800" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 text-left select-none max-w-4xl">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">Global System Settings</h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">Control agency names, logo texts, copyright declarations, and general landing descriptors.</p>
        </div>
        <Button variant="outline" size="sm" onClick={fetchSettings} leftIcon={<RefreshCw className="h-3.5 w-3.5" />}>
          Reset
        </Button>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/10 p-6 sm:p-8 glass-panel">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Site Meta Title"
              placeholder="Apex Creative"
              error={errors.siteName?.message}
              {...register('siteName')}
            />
            <Input
              label="Branding Logo Text"
              placeholder="APEX"
              error={errors.logoText?.message}
              {...register('logoText')}
            />
          </div>

          <Input
            label="Footer Copyright Text"
            placeholder="© 2026 APEX Creative Agency. All rights reserved."
            error={errors.copyright?.message}
            {...register('copyright')}
          />

          <Textarea
            label="Footer Biography / About Snippet"
            placeholder="Summarize the core focus of your agency to be displayed in footer sections..."
            rows={4}
            error={errors.aboutText?.message}
            {...register('aboutText')}
          />

          <div className="border-t border-zinc-800/80 pt-6 mt-2 flex justify-end">
            <Button
              type="submit"
              variant="primary"
              isLoading={isSaving}
              leftIcon={<Save className="h-4 w-4" />}
              className="px-6 font-bold shadow-lg"
            >
              Save Configurations
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
