/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

// Create and deploy your first functions
// https://firebase.google.com/docs/functions/get-started

const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();

exports.setAdminRole = functions.https.onRequest(async (req, res) => {
  const idToken = req.headers.authorization?.split("Bearer ")[1];

  if (!idToken) {
    return res.status(401).send("未提供授權 token");
  }

  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    if (!decodedToken.admin) {
      return res.status(403).send("你不是管理員");
    }

    const { uid } = req.body;

    await admin.auth().setCustomUserClaims(uid, { admin: true });

    return res.status(200).send(`使用者 ${uid} 已設為 admin`);
  } catch (error) {
    return res.status(500).send(`錯誤：${error.message}`);
  }
});

// // 可透過前端呼叫的 HTTPS Callable Function
// exports.setAdminRole = functions.https.onCall(async (data, context) => {
//   // 只有目前登入者具有 admin 權限時才可設定他人為 admin
//   if (!(context.auth && context.auth.token.admin)) {
//     throw new functions.https.HttpsError(
//       "permission-denied",
//       "只有管理員可以設定 admin 權限"
//     );
//   }

//   const uid = data.uid;

//   try {
//     await admin.auth().setCustomUserClaims(uid, { admin: true });
//     return { message: `使用者 ${uid} 已成功設為 admin` };
//   } catch (error) {
//     throw new functions.https.HttpsError("unknown", error.message);
//   }
// });



