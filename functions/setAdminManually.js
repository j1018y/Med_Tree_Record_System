const admin = require("firebase-admin");
const serviceAccount = require("./tree-7f572-firebase-adminsdk-fbsvc-ce8da56549.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: "tree-7f572" // ← 用你的實際 Firebase 專案 ID
});

const targetUid = "AC9yqe4ZoYSaaUoIvyo57s52yQl2";

admin.auth().setCustomUserClaims(targetUid, { admin: true })
  .then(() => {
    console.log(`✅ 使用者 ${targetUid} 已成功設為 admin`);
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ 設定失敗：", error);
    process.exit(1);
  });
