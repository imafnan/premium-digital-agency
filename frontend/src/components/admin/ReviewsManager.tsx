'use client';

import React, { useEffect, useState } from 'react';
import { Check, X, EyeOff, Trash2, User, RefreshCw, MessageSquare, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { ReviewData } from '../../types';
import {
  getAdminReviews,
  updateAdminReviewStatus,
  deleteAdminReview,
} from '../../services/api';
import { Button } from '../ui/Button';
import { TableRowSkeleton } from '../ui/Skeleton';

export const ReviewsManager = () => {
  const [reviews, setReviews] = useState<ReviewData[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'hidden' | 'rejected'>('pending');

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const data = await getAdminReviews();
      setReviews(data);
    } catch (error) {
      console.error('Failed to load reviews:', error);
      toast.error('Failed to retrieve reviews database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: 'approved' | 'rejected' | 'hidden') => {
    try {
      const updated = await updateAdminReviewStatus(id, newStatus);
      setReviews((prev) => prev.map((r) => (r._id === id ? updated : r)));
      toast.success(`Review status updated to ${newStatus}!`);
    } catch (error) {
      toast.error('Failed to change review status.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this review?')) return;
    try {
      await deleteAdminReview(id);
      setReviews((prev) => prev.filter((r) => r._id !== id));
      toast.success('Review deleted successfully.');
    } catch (error) {
      toast.error('Failed to delete review.');
    }
  };

  // Filter reviews depending on selection
  const filteredReviews = reviews.filter((r) => {
    if (activeTab === 'hidden') {
      return r.status === 'hidden' || r.status === 'rejected';
    }
    return r.status === activeTab;
  });

  const tabOptions = [
    { value: 'pending', label: `Pending (${reviews.filter((r) => r.status === 'pending').length})` },
    { value: 'approved', label: `Approved (${reviews.filter((r) => r.status === 'approved').length})` },
    { value: 'hidden', label: `Hidden / Rejected (${reviews.filter((r) => r.status === 'hidden' || r.status === 'rejected').length})` },
  ];

  return (
    <div className="flex flex-col gap-8 text-left select-none">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">Client Reviews Management</h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">Approve, reject, hide, or delete customer reviews submitted from public pages.</p>
        </div>
        <Button variant="outline" size="sm" onClick={fetchReviews} leftIcon={<RefreshCw className="h-4 w-4" />}>
          Refresh
        </Button>
      </div>

      {/* Tabs list */}
      <div className="flex border-b border-zinc-800">
        {tabOptions.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value as any)}
            className={`px-6 py-3 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === tab.value || (activeTab === 'rejected' && tab.value === 'hidden')
                ? 'border-[#10b981] text-[#10b981]'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Reviews list */}
      {loading ? (
        <div className="flex flex-col gap-6">
          <TableRowSkeleton />
          <TableRowSkeleton />
        </div>
      ) : filteredReviews.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/10 max-w-md mx-auto">
          <MessageSquare className="h-8 w-8 text-zinc-650 mx-auto mb-4" />
          <p className="text-zinc-500 text-sm">No reviews found in this folder.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((review) => (
            <div
              key={review._id}
              className="rounded-xl border border-zinc-800 bg-zinc-900/10 p-6 glass-panel flex flex-col justify-between gap-5 relative overflow-hidden"
            >
              {/* Profile photo and info */}
              <div className="flex items-start gap-4">
                <img
                  src={review.photoUrl}
                  alt={review.clientName}
                  className="h-12 w-12 rounded-full object-cover border border-zinc-800 shrink-0"
                />
                <div>
                  <h4 className="font-bold text-zinc-150 text-base">{review.clientName}</h4>
                  <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mt-0.5">
                    {review.position} @ {review.companyName}
                  </p>
                </div>

                {/* Badge status */}
                <span className={`absolute top-6 right-6 text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded border ${
                  review.status === 'approved'
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-[#10b981]'
                    : review.status === 'pending'
                    ? 'bg-amber-500/10 border-amber-500/20 text-amber-500'
                    : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                }`}>
                  {review.status}
                </span>
              </div>

              {/* Review message block */}
              <p className="text-zinc-400 text-sm leading-relaxed italic bg-zinc-950/20 p-3 rounded-lg border border-zinc-900/40">
                "{review.reviewMessage}"
              </p>

              {/* Actions row */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-850 pt-4 mt-2">
                <span className="text-[10px] text-zinc-500 font-medium">
                  Submitted: {new Date(review.createdAt!).toLocaleDateString()}
                </span>
                
                <div className="flex gap-2">
                  {/* Approve */}
                  {review.status !== 'approved' && (
                    <Button
                      variant="glass"
                      size="sm"
                      onClick={() => handleUpdateStatus(review._id!, 'approved')}
                      leftIcon={<Check className="h-3.5 w-3.5" />}
                      className="text-emerald-400 border-emerald-500/20 hover:bg-emerald-500 hover:text-black py-1.5"
                    >
                      Approve
                    </Button>
                  )}

                  {/* Reject */}
                  {review.status === 'pending' && (
                    <Button
                      variant="glass"
                      size="sm"
                      onClick={() => handleUpdateStatus(review._id!, 'rejected')}
                      leftIcon={<X className="h-3.5 w-3.5" />}
                      className="text-red-400 border-red-500/20 hover:bg-red-500 hover:text-white py-1.5"
                    >
                      Reject
                    </Button>
                  )}

                  {/* Hide */}
                  {review.status === 'approved' && (
                    <Button
                      variant="glass"
                      size="sm"
                      onClick={() => handleUpdateStatus(review._id!, 'hidden')}
                      leftIcon={<EyeOff className="h-3.5 w-3.5" />}
                      className="text-zinc-400 border-zinc-700 py-1.5"
                    >
                      Hide
                    </Button>
                  )}

                  {/* Delete */}
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(review._id!)}
                    leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                    className="py-1.5"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
