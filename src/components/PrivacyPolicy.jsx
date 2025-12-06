import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Database, Lock, UserCheck, Edit, FileText } from 'lucide-react';

const PrivacyPolicy = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  const sections = [
    {
      icon: <FileText className="w-6 h-6 text-blue-500" />,
      title: "Information We Collect",
      content: "We may collect User-provided Data (scores, moods), Account Data (name, email), and anonymized Device & Usage Data for analytics.",
    },
    {
      icon: <UserCheck className="w-6 h-6 text-green-500" />,
      title: "How We Use Your Data",
      content: "Your data is used solely to display wellness metrics, provide tailored suggestions, track emotional patterns, and improve user experience. We do not sell or share your data for marketing.",
    },
    {
      icon: <Lock className="w-6 h-6 text-purple-500" />,
      title: "Data Storage and Security",
      content: "All user data is stored securely using encrypted third-party services like Supabase. We take appropriate measures to prevent unauthorized access.",
      disclaimer: "While we strive to ensure your data is protected, no digital platform is 100% immune to breaches. Use the app at your discretion."
    },
    {
      icon: <Shield className="w-6 h-6 text-red-500" />,
      title: "Use of Wellness Information",
      content: "This app provides wellness tips and visualizations for self-awareness and reflection only.",
      disclaimer: "This app is not a substitute for medical advice, diagnosis, or treatment. Always consult a qualified health professional regarding any mental health concerns."
    },
    {
      icon: <Edit className="w-6 h-6 text-yellow-500" />,
      title: "User Rights",
      content: "You have the right to request access to or deletion of your personal data and withdraw consent at any time. To exercise these rights, email us at: yoursuccesscoach.online",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">Privacy Policy</h1>
        <p className="text-slate-600">Effective Date: 1st July, 2025</p>
        <p className="mt-2 text-slate-500 max-w-2xl mx-auto">At Workplace Well-Being Navigator, your privacy is important to us. This policy explains how we collect, use, and protect your information.</p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {sections.map((section, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="wellness-card p-6"
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                {section.icon}
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800 mb-2">{section.title}</h2>
                <p className="text-slate-600">{section.content}</p>
                {section.disclaimer && (
                  <div className="mt-4 border-l-4 border-yellow-400 pl-4 py-2 bg-yellow-50 rounded-r-lg">
                    <p className="text-sm text-yellow-800 font-semibold">Disclaimer</p>
                    <p className="text-sm text-yellow-700">{section.disclaimer}</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        <motion.div variants={itemVariants} className="text-center text-slate-500 text-sm pt-8">
            <p>We may update this policy occasionally. When we do, we will revise the “Effective Date” above.</p>
            <p>Continued use of the app implies acceptance of the updated terms.</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PrivacyPolicy;