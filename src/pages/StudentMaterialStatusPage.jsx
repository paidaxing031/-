import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function StudentMaterialStatusPage({ user, onLogout }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [myFiles, setMyFiles] = useState([]);
  const [showPDFViewer, setShowPDFViewer] = useState(false);
  const [selectedPDF, setSelectedPDF] = useState(null);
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

  const goBack = () => {
    navigate('/student');
  };

  // 获取当前学生的上传文件及状态
  useEffect(() => {
    const uploadedFiles = JSON.parse(localStorage.getItem('uploadedFiles') || '{}');
    
    // 如果当前学生有上传文件
    if (uploadedFiles[user.name]) {
      // 获取审核状态信息
      const reviewStatuses = JSON.parse(localStorage.getItem('reviewStatuses') || '{}');
      
      // 为每个文件添加审核状态
      const filesWithStatus = uploadedFiles[user.name].map(file => {
        // 如果没有状态信息，默认为'审核中'
        const status = reviewStatuses[file.fileName] || {
          status: 'pending', // pending: 审核中, approved: 已通过, rejected: 未通过
          reviewTime: '',
          comments: ''
        };
        
        return {
          ...file,
          reviewStatus: status
        };
      });
      
      setMyFiles(filesWithStatus);
    } else {
      // 如果没有文件，显示一些模拟数据
      const mockFiles = [
        {
          fileName: '成绩单.pdf',
          fileSize: 2500000,
          uploadTime: '2024-01-15 14:30:00',
          fileType: 'application/pdf',
          userId: user.name,
          fileUrl: '/mock-files/transcript.pdf',
          reviewStatus: {
            status: 'pending',
            reviewTime: '',
            comments: ''
          }
        },
        {
          fileName: '获奖证明.pdf',
          fileSize: 1800000,
          uploadTime: '2024-01-15 14:35:00',
          fileType: 'application/pdf',
          userId: user.name,
          fileUrl: '/mock-files/award.pdf',
          reviewStatus: {
            status: 'approved',
            reviewTime: '2024-01-16 09:20:00',
            comments: '材料齐全，符合要求'
          }
        }
      ];
      setMyFiles(mockFiles);
    }
  }, [user.name, navigate]);

  // 格式化文件大小
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // 查看PDF文件
  const viewPDF = (file) => {
    const samplePDFUrl = 'https://www.africau.edu/images/default/sample.pdf';
    setSelectedPDF(samplePDFUrl);
    setShowPDFViewer(true);
  };

  // 获取状态显示文本
  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return '审核中';
      case 'approved':
        return '已通过';
      case 'rejected':
        return '未通过';
      default:
        return '未知状态';
    }
  };

  // 获取状态样式类名
  const getStatusClass = (status) => {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'approved':
        return 'status-approved';
      case 'rejected':
        return 'status-rejected';
      default:
        return '';
    }
  };

  return (
    <div className="dashboard">
      {/* 顶部导航栏 */}
      <nav className="navbar">
        <div className="navbar-title">厦门大学保研小助手 - 材料审核状态</div>
        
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
        <div className="review-container">
          <button className="back-button" onClick={goBack}>
            ← 返回仪表盘
          </button>
          
          <h1 className="review-title">材料审核状态</h1>
          
          {myFiles.length > 0 ? (
            <div className="files-table">
              <table>
                <thead>
                  <tr>
                    <th>文件名</th>
                    <th>文件大小</th>
                    <th>上传时间</th>
                    <th>审核状态</th>
                    <th>审核时间</th>
                    <th>审核意见</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {myFiles.map((file, index) => (
                    <tr key={index}>
                      <td>{file.fileName}</td>
                      <td>{formatFileSize(file.fileSize)}</td>
                      <td>{file.uploadTime}</td>
                      <td>
                        <span className={`status-badge ${getStatusClass(file.reviewStatus.status)}`}>
                          {getStatusText(file.reviewStatus.status)}
                        </span>
                      </td>
                      <td>{file.reviewStatus.reviewTime || '-'}</td>
                      <td>{file.reviewStatus.comments || '-'}</td>
                      <td>
                        <button 
                          className="view-pdf-button"
                          onClick={() => viewPDF(file)}
                        >
                          查看
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="no-data">
              暂无上传材料
            </div>
          )}
        </div>
      </main>

      {/* PDF查看器模态框 */}
      {showPDFViewer && (
        <div className="pdf-modal" onClick={() => setShowPDFViewer(false)}>
          <div className="pdf-modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="pdf-close-button" 
              onClick={() => setShowPDFViewer(false)}
            >
              ×
            </button>
            <iframe 
              src={selectedPDF} 
              title="PDF Viewer" 
              width="100%" 
              height="600px"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentMaterialStatusPage;