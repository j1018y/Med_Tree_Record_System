// src/components/ExportJsonButton.jsx
import React from 'react';

const ExportJsonButton = ({ deepChatRef, setChatHistory, extractAIJson }) => {
  const handleGrabAndExport = () => {
    if (deepChatRef.current) {
      const messages = deepChatRef.current.getMessages();
      setChatHistory(messages);
      localStorage.setItem('gpt_chat_history', JSON.stringify(messages));
    }

    setTimeout(() => {
      const parsed = extractAIJson();
      if (!parsed) return;

      const blob = new Blob([JSON.stringify(parsed, null, 2)], {
        type: 'application/json'
      });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'family_tree.json';
      link.click();
    }, 1500);
  };

  return (
    <button
      onClick={handleGrabAndExport}
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
    >
      💾 匯出 JSON
    </button>
  );
};

export default ExportJsonButton;
