import React, { useContext } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { app } from '../../firebase/firebase.config';
import { AuthContext } from '../../provider/AuthProvider';

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

const SocialLogin = () => {
  const { setUser } = useContext(AuthContext);

  const handleGoogleLogin = () => {
    signInWithPopup(auth, googleProvider)
      .then(async (result) => {
        setUser(result.user);
        alert('Google 登入成功！');

        // 🔍 加上這段來檢查是否為 admin
        const idTokenResult = await auth.currentUser.getIdTokenResult(true); // true → 強制刷新 token
        const isAdmin = idTokenResult.claims.admin;

        if (isAdmin) {
          alert("✅ 你是管理員！");
        } else {
          alert("👤 你是一般使用者");
        }
      })
      .catch((error) => {
        alert(error.message);
      });
  };

  return (
    <div>
      <h2 className="font-bold mb-5 text-[1.1rem]">其他登入</h2>
      <div className="space-y-3">
        <button onClick={handleGoogleLogin} className="btn w-full btn-outline btn-secondary text-[1rem]">
          <FcGoogle size={24} /> Google 登入
        </button>
      </div>
    </div>
  );
};

export default SocialLogin;



// import React from 'react';
// import { FaGithub } from 'react-icons/fa';
// import { FcGoogle } from 'react-icons/fc';

// const SocialLogin = () => {
//     return (
//         <div>
//             <h2 className='font-bold mb-5'>Log in with </h2>
//             <div className='space-y-3'>
//                 <button className='btn w-full btn-outline btn-secondary'><FcGoogle size={24} /> Login with Google</button>
//                 <button className='btn w-full btn-outline btn-primary'><FaGithub size={24}/> Login with Github</button>
//             </div>
//         </div>
//     );
// };

// export default SocialLogin;