import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function FileUploadPage({ user, onLogout }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState('');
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

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    
    // 检查文件类型是否为PDF
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file);
      setUploadStatus('');
    } else {
      setSelectedFile(null);
      setUploadStatus('请选择PDF格式的文件');
    }
  };

  const handleUpload = () => {
    if (!selectedFile) {
      setUploadStatus('请先选择文件');
      return;
    }

    setUploadStatus('文件上传中...');
    
    // 模拟文件上传过程
    setTimeout(() => {
      setUploadStatus('文件上传成功！');
      
      // 模拟保存文件信息到系统中
      const fileInfo = {
        fileName: selectedFile.name,
        fileSize: selectedFile.size,
        uploadTime: new Date().toLocaleString(),
        fileType: selectedFile.type,
        userId: user.name,
        fileUrl: `/uploads/${user.name}_${Date.now()}_${selectedFile.name}` // 模拟文件URL
      };
      
      // 保存到localStorage以便后续查看
      let uploadedFiles = JSON.parse(localStorage.getItem('uploadedFiles') || '{}');
      if (!uploadedFiles[user.name]) {
        uploadedFiles[user.name] = [];
      }
      uploadedFiles[user.name].push(fileInfo);
      localStorage.setItem('uploadedFiles', JSON.stringify(uploadedFiles));
      
      // 3秒后清空上传状态
      setTimeout(() => {
        setUploadStatus('');
        setSelectedFile(null);
      }, 3000);
    }, 1500);
  };

  const goBack = () => {
    navigate('/student');
  };

  return (
    <div className="dashboard">
      {/* 顶部导航栏 */}
      <nav className="navbar">
        <div className="navbar-title">厦门大学保研小助手 - 材料上传</div>
        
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
        <div className="upload-container">
          <button className="back-button" onClick={goBack}>
            ← 返回
          </button>
          
          <h1 className="upload-title">材料上传</h1>
          
          <div className="upload-form">
            <div className="file-input-container">
              <label className="file-label">
                <input 
                  type="file" 
                  className="file-input" 
                  onChange={handleFileChange}
                  accept=".pdf"
                />
                <span className="file-button">选择PDF文件</span>
                {selectedFile && (
                  <span className="file-name">{selectedFile.name}</span>
                )}
              </label>
            </div>
            
            <button 
              className="upload-button" 
              onClick={handleUpload}
              disabled={!selectedFile}
            >
              上传文件
            </button>
            
            {uploadStatus && (
              <div className={`upload-status ${uploadStatus.includes('成功') ? 'success' : uploadStatus.includes('中') ? 'uploading' : 'error'}`}>
                {uploadStatus}
              </div>
            )}
          </div>
          
          <div className="upload-tips">
            <h3>上传提示：</h3>
            <ul>
              <li>支持PDF格式文件上传</li>
              <li>单个文件大小建议不超过20MB</li>
              <li>请确保上传的材料清晰可辨</li>
              <li>上传后可在"材料审核状态"中查看进度</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}

export default FileUploadPage;