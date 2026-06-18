'use client';

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Save, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { ContactInfoData } from '../../types';
import { getPublicContactInfo, updateAdminContactInfo } from '../../services/api';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

const contactInfoSchema = z.object({
  email: z.string().email({ message: 'Provide a valid email address' }),
  phone: z.string().min(5, { message: 'Phone number is required' }),
  whatsapp: z.string().min(5, { message: 'WhatsApp number is required' }),
  address: z.string().min(5, { message: 'Office address details are required' }),
  facebookLink: z.string().url({ message: 'Must be a valid Facebook URL' }).or(z.string().length(0)),
  linkedinLink: z.string().url({ message: 'Must be a valid LinkedIn URL' }).or(z.string().length(0)),
  instagramLink: z.string().url({ message: 'Must be a valid Instagram URL' }).or(z.string().length(0)),
});

type ContactInfoFormValues = z.infer<typeof contactInfoSchema>;

export const ContactInfoManager = () => {
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ContactInfoFormValues>({
    resolver: zodResolver(contactInfoSchema),
  });

  const fetchContactInfo = async () => {
    try {
      setLoading(true);
      const data = await getPublicContactInfo();
      
      setValue('email', data.email);
      setValue('phone', data.phone);
      setValue('whatsapp', data.whatsapp);
      setValue('address', data.address);
      setValue('facebookLink', data.facebookLink || '');
      setValue('linkedinLink', data.linkedinLink || '');
      setValue('instagramLink', data.instagramLink || '');
    } catch (error) {
      console.error('Failed to load contact info:', error);
      toast.error('Failed to retrieve contact information.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContactInfo();
  }, []);

  const onSubmit = async (values: ContactInfoFormValues) => {
    setIsSaving(true);
    try {
      await updateAdminContactInfo(values);
      toast.success('Contact information updated successfully!');
    } catch (error: any) {
      toast.error(error.customMessage || 'Failed to update contact info.');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col gap-6 select-none animate-pulse">
        <div className="h-10 w-1/4 bg-zinc-800 rounded" />
        <div className="h-[300px] bg-zinc-900/50 rounded-xl border border-zinc-800" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 text-left select-none max-w-4xl">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">Contact Details Management</h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">Edit corporate email accounts, telephone lines, WhatsApp chats, and address parameters.</p>
        </div>
        <Button variant="outline" size="sm" onClick={fetchContactInfo} leftIcon={<RefreshCw className="h-3.5 w-3.5" />}>
          Reset
        </Button>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/10 p-6 sm:p-8 glass-panel">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Core Info */}
            <div className="flex flex-col gap-5">
              <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wider border-b border-zinc-800 pb-2">
                Business Details
              </h3>
              <Input
                label="Primary Business Email"
                placeholder="hello@agency.com"
                error={errors.email?.message}
                {...register('email')}
              />
              <Input
                label="Corporate Phone"
                placeholder="+1 234 567 890"
                error={errors.phone?.message}
                {...register('phone')}
              />
              <Input
                label="WhatsApp Number"
                placeholder="+1234567890"
                error={errors.whatsapp?.message}
                {...register('whatsapp')}
              />
              <Input
                label="Office Studio Address"
                placeholder="123 Creative Studio, Design District, NY"
                error={errors.address?.message}
                {...register('address')}
              />
            </div>

            {/* Social Links */}
            <div className="flex flex-col gap-5">
              <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wider border-b border-zinc-800 pb-2">
                Social Profile Handles
              </h3>
              <Input
                label="Facebook Link URL"
                placeholder="https://facebook.com/apexagency"
                error={errors.facebookLink?.message}
                {...register('facebookLink')}
              />
              <Input
                label="LinkedIn Link URL"
                placeholder="https://linkedin.com/company/apexagency"
                error={errors.linkedinLink?.message}
                {...register('linkedinLink')}
              />
              <Input
                label="Instagram Link URL"
                placeholder="https://instagram.com/apexagency"
                error={errors.instagramLink?.message}
                {...register('instagramLink')}
              />
            </div>
          </div>

          <div className="border-t border-zinc-800/80 pt-6 mt-2 flex justify-end">
            <Button
              type="submit"
              variant="primary"
              isLoading={isSaving}
              leftIcon={<Save className="h-4 w-4" />}
              className="px-6 font-bold shadow-lg"
            >
              Save Details
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
