import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useMenu } from '../../../../config/menu-routes';
import Tile from '../../../../shared/components/Tiles/Tile';
import { homeUrls } from '../../urls';
import { coreModules } from '../coreModules';
import AllPagesGrid from './AllPagesGrid';
import '../styles/menu.css';

interface ServicesGridProps {
  activeFilter: string;
}

const findBySlug = (
  items: Menu.MenuItem[],
  slug: string
): Menu.MenuItem | undefined => {
  for (const item of items) {
    if (item.slug === slug) return item;
    if (item.children) {
      const found = findBySlug(item.children, slug);
      if (found) return found;
    }
  }
  return undefined;
};

const ServicesGrid: React.FC<ServicesGridProps> = ({ activeFilter }) => {
  const menuConfig = useMenu();
  const navigate = useNavigate();

  const getServiceDescription = (service: any) => {
    if (service.children && service.children.length > 0) {
      const maxItems = 3;
      const childNames = service.children
        .slice(0, maxItems)
        .map((child: any) => child.label.replace(/\n/g, ' '));

      const displayString = childNames.join(' • ');
      if (service.children.length > maxItems) {
        return `${displayString} & more`;
      }
      return displayString;
    }
    return service.description;
  };

  const openService = (service: Menu.MenuItem) => {
    if (service.path) {
      if (service.path.startsWith('http')) {
        window.open(service.path, '_blank');
      } else {
        navigate(service.path);
      }
    } else if (service.slug) {
      navigate(homeUrls.subMenu.root(service.slug));
    }
  };

  // 'All' tab — show deep leaf pages
  if (activeFilter === 'All') {
    return <AllPagesGrid />;
  }

  // 'Core' tab — the fixed list of core modules, wherever they sit in the menu
  if (activeFilter === 'Core') {
    return (
      <div className="services-grid">
        {coreModules.map(({ title, slug }) => {
          const service = findBySlug(menuConfig, slug);
          if (!service) return null;
          return (
            <Tile
              key={slug}
              title={title}
              icon={service.icon}
              colorScheme={service.colorScheme}
              description={getServiceDescription(service)}
              onClick={() => openService(service)}
            />
          );
        })}
      </div>
    );
  }

  const filteredServices = menuConfig.filter(service => {
    const categoryMapping: Record<string, string[]> = {
      Academics: ['Academic Centre', 'Examination Hub', 'Student Services'],
      HR: ['HRMS'],
      Finance: ['Finance'],
      Operation: [
        'Campus Facilities',
        'Governance',
        'Auxiliary Services',
        'Other',
      ],
    };
    const categories = categoryMapping[activeFilter];
    if (categories && service.category) {
      return categories.includes(service.category);
    }
    return false;
  });

  return (
    <div className="services-grid">
      {filteredServices.map((service, index) => (
        <Tile
          key={service.slug || index}
          title={service.label}
          icon={service.icon}
          colorScheme={service.colorScheme}
          description={getServiceDescription(service)}
          onClick={() => openService(service)}
        />
      ))}
    </div>
  );
};

export default ServicesGrid;
