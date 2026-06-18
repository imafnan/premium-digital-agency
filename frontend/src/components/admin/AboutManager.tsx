'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Upload, Image as ImageIcon, Save, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { AboutData } from '../../types';
import { getPublicAbout, updateAdminAbout } from '../../services/api';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';

const aboutSchema = z.object({
  title: z.string().min(5, { message: 'Title must be at least 5 characters' }),
  description: z.string().min(10, { message: 'Description must be at least 10 characters' }),
});

type AboutFormValues = z.infer<typeof aboutSchema>;

export const AboutManager = () => {
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [aboutData, setAboutData] = useState<AboutData | null>(null);

  // Photo uploads
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<AboutFormValues>({
    resolver: zodResolver(aboutSchema),
  });

  const fetchAbout = async () => {
    try {
      setLoading(true);
      const data = await getPublicAbout();
      setAboutData(data);

      // Populate forms
      setValue('title', data.title);
      setValue('description', data.description);
      setImagePreview(data.imageUrl);
    } catch (error) {
      console.error('Failed to load about data:', error);
      toast.error('Failed to retrieve About configurations.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }
      setImageFile(file);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const onSubmit = async (values: AboutFormValues) => {
    setIsSaving(true);
    try {
      const formData = new FormData();
      formData.append('title', values.title);
      formData.append('description', values.description);
      if (imageFile) {
        formData.append('image', imageFile);
      }

      const updated = await updateAdminAbout(formData);
      setAboutData(updated);
      setImageFile(null);
      toast.success('About section updated successfully!');
    } catch (error: any) {
      toast.error(error.customMessage || 'Failed to update about configurations.');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col gap-6 select-none animate-pulse">
        <div className="h-10 w-1/4 bg-zinc-800 rounded" />
        <div className="h-[350px] bg-zinc-900/50 rounded-xl border border-zinc-800" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 text-left select-none max-w-4xl">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">About Management</h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">Edit branding values, details about scope, and image files shown in the About section.</p>
        </div>
        <Button variant="outline" size="sm" onClick={fetchAbout} leftIcon={<RefreshCw className="h-3.5 w-3.5" />}>
          Reset
        </Button>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/10 p-6 sm:p-8 glass-panel">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Form inputs (7 cols) */}
            <div className="md:col-span-8 flex flex-col gap-5">
              <Input
                label="About Heading Title"
                placeholder="We are Apex Creative"
                error={errors.title?.message}
                {...register('title')}
              />

              <Textarea
                label="Detailed Biography / Description"
                placeholder="Explain the background of the agency, your design values, and why clients choose you..."
                rows={8}
                error={errors.description?.message}
                {...register('description')}
              />
            </div>

            {/* Photo upload (4 cols) */}
            <div className="md:col-span-4 flex flex-col gap-4">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">About Section Image</label>
              <div
                onClick={triggerFileSelect}
                className="w-full h-64 rounded-xl border border-zinc-800 bg-zinc-950/50 flex flex-col items-center justify-center overflow-hidden cursor-pointer hover:border-[#10b981]/50 group relative shadow-inner"
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="About preview image" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="h-8 w-8 text-zinc-650 group-hover:text-[#10b981] transition-colors" />
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-2 transition-opacity">
                  <Upload className="h-5 w-5 text-white" />
                  <span className="text-xs font-semibold text-white">Upload Image</span>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />

              <p className="text-zinc-500 text-[10px] text-center mt-1">
                Optimized size: 800px * 900px. JPG, WEBP.
              </p>
            </div>
          </div>

          {/* Action button */}
          <div className="border-t border-zinc-800/80 pt-6 mt-2 flex justify-end">
            <Button
              type="submit"
              variant="primary"
              isLoading={isSaving}
              leftIcon={<Save className="h-4 w-4" />}
              className="px-6 font-bold shadow-lg"
            >
              Save About Settings
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
