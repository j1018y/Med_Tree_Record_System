// src/components/SaveFamilyButton.jsx
import React from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase.config';

const SaveFamilyButton = ({ user, deepChatRef, setChatHistory, extractAIJson }) => {
  const handleSave = async () => {
    const parsed = extractAIJson();
    if (!parsed) {
      alert('⚠️ 尚未產生任何 JSON, 請先與 AI 對話');
      return;
    }
    if (!user || !user.uid) {
      alert('⚠️ 請先登入');
      return;
    }

    const familyName = parsed.familyName;
    if (!familyName) {
      alert('⚠️ JSON 中缺少 familyName 欄位，無法儲存');
      return;
    }

    // 使用當前時間作為 versionId
    const versionId = `v-${new Date().toISOString().replace(/[:.]/g, '-')}`;

    try {
      if (deepChatRef.current) {
        const messages = deepChatRef.current.getMessages();
        setChatHistory(messages);
        localStorage.setItem('gpt_chat_history', JSON.stringify(messages));
      }

      // ✅ 先補上 families/{familyName} 文件（確保不是空的）
      const familyDocRef = doc(db, 'users', user.uid, 'families', familyName);
      await setDoc(
        familyDocRef,
        { createdAt: new Date().toISOString() }, // 可擴充更多欄位
        { merge: true }
      );

      // ✅ 儲存 JSON 到 trees 子集合
      const treeDocRef = doc(db, 'users', user.uid, 'families', familyName, 'trees', versionId);
      await setDoc(treeDocRef, parsed);

      alert(`✅ 已儲存到 families/${familyName}/trees/${versionId}`);
    } catch (err) {
      console.error('❌ 儲存失敗:', err);
      alert('❌ 儲存失敗，請稍後再試');
    }
  };

  return (
    <button
      onClick={handleSave}
      className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700 text-[1.2rem]"
    >
      🔐 儲存家系圖到 Firebase
    </button>
  );
};

export default SaveFamilyButton;