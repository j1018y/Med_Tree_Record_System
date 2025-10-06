// src/pages/HowToUse.jsx
import React from 'react';

const HowToUse = () => {
  return (
    <div className="min-h-screen bg-base-200 p-8">
      <h1 className="text-3xl font-bold mb-6">如何使用本系統</h1>

      <p className="mb-4 text-[1.2rem]">
        <strong>1. 登入系統：</strong>
        點選右上角的「Google 登入」按鈕，完成身分驗證即可開始使用。
      </p>

      <p className="mb-4 text-[1.2rem]">
        <strong>2. 輸入家族資訊：</strong>
        在聊天框中描述你的家庭成員，輸入後，家系圖生成系統即會生成家系圖的JSON格式的回覆。
      </p>

      <p className="mb-4 text-[1.2rem]">
        <strong>3. 匯出家族 JSON：</strong>
        點選藍色「💾 匯出 JSON」按鈕，下載家族資料檔案，用於備份或其他用途。
      </p>

      <p className="mb-4 text-[1.2rem]">
        <strong>4. 顯示家系圖並下載圖片：</strong>
        點選綠色「🌳 顯示家系圖並下載 PNG」按鈕，可視覺化並下載整個家譜圖。
      </p>

      <p className="mb-4 text-[1.2rem]">
        <strong>5. 儲存家族圖到 Firebase：</strong>
        點選橘色「🔐 儲存家系圖到 Firebase」按鈕，將目前資料儲存到雲端（需登入）。
      </p>

      <p className="mb-4 text-[1.2rem]">
        <strong>6. 清除對話紀錄：</strong>
        點選紅色「🧹 清除對話紀錄」按鈕，重設聊天記錄，從頭開始描述新的家族。
      </p>

      <p className="mb-4 text-[1.2rem]">
        <strong>7. 查看所有受訪者的家族圖：</strong>
        點選左側選單「我的家族樹」，即可查看該社工所記錄的所有受訪者家族圖列表。
      </p>

      <p className="mt-6 text-[1.1rem] text-gray-700">
        若有任何使用問題，請前往「聯繫我們」頁面，我們將竭誠為您服務。
      </p>
    </div>
  );
};

export default HowToUse;
