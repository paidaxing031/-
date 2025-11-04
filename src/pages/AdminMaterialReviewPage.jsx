import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminMaterialReviewPage({ user, onLogout }) {
  const [studentFiles, setStudentFiles] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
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

  // 获取所有学生上传的文件
  useEffect(() => {
    const uploadedFiles = JSON.parse(localStorage.getItem('uploadedFiles') || '{}');
    
    // 转换为可显示的格式
    const students = Object.keys(uploadedFiles).map(studentName => ({
      name: studentName,
      files: uploadedFiles[studentName]
    }));
    
    // 如果没有数据，创建一些模拟数据
    if (students.length === 0) {
      const mockData = [
        {
          name: '张三',
          files: [
            {
              fileName: '张三成绩单.pdf',
              fileSize: 2500000,
              uploadTime: '2024-01-15 14:30:00',
              fileType: 'application/pdf',
              userId: '张三',
              fileUrl: '/mock-files/zhangsan_transcript.pdf'
            },
            {
              fileName: '张三获奖证明.pdf',
              fileSize: 1800000,
              uploadTime: '2024-01-15 14:35:00',
              fileType: 'application/pdf',
              userId: '张三',
              fileUrl: '/mock-files/zhangsan_award.pdf'
            }
          ]
        },
        {
          name: '李四',
          files: [
            {
              fileName: '李四成绩单.pdf',
              fileSize: 3200000,
              uploadTime: '2024-01-16 10:15:00',
              fileType: 'application/pdf',
              userId: '李四',
              fileUrl: '/mock-files/lisi_transcript.pdf'
            }
          ]
        }
      ];
      setStudentFiles(mockData);
    } else {
      setStudentFiles(students);
    }
  }, []);

  // 查看学生的文件列表
  const viewStudentFiles = (student) => {
    setSelectedStudent(student);
  };

  // 查看PDF文件
  const viewPDF = (file) => {
    // 在实际应用中，这里应该使用真实的PDF文件URL
    // 由于是模拟环境，我们使用一个示例PDF
    const samplePDFUrl = 'https://www.africau.edu/images/default/sample.pdf';
    setSelectedPDF(samplePDFUrl);
    setShowPDFViewer(true);
  };

  // 关闭PDF查看器
  const closePDFViewer = () => {
    setShowPDFViewer(false);
    setSelectedPDF(null);
  };

  // 返回上一级
  const goBack = () => {
    setSelectedStudent(null);
  };

  // 返回管理员仪表盘
  const returnToDashboard = () => {
    navigate('/admin');
  };

  // 格式化文件大小
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="dashboard">
      {/* 顶部导航栏 */}
      <nav className="navbar">
        <div className="navbar-title">厦门大学保研小助手 - 材料审核</div>
        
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
          <button className="back-button" onClick={selectedStudent ? goBack : returnToDashboard}>
            ← {selectedStudent ? '返回学生列表' : '返回仪表盘'}
          </button>
          
          <h1 className="review-title">材料审核</h1>
          
          {!selectedStudent ? (
            // 学生列表视图
            <div className="students-list">
              <h2>学生列表</h2>
              <div className="students-grid">
                {studentFiles.map((student, index) => (
                  <div 
                    key={index} 
                    className="student-card"
                    onClick={() => viewStudentFiles(student)}
                  >
                    <h3>{student.name}</h3>
                    <p>上传文件数量: {student.files.length}</p>
                  </div>
                ))}
              </div>
              
              {studentFiles.length === 0 && (
                <div className="no-data">
                  暂无学生上传材料
                </div>
              )}
            </div>
          ) : (
            // 学生文件列表视图
            <div className="student-files-list">
              <h2>{selectedStudent.name}的上传材料</h2>
              <div className="files-table">
                <table>
                  <thead>
                    <tr>
                      <th>文件名</th>
                      <th>文件大小</th>
                      <th>上传时间</th>
                      <th>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedStudent.files.map((file, index) => (
                      <tr key={index}>
                        <td>{file.fileName}</td>
                        <td>{formatFileSize(file.fileSize)}</td>
                        <td>{file.uploadTime}</td>
                        <td>
                          <button 
                            className="view-pdf-button"
                            onClick={() => viewPDF(file)}
                          >
                            查看PDF
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* PDF查看器模态框 */}
      {showPDFViewer && selectedPDF && (
        <div className="pdf-viewer-modal" onClick={closePDFViewer}>
          <div className="pdf-viewer-content" onClick={(e) => e.stopPropagation()}>
            <div className="pdf-viewer-header">
              <h3>PDF查看器</h3>
              <button className="close-button" onClick={closePDFViewer}>
                ×
              </button>
            </div>
            <div className="pdf-viewer-body">
              <embed 
                src={selectedPDF} 
                type="application/pdf" 
                className="pdf-embed"
                width="100%" 
                height="600px"
              />
              <div className="pdf-fallback">
                <p>您的浏览器不支持嵌入式PDF查看。</p>
                <a href={selectedPDF} target="_blank" rel="noopener noreferrer">
                  在新窗口中打开PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminMaterialReviewPage;