import React from 'react';
import { SocialIcon } from '@/components/common/social-icon';
import { iconMap } from '@/lib/iconMap';

type Platform = keyof typeof iconMap;

type SocialIconProps = {
  platform: Platform;
  url: string;
};

type FooterIconsProps = {
  icons: SocialIconProps[];
};

export const FooterIcons: React.FC<FooterIconsProps> = ({ icons }) => {
  return (
    <div className="flex space-x-4">
      {icons.map((icon, idx) => {
        const IconComponent = iconMap[icon.platform];
        if (!IconComponent) return null;

        return <SocialIcon key={idx} redirectUrl={icon.url} size={20} Icon={IconComponent} />;
      })}
    </div>
  );
};
