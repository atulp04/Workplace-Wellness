import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, LineChart, PieChart, FileText, Activity, Smile } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const ReportCard = ({ icon, title, description, link, color }) => {
  const navigate = useNavigate();
  return (
    <motion.div whileHover={{ y: -5, scale: 1.02 }}>
      <Card className="h-full flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-lg font-medium">{title}</CardTitle>
          {React.cloneElement(icon, { className: `h-6 w-6 ${color}` })}
        </CardHeader>
        <CardContent className="flex-grow">
          <CardDescription>{description}</CardDescription>
        </CardContent>
        <div className="p-6 pt-0">
          <Button onClick={() => navigate(link)} className="w-full">View Details</Button>
        </div>
      </Card>
    </motion.div>
  );
};

const Reports = () => {
  const reports = [
    {
      title: 'PERMAH Well-being',
      description: 'A comprehensive overview of your flourishing, covering Positive emotions, Engagement, Relationships, Meaning, Accomplishment, and Health.',
      icon: <PieChart />,
      link: '/assessments/permah/intro', // Placeholder link
      color: 'text-purple-500',
    },
    {
      title: 'Workplace Stress',
      description: 'Analyze your stress levels and identify key workplace stressors. Get insights into managing pressure effectively.',
      icon: <Activity />,
      link: '/assessments/stress/intro',
      color: 'text-red-500',
    },
    {
      title: 'Job Satisfaction',
      description: 'Measure your satisfaction with various aspects of your job, from daily tasks to career growth opportunities.',
      icon: <Smile />,
      link: '/assessments/satisfaction/intro',
      color: 'text-green-500',
    },
  ];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold gradient-text">Your Well-being Reports</h1>
        <p className="text-slate-600 mt-2">Dive deep into your assessment results and track your progress over time.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report, index) => (
          <ReportCard key={index} {...report} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Coming Soon: Trend Analysis</CardTitle>
            <CardDescription>
              We're working on powerful visualizations to help you see your well-being trends over time.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center text-slate-400 h-48">
            <LineChart className="w-16 h-16" />
            <p className="ml-4 font-semibold">Historical data charts will appear here.</p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Reports;