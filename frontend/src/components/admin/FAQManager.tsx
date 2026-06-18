'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Eye, EyeOff, Save, RefreshCw, HelpCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import toast from 'react-hot-toast';
import { FaqData } from '../../types';
import {
  getAdminFaqs,
  createAdminFaq,
  updateAdminFaq,
  deleteAdminFaq,
} from '../../services/api';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Select } from '../ui/Select';
import { Modal } from '../ui/Modal';
import { TableRowSkeleton } from '../ui/Skeleton';

const faqFormSchema = z.object({
  question: z.string().min(5, { message: 'Question must be at least 5 characters' }),
  answer: z.string().min(10, { message: 'Answer must be at least 10 characters' }),
  status: z.enum(['show', 'hide']),
});

type FaqFormValues = z.infer<typeof faqFormSchema>;

export const FAQManager = () => {
  const [faqs, setFaqs] = useState<FaqData[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<FaqData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FaqFormValues>({
    resolver: zodResolver(faqFormSchema),
    defaultValues: {
      status: 'show',
    },
  });

  const fetchFaqs = async () => {
    try {
      setLoading(true);
      const data = await getAdminFaqs();
      setFaqs(data);
    } catch (error) {
      console.error('Failed to load FAQs:', error);
      toast.error('Failed to retrieve FAQs database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const handleOpenCreateModal = () => {
    setEditingFaq(null);
    reset({
      question: '',
      answer: '',
      status: 'show',
    });
    setModalOpen(true);
  };

  const handleOpenEditModal = (faq: FaqData) => {
    setEditingFaq(faq);
    reset({
      question: faq.question,
      answer: faq.answer,
      status: faq.status,
    });
    setModalOpen(true);
  };

  const handleToggleStatus = async (faq: FaqData) => {
    const nextStatus = faq.status === 'show' ? 'hide' : 'show';
    try {
      const updated = await updateAdminFaq(faq._id!, { status: nextStatus });
      setFaqs((prev) => prev.map((f) => (f._id === faq._id ? updated : f)));
      toast.success(`FAQ visibility updated to ${nextStatus}.`);
    } catch (error) {
      toast.error('Failed to update FAQ status.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this FAQ?')) return;
    try {
      await deleteAdminFaq(id);
      setFaqs((prev) => prev.filter((f) => f._id !== id));
      toast.success('FAQ removed successfully.');
    } catch (error) {
      toast.error('Failed to delete FAQ.');
    }
  };

  const onSubmit = async (values: FaqFormValues) => {
    setIsSubmitting(true);
    try {
      if (editingFaq) {
        const updated = await updateAdminFaq(editingFaq._id!, values);
        setFaqs((prev) => prev.map((f) => (f._id === editingFaq._id ? updated : f)));
        toast.success('FAQ updated successfully!');
      } else {
        const created = await createAdminFaq(values);
        setFaqs((prev) => [...prev, created]);
        toast.success('New FAQ added successfully!');
      }
      setModalOpen(false);
    } catch (error: any) {
      toast.error(error.customMessage || 'Operation failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 text-left select-none">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">FAQ Accordion Management</h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">Control dynamic questions and answers shown in collapsible Accordions.</p>
        </div>
        <div className="flex gap-2.5">
          <Button variant="outline" size="sm" onClick={fetchFaqs}>
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button variant="primary" size="sm" onClick={handleOpenCreateModal} leftIcon={<Plus className="h-4 w-4" />}>
            Add FAQ
          </Button>
        </div>
      </div>

      {/* FAQ list */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/10 overflow-hidden glass-panel">
        <div className="overflow-x-auto">
          <table className="w-full text-zinc-300 text-sm">
            <thead className="bg-zinc-950/60 border-b border-zinc-800 text-zinc-400 text-xs font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 text-left">Question & Answer</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900/50">
              {loading ? (
                [1, 2, 3].map((n) => (
                  <tr key={n}>
                    <td colSpan={3} className="px-6 py-4">
                      <TableRowSkeleton />
                    </td>
                  </tr>
                ))
              ) : faqs.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-16 text-center text-zinc-555">
                    No FAQs registered yet. Add questions about designs, workflows, and tools.
                  </td>
                </tr>
              ) : (
                faqs.map((faq) => (
                  <tr key={faq._id} className="hover:bg-zinc-900/20 transition-all">
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1 max-w-md sm:max-w-lg md:max-w-xl">
                        <span className="font-bold text-zinc-150 text-sm sm:text-base flex items-start gap-1.5">
                          <HelpCircle className="h-4 w-4 text-[#10b981] shrink-0 mt-0.5" />
                          {faq.question}
                        </span>
                        <span className="text-xs text-zinc-455 ml-5 line-clamp-1">{faq.answer}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleToggleStatus(faq)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                          faq.status === 'show'
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-[#10b981]'
                            : 'bg-zinc-900/50 border-zinc-800 text-zinc-500'
                        }`}
                      >
                        {faq.status === 'show' ? (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            <span>Showing</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            <span>Hidden</span>
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleOpenEditModal(faq)}
                          className="h-8 w-8 rounded-lg border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(faq._id!)}
                          className="h-8 w-8 rounded-lg border border-red-500/15 hover:border-red-500/30 text-red-500/60 hover:text-red-400 flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CRUD FAQ Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingFaq ? 'Edit FAQ' : 'Add New FAQ'}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 text-left">
          <Input
            label="Accordion Question"
            placeholder="What frameworks do you use?"
            error={errors.question?.message}
            {...register('question')}
          />

          <Select
            label="Show Status"
            options={[
              { value: 'show', label: 'Active (Show on Website)' },
              { value: 'hide', label: 'Hidden (Keep in Database)' },
            ]}
            error={errors.status?.message}
            {...register('status')}
          />

          <Textarea
            label="Accordion Answer"
            placeholder="Explain the solution details clearly to clients..."
            rows={5}
            error={errors.answer?.message}
            {...register('answer')}
          />

          <div className="border-t border-zinc-850 pt-5 mt-2 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={isSubmitting}
              leftIcon={<Save className="h-4 w-4" />}
            >
              {editingFaq ? 'Save FAQ' : 'Publish FAQ'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
