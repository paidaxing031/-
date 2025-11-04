import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import PolicyDetail from './pages/PolicyDetail';
import FileUploadPage from './pages/FileUploadPage';
import AdminMaterialReviewPage from './pages/AdminMaterialReviewPage';
import StudentMaterialStatusPage from './pages/StudentMaterialStatusPage';
import StudentGradeRankingPage from './pages/StudentGradeRankingPage';
import StudentManagementPage from './pages/StudentManagementPage';
import AdminGradeManagementPage from './pages/AdminGradeManagementPage';
import PersonalCenter from './pages/PersonalCenter';
import './App.css';

// 模拟用户数据 - 包含学生、辅导员和管理员三种角色
const mockUsers = {
  // 学生账号
  'student1001': { password: 'student123', role: 'student', name: '张三' },
  'student1002': { password: 'student123', role: 'student', name: '李四' },
  // 辅导员账号
  'counselor101': { password: 'counselor123', role: 'counselor', name: '王辅导员' },
  'counselor102': { password: 'counselor123', role: 'counselor', name: '李辅导员' },
  // 管理员账号
  'admin': { password: 'admin123', role: 'admin', name: '系统管理员' }
};

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (username, password, loginType) => {
    // 验证用户名和密码
    if (mockUsers[username] && mockUsers[username].password === password) {
      // 验证登录类型与用户角色是否匹配
      if (mockUsers[username].role === loginType) {
        setCurrentUser(mockUsers[username]);
        return { success: true, role: mockUsers[username].role };
      } else {
        return { success: false, message: '登录类型与账号角色不匹配' };
      }
    }
    return { success: false, message: '用户名或密码错误' };
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={
            currentUser ? (
              currentUser.role === 'admin' || currentUser.role === 'counselor' ? (
                <AdminDashboard user={currentUser} onLogout={handleLogout} />
              ) : (
                <StudentDashboard user={currentUser} onLogout={handleLogout} />
              )
            ) : (
              <LoginPage onLogin={handleLogin} />
            )
          } />
          <Route path="/login" element={
            currentUser ? (
              currentUser.role === 'teacher' ? (
                <Navigate to="/" replace />
              ) : (
                <Navigate to="/" replace />
              )
            ) : (
              <LoginPage onLogin={handleLogin} />
            )
          } />
          <Route path="/student" element={
            currentUser && currentUser.role === 'student' ? (
              <StudentDashboard user={currentUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          <Route path="/admin" element={
            currentUser && (currentUser.role === 'admin' || currentUser.role === 'counselor') ? (
              <AdminDashboard user={currentUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          
          {/* 推免细则页面路由 */}
          <Route path="/policy" element={
            currentUser ? (
              <PolicyDetail />
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          
          {/* 文件上传页面路由 */}
          <Route path="/upload" element={
            currentUser && currentUser.role === 'student' ? (
              <FileUploadPage user={currentUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          
          {/* 学生材料审核状态页面路由 */}
          <Route path="/status" element={
            currentUser && currentUser.role === 'student' ? (
              <StudentMaterialStatusPage user={currentUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          
          {/* 学生成绩与排名页面路由 */}
          <Route path="/grades" element={
            currentUser && currentUser.role === 'student' ? (
              <StudentGradeRankingPage user={currentUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          
          {/* 材料审核页面路由 */}
          <Route path="/review" element={
            currentUser && (currentUser.role === 'admin' || currentUser.role === 'counselor') ? (
              <AdminMaterialReviewPage user={currentUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          
          {/* 个人中心页面路由 */}
          <Route path="/personal-center" element={
            currentUser ? (
              <PersonalCenter user={currentUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          
          {/* 学生管理页面路由 */}
          <Route path="/student-management" element={
            currentUser && (currentUser.role === 'admin' || currentUser.role === 'counselor') ? (
              <StudentManagementPage user={currentUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          
          <Route path="/grade-management" element={
            currentUser && (currentUser.role === 'admin' || currentUser.role === 'counselor') ? (
              <AdminGradeManagementPage user={currentUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          
          {/* 辅导员路由 - 重定向到管理员界面 */}
          <Route path="/counselor" element={
            currentUser && currentUser.role === 'counselor' ? (
              <Navigate to="/admin" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;