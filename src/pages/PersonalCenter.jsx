import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function PersonalCenter({ user, onLogout }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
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
    // 已经在个人中心页面，不需要额外操作
  };

  const goBack = () => {
    if (user.role === 'student') {
      navigate('/student');
    } else {
      navigate('/admin');
    }
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    
    // 简单的密码验证逻辑
    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordMessage('请填写所有密码字段');
      return;
    }
    
    // 模拟验证当前密码
    // 实际应用中，这里应该调用API进行验证
    if (currentPassword !== 'student123' && currentPassword !== 'counselor123' && currentPassword !== 'admin123') {
      setPasswordMessage('当前密码错误');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      setPasswordMessage('两次输入的新密码不一致');
      return;
    }
    
    if (newPassword.length < 6) {
      setPasswordMessage('新密码长度不能少于6位');
      return;
    }
    
    // 模拟密码修改成功
    setPasswordMessage('密码修改成功！');
    setTimeout(() => {
      setShowPasswordModal(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordMessage('');
    }, 1500);
  };

  // 模拟用户详细信息
  const getUserDetails = () => {
    // 根据用户角色提供不同的详细信息
    if (user.role === 'student') {
      return {
        id: 'student1001', // 假设当前登录学生的学号
        major: '计算机科学与技术',
        class: '计科1班',
        phone: '13800138001',
        email: 'zhangsan@example.com',
        enrollmentYear: '2021',
        gpa: '3.85',
        ranking: '1/50',
        status: '在读'
      };
    } else if (user.role === 'counselor') {
      return {
        id: 'counselor101',
        department: '计算机科学与技术学院',
        phone: '13900139001',
        email: 'wangcounselor@example.com',
        position: '辅导员',
        office: '学生事务办公室'
      };
    } else {
      // admin
      return {
        id: 'admin',
        department: '系统管理部',
        phone: '13900139000',
        email: 'admin@example.com',
        position: '系统管理员',
        accessLevel: '最高权限'
      };
    }
  };

  const userDetails = getUserDetails();

  return (
    <div className="dashboard">
      {/* 顶部导航栏 */}
      <nav className="navbar">
        <div className="navbar-title">
          厦门大学保研小助手 - {user.role === 'student' ? '个人中心' : '管理员个人中心'}
        </div>
        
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
        <div className="personal-center-container">
          <button className="back-button" onClick={goBack}>
            ← 返回仪表盘
          </button>
          
          <h1 className="personal-center-title">个人信息</h1>
          
          {/* 用户信息卡片 */}
          <div className="user-profile-card">
            {/* 用户头像区域 */}
            <div className="profile-header">
              <div className="user-avatar">
                {user.name.charAt(0)}
              </div>
              <div className="profile-info">
                <h2 className="user-name">{user.name}</h2>
                <p className="user-role">
                  {user.role === 'student' ? '学生' : user.role === 'counselor' ? '辅导员' : '管理员'}
                </p>
              </div>
              <button 
                className="change-password-btn"
                onClick={() => setShowPasswordModal(true)}
              >
                修改密码
              </button>
            </div>
            
            {/* 用户详细信息 */}
            <div className="user-details">
              <div className="detail-section">
                <div className="detail-row">
                  <span className="detail-label">{user.role === 'student' ? '学号' : '工号/账号'}:</span>
                  <span className="detail-value">{userDetails.id}</span>
                </div>
                
                <div className="detail-row">
                  <span className="detail-label">角色:</span>
                  <span className="detail-value">
                    {user.role === 'student' ? '学生' : user.role === 'counselor' ? '辅导员' : '管理员'}
                  </span>
                </div>
                
                {user.role === 'student' && (
                  <>
                    <div className="detail-row">
                      <span className="detail-label">专业:</span>
                      <span className="detail-value">{userDetails.major}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">班级:</span>
                      <span className="detail-value">{userDetails.class}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">入学年份:</span>
                      <span className="detail-value">{userDetails.enrollmentYear}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">GPA:</span>
                      <span className="detail-value">{userDetails.gpa}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">专业排名:</span>
                      <span className="detail-value">{userDetails.ranking}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">学籍状态:</span>
                      <span className={`detail-value status-${userDetails.status === '在读' ? 'active' : 'inactive'}`}>
                        {userDetails.status}
                      </span>
                    </div>
                  </>
                )}
                
                {(user.role === 'admin' || user.role === 'counselor') && (
                  <>
                    <div className="detail-row">
                      <span className="detail-label">部门:</span>
                      <span className="detail-value">{userDetails.department}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">职位:</span>
                      <span className="detail-value">{userDetails.position}</span>
                    </div>
                    {user.role === 'counselor' && (
                      <div className="detail-row">
                        <span className="detail-label">办公地点:</span>
                        <span className="detail-value">{userDetails.office}</span>
                      </div>
                    )}
                    {user.role === 'admin' && (
                      <div className="detail-row">
                        <span className="detail-label">权限等级:</span>
                        <span className="detail-value">{userDetails.accessLevel}</span>
                      </div>
                    )}
                  </>
                )}
              </div>
              
              <div className="detail-section">
                <div className="detail-row">
                  <span className="detail-label">联系电话:</span>
                  <span className="detail-value">{userDetails.phone}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">电子邮箱:</span>
                  <span className="detail-value">{userDetails.email}</span>
                </div>
                
                {/* 操作日志 - 仅管理员和辅导员可见 */}
                {(user.role === 'admin' || user.role === 'counselor') && (
                  <div className="operation-history">
                    <h3>最近操作记录</h3>
                    <div className="history-list">
                      <div className="history-item">
                        <span className="history-time">2024-01-16 10:30</span>
                        <span className="history-action">审核了学生材料</span>
                      </div>
                      <div className="history-item">
                        <span className="history-time">2024-01-16 09:15</span>
                        <span className="history-action">更新了学生成绩</span>
                      </div>
                      <div className="history-item">
                        <span className="history-time">2024-01-15 16:45</span>
                        <span className="history-action">登录系统</span>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* 申请状态 - 仅学生可见 */}
                {user.role === 'student' && (
                  <div className="application-status">
                    <h3>保研申请状态</h3>
                    <div className="status-card">
                      <div className="status-header">
                        <span className="status-title">申请进度</span>
                        <span className="status-badge status-pending">审核中</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: '60%' }}></div>
                      </div>
                      <div className="progress-steps">
                        <div className="step completed">材料提交</div>
                        <div className="step completed">初步审核</div>
                        <div className="step current">院系审核</div>
                        <div className="step">学校审核</div>
                        <div className="step">公示</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* 系统通知 */}
          <div className="notifications-section">
            <h2>系统通知</h2>
            <div className="notification-list">
              <div className="notification-item unread">
                <span className="notification-dot"></span>
                <div className="notification-content">
                  <h4 className="notification-title">保研政策更新通知</h4>
                  <p className="notification-text">2024年保研政策已更新，请及时查看相关细则。</p>
                  <span className="notification-time">2024-01-15 14:30</span>
                </div>
              </div>
              <div className="notification-item">
                <div className="notification-content">
                  <h4 className="notification-title">系统维护通知</h4>
                  <p className="notification-text">系统将于2024年1月20日凌晨2:00-4:00进行例行维护，请提前做好准备。</p>
                  <span className="notification-time">2024-01-14 09:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* 修改密码弹窗 */}
      {showPasswordModal && (
        <div className="modal-overlay" onClick={() => setShowPasswordModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>修改密码</h3>
            <form onSubmit={handlePasswordChange}>
              <div className="form-group">
                <label>当前密码</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="请输入当前密码"
                  required
                />
              </div>
              <div className="form-group">
                <label>新密码</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="请输入新密码"
                  required
                />
              </div>
              <div className="form-group">
                <label>确认新密码</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="请再次输入新密码"
                  required
                />
              </div>
              {passwordMessage && (
                <div className={`password-message ${passwordMessage.includes('成功') ? 'success' : 'error'}`}>
                  {passwordMessage}
                </div>
              )}
              <div className="modal-actions">
                <button type="button" onClick={() => setShowPasswordModal(false)}>取消</button>
                <button type="submit">确认修改</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default PersonalCenter;