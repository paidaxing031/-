import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminDashboard({ user, onLogout }) {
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

  const handleAdminFeatureClick = (featureName) => {
    // 根据点击的功能执行相应操作
    switch (featureName) {
      case '学生管理':
        navigate('/student-management');
        break;
      case '材料审核':
        navigate('/review');
        break;
      case '成绩管理':
        navigate('/grade-management');
        break;
      case '加分规则':
        alert('加分规则管理功能开发中...');
        break;
      default:
        break;
    }
  };

  return (
    <div className="dashboard">
      {/* 顶部导航栏 */}
      <nav className="navbar">
        <div className="navbar-title">厦门大学保研小助手 - 管理中心</div>
        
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
          <h1 className="welcome-title">欢迎，{user.name}老师</h1>
          <p className="welcome-subtitle">
            这里是管理员控制台，您可以管理学生信息、审核申请材料等。
          </p>
        </section>

        {/* 功能卡片网格 */}
        <div className="features-grid">
          {/* 学生管理 */}
          <div 
            className="feature-card" 
            onClick={() => handleAdminFeatureClick('学生管理')}
          >
            <div className="feature-icon">👥</div>
            <h3 className="feature-title">学生信息管理</h3>
            <p className="feature-description">
              查看和管理学生的基本信息、专业、班级等。
            </p>
          </div>

          {/* 材料审核 */}
          <div 
            className="feature-card" 
            onClick={() => handleAdminFeatureClick('材料审核')}
          >
            <div className="feature-icon">📋</div>
            <h3 className="feature-title">材料审核</h3>
            <p className="feature-description">
              审核学生上传的保研申请材料，进行评分和处理。
            </p>
          </div>

          {/* 成绩管理 */}
          <div 
            className="feature-card" 
            onClick={() => handleAdminFeatureClick('成绩管理')}
          >
            <div className="feature-icon">📊</div>
            <h3 className="feature-title">成绩管理</h3>
            <p className="feature-description">
              查看和管理学生的学习成绩、专业排名等信息。
            </p>
          </div>

          {/* 加分规则 */}
          <div 
            className="feature-card" 
            onClick={() => handleAdminFeatureClick('加分规则')}
          >
            <div className="feature-icon">⚙️</div>
            <h3 className="feature-title">加分规则管理</h3>
            <p className="feature-description">
              设置和管理保研加分政策和具体细则。
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;