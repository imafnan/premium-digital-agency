'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle, Link2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { ContactInfoData } from '../types';
import { Input } from './ui/Input';
import { Textarea } from './ui/Textarea';
import { Button } from './ui/Button';
import { submitContactMessage } from '../services/api';

interface ContactProps {
  info: ContactInfoData | null;
  loading?: boolean;
}

// Zod Schema for validation
const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().email({ message: 'Provide a valid email address' }),
  subject: z.string().min(3, { message: 'Subject must be at least 3 characters' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters' }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export const Contact: React.FC<ContactProps> = ({ info, loading }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      await submitContactMessage(data);
      toast.success('Message sent successfully! We will get back to you shortly.');
      reset();
    } catch (error: any) {
      toast.error(error.customMessage || 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-28 px-6 bg-[#030712] relative border-t border-zinc-900 overflow-hidden">
      {/* Background radial glow */}
      <div className="glow-blob w-[400px] h-[400px] bg-emerald-950/20 bottom-10 right-10" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Title */}
        <div className="flex flex-col items-center text-center gap-4 mb-20">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 text-xs font-semibold tracking-wider text-[#10b981] uppercase">
            Let's Talk
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Connect With Us
          </h2>
          <div className="h-0.5 w-16 bg-[#10b981] mt-1" />
        </div>

        {/* Form and Info container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Contact Details (Left: 5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-8 text-left"
          >
            <div>
              <h3 className="text-2xl font-bold text-zinc-100">Let's build something remarkable together</h3>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mt-4">
                Have a project in mind, want to partner, or just want to grab a coffee? Send us a message, and our creative consultants will reach out within 24 hours.
              </p>
            </div>

            <div className="flex flex-col gap-6 mt-2">
              {/* Email */}
              <div className="flex gap-4">
                <div className="h-12 w-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#10b981] shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-zinc-400 font-semibold text-xs uppercase tracking-wider">Email Us</h4>
                  <a href={`mailto:${info?.email || 'hello@agency.com'}`} className="text-zinc-200 text-sm sm:text-base font-semibold hover:text-[#10b981] transition-colors mt-0.5 block">
                    {loading ? 'Loading...' : info?.email || 'hello@agency.com'}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="h-12 w-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#10b981] shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-zinc-400 font-semibold text-xs uppercase tracking-wider">Call Office</h4>
                  <a href={`tel:${info?.phone || '+1234567890'}`} className="text-zinc-200 text-sm sm:text-base font-semibold hover:text-[#10b981] transition-colors mt-0.5 block">
                    {loading ? 'Loading...' : info?.phone || '+1 234 567 890'}
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex gap-4">
                <div className="h-12 w-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#10b981] shrink-0">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-zinc-400 font-semibold text-xs uppercase tracking-wider">WhatsApp</h4>
                  <a
                    href={`https://wa.me/${info?.whatsapp?.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-200 text-sm sm:text-base font-semibold hover:text-[#10b981] transition-colors mt-0.5 block"
                  >
                    {loading ? 'Loading...' : info?.whatsapp || '+1 234 567 890'}
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-4">
                <div className="h-12 w-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#10b981] shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-zinc-400 font-semibold text-xs uppercase tracking-wider">Visit Studio</h4>
                  <p className="text-zinc-250 text-sm sm:text-base font-semibold mt-0.5 leading-relaxed">
                    {loading ? 'Loading...' : info?.address || '123 Creative Studio, Design District, NY'}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form (Right: 7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="lg:col-span-7 w-full rounded-2xl border border-zinc-800/80 bg-zinc-900/10 p-8 glass-panel"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input
                  label="Your Name"
                  placeholder="John Doe"
                  error={errors.name?.message}
                  {...register('name')}
                />
                <Input
                  label="Email Address"
                  placeholder="john@example.com"
                  type="email"
                  error={errors.email?.message}
                  {...register('email')}
                />
              </div>

              <Input
                label="Subject"
                placeholder="How can we help you?"
                error={errors.subject?.message}
                {...register('subject')}
              />

              <Textarea
                label="Message"
                placeholder="Details about your project scope, budget, and timelines..."
                rows={5}
                error={errors.message?.message}
                {...register('message')}
              />

              <Button
                variant="primary"
                type="submit"
                isLoading={isSubmitting}
                className="w-full sm:w-auto self-start min-w-[150px] shadow-lg mt-2"
                rightIcon={<Send className="h-4 w-4" />}
              >
                Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
