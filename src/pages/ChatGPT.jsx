import React, { useRef, useState, useEffect } from 'react';
import { DeepChat } from 'deep-chat-react';
import FamilyTree from './FamilyTree';
import html2canvas from 'html2canvas';
import { useContext } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { db } from '../firebase/firebase.config';
import { collection, addDoc } from 'firebase/firestore';
import SaveFamilyButton from '../components/SaveFamilyButton';
import ExportJsonButton from '../components/ExportJsonButton';
import ClearChatButton from '../components/ClearChatButton';

const ChatGPT = () => {
  const deepChatRef = useRef(null);
  const isWritingRef = useRef(false);
  const lastUpdateRef = useRef(Date.now());

  const [familyData, setFamilyData] = useState(null);
  const [latestFamilyJSON, setLatestFamilyJSON] = useState(null);
  const { user } = useContext(AuthContext);

  const [hasLoadedHistory, setHasLoadedHistory] = useState(false);
  const [chatHistory, setChatHistory] = useState(() => {
    const saved = localStorage.getItem('gpt_chat_history');
    if (saved) {
      console.log('✅ [載入 localStorage] 成功取得歷史訊息');
      return JSON.parse(saved);
    } else {
      console.warn('⚠️ [載入 localStorage] 沒有歷史訊息');
      return [{ role: 'ai', text: 'I am ready—please describe your family.' }];
    }
  });

  useEffect(() => {
  if (deepChatRef.current && hasLoadedHistory) {
      deepChatRef.current.setMessages(chatHistory);
      console.log('🔄 [同步] chatHistory → DeepChat');
    }
  }, [chatHistory, hasLoadedHistory]);

  useEffect(() => {
    if (!latestFamilyJSON) return;
    isWritingRef.current = true;
    lastUpdateRef.current = Date.now();
    const timeout = setTimeout(() => {
      if (deepChatRef.current) {
        const messages = deepChatRef.current.getMessages();
        console.log('🕒 [延遲寫入] 更新訊息數量:', messages.length);
        if (messages.length > 1) {
          localStorage.setItem('gpt_chat_history', JSON.stringify(messages));
        }
      }
      isWritingRef.current = false;
    }, 2000);
    return () => clearTimeout(timeout);
  }, [latestFamilyJSON]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      if (now - lastUpdateRef.current < 5000) {
        console.log('⏳ [跳過] JSON 剛更新，延遲寫入冷卻期中');
        return;
      }
      if (isWritingRef.current) {
        console.log('⏳ [跳過] 正在延遲寫入中');
        return;
      }
      if (deepChatRef.current) {
        const messages = deepChatRef.current.getMessages();
        console.log('📝 [定時寫入] 訊息數量:', messages.length);
        if (messages.length > 1) {
          localStorage.setItem('gpt_chat_history', JSON.stringify(messages));
        } else {
          console.warn('⚠️ 忽略儲存：訊息過少，避免覆蓋');
        }
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const debugCurrentMessages = () => {
    if (deepChatRef.current) {
      const msgs = deepChatRef.current.getMessages();
      console.log('📦 [目前訊息]', msgs);
    }
  };

  const debugLocalStorage = () => {
    const raw = localStorage.getItem('gpt_chat_history');
    console.log('🧾 [localStorage 內容]', raw ? JSON.parse(raw) : '空');
  };

  const extractAIJson = () => {
    if (!deepChatRef.current) return null;
    const messages = deepChatRef.current.getMessages();

    for (let i = messages.length - 1; i >= 0; i--) {
      const msg = messages[i];
      if (msg.role === 'ai' || msg.role === 'assistant') {
        const text = msg.text || msg.content || '';
        const start = text.indexOf('{');
        const end = text.lastIndexOf('}');
        if (start !== -1 && end !== -1 && end > start) {
          try {
            const jsonStr = text.substring(start, end + 1);
            const parsed = JSON.parse(jsonStr);
            console.log('✅ 成功解析 JSON:', parsed);
            setLatestFamilyJSON(parsed);
            lastUpdateRef.current = Date.now(); // ✅ 更新冷卻期時間
            localStorage.setItem('gpt_chat_history', JSON.stringify(messages)); // ✅ 立即寫入完整訊息
            return parsed;
          } catch (err) {
            console.warn('⚠️ JSON 格式錯誤:', err.message);
          }
        }
      }
    }

    console.warn('❌ 沒有找到合法 JSON 回覆');
    alert('❌ 沒有找到 AI 回覆');
    return null;
  };

  const handleShowTree = () => {
    debugCurrentMessages();
    debugLocalStorage();
    if (deepChatRef.current) {
      const messages = deepChatRef.current.getMessages();
      setChatHistory(messages);
      localStorage.setItem('gpt_chat_history', JSON.stringify(messages));
    }
    const parsed = extractAIJson();
    if (!parsed) return;

    setFamilyData(parsed);

    setTimeout(() => {
      const svg = document.querySelector('#tree-container svg');
      if (!svg) {
        alert('❌ 找不到 SVG');
        return;
      }

      // ✅ 插入嵌入式 CSS
      const style = `
        .rd3t-node circle {
          fill: rgb(238, 238, 238);
          stroke: rgb(0, 0, 0);
        }
        .rd3t-label__title, .rd3t-label__attributes {
          fill: rgb(0, 0, 0);
        }
        .rd3t-link {
          stroke: rgb(0, 0, 0);
          stroke-width: 1.5px;
          fill: none;
        }
      `;

      const styleElement = document.createElementNS("http://www.w3.org/2000/svg", "style");
      styleElement.innerHTML = style;
      svg.insertBefore(styleElement, svg.firstChild);

      const svgData = new XMLSerializer().serializeToString(svg);
      const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);

      const image = new Image();
      image.onload = () => {
        const scale = 3; // 👉 可調整倍率：數字越大越放大
        const imgWidth = image.width * scale;
        const imgHeight = image.height * scale;

        const canvas = document.createElement('canvas');
        canvas.width = imgWidth + 200; // 邊界空間
        canvas.height = imgHeight + 200;

        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const offsetX = (canvas.width - imgWidth) / 2;
        const offsetY = (canvas.height - imgHeight) / 2;

        ctx.drawImage(image, offsetX, offsetY, imgWidth, imgHeight);

        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = 'family_tree.png';
        link.href = pngUrl;
        link.click();

        URL.revokeObjectURL(url);
      };

      image.onerror = (e) => {
        console.error('❌ 圖片載入錯誤', e);
        alert('SVG 匯出失敗');
      };

      image.src = url;
    }, 1000);
  };

  return (
    <div className="w-11/12 mx-auto py-5">
      <h1 className="text-3xl font-bold mb-4">家系圖產生器</h1>
      <div className="flex gap-2 mb-4">
        <ExportJsonButton
          deepChatRef={deepChatRef}
          setChatHistory={setChatHistory}
          extractAIJson={extractAIJson}
        />
        <button
          onClick={handleShowTree}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          🌳 顯示家系圖並下載 PNG
        </button>
        {user && (
          <SaveFamilyButton
            user={user}
            deepChatRef={deepChatRef}
            setChatHistory={setChatHistory}
            extractAIJson={extractAIJson}
          />
        )}
        <ClearChatButton setChatHistory={setChatHistory} />
      </div>

      <DeepChat
        ref={deepChatRef}
        className="w-full"
        style={{ width: '100%', height: '800px', borderRadius: '12px', fontSize: '20px' }}
        textInput={{ placeholder: { text: '請輸入或長按語音描述家族資訊…' } }}
        history={chatHistory}
        directConnection={{
          openAI: {
            key: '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',
            chat: {
              system_prompt: `
You are a Family Tree Generator.
When the user describes a family, you must output ONLY a JSON object matching exactly this schema:

{
  "familyName": string,
  "members": [
    {
      "id": string,
      "name": string,
      "gender": "male" | "female" | "other",
      "birthYear": number,
      "note": string
    }
  ],
  "relationships": [
    {
      "type": "married" | "parent" | "sibling" | "other",
      "from": string,
      "to": string
    }
  ]
}

If a node have sibling and dad or mom, you must have relationship type "parent" from mom or dad to the sibling.
If a node have mom or dad, you must have relationship type "married" between "mom" and "dad".
If a node have a wife or husband, you must have relationship type "married" between them. 
Do NOT include any extra fields or commentary—ONLY return the JSON object.
`.trim(),
              model: 'o4-mini'
            }
          }
        }}
        speechToText={{
          webSpeech: {
            language: "zh-TW"
          }
        }}
        onInit={() => setHasLoadedHistory(true)}
      />

      {familyData && (
              <>
                {/* 保證 SVG 風格正確 */}
                <style>
                  {`
                    .rd3t-node circle {
                      fill: #eeeeee !important;
                      stroke: #000000 !important;
                    }
                    .rd3t-label__title, .rd3t-label__attributes {
                      fill: #000000 !important;
                    }
                  `}
                </style>
                <div
                  className="mt-8 flex justify-center items-center"
                  id="tree-container"
                  style={{
                    backgroundColor: '#ffffff',
                    color: '#000000',
                    fontFamily: 'Arial, sans-serif',
                    fontSize: '14px',
                    overflow: 'auto', // ✅ 可捲動
                    width: '100%',
                    minHeight: '600px',
                  }}
                >
                  <div style={{ minWidth: '1000px' }}>
                    <FamilyTree familyData={familyData} />
                  </div>
                </div>
              </>
            )}
    </div>
  );
};

export default ChatGPT;