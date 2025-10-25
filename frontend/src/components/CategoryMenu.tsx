// Accessible Category Menu (React)
// Supports left-opening nested submenus, ARIA, keyboard, responsive, animated
// To switch direction: change submenuDirection prop or CSS
import React, { useState, useRef } from 'react';
import './CategoryMenu.css'; // Use same CSS as HTML version

// Sample category data
const categories = [
  {
    name: 'Electronics',
    subcategories: [
      { name: 'Phones' },
      {
        name: 'Computers',
        subcategories: [
          { name: 'Laptops' },
          { name: 'Desktops' },
        ],
      },
      { name: 'Cameras' },
    ],
  },
  {
    name: 'Clothing',
    subcategories: [
      { name: 'Men' },
      { name: 'Women' },
    ],
  },
  { name: 'Home' },
];

interface Category {
  name: string;
  subcategories?: Category[];
}

interface CategoryMenuProps {
  data?: Category[];
  submenuDirection?: 'left' | 'right'; // Change to 'right' for right-opening
}

export const CategoryMenu: React.FC<CategoryMenuProps> = ({
  data = categories,
  submenuDirection = 'left',
}) => {
  // Track open submenu paths for nested menus
  const [openPath, setOpenPath] = useState<number[]>([]);
  const menuRef = useRef<HTMLUListElement>(null);

  // Helper: open submenu at path
  const handleOpen = (path: number[]) => setOpenPath(path);
  // Helper: close submenu
  const handleClose = () => setOpenPath([]);

  // Keyboard navigation
  const handleKeyDown = (
    e: React.KeyboardEvent,
    path: number[],
    hasSubmenu: boolean
  ) => {
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowLeft': {
        // Move between top-level items
        if (path.length === 1 && menuRef.current) {
          const items = Array.from(menuRef.current.querySelectorAll('.menu-link[tabindex="0"]'));
          const idx = path[0];
          let nextIdx = e.key === 'ArrowRight' ? idx + 1 : idx - 1;
          if (nextIdx < 0) nextIdx = items.length - 1;
          if (nextIdx >= items.length) nextIdx = 0;
          (items[nextIdx] as HTMLElement).focus();
        }
        break;
      }
      case 'ArrowDown': {
        // Open submenu or move to first submenu item
        if (hasSubmenu) {
          handleOpen(path);
          setTimeout(() => {
            const submenu = document.getElementById(`submenu-${path.join('-')}`);
            if (submenu) {
              const first = submenu.querySelector('.menu-link');
              if (first) (first as HTMLElement).focus();
            }
          }, 0);
        }
        break;
      }
      case 'ArrowUp': {
        // Move to previous submenu item
        const parentId = path.slice(0, -1).join('-');
        const parent = document.getElementById(`submenu-${parentId}`);
        if (parent) {
          const links = Array.from(parent.querySelectorAll('.menu-link'));
          const idx = path[path.length - 1];
          if (idx > 0) (links[idx - 1] as HTMLElement).focus();
        }
        break;
      }
      case 'Escape': {
        handleClose();
        break;
      }
      case 'Enter': {
        if (hasSubmenu) {
          handleOpen(path);
          setTimeout(() => {
            const submenu = document.getElementById(`submenu-${path.join('-')}`);
            if (submenu) {
              const first = submenu.querySelector('.menu-link');
              if (first) (first as HTMLElement).focus();
            }
          }, 0);
        }
        break;
      }
      case 'Tab': {
        handleClose();
        break;
      }
    }
  };

  // Recursive render
  const renderMenu = (items: Category[], path: number[] = []) => (
    <ul
      className={path.length === 0 ? 'menu' : 'submenu'}
      role={path.length === 0 ? 'menubar' : 'menu'}
      ref={path.length === 0 ? menuRef : undefined}
      aria-label={path.length === 0 ? 'Category Menu' : undefined}
      id={path.length ? `submenu-${path.join('-')}` : undefined}
      data-direction={submenuDirection}
    >
      {items.map((item, idx) => {
        const currentPath = [...path, idx];
        const isOpen =
          openPath.length >= currentPath.length &&
          openPath.slice(0, currentPath.length).every((v, i) => v === currentPath[i]);
        const hasSubmenu = !!item.subcategories?.length;
        return (
          <li className="menu-item" role="none" key={item.name + idx}>
            <button
              className="menu-link"
              aria-haspopup={hasSubmenu ? 'true' : undefined}
              aria-expanded={hasSubmenu ? isOpen : undefined}
              role="menuitem"
              tabIndex={path.length === 0 ? 0 : -1}
              onMouseEnter={() => hasSubmenu && handleOpen(currentPath)}
              onMouseLeave={() => hasSubmenu && handleClose()}
              onClick={e => {
                if (hasSubmenu) {
                  e.stopPropagation();
                  handleOpen(currentPath);
                }
              }}
              onKeyDown={e => handleKeyDown(e, currentPath, hasSubmenu)}
            >
              {item.name}
            </button>
            {hasSubmenu && (
              <ul
                className={`submenu${isOpen ? ' open' : ''}`}
                role="menu"
                aria-label={`${item.name} Subcategories`}
                id={`submenu-${currentPath.join('-')}`}
                data-direction={submenuDirection}
                onMouseEnter={() => handleOpen(currentPath)}
                onMouseLeave={handleClose}
              >
                {renderMenu(item.subcategories!, currentPath)}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );

  // Click outside to close
  React.useEffect(() => {
    const handleDocClick = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) handleClose();
    };
    document.addEventListener('click', handleDocClick);
    return () => document.removeEventListener('click', handleDocClick);
  }, []);

  return (
    <nav className="category-menu" aria-label="Category Menu">
      {renderMenu(data)}
    </nav>
  );
};

// Usage:
// <CategoryMenu submenuDirection="left" /> // left-opening
// <CategoryMenu submenuDirection="right" /> // right-opening
// Pass custom data prop for other categories
