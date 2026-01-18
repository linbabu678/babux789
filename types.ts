
// Fix: Import React to resolve the 'React' namespace used in the Feature interface
import React from 'react';

export interface ProfitLog {
  id: string;
  user: string;
  amount: number;
  time: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}
