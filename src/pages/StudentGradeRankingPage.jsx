import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function StudentGradeRankingPage({ user, onLogout }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [semesterGrades, setSemesterGrades] = useState([]);
  const [overallGPA, setOverallGPA] = useState(0);
  const [majorRanking, setMajorRanking] = useState(0);
  const [totalStudents, setTotalStudents] = useState(0);
  const [loading, setLoading] = useState(true);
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

  // 返回学生仪表盘
  const goBack = () => {
    navigate('/student');
  };

  // 从localStorage获取成绩数据或创建模拟数据
  useEffect(() => {
    // 模拟加载过程
    setTimeout(() => {
      // 尝试从localStorage获取数据
      const storedGrades = localStorage.getItem(`grades_${user.name}`);
      const storedRanking = localStorage.getItem(`ranking_${user.name}`);
      
      if (storedGrades && storedRanking) {
        try {
          const gradesData = JSON.parse(storedGrades);
          const rankingData = JSON.parse(storedRanking);
          
          setSemesterGrades(gradesData);
          setOverallGPA(calculateOverallGPA(gradesData));
          setMajorRanking(rankingData.majorRanking);
          setTotalStudents(rankingData.totalStudents);
        } catch (error) {
          console.error('解析存储的成绩数据失败', error);
          createMockData();
        }
      } else {
        createMockData();
      }
      
      setLoading(false);
    }, 800); // 模拟网络请求延迟
  }, [user.name]);

  // 创建模拟数据
  const createMockData = () => {
    const mockGrades = [
      {
        semester: '2022-2023学年 第一学期',
        gpa: 3.85,
        courses: [
          { name: '高等数学（上）', credit: 5, score: 92, gpa: 4.0 },
          { name: '大学物理（上）', credit: 4, score: 88, gpa: 3.7 },
          { name: '线性代数', credit: 3, score: 95, gpa: 4.0 },
          { name: '程序设计基础', credit: 4, score: 85, gpa: 3.5 },
          { name: '英语（一）', credit: 3, score: 89, gpa: 3.7 }
        ]
      },
      {
        semester: '2022-2023学年 第二学期',
        gpa: 3.92,
        courses: [
          { name: '高等数学（下）', credit: 5, score: 94, gpa: 4.0 },
          { name: '大学物理（下）', credit: 4, score: 91, gpa: 3.9 },
          { name: '概率论与数理统计', credit: 3, score: 90, gpa: 3.8 },
          { name: '数据结构', credit: 4, score: 93, gpa: 4.0 },
          { name: '英语（二）', credit: 3, score: 92, gpa: 4.0 }
        ]
      },
      {
        semester: '2023-2024学年 第一学期',
        gpa: 3.88,
        courses: [
          { name: '操作系统', credit: 4, score: 90, gpa: 3.8 },
          { name: '计算机网络', credit: 4, score: 89, gpa: 3.7 },
          { name: '数据库原理', credit: 4, score: 92, gpa: 4.0 },
          { name: '计算机组成原理', credit: 4, score: 87, gpa: 3.5 },
          { name: '离散数学', credit: 3, score: 91, gpa: 3.9 }
        ]
      }
    ];

    const mockRanking = {
      majorRanking: 5,
      totalStudents: 120
    };

    // 存储到localStorage
    localStorage.setItem(`grades_${user.name}`, JSON.stringify(mockGrades));
    localStorage.setItem(`ranking_${user.name}`, JSON.stringify(mockRanking));

    setSemesterGrades(mockGrades);
    setOverallGPA(calculateOverallGPA(mockGrades));
    setMajorRanking(mockRanking.majorRanking);
    setTotalStudents(mockRanking.totalStudents);
  };

  // 计算总平均绩点
  const calculateOverallGPA = (grades) => {
    let totalWeightedGPA = 0;
    let totalCredits = 0;

    grades.forEach(semester => {
      semester.courses.forEach(course => {
        totalWeightedGPA += course.gpa * course.credit;
        totalCredits += course.credit;
      });
    });

    return totalCredits > 0 ? (totalWeightedGPA / totalCredits).toFixed(2) : 0;
  };

  // 计算排名百分比
  const getRankingPercentage = () => {
    return ((majorRanking / totalStudents) * 100).toFixed(1);
  };

  return (
    <div className="dashboard">
      {/* 顶部导航栏 */}
      <nav className="navbar">
        <div className="navbar-title">厦门大学保研小助手 - 成绩与排名</div>
        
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
        <div className="grade-container">
          <button className="back-button" onClick={goBack}>
            ← 返回仪表盘
          </button>
          
          <h1 className="grade-title">成绩与排名</h1>
          
          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>正在加载成绩数据...</p>
            </div>
          ) : (
            <>
              {/* 总体统计卡片 */}
              <div className="stats-cards">
                <div className="stat-card">
                  <div className="stat-icon">📊</div>
                  <div className="stat-content">
                    <h3>总平均绩点</h3>
                    <p className="stat-value">{overallGPA}</p>
                  </div>
                </div>
                
                <div className="stat-card">
                  <div className="stat-icon">🏆</div>
                  <div className="stat-content">
                    <h3>专业排名</h3>
                    <p className="stat-value">{majorRanking}/{totalStudents}</p>
                    <p className="stat-subtitle">前{getRankingPercentage()}%</p>
                  </div>
                </div>
              </div>

              {/* 各学期成绩 */}
              <div className="semesters-container">
                {semesterGrades.map((semester, index) => (
                  <div key={index} className="semester-card">
                    <h2 className="semester-title">
                      {semester.semester} (学期GPA: {semester.gpa})
                    </h2>
                    
                    <div className="courses-table">
                      <table>
                        <thead>
                          <tr>
                            <th>课程名称</th>
                            <th>学分</th>
                            <th>成绩</th>
                            <th>绩点</th>
                          </tr>
                        </thead>
                        <tbody>
                          {semester.courses.map((course, courseIndex) => (
                            <tr key={courseIndex}>
                              <td>{course.name}</td>
                              <td>{course.credit}</td>
                              <td>{course.score}</td>
                              <td>{course.gpa}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>

              {/* 成绩分析说明 */}
              <div className="grade-analysis">
                <h3>成绩分析说明</h3>
                <p>1. 绩点计算规则：90-100分为4.0，85-89分为3.7，82-84分为3.5，78-81分为3.3，75-77分为3.0，72-74分为2.7，68-71分为2.5，64-67分为2.3，60-63分为2.0，低于60分为0。</p>
                <p>2. 总平均绩点为各学期加权平均计算得出。</p>
                <p>3. 专业排名基于同专业所有学生的总平均绩点排序。</p>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default StudentGradeRankingPage;