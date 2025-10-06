import React from 'react';

const GrabFromDOMButton = () => {
  const handleGrab = () => {
    // 👉 在這裡加入 log，確認按鈕有被點擊
    console.log('✅ 使用者按下「從畫面抓 JSON」按鈕');

    const allMessages = document.querySelectorAll('.deep-chat-message-text');

    let lastJSON = null;

    for (let i = allMessages.length - 1; i >= 0; i--) {
      const el = allMessages[i];

      // 收集內部所有子 div 的文字
      const lines = Array.from(el.childNodes)
        .map(node => node.textContent.trim())
        .filter(line => line.length > 0);

      if (lines.length === 0) continue;

      const combined = lines.join('');
      console.log('🧪 嘗試解析:', combined);

      try {
        const start = combined.indexOf('{');
        const end = combined.lastIndexOf('}');
        const jsonStr = combined.substring(start, end + 1);
        const parsed = JSON.parse(jsonStr);
        lastJSON = parsed;
        console.log('✅ 成功解析 JSON:', parsed);
        break;
      } catch (err) {
        console.warn('⚠️ JSON 解析失敗:', err.message);
      }
    }

    if (!lastJSON) {
      alert('❌ 找不到合法 JSON');
    } else {
      const blob = new Blob([JSON.stringify(lastJSON, null, 2)], { type: 'application/json' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'family_tree_from_dom.json';
      link.click();
    }
  };

  return (
    <button
      onClick={handleGrab}
      className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
    >
      ⛏ 從畫面抓 JSON
    </button>
  );
};

export default GrabFromDOMButton;
