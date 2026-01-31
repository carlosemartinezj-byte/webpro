import React from 'react';
import { LucideIcon } from 'lucide-react';

interface EngineeringCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  colorClass: string;
}

const EngineeringCard: React.FC<EngineeringCardProps> = ({ title, description, icon: Icon, colorClass }) => {
  return (
    <div className={`eng-card group ${colorClass}`}>
      <span className="eng-icon">
        <Icon size={24} strokeWidth={2} />
      </span>
      <h4 className="eng-title">{title}</h4>
      <p className="eng-desc">{description}</p>
      <div className="eng-shine"></div>
      <div className="eng-background">
        <div className="eng-tiles">
          {[...Array(10)].map((_, i) => (
            <div key={i} className={`eng-tile eng-tile-${i + 1}`}></div>
          ))}
        </div>
        <div className="eng-line eng-line-1"></div>
        <div className="eng-line eng-line-2"></div>
        <div className="eng-line eng-line-3"></div>
      </div>
    </div>
  );
};

export default EngineeringCard;
