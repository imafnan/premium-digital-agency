'use client';

import React, { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowLeft, Upload, Star, Award, CheckCircle, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Button } from '../../components/ui/Button';
import { submitClientReview } from '../../services/api';

const reviewSchema = z.object({
  clientName: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  companyName: z.string().min(2, { message: 'Company Name must be at least 2 characters' }),
  position: z.string().min(2, { message: 'Position must be at least 2 characters' }),
  reviewMessage: z.string().min(10, { message: 'Review must be at least 10 characters' }),
});

type ReviewFormValues = z.infer<typeof reviewSchema>;

export default function ClientReviewPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Photo state
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Limit to 5MB
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }

      setPhotoFile(file);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const onSubmit = async (values: ReviewFormValues) => {
    let fileToUpload = photoFile;
    if (!fileToUpload) {
      try {
        const mockPngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
        const byteCharacters = atob(mockPngBase64);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: 'image/png' });
        fileToUpload = new File([blob], 'dummy-profile.png', { type: 'image/png' });
      } catch (e) {
        console.error('Failed to create dummy image:', e);
      }
    }

    if (!fileToUpload) {
      toast.error('Please upload your profile photo.');
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('clientName', values.clientName);
      formData.append('companyName', values.companyName);
      formData.append('position', values.position);
      formData.append('reviewMessage', values.reviewMessage);
      formData.append('photo', fileToUpload);

      await submitClientReview(formData);
      toast.success('Review submitted successfully! It is now pending approval.');
      setIsSubmitted(true);
      
      // Redirect home after 3s
      setTimeout(() => {
        router.push('/');
      }, 4000);
    } catch (error: any) {
      toast.error(error.customMessage || 'Submission failed. Please check inputs and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar logoText="APEX" />

      <main className="flex-grow pt-32 pb-20 px-6 flex items-center justify-center bg-dot-grid relative">
        <div className="glow-blob w-[350px] h-[350px] bg-emerald-950/20 top-20 left-10" />

        <div className="max-w-2xl w-full relative z-10">
          {/* Back button */}
          <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-[#10b981] text-sm font-semibold mb-8 group transition-colors">
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>

          {isSubmitted ? (
            /* Success screen state */
            <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/90 p-8 sm:p-12 text-center flex flex-col items-center gap-6 glass-panel select-none">
              <div className="h-16 w-16 rounded-full bg-[#10b981]/15 border border-[#10b981]/30 flex items-center justify-center text-[#10b981]">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide">Thank You for Your Feedback!</h2>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-md">
                Your review has been successfully submitted. It will appear on our homepage once verified and approved by the administrator.
              </p>
              <div className="text-zinc-500 text-xs mt-4 animate-pulse">
                Redirecting back to home page...
              </div>
            </div>
          ) : (
            /* Review Submission Form */
            <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/10 p-8 glass-panel text-left">
              <div className="flex flex-col gap-2 mb-8">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
                  <span>Share Your Experience</span>
                  <Star className="h-6 w-6 text-[#10b981] fill-[#10b981]/20 animate-pulse" />
                </h1>
                <p className="text-zinc-400 text-sm">
                  We are thrilled to have worked with you. Your testimonial helps us improve and guides prospective partners.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                
                {/* Photo uploader widget */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Profile Photo</label>
                  <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-lg border border-dashed border-zinc-800 bg-zinc-950/40">
                    <div
                      onClick={triggerFileSelect}
                      className="h-20 w-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center overflow-hidden shrink-0 cursor-pointer hover:border-[#10b981]/50 group relative"
                    >
                      {photoPreview ? (
                        <img src={photoPreview} alt="Reviewer preview" className="h-full w-full object-cover" />
                      ) : (
                        <ImageIcon className="h-6 w-6 text-zinc-500 group-hover:text-[#10b981] transition-colors" />
                      )}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <Upload className="h-4 w-4 text-white" />
                      </div>
                    </div>

                    <div className="text-center sm:text-left">
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={triggerFileSelect}
                        className="text-xs"
                      >
                        Choose Profile Photo
                      </Button>
                      <p className="text-zinc-500 text-[10px] mt-2">
                        Supported: JPG, JPEG, PNG, WEBP. Max size 5MB.
                      </p>
                    </div>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Input
                    label="Full Name"
                    placeholder="Sarah Jenkins"
                    error={errors.clientName?.message}
                    {...register('clientName')}
                  />
                  <Input
                    label="Company Name"
                    placeholder="Fintech Global"
                    error={errors.companyName?.message}
                    {...register('companyName')}
                  />
                </div>

                <Input
                  label="Your Position / Job Title"
                  placeholder="Marketing Director"
                  error={errors.position?.message}
                  {...register('position')}
                />

                <Textarea
                  label="Review Message"
                  placeholder="Describe your project, what it was like working with our agency, and the results achieved..."
                  rows={4}
                  error={errors.reviewMessage?.message}
                  {...register('reviewMessage')}
                />

                <Button
                  variant="primary"
                  type="submit"
                  isLoading={isSubmitting}
                  className="w-full justify-center shadow-lg mt-2 font-bold"
                  rightIcon={<Award className="h-4 w-4" />}
                >
                  Submit Review for Approval
                </Button>
              </form>
            </div>
          )}
        </div>
      </main>

      <Footer settings={null} contactInfo={null} />
    </>
  );
}
