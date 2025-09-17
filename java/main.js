// Sidebar open/close logic - احترافي
window.addEventListener('DOMContentLoaded', function() {
  const openBtn = document.getElementById('openSidebar');
  const closeBtn = document.getElementById('closeSidebar');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');



























  

  if (!openBtn || !closeBtn || !sidebar || !overlay) return;

  // فتح الشريط الجانبي
  openBtn.addEventListener('click', function() {
    sidebar.classList.add('open');
    overlay.classList.add('active');
    closeBtn.focus();
  });

  // إغلاق الشريط الجانبي
  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
    openBtn.focus();
  }

  closeBtn.addEventListener('click', closeSidebar);
  overlay.addEventListener('click', closeSidebar);

  // إغلاق عند الضغط على أي رابط داخل الشريط الجانبي
  const sidebarLinks = sidebar.querySelectorAll('a');
  sidebarLinks.forEach(link => {
    link.addEventListener('click', closeSidebar);
  });

  // دعم زر Esc لإغلاق الشريط الجانبي
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
      closeSidebar();
    }
  });
});
