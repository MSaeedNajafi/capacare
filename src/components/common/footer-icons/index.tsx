import React from 'react';
import { SocialIcon } from '@/components/common/social-icon';
import { iconMap } from '@/lib/iconMap';
import { Link } from '@nextui-org/react';
import { Text } from '@/components/common/text';

type Platform = keyof typeof iconMap;

type SocialIconProps = {
  platform: Platform;
  url: string;
  description?: string;
};

type FooterIconsProps = {
  icons: SocialIconProps[];
};

export const FooterIcons: React.FC<FooterIconsProps> = ({ icons }) => {
  console.log('icons ', icons);
  return (
    <div className="flex space-x-4">
      {icons.map((icon, idx) => {
        const IconComponent = iconMap[icon.platform];
        if (!IconComponent) return null;
        return (
          <div key={idx} className="flex space-x-4">
            <SocialIcon redirectUrl={icon.url} size={20} Icon={IconComponent} />
            {icon.description && (
              <Text className="flex justify-center">
                <Link
                  className="text-default-700 hover:text-primary-400 hover:no-underline"
                  href={icon.platform === 'FiMail' ? `mailto:${icon.description}` : icon.url}
                >
                  {icon.description}
                </Link>
              </Text>
            )}
          </div>
        );
      })}
    </div>
  );
};
