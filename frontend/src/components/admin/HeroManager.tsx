'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Upload, Image as ImageIcon, Save, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { HeroData } from '../../types';
import { getPublicHero, updateAdminHero } from '../../services/api';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';

const heroSchema = z.object({
  title: z.string().min(5, { message: 'Title must be at least 5 characters' }),
  subtitle: z.string().min(2, { message: 'Subtitle must be at least 2 characters' }),
  description: z.string().min(10, { message: 'Description must be at least 10 characters' }),
  buttonText: z.string().min(2, { message: 'Button text must be at least 2 characters' }),
  buttonLink: z.string().min(1, { message: 'Button link is required' }),
});

type HeroFormValues = z.infer<typeof heroSchema>;

export const HeroManager = () => {
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [heroData, setHeroData] = useState<HeroData | null>(null);

  // Photo uploads
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<HeroFormValues>({
    resolver: zodResolver(heroSchema),
  });

  const fetchHero = async () => {
    try {
      setLoading(true);
      const data = await getPublicHero();
      setHeroData(data);

      // Populate forms
      setValue('title', data.title);
      setValue('subtitle', data.subtitle);
      setValue('description', data.description);
      setValue('buttonText', data.buttonText);
      setValue('buttonLink', data.buttonLink);
      setImagePreview(data.imageUrl);
    } catch (error) {
      console.error('Failed to load hero data:', error);
      toast.error('Failed to retrieve Hero configurations.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHero();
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

  const onSubmit = async (values: HeroFormValues) => {
    setIsSaving(true);
    try {
      const formData = new FormData();
      formData.append('title', values.title);
      formData.append('subtitle', values.subtitle);
      formData.append('description', values.description);
      formData.append('buttonText', values.buttonText);
      formData.append('buttonLink', values.buttonLink);
      if (imageFile) {
        formData.append('image', imageFile);
      }

      const updated = await updateAdminHero(formData);
      setHeroData(updated);
      setImageFile(null);
      toast.success('Hero section updated successfully!');
    } catch (error: any) {
      toast.error(error.customMessage || 'Failed to update hero configurations.');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col gap-6 select-none animate-pulse">
        <div className="h-10 w-1/4 bg-zinc-800 rounded" />
        <div className="h-[400px] bg-zinc-900/50 rounded-xl border border-zinc-800" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 text-left select-none max-w-4xl">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">Hero Management</h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">Edit main title details, buttons, and layouts of the homepage header.</p>
        </div>
        <Button variant="outline" size="sm" onClick={fetchHero} leftIcon={<RefreshCw className="h-3.5 w-3.5" />}>
          Reset
        </Button>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/10 p-6 sm:p-8 glass-panel">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Form inputs (7 cols) */}
            <div className="md:col-span-8 flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input
                  label="Hero Subtitle Tag"
                  placeholder="Creative Design Agency"
                  error={errors.subtitle?.message}
                  {...register('subtitle')}
                />
                <Input
                  label="Button Link / Anchor"
                  placeholder="#contact"
                  error={errors.buttonLink?.message}
                  {...register('buttonLink')}
                />
              </div>

              <Input
                label="Primary Button Text"
                placeholder="Start Project"
                error={errors.buttonText?.message}
                {...register('buttonText')}
              />

              <Input
                label="Hero Heading Title"
                placeholder="We Craft Digital Experiences"
                error={errors.title?.message}
                {...register('title')}
              />

              <Textarea
                label="Hero Description Paragraph"
                placeholder="Write an elegant description detailing your creative focus and strategies..."
                rows={5}
                error={errors.description?.message}
                {...register('description')}
              />
            </div>

            {/* Photo upload (4 cols) */}
            <div className="md:col-span-4 flex flex-col gap-4">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Hero Image</label>
              <div
                onClick={triggerFileSelect}
                className="w-full h-56 rounded-xl border border-zinc-800 bg-zinc-950/50 flex flex-col items-center justify-center overflow-hidden cursor-pointer hover:border-[#10b981]/50 group relative shadow-inner"
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Hero banner preview" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="h-8 w-8 text-zinc-650 group-hover:text-[#10b981] transition-colors" />
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-2 transition-opacity">
                  <Upload className="h-5 w-5 text-white" />
                  <span className="text-xs font-semibold text-white">Upload New</span>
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
                Optimized sizes: 1000px * 800px. JPG, WEBP.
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
              Save Hero Settings
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
