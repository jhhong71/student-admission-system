import React from 'react';
import { Check } from 'lucide-react';

export const CustomCheckbox = ({ name, checked, onChange, label, bold = false }) => (
  <div 
    className="custom-control" 
    onClick={() => onChange({ target: { name, type: 'checkbox', checked: !checked } })}
  >
    <div className={`control-box checkbox ${checked ? 'checked' : ''}`}>
      {checked && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} size={14} color="white" />}
    </div>
    <span className={bold ? 'bold' : ''}>{label}</span>
  </div>
);

export const CustomRadio = ({ name, value, checked, onChange, label }) => (
  <div 
    className="custom-control" 
    onClick={() => onChange({ target: { name, value, type: 'radio', checked: true } })}
  >
    <div className={`control-box radio ${checked ? 'checked' : ''}`}>
      <div className={`radio-dot ${checked ? 'visible' : ''}`} />
    </div>
    <span className={checked ? 'active' : ''}>{label}</span>
  </div>
);