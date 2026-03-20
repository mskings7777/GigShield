import React from 'react';

export default function StatusBadge({ status }) {
  let color = 'bg-text-secondary/20';
  let text = 'text-text-secondary';
  
  if (status.toLowerCase() === 'approved' || status.toLowerCase() === 'active') {
    color = 'bg-success/20'; text = 'text-success';
  } else if (status.toLowerCase() === 'rejected' || status.toLowerCase() === 'expired') {
    color = 'bg-destructive/20'; text = 'text-destructive';
  } else if (status.toLowerCase() === 'pending') {
    color = 'bg-warning/20'; text = 'text-warning';
  }

  return (
    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${color} ${text}`}>
      {status}
    </span>
  );
}
