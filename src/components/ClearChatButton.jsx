// src/components/ClearChatButton.jsx
import React from 'react';

const ClearChatButton = ({ setChatHistory }) => {
  const handleClearChatHistory = () => {
    const initialMessage = [{ role: 'ai', text: 'I am ready—please describe your family.' }];
    setChatHistory(initialMessage); // 更新畫面上的對話框
    localStorage.setItem('gpt_chat_history', JSON.stringify(initialMessage)); // 同步 localStorage
    console.log('🧹 已清除所有訊息');
  };

  return (
    <button
      onClick={handleClearChatHistory}
      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-[1.2rem]"
    >
      🧹 清除對話紀錄
    </button>
  );
};

export default ClearChatButton;
