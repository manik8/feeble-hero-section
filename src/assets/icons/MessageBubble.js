import React from 'react';

const MessageBubble = ({ size = "large", className = "" }) => {
  const sizes = {
    large: { width: 44.75, height: 25.88, dot: 5.18, gap: 5.18 },
    medium: { width: 34.43, height: 19.91, dot: 3.98, gap: 3.98 },
    small: { width: 23.91, height: 13.82, dot: 2.76, gap: 2.76 }
  };
  
  const s = sizes[size] || sizes.large;
  
  return (
    <div 
      className={`message-bubble ${className}`}
      style={{ width: s.width + 'px', height: s.height + 'px' }}
    >
      <div className="message-bubble-dots" style={{ gap: s.gap + 'px' }}>
        <div className="message-bubble-dot" style={{ width: s.dot + 'px', height: s.dot + 'px' }}></div>
        <div className="message-bubble-dot" style={{ width: s.dot + 'px', height: s.dot + 'px' }}></div>
        <div className="message-bubble-dot" style={{ width: s.dot + 'px', height: s.dot + 'px' }}></div>
      </div>
    </div>
  );
};

export default MessageBubble;

