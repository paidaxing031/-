import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminGradeManagementPage({ user, onLogout }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [studentId, setStudentId] = useState('');
  const [studentInfo, setStudentInfo] = useState(null);
  const [searchError, setSearchError] = useState('');
  const [allStudentsGrades, setAllStudentsGrades] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [selectedMajor, setSelectedMajor] = useState('all');
  const [selectedClass, setSelectedClass] = useState('all');
  const [majors, setMajors] = useState([]);
  const [classes, setClasses] = useState([]);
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

  // 返回管理员仪表盘
  const goBack = () => {
    navigate('/admin');
  };

  // 加载所有学生的成绩数据
  useEffect(() => {
    // 模拟加载过程
    setTimeout(() => {
      loadAllStudentsGrades();
      setLoading(false);
    }, 800);
  }, []);

  // 加载所有学生的成绩数据
  const loadAllStudentsGrades = () => {
    // 尝试从localStorage获取数据
    const storedStudents = JSON.parse(localStorage.getItem('students') || '{}');
    const mockStudents = getMockStudentsWithGrades();
    
    // 合并本地存储数据和模拟数据
    const allStudents = { ...mockStudents, ...storedStudents };
    
    // 转换为数组并添加成绩相关信息
    const studentsArray = Object.values(allStudents).map(student => {
      // 生成或获取学生的成绩数据
      const studentGrades = generateStudentGrades(student.id, student.name);
      const overallGPA = calculateOverallGPA(studentGrades);
      
      return {
        ...student,
        grades: studentGrades,
        overallGPA,
        ranking: 0, // 将在后续排序时计算
        rankingPercentage: 0
      };
    });
    
    // 根据GPA排序并计算排名
    studentsArray.sort((a, b) => b.overallGPA - a.overallGPA);
    studentsArray.forEach((student, index) => {
      student.ranking = index + 1;
    });
    
    // 按专业分组计算专业内排名
    const studentsByMajor = {};
    studentsArray.forEach(student => {
      if (!studentsByMajor[student.major]) {
        studentsByMajor[student.major] = [];
      }
      studentsByMajor[student.major].push(student);
    });
    
    // 计算专业内排名
    Object.keys(studentsByMajor).forEach(major => {
      studentsByMajor[major].sort((a, b) => b.overallGPA - a.overallGPA);
      studentsByMajor[major].forEach((student, index) => {
        student.majorRanking = index + 1;
        student.majorTotal = studentsByMajor[major].length;
        student.rankingPercentage = ((index + 1) / studentsByMajor[major].length * 100).toFixed(1);
      });
    });
    
    // 提取所有专业和班级信息
    const majorsSet = new Set(studentsArray.map(s => s.major));
    const classesSet = new Set(studentsArray.map(s => s.class));
    
    setMajors(['all', ...Array.from(majorsSet)]);
    setClasses(['all', ...Array.from(classesSet)]);
    setAllStudentsGrades(studentsArray);
    setFilteredStudents(studentsArray);
  };

  // 获取带成绩的模拟学生数据，专业限制为四个：计算机科学与技术、软件工程、网络安全和人工智能
  const getMockStudentsWithGrades = () => {
    return {
      'student1001': {
        id: 'student1001',
        name: '张三',
        major: '计算机科学与技术',
        class: '计科1班',
        phone: '13800138001',
        email: 'zhangsan@example.com'
      },
      'student1002': {
        id: 'student1002',
        name: '李四',
        major: '计算机科学与技术',
        class: '计科1班',
        phone: '13800138002',
        email: 'lisi@example.com'
      },
      'student1003': {
        id: 'student1003',
        name: '王五',
        major: '计算机科学与技术',
        class: '计科2班',
        phone: '13800138003',
        email: 'wangwu@example.com'
      },
      'student1004': {
        id: 'student1004',
        name: '赵六',
        major: '软件工程',
        class: '软工1班',
        phone: '13800138004',
        email: 'zhaoliu@example.com'
      },
      'student1005': {
        id: 'student1005',
        name: '钱七',
        major: '软件工程',
        class: '软工1班',
        phone: '13800138005',
        email: 'qianqi@example.com'
      },
      'student1006': {
        id: 'student1006',
        name: '孙八',
        major: '网络安全',
        class: '网安1班',
        phone: '13800138006',
        email: 'sunba@example.com'
      },
      'student1007': {
        id: 'student1007',
        name: '周九',
        major: '网络安全',
        class: '网安1班',
        phone: '13800138007',
        email: 'zhoujiu@example.com'
      },
      'student1008': {
        id: 'student1008',
        name: '吴十',
        major: '人工智能',
        class: '智能1班',
        phone: '13800138008',
        email: 'wushi@example.com'
      },
      'student1009': {
        id: 'student1009',
        name: '郑十一',
        major: '人工智能',
        class: '智能1班',
        phone: '13800138009',
        email: 'zhengshiyi@example.com'
      },
      'student1010': {
        id: 'student1010',
        name: '王十二',
        major: '计算机科学与技术',
        class: '计科3班',
        phone: '13800138010',
        email: 'wangshier@example.com'
      }
    };
  };

  // 生成学生成绩数据
  const generateStudentGrades = (studentId, studentName) => {
    // 尝试从localStorage获取特定学生的成绩数据
    const storedGrades = localStorage.getItem(`grades_${studentName}`);
    if (storedGrades) {
      try {
        return JSON.parse(storedGrades);
      } catch (error) {
        console.error('解析存储的成绩数据失败', error);
      }
    }

    // 生成模拟成绩数据
    const baseGPA = 3.0 + Math.random() * 1.0; // 生成3.0-4.0之间的基础GPA
    
    const mockGrades = [
      {
        semester: '2022-2023学年 第一学期',
        gpa: parseFloat((baseGPA + (Math.random() - 0.5) * 0.4).toFixed(2)),
        courses: generateCourses(5, baseGPA)
      },
      {
        semester: '2022-2023学年 第二学期',
        gpa: parseFloat((baseGPA + (Math.random() - 0.5) * 0.4).toFixed(2)),
        courses: generateCourses(5, baseGPA)
      },
      {
        semester: '2023-2024学年 第一学期',
        gpa: parseFloat((baseGPA + (Math.random() - 0.5) * 0.4).toFixed(2)),
        courses: generateCourses(5, baseGPA)
      }
    ];

    return mockGrades;
  };

  // 生成课程数据
  const generateCourses = (count, baseGPA) => {
    const courseNames = [
      '高等数学（上）', '高等数学（下）', '大学物理（上）', '大学物理（下）',
      '线性代数', '概率论与数理统计', '程序设计基础', '数据结构',
      '操作系统', '计算机网络', '数据库原理', '计算机组成原理',
      '离散数学', '软件工程', '人工智能导论', '机器学习',
      '深度学习', '大数据技术基础', '算法分析与设计', '英语（一）',
      '英语（二）', '毛泽东思想和中国特色社会主义理论体系概论', '思想道德修养与法律基础'
    ];

    const courses = [];
    const selectedCourses = new Set();
    
    while (selectedCourses.size < count) {
      const randomIndex = Math.floor(Math.random() * courseNames.length);
      if (!selectedCourses.has(randomIndex)) {
        selectedCourses.add(randomIndex);
      }
    }
    
    Array.from(selectedCourses).forEach((index, i) => {
      const courseGPA = parseFloat((baseGPA + (Math.random() - 0.5) * 0.8).toFixed(1));
      const score = gpaToScore(courseGPA);
      const credit = Math.floor(Math.random() * 3) + 2; // 2-4学分
      
      courses.push({
        name: courseNames[index],
        credit: credit,
        score: score,
        gpa: courseGPA
      });
    });
    
    return courses;
  };

  // 绩点转换为分数
  const gpaToScore = (gpa) => {
    if (gpa >= 4.0) return 95;
    if (gpa >= 3.7) return 88;
    if (gpa >= 3.5) return 83;
    if (gpa >= 3.3) return 80;
    if (gpa >= 3.0) return 76;
    if (gpa >= 2.7) return 73;
    if (gpa >= 2.5) return 70;
    if (gpa >= 2.3) return 66;
    if (gpa >= 2.0) return 62;
    return 50;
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

    return totalCredits > 0 ? parseFloat((totalWeightedGPA / totalCredits).toFixed(2)) : 0;
  };

  // 搜索学生
  const searchStudent = () => {
    if (!studentId.trim()) {
      setSearchError('请输入学生学号');
      return;
    }

    // 清除之前的错误
    setSearchError('');
    
    // 查找学生
    const foundStudent = allStudentsGrades.find(s => s.id === studentId);
    
    if (foundStudent) {
      setStudentInfo(foundStudent);
    } else {
      setSearchError(`未找到学号为 ${studentId} 的学生`);
    }
  };

  // 筛选学生
  const filterStudents = () => {
    let filtered = [...allStudentsGrades];
    
    if (selectedMajor !== 'all') {
      filtered = filtered.filter(s => s.major === selectedMajor);
    }
    
    if (selectedClass !== 'all') {
      filtered = filtered.filter(s => s.class === selectedClass);
    }
    
    setFilteredStudents(filtered);
  };

  // 处理筛选条件变化
  const handleFilterChange = () => {
    filterStudents();
  };

  // 导出成绩数据
  const exportGradesData = () => {
    const exportData = filteredStudents.map(s => ({
      '学号': s.id,
      '姓名': s.name,
      '专业': s.major,
      '班级': s.class,
      '总平均绩点': s.overallGPA,
      '专业排名': `${s.majorRanking}/${s.majorTotal}`,
      '排名百分比': `${s.rankingPercentage}%`,
      '联系方式': s.phone,
      '邮箱': s.email
    }));
    
    // 这里简化处理，实际项目中可以使用csv或excel库
    const csvContent = 
      '\uFEFF' + // BOM to support Chinese characters in Excel
      Object.keys(exportData[0]).join(',') + '\n' +
      exportData.map(row => Object.values(row).join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `学生成绩数据_${new Date().toLocaleDateString()}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    alert('成绩数据导出成功！');
  };

  return (
    <div className="dashboard">
      {/* 顶部导航栏 */}
      <nav className="navbar">
        <div className="navbar-title">厦门大学保研小助手 - 成绩管理</div>
        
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
            ← 返回管理中心
          </button>
          
          <h1 className="grade-title">成绩管理</h1>
          
          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>正在加载成绩数据...</p>
            </div>
          ) : (
            <>
              {/* 搜索和筛选区域 */}
              <div className="search-filter-container">
                <div className="search-input-wrapper">
                  <label htmlFor="studentId">搜索学生学号</label>
                  <div className="search-input-group">
                    <input
                      type="text"
                      id="studentId"
                      placeholder="请输入学生学号（如：student1001）"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && searchStudent()}
                      className="search-input"
                    />
                    <button 
                      className="search-button" 
                      onClick={searchStudent}
                    >
                      搜索
                    </button>
                  </div>
                  {searchError && (
                    <div className="error-message">{searchError}</div>
                  )}
                </div>
                
                <div className="filter-container">
                  <div className="filter-group">
                    <label htmlFor="majorFilter">筛选专业</label>
                    <select 
                      id="majorFilter"
                      value={selectedMajor}
                      onChange={(e) => setSelectedMajor(e.target.value)}
                      onBlur={handleFilterChange}
                      className="filter-select"
                    >
                      {majors.map(major => (
                        <option key={major} value={major}>
                          {major === 'all' ? '全部专业' : major}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="filter-group">
                    <label htmlFor="classFilter">筛选班级</label>
                    <select 
                      id="classFilter"
                      value={selectedClass}
                      onChange={(e) => setSelectedClass(e.target.value)}
                      onBlur={handleFilterChange}
                      className="filter-select"
                    >
                      {classes.map(className => (
                        <option key={className} value={className}>
                          {className === 'all' ? '全部班级' : className}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <button 
                    className="export-button"
                    onClick={exportGradesData}
                  >
                    导出数据
                  </button>
                </div>
              </div>

              {/* 学生成绩详情（如果搜索到学生） */}
              {studentInfo && (
                <div className="student-info-container">
                  <div className="student-info-header">
                    <h2>{studentInfo.name} 的成绩详情</h2>
                    <button 
                      className="close-details-button"
                      onClick={() => setStudentInfo(null)}
                    >
                      关闭详情
                    </button>
                  </div>

                  {/* 总体统计卡片 */}
                  <div className="stats-cards">
                    <div className="stat-card">
                      <div className="stat-icon">📊</div>
                      <div className="stat-content">
                        <h3>总平均绩点</h3>
                        <p className="stat-value">{studentInfo.overallGPA}</p>
                      </div>
                    </div>
                    
                    <div className="stat-card">
                      <div className="stat-icon">🏆</div>
                      <div className="stat-content">
                        <h3>专业排名</h3>
                        <p className="stat-value">{studentInfo.majorRanking}/{studentInfo.majorTotal}</p>
                        <p className="stat-subtitle">前{studentInfo.rankingPercentage}%</p>
                      </div>
                    </div>
                    
                    <div className="stat-card">
                      <div className="stat-icon">👥</div>
                      <div className="stat-content">
                        <h3>基本信息</h3>
                        <p className="stat-value">{studentInfo.major}</p>
                        <p className="stat-subtitle">{studentInfo.class}</p>
                      </div>
                    </div>
                  </div>

                  {/* 各学期成绩 */}
                  <div className="semesters-container">
                    {studentInfo.grades.map((semester, index) => (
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
                      {semester.courses.map((course, courseIndex) => {
                        // 根据课程成绩设置不同的样式类
                        let scoreClass = '';
                        if (course.score >= 90) scoreClass = 'score-excellent';
                        else if (course.score >= 80) scoreClass = 'score-very-good';
                        else if (course.score >= 70) scoreClass = 'score-good';
                        else if (course.score >= 60) scoreClass = 'score-passing';
                        else scoreClass = 'score-failing';

                        return (
                          <tr key={courseIndex} className="course-row">
                            <td>{course.name}</td>
                            <td>{course.credit}</td>
                            <td className={`score-cell ${scoreClass}`}>{course.score}</td>
                            <td>{course.gpa}</td>
                          </tr>
                        );
                      })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 学生成绩列表 */}
              <div className="students-grade-list">
                <div className="list-header">
                  <h2>学生成绩列表</h2>
                  <p className="list-summary">共 {filteredStudents.length} 名学生</p>
                </div>
                
                <div className="students-table">
                  <table>
                    <thead>
                      <tr>
                        <th>排名</th>
                        <th>学号</th>
                        <th>姓名</th>
                        <th>专业</th>
                        <th>班级</th>
                        <th>总平均绩点</th>
                        <th>专业排名</th>
                        <th>联系方式</th>
                        <th>操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStudents.map((student, index) => {
                        // 根据绩点设置不同的样式类
                        let gpaClass = '';
                        if (student.overallGPA >= 3.8) gpaClass = 'gpa-excellent';
                        else if (student.overallGPA >= 3.5) gpaClass = 'gpa-very-good';
                        else if (student.overallGPA >= 3.0) gpaClass = 'gpa-good';
                        else if (student.overallGPA >= 2.5) gpaClass = 'gpa-average';
                        else gpaClass = 'gpa-poor';

                        return (
                          <tr key={student.id} className="student-row">
                            <td className="ranking-cell">{index + 1}</td>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td className="major-cell">{student.major}</td>
                            <td>{student.class}</td>
                            <td className={`gpa-cell ${gpaClass}`}>{student.overallGPA}</td>
                            <td>{student.majorRanking}/{student.majorTotal} (前{student.rankingPercentage}%)</td>
                            <td>{student.phone}</td>
                            <td>
                              <button 
                                className="view-details-button"
                                onClick={() => {
                                  setStudentInfo(student);
                                  setStudentId(student.id);
                                }}
                              >
                                查看详情
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 成绩分析说明 */}
              <div className="grade-analysis">
                <h3>成绩分析说明</h3>
                <p>1. 绩点计算规则：90-100分为4.0，85-89分为3.7，82-84分为3.5，78-81分为3.3，75-77分为3.0，72-74分为2.7，68-71分为2.5，64-67分为2.3，60-63分为2.0，低于60分为0。</p>
                <p>2. 总平均绩点为各学期加权平均计算得出。</p>
                <p>3. 专业排名基于同专业所有学生的总平均绩点排序。</p>
                <p>4. 支持按专业和班级筛选学生，并可导出筛选后的成绩数据。</p>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default AdminGradeManagementPage;