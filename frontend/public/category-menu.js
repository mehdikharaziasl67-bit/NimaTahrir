// Accessible Category Menu JS
// Handles hover/tap/click, ARIA, keyboard navigation, left-opening submenus
// To switch direction: change data-direction attribute in HTML and CSS

document.addEventListener('DOMContentLoaded', function () {
  const menu = document.querySelector('.category-menu .menu');
  let lastOpen;

  // Helper: open submenu
  function openSubmenu(item) {
    const btn = item.querySelector('.menu-link');
    const submenu = item.querySelector('.submenu');
    if (submenu) {
      btn.setAttribute('aria-expanded', 'true');
      submenu.classList.add('open');
      lastOpen = submenu;
    }
  }
  // Helper: close submenu
  function closeSubmenu(item) {
    const btn = item.querySelector('.menu-link');
    const submenu = item.querySelector('.submenu');
    if (submenu) {
      btn.setAttribute('aria-expanded', 'false');
      submenu.classList.remove('open');
      if (lastOpen === submenu) lastOpen = null;
    }
  }
  // Close all submenus
  function closeAll() {
    document.querySelectorAll('.submenu.open').forEach(sub => {
      sub.classList.remove('open');
      const parentBtn = sub.parentElement.querySelector('.menu-link');
      if (parentBtn) parentBtn.setAttribute('aria-expanded', 'false');
    });
    lastOpen = null;
  }

  // Desktop: hover
  menu.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('mouseenter', () => openSubmenu(item));
    item.addEventListener('mouseleave', () => closeSubmenu(item));
  });

  // Mobile: tap/click
  menu.querySelectorAll('.menu-link[aria-haspopup="true"]').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const item = btn.parentElement;
      const submenu = item.querySelector('.submenu');
      if (submenu) {
        e.stopPropagation();
        const isOpen = submenu.classList.contains('open');
        closeAll();
        if (!isOpen) {
          openSubmenu(item);
          // Focus first submenu item
          const first = submenu.querySelector('.menu-link');
          if (first) first.focus();
        }
      }
    });
  });

  // Keyboard navigation
  menu.addEventListener('keydown', function (e) {
    const target = e.target;
    if (!target.classList.contains('menu-link')) return;
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowLeft': {
        // Move between top-level items
        const items = Array.from(menu.querySelectorAll('.menu-link[tabindex="0"]'));
        const idx = items.indexOf(target);
        let nextIdx = e.key === 'ArrowRight' ? idx + 1 : idx - 1;
        if (nextIdx < 0) nextIdx = items.length - 1;
        if (nextIdx >= items.length) nextIdx = 0;
        items[nextIdx].focus();
        break;
      }
      case 'ArrowDown': {
        // Open submenu or move to first submenu item
        const submenu = target.parentElement.querySelector('.submenu');
        if (submenu) {
          openSubmenu(target.parentElement);
          const first = submenu.querySelector('.menu-link');
          if (first) first.focus();
        }
        break;
      }
      case 'ArrowUp': {
        // Move to previous submenu item
        const parent = target.closest('.submenu');
        if (parent) {
          const links = Array.from(parent.querySelectorAll('.menu-link'));
          const idx = links.indexOf(target);
          if (idx > 0) links[idx - 1].focus();
        }
        break;
      }
      case 'Escape': {
        // Close submenu
        const parentItem = target.parentElement.parentElement.closest('.menu-item');
        if (parentItem) {
          closeSubmenu(parentItem);
          const parentBtn = parentItem.querySelector('.menu-link');
          if (parentBtn) parentBtn.focus();
        }
        break;
      }
      case 'Enter': {
        // Open submenu if exists
        const submenu = target.parentElement.querySelector('.submenu');
        if (submenu) {
          openSubmenu(target.parentElement);
          const first = submenu.querySelector('.menu-link');
          if (first) first.focus();
        }
        break;
      }
      case 'Tab': {
        // Let browser handle tab
        closeAll();
        break;
      }
    }
  });

  // Click outside to close
  document.addEventListener('click', function (e) {
    if (!menu.contains(e.target)) closeAll();
  });
});
