'use client';

import React, { useEffect, useState } from 'react';
import { Mail, MailOpen, Trash2, Eye, RefreshCw, Calendar, User, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import { MessageData } from '../../types';
import {
  getAdminMessages,
  markAdminMessageAsRead,
  deleteAdminMessage,
} from '../../services/api';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { TableRowSkeleton } from '../ui/Skeleton';
import { Input } from '../ui/Input';

export const MessagesManager = () => {
  const [messages, setMessages] = useState<MessageData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal detail states
  const [viewingMessage, setViewingMessage] = useState<MessageData | null>(null);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const data = await getAdminMessages();
      setMessages(data);
    } catch (error) {
      console.error('Failed to load messages:', error);
      toast.error('Failed to retrieve inquiries from database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleOpenMessage = async (msg: MessageData) => {
    setViewingMessage(msg);
    
    // Mark as read in backend if currently unread
    if (!(msg as any).read) {
      try {
        const updated = await markAdminMessageAsRead(msg._id);
        setMessages((prev) => prev.map((m) => (m._id === msg._id ? updated : m)));
      } catch (error) {
        console.error('Failed to mark message as read:', error);
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this message?')) return;
    try {
      await deleteAdminMessage(id);
      setMessages((prev) => prev.filter((m) => m._id !== id));
      if (viewingMessage?._id === id) {
        setViewingMessage(null);
      }
      toast.success('Message deleted successfully.');
    } catch (error) {
      toast.error('Failed to delete message.');
    }
  };

  // Filter query
  const filteredMessages = messages.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8 text-left select-none">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">Customer Messages Management</h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">Read, review, and delete customer contact inquiries.</p>
        </div>
        <Button variant="outline" size="sm" onClick={fetchMessages} leftIcon={<RefreshCw className="h-4 w-4" />}>
          Refresh
        </Button>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md w-full">
        <Input
          placeholder="Search inquiries (name, email, text)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-550 pointer-events-none" />
      </div>

      {/* Messages table list */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/10 overflow-hidden glass-panel">
        <div className="overflow-x-auto">
          <table className="w-full text-zinc-300 text-sm">
            <thead className="bg-zinc-950/60 border-b border-zinc-800 text-zinc-400 text-xs font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-left">Sender</th>
                <th className="px-6 py-4 text-left">Subject</th>
                <th className="px-6 py-4 text-left">Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900/50">
              {loading ? (
                [1, 2, 3].map((n) => (
                  <tr key={n}>
                    <td colSpan={5} className="px-6 py-4">
                      <TableRowSkeleton />
                    </td>
                  </tr>
                ))
              ) : filteredMessages.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center text-zinc-550">
                    No client inquiries registered.
                  </td>
                </tr>
              ) : (
                filteredMessages.map((msg) => {
                  const isRead = (msg as any).read;
                  return (
                    <tr
                      key={msg._id}
                      className={`hover:bg-zinc-900/20 transition-all ${
                        !isRead ? 'font-bold bg-zinc-900/10 text-white' : 'text-zinc-400'
                      }`}
                    >
                      <td className="px-6 py-4 text-left">
                        <div className="flex items-center justify-start text-current">
                          {isRead ? (
                            <MailOpen className="h-4.5 w-4.5 text-zinc-600" />
                          ) : (
                            <Mail className="h-4.5 w-4.5 text-[#10b981]" />
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-zinc-200">{msg.name}</span>
                          <span className="text-[10px] text-zinc-500 font-semibold">{msg.email}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 truncate max-w-xs">{msg.subject}</td>
                      <td className="px-6 py-4 text-xs text-zinc-500">
                        {new Date(msg.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleOpenMessage(msg)}
                            className="h-8 w-8 rounded-lg border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(msg._id)}
                            className="h-8 w-8 rounded-lg border border-red-500/15 hover:border-red-500/30 text-red-500/60 hover:text-red-400 flex items-center justify-center cursor-pointer transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reader Modal Overlay */}
      <Modal
        isOpen={!!viewingMessage}
        onClose={() => setViewingMessage(null)}
        title="Read Customer Message"
        size="lg"
      >
        {viewingMessage && (
          <div className="flex flex-col gap-6 text-left select-none">
            {/* Header info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-zinc-950 p-4 rounded-lg border border-zinc-850">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400">
                  <User className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-xs text-zinc-500 font-semibold uppercase">Sender Name</h4>
                  <p className="text-sm font-bold text-zinc-200">{viewingMessage.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-xs text-zinc-500 font-semibold uppercase">Sender Email</h4>
                  <a href={`mailto:${viewingMessage.email}`} className="text-sm font-bold text-[#10b981] hover:underline">
                    {viewingMessage.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 col-span-1 sm:col-span-2 border-t border-zinc-900 pt-3 mt-1">
                <div className="h-9 w-9 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400">
                  <Calendar className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-xs text-zinc-500 font-semibold uppercase">Received Timestamp</h4>
                  <p className="text-sm font-bold text-zinc-250">
                    {new Date(viewingMessage.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Subject */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1.5">Subject Headline</h4>
              <p className="text-zinc-150 font-extrabold text-base bg-zinc-900/30 p-3 rounded-lg border border-zinc-850">
                {viewingMessage.subject}
              </p>
            </div>

            {/* Message Body */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1.5">Message text</h4>
              <div className="text-zinc-300 text-sm sm:text-base leading-relaxed bg-zinc-900/30 p-4 rounded-lg border border-zinc-850 whitespace-pre-wrap min-h-[150px]">
                {viewingMessage.message}
              </div>
            </div>

            {/* Footer triggers */}
            <div className="border-t border-zinc-850 pt-5 mt-2 flex justify-between items-center">
              <Button
                variant="danger"
                onClick={() => handleDelete(viewingMessage._id)}
                leftIcon={<Trash2 className="h-4 w-4" />}
              >
                Delete Message
              </Button>
              <Button variant="outline" onClick={() => setViewingMessage(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
