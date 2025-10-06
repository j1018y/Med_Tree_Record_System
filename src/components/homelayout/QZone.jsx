import React from "react";
import swimmingImg from "../../assets/boyo.jpg";
import classImg from "../../assets/class.png";
import playGroundImg from "../../assets/playground.png";

const QZone = () => {
  return (
    <div className="bg-base-200 p-3">
      <h1 className="font-bold mb-5 text-[1.1rem] text-gray-800">關於我們</h1>
      <div className="space-y-5">
        <img src={swimmingImg}/>
        <p className="text-gray-500 text-sm">
一、宗旨：<br/>
提升偏鄉資源不足孩子的學習成就與自信心，讓他們未來有選擇職業和生活模式的能力。<br/>
<br/>
二、使命：<br/>
以教育與社工雙軌服務，協助偏鄉弱勢兒童自立脫貧，打造希望家園。<br/>
<br/>
三、價值觀：<br/>
教育公平、全人關懷、專業陪伴、知識回饋<br/>
<br/>
四、願景：<br/>
教育脫貧，讓知識帶希望回家<br/>
<br/>
五、服務內容：<br/>
1. 教育服務：<br/>
&nbsp;&nbsp;&nbsp;&nbsp;打破統一教學，依學生個人學習起點制定個別化教學策略，提升學童基本能力。<br/>
2. 社工輔導服務：<br/>
&nbsp;&nbsp;&nbsp;&nbsp;協助學童排除個人、家庭與環境因素干擾，穩定其學習與生活狀態，陪伴其面對成長議題。<br/>
3. 畢業生追蹤服務：<br/>
&nbsp;&nbsp;&nbsp;&nbsp;持續提供國中畢業生升學與就業輔導，確保弱勢學童接受完整且連貫的支持與陪伴。<br/>
4. 社區合作與資源連結：<br/>
&nbsp;&nbsp;&nbsp;&nbsp;跨域整合社會資源，培育社區師資、開發教材、拓展孩子視野。<br/>
5. 公益推廣與倡議：<br/>
&nbsp;&nbsp;&nbsp;&nbsp;號召社會力量一同投入教育公平與貧窮循環的解決行動。<br/>
<br/>
歡迎社會各界共同參與，讓更多偏鄉孩子擁有翻轉未來的可能！<br/>
<br/>
愛心捐款資訊：<br/>
<br/>
<br/>
・接受全新或良好狀態之文具、書籍、教育用品與日常生活用品。<br/>
・請事先聯絡博幼基金會確認捐物需求與寄送方式。<br/>
・地址：請依博幼官網公告之實體聯絡地址寄送（※此處請依實際資訊更新）<br/>
<br/>

       </p>
        {/* <img src={classImg} alt="classImg" />
        <img src={playGroundImg} alt="playGroundImg" /> */}
      </div>
    </div>
  );
};

export default QZone;
