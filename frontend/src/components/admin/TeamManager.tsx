'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Plus, Edit2, Trash2, Eye, EyeOff, Save, RefreshCw, Upload, Image as ImageIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import toast from 'react-hot-toast';
import { TeamMemberData } from '../../types';
import {
  getAdminTeam,
  createAdminTeam,
  updateAdminTeam,
  deleteAdminTeam,
} from '../../services/api';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Modal } from '../ui/Modal';
import { TableRowSkeleton } from '../ui/Skeleton';

const teamFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  position: z.string().min(2, { message: 'Position/Title must be at least 2 characters' }),
  status: z.enum(['show', 'hide']),
});

type TeamFormValues = z.infer<typeof teamFormSchema>;

export const TeamManager = () => {
  const [team, setTeam] = useState<TeamMemberData[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMemberData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Avatar upload states
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<TeamFormValues>({
    resolver: zodResolver(teamFormSchema),
    defaultValues: {
      status: 'show',
    },
  });

  const fetchTeam = async () => {
    try {
      setLoading(true);
      const data = await getAdminTeam();
      setTeam(data);
    } catch (error) {
      console.error('Failed to load team:', error);
      toast.error('Failed to retrieve team catalog.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeam();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }
      setAvatarFile(file);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleOpenCreateModal = () => {
    setEditingMember(null);
    setAvatarFile(null);
    setAvatarPreview(null);
    reset({
      name: '',
      position: '',
      status: 'show',
    });
    setModalOpen(true);
  };

  const handleOpenEditModal = (member: TeamMemberData) => {
    setEditingMember(member);
    setAvatarFile(null);
    setAvatarPreview(member.imageUrl);
    reset({
      name: member.name,
      position: member.position,
      status: member.status,
    });
    setModalOpen(true);
  };

  const handleToggleStatus = async (member: TeamMemberData) => {
    const nextStatus = member.status === 'show' ? 'hide' : 'show';
    try {
      const formData = new FormData();
      formData.append('status', nextStatus);
      
      const updated = await updateAdminTeam(member._id!, formData);
      setTeam((prev) => prev.map((m) => (m._id === member._id ? updated : m)));
      toast.success(`Member visibility set to ${nextStatus}.`);
    } catch (error) {
      toast.error('Failed to change status.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this member?')) return;
    try {
      await deleteAdminTeam(id);
      setTeam((prev) => prev.filter((m) => m._id !== id));
      toast.success('Team member removed.');
    } catch (error) {
      toast.error('Failed to remove team member.');
    }
  };

  const onSubmit = async (values: TeamFormValues) => {
    if (!editingMember && !avatarFile) {
      toast.error('Please upload a profile photo.');
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('name', values.name);
      formData.append('position', values.position);
      formData.append('status', values.status);
      if (avatarFile) {
        formData.append('image', avatarFile);
      }

      if (editingMember) {
        const updated = await updateAdminTeam(editingMember._id!, formData);
        setTeam((prev) => prev.map((m) => (m._id === editingMember._id ? updated : m)));
        toast.success('Member profile updated successfully!');
      } else {
        const created = await createAdminTeam(formData);
        setTeam((prev) => [...prev, created]);
        toast.success('New team member added successfully!');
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
          <h2 className="text-xl font-bold text-white tracking-wide">Team Members Management</h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">Control agency members, job roles, and profile picture assets.</p>
        </div>
        <div className="flex gap-2.5">
          <Button variant="outline" size="sm" onClick={fetchTeam}>
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button variant="primary" size="sm" onClick={handleOpenCreateModal} leftIcon={<Plus className="h-4 w-4" />}>
            Add Member
          </Button>
        </div>
      </div>

      {/* Team catalog */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/10 overflow-hidden glass-panel">
        <div className="overflow-x-auto">
          <table className="w-full text-zinc-300 text-sm">
            <thead className="bg-zinc-950/60 border-b border-zinc-800 text-zinc-400 text-xs font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 text-left">Member details</th>
                <th className="px-6 py-4 text-left">Position</th>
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
              ) : team.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center text-zinc-550">
                    No team members registered. Add design directors, developers, and writers.
                  </td>
                </tr>
              ) : (
                team.map((member) => (
                  <tr key={member._id} className="hover:bg-zinc-900/20 transition-all">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={member.imageUrl}
                          alt={member.name}
                          className="h-10 w-10 rounded-full object-cover border border-zinc-800 bg-zinc-900 shrink-0"
                        />
                        <span className="font-bold text-zinc-150 text-base">{member.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-zinc-400 font-semibold">{member.position}</td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleToggleStatus(member)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                          member.status === 'show'
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-[#10b981]'
                            : 'bg-zinc-900/50 border-zinc-800 text-zinc-500'
                        }`}
                      >
                        {member.status === 'show' ? (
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
                          onClick={() => handleOpenEditModal(member)}
                          className="h-8 w-8 rounded-lg border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(member._id!)}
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

      {/* CRUD Member Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingMember ? 'Edit Profile' : 'Add New Member'}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 text-left">
          {/* Avatar Upload */}
          <div className="flex flex-col gap-2 items-center mb-2">
            <div
              onClick={triggerFileSelect}
              className="h-24 w-24 rounded-full bg-zinc-900 border-2 border-zinc-800 flex items-center justify-center overflow-hidden cursor-pointer hover:border-[#10b981] group relative shadow-lg"
            >
              {avatarPreview ? (
                <img src={avatarPreview} alt="Avatar Preview" className="h-full w-full object-cover" />
              ) : (
                <ImageIcon className="h-7 w-7 text-zinc-650 group-hover:text-[#10b981] transition-colors" />
              )}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-1 transition-opacity">
                <Upload className="h-4 w-4 text-white" />
                <span className="text-[9px] text-white font-bold">Upload</span>
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <span className="text-zinc-500 text-[10px]">Photo upload is required (Max 5MB)</span>
          </div>

          <Input
            label="Full Name"
            placeholder="David Miller"
            error={errors.name?.message}
            {...register('name')}
          />

          <Input
            label="Job Position"
            placeholder="Lead Developer"
            error={errors.position?.message}
            {...register('position')}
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
              {editingMember ? 'Save Profile' : 'Publish Member'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
