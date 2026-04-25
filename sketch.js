// 頁面加載完成後初始化
document.addEventListener('DOMContentLoaded', function() {
  // 獲取所有週數按鈕
  const weekButtons = document.querySelectorAll('.week-btn');
  const workFrame = document.getElementById('workFrame');
  const weekTitle = document.getElementById('weekTitle');

  // 週數對應的中文標題
  const weekTitles = {
    1: '第一周作品',
    2: '第二周作品',
    3: '第三周作品',
    4: '第四周作品',
    5: '第五周作品'
  };

  // 為每個按鈕添加點擊事件
  weekButtons.forEach(button => {
    button.addEventListener('click', function() {
      const week = this.getAttribute('data-week');

      // 移除所有按鈕的 active 類別
      weekButtons.forEach(btn => btn.classList.remove('active'));

      // 為點擊的按鈕添加 active 類別
      this.classList.add('active');

      // 更新 iframe 的 src 和標題
      let srcPath;
      if (week === '1') {
        srcPath = 'week1/index.html';
      } else if (week === '2') {
        srcPath = 'week2/index.html';
      } else if (week === '3') {
        srcPath = 'week3/index.html';
      } else if (week === '4') {
        srcPath = 'week4/index.html';
      } else if (week === '5') {
        srcPath = 'week5/index.html';
      } else {
        srcPath = `week${week}.html`;
      }
      workFrame.src = srcPath;
      weekTitle.textContent = weekTitles[week];

      // 添加淡入效果
      workFrame.style.opacity = '0.5';
      setTimeout(() => {
        workFrame.style.opacity = '1';
      }, 300);
    });
  });

  // 為 iframe 添加過渡效果
  workFrame.style.transition = 'opacity 0.3s ease';

  console.log('🌊 海底世界作品展示系統已加載!');
});
