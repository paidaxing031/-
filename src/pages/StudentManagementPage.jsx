import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function StudentManagementPage({ user, onLogout }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [studentId, setStudentId] = useState('');
  const [studentInfo, setStudentInfo] = useState(null);
  const [searchError, setSearchError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editedInfo, setEditedInfo] = useState({});
  const navigate = useNavigate();

  // 切换用户下拉菜单
  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  // 退出登录
  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  // 个人中心功能
  const handlePersonalCenter = () => {
    setShowDropdown(false);
    navigate('/personal-center');
  };

  // 返回管理员仪表盘
  const goBack = () => {
    navigate('/admin');
  };

  // 模拟学生数据
  const mockStudents = {
    'student1001': {
      id: 'student1001',
      name: '张三',
      gender: '男',
      major: '计算机科学与技术',
      class: '计科1班',
      admissionYear: '2022',
      email: 'zhangsan@example.com',
      phone: '13800138001',
      gpa: 3.85,
      ranking: 5,
      totalStudents: 120
    },
    'student1002': {
      id: 'student1002',
      name: '李四',
      gender: '女',
      major: '软件工程',
      class: '软件1班',
      admissionYear: '2022',
      email: 'lisi@example.com',
      phone: '13800138002',
      gpa: 3.72,
      ranking: 12,
      totalStudents: 120
    },
    'student1003': {
      id: 'student1003',
      name: '王五',
      gender: '男',
      major: '计算机科学与技术',
      class: '计科2班',
      admissionYear: '2022',
      email: 'wangwu@example.com',
      phone: '13800138003',
      gpa: 3.92,
      ranking: 3,
      totalStudents: 120
    }
  };

  // 搜索学生信息
  const searchStudent = () => {
    if (!studentId.trim()) {
      setSearchError('请输入学生学号');
      return;
    }

    // 清除之前的错误和信息
    setSearchError('');
    setStudentInfo(null);

    // 模拟搜索延迟
    setTimeout(() => {
      // 尝试从localStorage获取数据
      const storedStudents = JSON.parse(localStorage.getItem('students') || '{}');
      let foundStudent = null;

      // 优先从localStorage获取
      if (storedStudents[studentId]) {
        foundStudent = storedStudents[studentId];
      } 
      // 如果localStorage中没有，从模拟数据中获取
      else if (mockStudents[studentId]) {
        foundStudent = mockStudents[studentId];
      }

      if (foundStudent) {
        setStudentInfo(foundStudent);
        setEditedInfo({...foundStudent}); // 初始化编辑信息
        setIsEditing(false);
      } else {
        setSearchError(`未找到学号为 ${studentId} 的学生`);
      }
    }, 500);
  };

  // 进入编辑模式
  const startEditing = () => {
    setIsEditing(true);
  };

  // 保存编辑后的信息
  const saveChanges = () => {
    // 保存到localStorage
    const storedStudents = JSON.parse(localStorage.getItem('students') || '{}');
    storedStudents[editedInfo.id] = editedInfo;
    localStorage.setItem('students', JSON.stringify(storedStudents));

    // 更新显示
    setStudentInfo(editedInfo);
    setIsEditing(false);
    alert('学生信息已更新');
  };

  // 取消编辑
  const cancelEditing = () => {
    if (studentInfo) {
      setEditedInfo({...studentInfo});
    }
    setIsEditing(false);
  };

  // 处理输入变化
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 处理学号输入
  const handleStudentIdChange = (e) => {
    setStudentId(e.target.value);
    if (e.target.value.trim()) {
      setSearchError('');
    }
  };

  // 处理回车键搜索
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchStudent();
    }
  };

  return (
    <div className="dashboard">
      {/* 顶部导航栏 */}
      <nav className="navbar">
        <div className="navbar-title">厦门大学保研小助手 - 学生信息管理</div>
        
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
        <div className="student-management-container">
          <button className="back-button" onClick={goBack}>
            ← 返回管理中心
          </button>
          
          <h1 className="management-title">学生信息管理</h1>
          
          {/* 学号搜索区域 */}
          <div className="search-container">
            <div style={{display: 'flex', gap: '16px', alignItems: 'flex-end', marginBottom: '20px'}}>
              <div className="search-input-wrapper">
                <label htmlFor="studentId">学生学号</label>
                <input
                  type="text"
                  id="studentId"
                  placeholder="请输入学生学号（如：student1001）"
                  value={studentId}
                  onChange={handleStudentIdChange}
                  onKeyPress={handleKeyPress}
                  className="search-input"
                />
              </div>
              <button 
                className="search-button" 
                onClick={searchStudent}
                style={{alignSelf: 'flex-end', height: '48px'}}
              >
                搜索
              </button>
            </div>
            
            {searchError && (
              <div className="error-message">{searchError}</div>
            )}
          </div>

          {/* 学生信息显示区域 */}
          {studentInfo && (
            <div className="student-info-container">
              <div className="student-info-header">
                <h2>{studentInfo.name} 的详细信息</h2>
                {!isEditing ? (
                  <button className="edit-button" onClick={startEditing}>
                    编辑信息
                  </button>
                ) : (
                  <div className="action-buttons">
                    <button className="save-button" onClick={saveChanges}>
                      保存
                    </button>
                    <button className="cancel-button" onClick={cancelEditing}>
                      取消
                    </button>
                  </div>
                )}
              </div>

              <div className="student-info-grid">
                <div className="info-item">
                  <label>学号：</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="id"
                      value={editedInfo.id}
                      onChange={handleInputChange}
                      disabled
                    />
                  ) : (
                    <span>{studentInfo.id}</span>
                  )}
                </div>

                <div className="info-item">
                  <label>姓名：</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="name"
                      value={editedInfo.name}
                      onChange={handleInputChange}
                    />
                  ) : (
                    <span>{studentInfo.name}</span>
                  )}
                </div>

                <div className="info-item">
                  <label>性别：</label>
                  {isEditing ? (
                    <select
                      name="gender"
                      value={editedInfo.gender}
                      onChange={handleInputChange}
                    >
                      <option value="男">男</option>
                      <option value="女">女</option>
                    </select>
                  ) : (
                    <span>{studentInfo.gender}</span>
                  )}
                </div>

                <div className="info-item">
                  <label>专业：</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="major"
                      value={editedInfo.major}
                      onChange={handleInputChange}
                    />
                  ) : (
                    <span>{studentInfo.major}</span>
                  )}
                </div>

                <div className="info-item">
                  <label>班级：</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="class"
                      value={editedInfo.class}
                      onChange={handleInputChange}
                    />
                  ) : (
                    <span>{studentInfo.class}</span>
                  )}
                </div>

                <div className="info-item">
                  <label>入学年份：</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="admissionYear"
                      value={editedInfo.admissionYear}
                      onChange={handleInputChange}
                    />
                  ) : (
                    <span>{studentInfo.admissionYear}</span>
                  )}
                </div>

                <div className="info-item">
                  <label>邮箱：</label>
                  {isEditing ? (
                    <input
                      type="email"
                      name="email"
                      value={editedInfo.email}
                      onChange={handleInputChange}
                    />
                  ) : (
                    <span>{studentInfo.email}</span>
                  )}
                </div>

                <div className="info-item">
                  <label>电话：</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="phone"
                      value={editedInfo.phone}
                      onChange={handleInputChange}
                    />
                  ) : (
                    <span>{studentInfo.phone}</span>
                  )}
                </div>

                <div className="info-item">
                  <label>平均绩点：</label>
                  <span>{studentInfo.gpa}</span>
                </div>

                <div className="info-item">
                  <label>专业排名：</label>
                  <span>{studentInfo.ranking}/{studentInfo.totalStudents} (前{(studentInfo.ranking/studentInfo.totalStudents*100).toFixed(1)}%)</span>
                </div>
              </div>
            </div>
          )}

          {/* 提示信息 */}
          <div className="management-tips">
            <h3>使用说明</h3>
            <ul>
              <li>在搜索框中输入学生学号，点击搜索按钮或按回车键查询学生信息。</li>
              <li>点击"编辑信息"按钮可以修改学生的基本信息。</li>
              <li>修改完成后点击"保存"按钮保存更改，或点击"取消"按钮放弃更改。</li>
              <li>学号为系统唯一标识，不可修改。</li>
              <li>平均绩点和排名信息由系统自动计算，不可手动修改。</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}

export default StudentManagementPage;