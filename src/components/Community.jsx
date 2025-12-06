import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { MessageSquare, Send, UserCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import FounderInsights from '@/components/FounderInsights';

const mockThreads = [
  {
    id: 1,
    title: "Tips for managing workload stress?",
    author: "Alex Doe",
    replies_count: 5,
    created_at: "2023-10-26T10:00:00Z",
    content: "Lately, my workload has been overwhelming. I'm looking for practical tips that have helped others. What are your go-to strategies for staying on top of a heavy workload without getting too stressed?",
    replies: [
      { id: 1, author: "Brenda", content: "I use the Pomodoro Technique! 25 minutes of focused work, then a 5-minute break. It's a game-changer.", created_at: "2023-10-26T10:05:00Z" },
      { id: 2, author: "Carlos", content: "Time-blocking my calendar for specific tasks has been super helpful for me.", created_at: "2023-10-26T10:15:00Z" },
    ]
  },
  {
    id: 2,
    title: "How do you stay motivated when working from home?",
    author: "Jane Smith",
    replies_count: 3,
    created_at: "2023-10-25T14:30:00Z",
    content: "I love the flexibility of WFH, but sometimes I struggle with motivation. How do you all keep yourselves on track and motivated throughout the day?",
    replies: []
  },
];

const ThreadCard = ({ thread, onSelectThread }) => (
  <motion.div
    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
    className="intervention-card p-4 sm:p-6 cursor-pointer"
    onClick={() => onSelectThread(thread)}
  >
    <div className="flex items-start space-x-4">
      <UserCircle className="h-8 w-8 text-slate-400 mt-1" />
      <div>
        <h3 className="text-md sm:text-lg font-bold text-slate-800">{thread.title}</h3>
        <p className="text-sm text-slate-600 mt-1">
          Started by {thread.author || 'A user'}
        </p>
        <div className="flex items-center text-xs text-slate-500 mt-2">
          <MessageSquare className="w-3 h-3 mr-1.5" />
          <span>{thread.replies_count || 0} replies</span>
          <span className="mx-2">•</span>
          <span>{new Date(thread.created_at).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  </motion.div>
);

const ThreadDetail = ({ thread, onBack, onReplySuccess }) => {
  const [replyContent, setReplyContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    if (!replyContent.trim()) return;

    setIsSubmitting(true);
    // Mock submission
    setTimeout(() => {
      const newReply = {
        id: Date.now(),
        author: "You",
        content: replyContent,
        created_at: new Date().toISOString(),
      };
      onReplySuccess(newReply);
      toast({ title: "Success!", description: "Your reply has been posted." });
      setReplyContent('');
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <Button variant="ghost" onClick={onBack} className="mb-4">← Back to all discussions</Button>
      <div className="wellness-card p-6 sm:p-8">
        <div className="border-b border-slate-200 pb-6 mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold gradient-text mb-2">{thread.title}</h2>
          <div className="flex items-center text-sm text-slate-500">
            <UserCircle className="w-4 h-4 mr-2" />
            <span>Started by {thread.author || 'A user'} on {new Date(thread.created_at).toLocaleDateString()}</span>
          </div>
          {thread.content && <p className="text-slate-700 mt-4">{thread.content}</p>}
        </div>

        <h3 className="text-xl font-bold text-slate-800 mb-4">Replies ({thread.replies?.length || 0})</h3>
        <div className="space-y-4 mb-8">
          {thread.replies && thread.replies.length > 0 ? (
            thread.replies.sort((a, b) => new Date(a.created_at) - new Date(b.created_at)).map(reply => (
              <div key={reply.id} className="flex items-start space-x-4 bg-slate-100/50 p-4 rounded-lg">
                <UserCircle className="h-8 w-8 text-slate-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-800">{reply.author || 'A user'}</p>
                  <p className="text-slate-700 text-sm">{reply.content}</p>
                  <p className="text-xs text-slate-500 mt-2">{new Date(reply.created_at).toLocaleString()}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-slate-500 text-center py-4">Be the first to reply!</p>
          )}
        </div>

        <form onSubmit={handleReplySubmit} className="bg-white p-4 rounded-lg shadow-inner">
          <h4 className="font-bold text-slate-800 mb-2">Post a Reply</h4>
          <Textarea
            placeholder="Share your thoughts..."
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            className="mb-2"
            rows={3}
          />
          <Button type="submit" disabled={isSubmitting || !replyContent.trim()}>
            {isSubmitting ? 'Submitting...' : 'Submit Reply'}
            <Send className="w-4 h-4 ml-2" />
          </Button>
        </form>
      </div>
    </motion.div>
  );
};

const CreateThreadForm = ({ onThreadCreated }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    // Mock submission
    setTimeout(() => {
      const newThread = {
        id: Date.now(),
        title,
        content,
        author: "You",
        replies_count: 0,
        created_at: new Date().toISOString(),
        replies: []
      };
      onThreadCreated(newThread);
      toast({ title: "Success!", description: "Your discussion has been started." });
      setTitle('');
      setContent('');
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="thread-title" className="block text-sm font-medium text-slate-700 mb-1">Discussion Title</label>
        <Input
          id="thread-title"
          placeholder="What's on your mind?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="thread-content" className="block text-sm font-medium text-slate-700 mb-1">
          Additional Context (Optional)
        </label>
        <Textarea
          id="thread-content"
          placeholder="Add more details here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={4}
        />
      </div>
      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="ghost">Cancel</Button>
        </DialogClose>
        <Button type="submit" disabled={isSubmitting || !title.trim()}>
          {isSubmitting ? 'Posting...' : 'Start Discussion'}
        </Button>
      </DialogFooter>
    </form>
  );
};

const Community = () => {
  const [threads, setThreads] = useState([]);
  const [selectedThread, setSelectedThread] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setThreads(mockThreads);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleSelectThread = (thread) => {
    setSelectedThread(thread);
  };

  const handleReplySuccess = (newReply) => {
    const updatedThread = {
      ...selectedThread,
      replies: [...selectedThread.replies, newReply],
      replies_count: selectedThread.replies.length + 1,
    };
    setSelectedThread(updatedThread);
    setThreads(prevThreads => prevThreads.map(t => t.id === updatedThread.id ? updatedThread : t));
  };

  const handleThreadCreated = (newThread) => {
    setThreads([newThread, ...threads]);
    setIsCreateDialogOpen(false);
    setSelectedThread(newThread);
  };

  if (selectedThread) {
    return <ThreadDetail thread={selectedThread} onBack={() => setSelectedThread(null)} onReplySuccess={handleReplySuccess} />;
  }

  return (
    <div className="space-y-8">
      <FounderInsights />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="wellness-card p-6 sm:p-8"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold gradient-text mb-2">Community Discussions</h2>
            <p className="text-slate-600">Connect with colleagues and share your well-being journey.</p>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="mt-4 sm:mt-0 shrink-0">
                <MessageSquare className="w-4 h-4 mr-2" />
                Start a Discussion
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Create a New Discussion</DialogTitle>
              </DialogHeader>
              <CreateThreadForm onThreadCreated={handleThreadCreated} />
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <p className="text-center text-slate-500 py-8">Loading discussions...</p>
        ) : threads.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {threads.map(thread => (
              <ThreadCard key={thread.id} thread={thread} onSelectThread={handleSelectThread} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-lg">
            <h3 className="text-xl font-semibold text-slate-700">No discussions yet!</h3>
            <p className="text-slate-500 mt-2">Be the first to start a conversation and build our community.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Community;