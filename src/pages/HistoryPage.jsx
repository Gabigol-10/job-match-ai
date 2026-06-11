import React from 'react';
import { motion } from 'framer-motion';
import AnalysisHistory from '../components/AnalysisHistory';

const HistoryPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-100"
    >
      <AnalysisHistory />
    </motion.div>
  );
};

export default HistoryPage;
