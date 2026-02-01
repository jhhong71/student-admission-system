import React from 'react';

const StepIndicator = ({ currentStep, steps }) => {
  return (
    <div className="step-indicator">
      <div className="steps-wrapper">
        {steps.map((step, index) => (
          <div key={index} className="step-item">
            <div className={`step-circle ${index + 1 <= currentStep ? 'active' : 'inactive'}`}>
              {index + 1}
            </div>
            <div className={`step-label ${index + 1 === currentStep ? 'active' : 'inactive'}`}>
              {step}
            </div>
            {index !== steps.length - 1 && (
              <div className="step-line">
                <div className={index + 1 < currentStep ? 'line-active' : 'line-inactive'}></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepIndicator;