import React from 'react';

const ExportButton = ({ lastAIMessage }) => {
  const download = () => {
    if (!lastAIMessage) {
      alert('❌ 找不到合法 JSON');
      return;
    }

    try {
      const parsed = JSON.parse(lastAIMessage);
      const blob = new Blob([JSON.stringify(parsed, null, 2)], {
        type: 'application/json'
      });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'family_tree.json';
      link.click();
    } catch {
      alert('⚠️ 匯出失敗，內容不是合法 JSON');
    }
  };

  return (
    <button
      onClick={download}
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
    >
      匯出 JSON
    </button>
  );
};

export default ExportButton;
