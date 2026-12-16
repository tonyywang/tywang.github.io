(() => {
   jQuery(document).on('click', 'a[href^="#"]', function (event) {
      if (
         event.isDefaultPrevented() ||
         event.button !== 0 ||
         event.metaKey ||
         event.ctrlKey ||
         event.shiftKey ||
         event.altKey
      ) {
         return;
      }

      const link = this;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) {
         return;
      }

      event.preventDefault();
      const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 600;
      jQuery('html, body').stop().animate({ scrollTop: jQuery(target).offset().top }, duration);
      if (window.location.hash !== link.hash) {
         history.pushState(null, '', link.hash);
      }
   });

   const breakpoint = window.matchMedia('(max-width: 980px)');
   const sidebar = document.getElementById('sidebar');
   const sidebarNav = document.getElementById('sidebar-nav');
   const content = document.getElementById('content');

   if (!sidebar || !sidebarNav || !content) {
      return;
   }

   const updateContentShadow = () => {
      content.classList.toggle('is-scrolled', !breakpoint.matches && window.scrollY > 0);
   };

   const updateSidebarPosition = () => {
      if (breakpoint.matches) {
         content.classList.remove('is-scrolled');
         sidebarNav.style.position = '';
         sidebarNav.style.top = '';
         sidebarNav.style.left = '';
         sidebarNav.style.width = '';
         sidebarNav.style.maxHeight = '';
         sidebarNav.style.overflowY = '';
         sidebarNav.style.boxSizing = '';
         sidebarNav.style.marginTop = '';
         return;
      }

      const sidebarStyles = window.getComputedStyle(sidebar);
      const sidebarBounds = sidebar.getBoundingClientRect();
      const paddingLeft = parseFloat(sidebarStyles.paddingLeft) || 0;
      const paddingRight = parseFloat(sidebarStyles.paddingRight) || 0;

      sidebarNav.style.position = 'fixed';
      sidebarNav.style.top = '4.5em';
      sidebarNav.style.left = `${sidebarBounds.left + paddingLeft}px`;
      sidebarNav.style.width = `${sidebarBounds.width - paddingLeft - paddingRight}px`;
      sidebarNav.style.maxHeight = 'calc(100vh - 6em)';
      sidebarNav.style.overflowY = 'auto';
      sidebarNav.style.boxSizing = 'border-box';
      sidebarNav.style.marginTop = '0';
      updateContentShadow();
   };

   updateSidebarPosition();
   window.addEventListener('resize', updateSidebarPosition);
   window.addEventListener('scroll', updateContentShadow, { passive: true });
   breakpoint.addEventListener('change', updateSidebarPosition);
})();