'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Eye, EyeOff, Layers, Sparkles, RefreshCw } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import toast from 'react-hot-toast';
import { ServiceData } from '../../types';
import {
  getAdminServices,
  createAdminService,
  updateAdminService,
  deleteAdminService,
} from '../../services/api';
import { getIconComponent } from '../Services';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Select } from '../ui/Select';
import { Modal } from '../ui/Modal';
import { TableRowSkeleton } from '../ui/Skeleton';

const serviceFormSchema = z.object({
  title: z.string().min(3, { message: 'Title must be at least 3 characters' }),
  description: z.string().min(10, { message: 'Description must be at least 10 characters' }),
  icon: z.string().min(1, { message: 'Please select an icon representation' }),
  status: z.enum(['show', 'hide']),
});

type ServiceFormValues = z.infer<typeof serviceFormSchema>;

export const ServicesManager = () => {
  const [services, setServices] = useState<ServiceData[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<ServiceData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const iconOptions = [
    { value: 'Code', label: 'Code (Web Dev)' },
    { value: 'Palette', label: 'Palette (Art & Brand)' },
    { value: 'Layers', label: 'Layers (UI/UX)' },
    { value: 'Monitor', label: 'Monitor (Desktop Apps)' },
    { value: 'Smartphone', label: 'Smartphone (Mobile Apps)' },
    { value: 'Megaphone', label: 'Megaphone (Marketing)' },
    { value: 'Globe', label: 'Globe (SEO / Deploy)' },
    { value: 'Cpu', label: 'Cpu (Integration / System)' },
  ];

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ServiceFormValues>({
    resolver: zodResolver(serviceFormSchema),
    defaultValues: {
      status: 'show',
      icon: 'Code',
    },
  });

  const fetchServices = async () => {
    try {
      setLoading(true);
      const data = await getAdminServices();
      setServices(data);
    } catch (error) {
      console.error('Failed to load services:', error);
      toast.error('Failed to retrieve services database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleOpenCreateModal = () => {
    setEditingService(null);
    reset({
      title: '',
      description: '',
      icon: 'Code',
      status: 'show',
    });
    setModalOpen(true);
  };

  const handleOpenEditModal = (service: ServiceData) => {
    setEditingService(service);
    reset({
      title: service.title,
      description: service.description,
      icon: service.icon,
      status: service.status,
    });
    setModalOpen(true);
  };

  const handleToggleStatus = async (service: ServiceData) => {
    const nextStatus = service.status === 'show' ? 'hide' : 'show';
    try {
      const updated = await updateAdminService(service._id!, { status: nextStatus });
      setServices((prev) => prev.map((s) => (s._id === service._id ? updated : s)));
      toast.success(`Service visibility set to ${nextStatus}.`);
    } catch (error) {
      toast.error('Failed to toggle visibility status.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this service?')) return;
    try {
      await deleteAdminService(id);
      setServices((prev) => prev.filter((s) => s._id !== id));
      toast.success('Service deleted successfully.');
    } catch (error) {
      toast.error('Failed to delete service.');
    }
  };

  const onSubmit = async (values: ServiceFormValues) => {
    setIsSubmitting(true);
    try {
      if (editingService) {
        // Update service
        const updated = await updateAdminService(editingService._id!, values);
        setServices((prev) => prev.map((s) => (s._id === editingService._id ? updated : s)));
        toast.success('Service updated successfully!');
      } else {
        // Create service
        const created = await createAdminService(values);
        setServices((prev) => [...prev, created]);
        toast.success('New service created successfully!');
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
          <h2 className="text-xl font-bold text-white tracking-wide">Services Management</h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">Define core expertises, descriptions, and show status on landing pages.</p>
        </div>
        <div className="flex gap-2.5">
          <Button variant="outline" size="sm" onClick={fetchServices}>
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button variant="primary" size="sm" onClick={handleOpenCreateModal} leftIcon={<Plus className="h-4 w-4" />}>
            Add Service
          </Button>
        </div>
      </div>

      {/* Services List Table */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/10 overflow-hidden glass-panel">
        <div className="overflow-x-auto">
          <table className="w-full text-zinc-300 text-sm">
            <thead className="bg-zinc-950/60 border-b border-zinc-800 text-zinc-400 text-xs font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 text-left">Service Info</th>
                <th className="px-6 py-4 text-center">Icon</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900/50">
              {loading ? (
                [1, 2, 3].map((n) => (
                  <tr key={n}>
                    <td colSpan={4} className="px-6 py-4">
                      <TableRowSkeleton />
                    </td>
                  </tr>
                ))
              ) : services.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center text-zinc-550">
                    No services created. Add web services, graphic design, and UI layouts above.
                  </td>
                </tr>
              ) : (
                services.map((service) => (
                  <tr key={service._id} className="hover:bg-zinc-900/20 transition-all">
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1 max-w-sm sm:max-w-md">
                        <span className="font-bold text-zinc-150 text-base">{service.title}</span>
                        <span className="text-xs text-zinc-400 line-clamp-1">{service.description}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-950 border border-zinc-800 text-[#10b981]">
                        {getIconComponent(service.icon, 'h-4.5 w-4.5 text-current')}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleToggleStatus(service)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                          service.status === 'show'
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-[#10b981]'
                            : 'bg-zinc-900/50 border-zinc-800 text-zinc-500'
                        }`}
                      >
                        {service.status === 'show' ? (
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
                          onClick={() => handleOpenEditModal(service)}
                          className="h-8 w-8 rounded-lg border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(service._id!)}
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

      {/* Editor Modal Overlay */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingService ? 'Edit Service' : 'Add New Service'}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 text-left">
          <Input
            label="Service Title"
            placeholder="Web Development"
            error={errors.title?.message}
            {...register('title')}
          />

          <Select
            label="Lucide Icon Representation"
            options={iconOptions}
            error={errors.icon?.message}
            {...register('icon')}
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
            label="Service Description"
            placeholder="Describe what scope of work is delivered under this service catalog..."
            rows={4}
            error={errors.description?.message}
            {...register('description')}
          />

          <div className="border-t border-zinc-850 pt-5 mt-2 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={isSubmitting}
              leftIcon={<Sparkles className="h-4 w-4" />}
            >
              {editingService ? 'Save Service' : 'Create Service'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
