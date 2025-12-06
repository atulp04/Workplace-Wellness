import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Mail, MessageSquare, MapPin, Send, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const ContactModal = ({ children }) => {
    const { toast } = useToast();
    const [feedback, setFeedback] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (feedback.trim().length < 10) {
            toast({
                variant: 'destructive',
                title: 'Feedback too short',
                description: 'Please provide a bit more detail in your feedback.',
            });
            return;
        }

        setIsSubmitting(true);
        // In a real app, you'd send this to a server.
        // We'll simulate a network request.
        await new Promise(resolve => setTimeout(resolve, 1000));

        console.log('Feedback submitted:', { email, subject, feedback });
        toast({
            title: 'Feedback Sent!',
            description: "Thank you for helping us improve!",
        });

        setFeedback('');
        setEmail('');
        setSubject('');
        setIsSubmitting(false);
        // We might want to close the dialog here, but the parent controls that.
        // The DialogTrigger will handle closing. For now, we clear the form.
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Contact Us & Send Feedback</DialogTitle>
                    <DialogDescription>
                        We'd love to hear from you. Use the form below or reach out via our other channels.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                     <div className="space-y-3 text-sm">
                        <a href="mailto:atulpawar.thecoach@gmail.com" className="flex items-center gap-3 text-slate-700 hover:text-purple-600 transition-colors group">
                        <Mail className="w-5 h-5 text-purple-500 group-hover:text-purple-600" />
                        <span className="group-hover:underline">atulpawar.thecoach@gmail.com</span>
                        </a>
                        <div className="flex items-center gap-3 text-slate-700">
                        <MessageSquare className="w-5 h-5 text-green-500" />
                        <span>WhatsApp @ 8793359110</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-700">
                        <MapPin className="w-5 h-5 text-blue-500" />
                        <span>Pune - India</span>
                        </div>
                        <p className="text-xs text-slate-500 pt-2">We usually respond within 1–2 business days.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t">
                        <div className="space-y-1">
                            <Label htmlFor="email">Your Email (Optional)</Label>
                            <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>
                         <div className="space-y-1">
                            <Label htmlFor="subject">Subject</Label>
                            <Input id="subject" type="text" placeholder="Regarding..." value={subject} onChange={(e) => setSubject(e.target.value)} />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="feedback">Message</Label>
                            <Textarea
                                id="feedback"
                                placeholder="Type your feedback here..."
                                value={feedback}
                                onChange={(e) => setFeedback(e.target.value)}
                                rows={4}
                                required
                            />
                        </div>
                        <DialogFooter>
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? 'Sending...' : 'Submit Feedback'}
                            </Button>
                        </DialogFooter>
                    </form>
                </div>
            </DialogContent>
        </Dialog>
    );
};

const Footer = () => {
  return (
      <footer className="bg-white/50 backdrop-blur-lg border-t border-white/20 mt-12">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Branding Section */}
            <div className="flex flex-col items-center md:items-start">
              <div className="flex items-center space-x-2 mb-2">
                <Heart className="w-6 h-6 text-purple-500" />
                <p className="font-bold text-slate-700 text-lg">Workplace Wellness</p>
              </div>
              <p className="text-xs text-slate-600 text-center md:text-left">
                © {new Date().getFullYear()} Powered by <span className="font-semibold gradient-text">YourSuccessCoach</span>
              </p>
            </div>

            {/* Links Section */}
            <div className="flex flex-col items-center text-sm space-y-2">
              <h4 className="font-semibold text-slate-800 mb-1">Quick Links</h4>
              <Link to="/guide" className="text-slate-600 hover:text-blue-600 transition-colors">User's Guide</Link>
              <Link to="/privacy-policy" className="text-slate-600 hover:text-blue-600 transition-colors">Privacy Policy</Link>
            </div>

            {/* Contact Modal Trigger */}
            <div className="flex justify-center md:justify-end">
                <ContactModal>
                    <Button variant="outline">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Contact & Feedback
                    </Button>
                </ContactModal>
            </div>
          </div>
        </div>
      </footer>
  );
};

export default Footer;