import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function StudentDashboard({ user, onLogout }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const handlePersonalCenter = () => {
    setShowDropdown(false);
    navigate('/personal-center');
  };

  const handleFeatureClick = (featureName) => {
    // 根据点击的功能执行相应操作
    switch (featureName) {
      case '材料上传':
        navigate('/upload');
        break;
      case '查看状态':
        navigate('/status');
        break;
      case '查看分数':
        navigate('/grades');
        break;
      case '加分细则':
        navigate('/policy');
        break;
      default:
        break;
    }
  };

  return (
    <div className="dashboard">
      {/* 顶部导航栏 */}
      <nav className="navbar">
        <div className="navbar-title">厦门大学保研小助手 - 学生中心</div>
        
        {/* 用户菜单 */}
        <div className="user-menu">
          <div className="user-circle" onClick={toggleDropdown}>
            {user.name.charAt(0)}
          </div>
          {showDropdown && (
            <div className="user-dropdown">
              <div className="user-dropdown-item" onClick={handlePersonalCenter}>
                个人中心
              </div>
              <div className="user-dropdown-item" onClick={handleLogout}>
                安全退出
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* 主内容区域 */}
      <main className="main-content">
        {/* 欢迎信息 */}
        <section className="welcome-section">
          <h1 className="welcome-title">欢迎，{user.name}同学</h1>
          <p className="welcome-subtitle">
            这里是你的保研信息管理中心，你可以查看和管理你的保研相关信息。
          </p>
        </section>

        {/* 功能卡片网格 */}
        <div className="features-grid">
          {/* 材料上传 */}
          <div 
            className="feature-card" 
            onClick={() => handleFeatureClick('材料上传')}
          >
            <div className="feature-icon">📤</div>
            <h3 className="feature-title">材料上传</h3>
            <p className="feature-description">
              上传你的保研申请材料，包括成绩单、获奖证明等。
            </p>
          </div>

          {/* 查看上传材料状态 */}
          <div 
            className="feature-card" 
            onClick={() => handleFeatureClick('查看状态')}
          >
            <div className="feature-icon">📊</div>
            <h3 className="feature-title">材料审核状态</h3>
            <p className="feature-description">
              查看你上传材料的审核进度和结果。
            </p>
          </div>

          {/* 查看分数/排名 */}
          <div 
            className="feature-card" 
            onClick={() => handleFeatureClick('查看分数')}
          >
            <div className="feature-icon">📈</div>
            <h3 className="feature-title">成绩与排名</h3>
            <p className="feature-description">
              查看你的学习成绩、专业排名以及保研综合评分。
            </p>
          </div>

          {/* 查看保研加分细则 */}
          <div 
            className="feature-card" 
            onClick={() => handleFeatureClick('加分细则')}
          >
            <div className="feature-icon">📋</div>
            <h3 className="feature-title">加分细则</h3>
            <p className="feature-description">
              了解学校的保研加分政策和具体细则。
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default StudentDashboard;