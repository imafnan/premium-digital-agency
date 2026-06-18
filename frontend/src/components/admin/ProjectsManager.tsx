'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Plus, Edit2, Trash2, Eye, EyeOff, Save, RefreshCw, Upload, Image as ImageIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import toast from 'react-hot-toast';
import { ProjectData } from '../../types';
import {
  getAdminProjects,
  createAdminProject,
  updateAdminProject,
  deleteAdminProject,
} from '../../services/api';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Select } from '../ui/Select';
import { Modal } from '../ui/Modal';
import { TableRowSkeleton } from '../ui/Skeleton';

const projectFormSchema = z.object({
  title: z.string().min(3, { message: 'Title must be at least 3 characters' }),
  description: z.string().min(10, { message: 'Description must be at least 10 characters' }),
  category: z.enum(['Landing Page Design', 'UI/UX Design', 'Graphic Design']),
  status: z.enum(['show', 'hide']),
});

type ProjectFormValues = z.infer<typeof projectFormSchema>;

export const ProjectsManager = () => {
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // File uploads
  const [projectFile, setProjectFile] = useState<File | null>(null);
  const [projectPreview, setProjectPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categoryOptions = [
    { value: 'Landing Page Design', label: 'Landing Page Design' },
    { value: 'UI/UX Design', label: 'UI/UX Design' },
    { value: 'Graphic Design', label: 'Graphic Design' },
  ];

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      category: 'Landing Page Design',
      status: 'show',
    },
  });

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await getAdminProjects();
      setProjects(data);
    } catch (error) {
      console.error('Failed to load projects:', error);
      toast.error('Failed to retrieve projects from database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }
      setProjectFile(file);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setProjectPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleOpenCreateModal = () => {
    setEditingProject(null);
    setProjectFile(null);
    setProjectPreview(null);
    reset({
      title: '',
      description: '',
      category: 'Landing Page Design',
      status: 'show',
    });
    setModalOpen(true);
  };

  const handleOpenEditModal = (project: ProjectData) => {
    setEditingProject(project);
    setProjectFile(null);
    setProjectPreview(project.imageUrl);
    reset({
      title: project.title,
      description: project.description,
      category: project.category as any,
      status: project.status,
    });
    setModalOpen(true);
  };

  const handleToggleStatus = async (project: ProjectData) => {
    const nextStatus = project.status === 'show' ? 'hide' : 'show';
    try {
      // Setup payload using form data to comply with backend middleware
      const formData = new FormData();
      formData.append('status', nextStatus);
      
      const updated = await updateAdminProject(project._id!, formData);
      setProjects((prev) => prev.map((p) => (p._id === project._id ? updated : p)));
      toast.success(`Project visibility toggled to ${nextStatus}`);
    } catch (error) {
      toast.error('Failed to update project status.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this project?')) return;
    try {
      await deleteAdminProject(id);
      setProjects((prev) => prev.filter((p) => p._id !== id));
      toast.success('Project deleted successfully.');
    } catch (error) {
      toast.error('Failed to delete project.');
    }
  };

  const onSubmit = async (values: ProjectFormValues) => {
    if (!editingProject && !projectFile) {
      toast.error('Please upload a cover image for this project.');
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('title', values.title);
      formData.append('description', values.description);
      formData.append('category', values.category);
      formData.append('status', values.status);
      if (projectFile) {
        formData.append('image', projectFile);
      }

      if (editingProject) {
        const updated = await updateAdminProject(editingProject._id!, formData);
        setProjects((prev) => prev.map((p) => (p._id === editingProject._id ? updated : p)));
        toast.success('Project updated successfully!');
      } else {
        const created = await createAdminProject(formData);
        setProjects((prev) => [...prev, created]);
        toast.success('Project created successfully!');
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
          <h2 className="text-xl font-bold text-white tracking-wide">Projects Portfolio Management</h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">Control portfolio grid show properties, descriptions, categories, and cover image files.</p>
        </div>
        <div className="flex gap-2.5">
          <Button variant="outline" size="sm" onClick={fetchProjects}>
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button variant="primary" size="sm" onClick={handleOpenCreateModal} leftIcon={<Plus className="h-4 w-4" />}>
            Add Project
          </Button>
        </div>
      </div>

      {/* Projects list */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/10 overflow-hidden glass-panel">
        <div className="overflow-x-auto">
          <table className="w-full text-zinc-300 text-sm">
            <thead className="bg-zinc-950/60 border-b border-zinc-800 text-zinc-400 text-xs font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 text-left">Project Showcase</th>
                <th className="px-6 py-4 text-left">Category</th>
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
              ) : projects.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center text-zinc-550">
                    No projects found. Create landing page case designs, visual layouts, and graphics.
                  </td>
                </tr>
              ) : (
                projects.map((project) => (
                  <tr key={project._id} className="hover:bg-zinc-900/20 transition-all">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          className="h-10 w-16 rounded object-cover border border-zinc-800 bg-zinc-900 shrink-0"
                        />
                        <div className="flex flex-col gap-1 max-w-[250px] sm:max-w-xs md:max-w-sm">
                          <span className="font-bold text-zinc-150 text-sm sm:text-base line-clamp-1">{project.title}</span>
                          <span className="text-xs text-zinc-455 line-clamp-1">{project.description}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2.5 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-xs text-[#10b981] font-semibold">
                        {project.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleToggleStatus(project)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                          project.status === 'show'
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-[#10b981]'
                            : 'bg-zinc-900/50 border-zinc-800 text-zinc-500'
                        }`}
                      >
                        {project.status === 'show' ? (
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
                          onClick={() => handleOpenEditModal(project)}
                          className="h-8 w-8 rounded-lg border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(project._id!)}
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

      {/* CRUD Project Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingProject ? 'Edit Project' : 'Add New Project'}
        size="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 text-left">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Input fields */}
            <div className="md:col-span-8 flex flex-col gap-4">
              <Input
                label="Project Title"
                placeholder="Apex Landing Redesign"
                error={errors.title?.message}
                {...register('title')}
              />

              <Select
                label="Portfolio Category"
                options={categoryOptions}
                error={errors.category?.message}
                {...register('category')}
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
                label="Project Case Description"
                placeholder="Give a brief summary outlining client challenges, technology integrations, and product design scope..."
                rows={4}
                error={errors.description?.message}
                {...register('description')}
              />
            </div>

            {/* Thumbnail upload */}
            <div className="md:col-span-4 flex flex-col gap-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Cover Image</label>
              <div
                onClick={triggerFileSelect}
                className="w-full h-44 rounded-xl border border-zinc-800 bg-zinc-950/50 flex flex-col items-center justify-center overflow-hidden cursor-pointer hover:border-[#10b981]/50 group relative shadow-inner"
              >
                {projectPreview ? (
                  <img src={projectPreview} alt="Project thumb preview" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="h-7 w-7 text-zinc-650 group-hover:text-[#10b981] transition-colors" />
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-1 transition-opacity">
                  <Upload className="h-4 w-4 text-white" />
                  <span className="text-[10px] font-semibold text-white">Upload Thumbnail</span>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />

              <p className="text-zinc-550 text-[9px] text-center">
                Supported: JPG, PNG. Max 5MB.
              </p>
            </div>
          </div>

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
              {editingProject ? 'Save Project' : 'Publish Project'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
