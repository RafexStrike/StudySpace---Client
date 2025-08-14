import React from 'react';
import { Send, Plus, MessageSquare, Settings, User, Bot, Trash2 } from 'lucide-react';

// Send Button Component
const SendButton = ({ onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-primary btn-circle ${disabled ? 'btn-disabled' : ''}`}
    >
      <Send size={16} />
    </button>
  );
};

export default SendButton;