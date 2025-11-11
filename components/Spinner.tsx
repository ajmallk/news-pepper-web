
import React from 'react';

const Spinner: React.FC = () => (
  <div className="flex justify-center items-center py-12">
    <div className="w-16 h-16 border-4 border-t-4 border-gray-200 border-t-bbc-red rounded-full animate-spin"></div>
  </div>
);

export default Spinner;
