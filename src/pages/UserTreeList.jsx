import React, { useEffect, useState } from "react";
import { collection, getDocs , doc, deleteDoc } from "firebase/firestore";
import { onAuthStateChanged, getAuth } from "firebase/auth";
import { db } from "../firebase/firebase.config";
import FamilyTree from "./FamilyTree";

export default function UserTreeList() {
  const [currentUserId, setCurrentUserId] = useState(null);
  const [treeDataList, setTreeDataList] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔐 監聽使用者登入狀態
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(getAuth(), (user) => {
      if (user) {
        console.log("✅ 已登入使用者 UID：", user.uid); // 👉 印出 UID
        setCurrentUserId(user.uid);
      } else {
        console.warn("⚠️ 尚未登入");
        setCurrentUserId(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const deleteEntireFamily = async (uid, familyName) => {
    const confirmed = window.confirm(`確定要刪除整個 ${familyName}（包含所有版本）？這個操作無法復原。`);
    if (!confirmed) return;

    try {
        // 🔥 刪除 trees 子集合裡的所有文件
        const treesRef = collection(db, "users", uid, "families", familyName, "trees");
        const treesSnapshot = await getDocs(treesRef);

        const deleteTreePromises = treesSnapshot.docs.map((treeDoc) =>
        deleteDoc(treeDoc.ref)
        );
        await Promise.all(deleteTreePromises);
        console.log(`✅ 已刪除 ${treesSnapshot.size} 個版本`);

        // 🔥 刪除 families/{familyName} 文件本身
        const familyDocRef = doc(db, "users", uid, "families", familyName);
        await deleteDoc(familyDocRef);
        console.log(`✅ 已刪除 families/${familyName}`);

        alert(`✅ 已成功刪除 ${familyName}`);
        // 刪除後刷新畫面（重新載入資料）
        setTreeDataList((prev) =>
        prev.filter((item) => item.familyName !== familyName)
        );
    } catch (err) {
        console.error("❌ 刪除整個 family 失敗:", err);
        alert("❌ 刪除失敗，請稍後再試");
    }
  };


  // 📦 讀取 families 與 trees
  useEffect(() => {
  if (!currentUserId) return;
  const fetchAllTrees = async () => {
    setLoading(true);

    try {
      // 🔍 families 是集合，裡面有 familyName 文件（如: willy, 呂, jason）
      const familiesRef = collection(db, "users", currentUserId, "families");
      const familiesSnapshot = await getDocs(familiesRef);

      console.log("✅ 總共找到 family 數量：", familiesSnapshot.docs.length);

      const allTrees = [];

      for (const familyDoc of familiesSnapshot.docs) {
        const familyName = familyDoc.id;
        console.log("📁 讀取 familyName：", familyName);

        // 對每個 family 讀取它的 trees 子集合
        const treesRef = collection(
          db,
          "users",
          currentUserId,
          "families",
          familyName,
          "trees"
        );
        const treesSnapshot = await getDocs(treesRef);

        console.log(`📦 family "${familyName}" 有 ${treesSnapshot.docs.length} 個版本`);

        treesSnapshot.forEach((treeDoc) => {
          const data = treeDoc.data();
          console.log("🌳 tree versionId：", treeDoc.id);
          console.log("📄 tree JSON 內容：", data);

          allTrees.push({
            familyName,
            versionId: treeDoc.id,
            data,
          });
        });
      }

      setTreeDataList(allTrees);
    } catch (err) {
      console.error("❌ 無法讀取 family trees:", err);
    } finally {
      setLoading(false);
    }
  };
    fetchAllTrees();
  }, [currentUserId]);

  if (loading) return <p>🔄 載入中...</p>;
  if (!currentUserId) return <p>請先登入以瀏覽資料</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">🧬 你的家系圖列表</h2>
      {treeDataList.length === 0 ? (
        <p>❗ 尚未儲存任何家系圖。</p>
      ) : (
        <ul className="space-y-4">
          {treeDataList.map(({ familyName, versionId, data }) => (
            <li
              key={`${familyName}-${versionId}`}
              className="border p-4 bg-white rounded shadow"
            >
              <p><strong>👪 家族名稱:</strong> {familyName}</p>
              <p><strong>📦 版本:</strong> {versionId}</p>
              <pre className="bg-gray-100 p-2 mt-2 overflow-x-auto text-sm whitespace-pre-wrap">
                {JSON.stringify(data, null, 2)}
              </pre>
              {/* ✅ 加入家系圖呈現 */}
              {data.members && data.relationships ? (
                <div className="mt-4">
                    <h3 className="text-lg font-bold mb-2">🧬 家系圖</h3>
                    <FamilyTree familyData={data} />
                </div>
              ) : (
                <p className="text-sm text-red-500 mt-2">⚠️ 無法產生家系圖，缺少 members 或 relationships。</p>
              )}
              <button
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                onClick={() => deleteEntireFamily(currentUserId, familyName)}
                >
                🗑️ 刪除
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/*
<li
              key={`${familyName}-${versionId}`}
              className="border p-4 bg-white rounded shadow"
            >
              <p><strong>👪 家族名稱:</strong> {familyName}</p>
              <p><strong>📦 版本:</strong> {versionId}</p>
              <pre className="bg-gray-100 p-2 mt-2 overflow-x-auto text-sm whitespace-pre-wrap">
                {JSON.stringify(data, null, 2)}
              </pre>
              {/* ✅ 加入家系圖呈現 *//*}
              {data.members && data.relationships ? (
                <div className="mt-4">
                    <h3 className="text-lg font-bold mb-2">🧬 家系圖</h3>
                    <FamilyTree familyData={data} />
                </div>
              ) : (
                <p className="text-sm text-red-500 mt-2">⚠️ 無法產生家系圖，缺少 members 或 relationships。</p>
              )}
            </li>
*/