import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loginType, setLoginType] = useState('student'); // student, counselor, admin
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!username || !password) {
      setError('请输入用户名和密码');
      return;
    }

    // 调用从App.jsx传入的登录处理函数
    if (onLogin) {
      const result = onLogin(username, password, loginType);
      
      if (result.success) {
        switch(loginType) {
          case 'admin':
            navigate('/admin');
            break;
          case 'counselor':
            navigate('/admin'); // 辅导员也跳转到管理员界面
            break;
          case 'student':
          default:
            navigate('/student');
            break;
        }
      } else {
        setError(result.message || '用户名或密码错误');
      }
    } else {
      setError('登录功能未配置');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="university-logo">
          <div className="logo-circle">
            <span className="logo-text">厦门大学</span>
          </div>
        </div>
        <h2 className="login-title">
          厦门大学保研小助手
        </h2>
        
        {/* 登录类型选择器 */}
        <div className="login-type-selector">
          <button 
            className={`login-type-btn ${loginType === 'student' ? 'active' : ''}`}
            onClick={() => setLoginType('student')}
          >
            学生登录
          </button>
          <button 
            className={`login-type-btn ${loginType === 'counselor' ? 'active' : ''}`}
            onClick={() => setLoginType('counselor')}
          >
            辅导员登录
          </button>
          <button 
            className={`login-type-btn ${loginType === 'admin' ? 'active' : ''}`}
            onClick={() => setLoginType('admin')}
          >
            管理员登录
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              className="login-input"
              placeholder={loginType === 'admin' ? '请输入管理员账号' : loginType === 'counselor' ? '请输入辅导员工号' : '请输入学号'}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
          </div>
          
          <div>
            <input
              type="password"
              className="login-input"
              placeholder="请输入密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          
          {error && (
            <div style={{ color: 'red', marginBottom: '15px', fontSize: '14px' }}>
              {error}
            </div>
          )}
          
          {/* 示例账号信息 */}
          <div style={{ margin: '15px 0', fontSize: '13px', color: '#666', textAlign: 'left' }}>
            <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>示例账号：</div>
            {loginType === 'student' && (
              <div>学号: student1001 / 密码: student123</div>
            )}
            {loginType === 'counselor' && (
              <div>工号: counselor101 / 密码: counselor123</div>
            )}
            {loginType === 'admin' && (
              <div>账号: admin / 密码: admin123</div>
            )}
          </div>
          
          <button type="submit" className="login-button">
            登录
          </button>
        </form>
        
        <div className="login-footer">
          严禁在本互联网非涉密平台传输、处理国家秘密。
          <br />
          请确认扫描上传、处理的文件资料不涉及国家秘密。
        </div>
      </div>
    </div>
  );
}

export default LoginPage;