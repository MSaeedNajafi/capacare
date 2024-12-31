'use client';

import React, { useState } from 'react';
import { Card, Stack, TextInput, Box, Dialog } from '@sanity/ui';
import * as MdIcons from 'react-icons/md';
import { set, unset } from 'sanity';
import { StringInputProps, StringSchemaType } from 'sanity';
import { IconType } from 'react-icons';

type MdIconName = keyof typeof MdIcons;

interface IconSelectInputProps extends Omit<StringInputProps<StringSchemaType>, 'type'> {
  value: string | undefined;
}

export const IconSelectInput = ({ value, onChange }: IconSelectInputProps) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const iconList: [MdIconName, IconType][] = Object.entries(MdIcons).filter(([name]) => name.toLowerCase().includes(searchTerm.toLowerCase())) as [
    MdIconName,
    IconType,
  ][];

  const handleSelect = (iconName: MdIconName | null) => {
    onChange(iconName ? set(iconName) : unset());
    setIsOpen(false);
  };

  const SelectedIcon = value ? MdIcons[value as MdIconName] : null;

  return (
    <Stack space={3}>
      <Card padding={3} radius={2} shadow={1} onClick={() => setIsOpen(true)} style={{ cursor: 'pointer' }}>
        {SelectedIcon ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SelectedIcon size={24} />
            <span>{value}</span>
          </div>
        ) : (
          'Select an icon'
        )}
      </Card>

      {isOpen && (
        <Dialog header="Select Material Design Icon" id="icon-dialog" onClose={() => setIsOpen(false)} width={2}>
          <Box padding={4}>
            <Stack space={4}>
              <TextInput
                placeholder="Search Material Design icons..."
                value={searchTerm}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(event.currentTarget.value)}
              />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
                  gap: '12px',
                  maxHeight: '400px',
                  overflowY: 'auto',
                }}
              >
                {iconList.map(([name, Icon]) => (
                  <Card
                    key={name}
                    padding={3}
                    radius={2}
                    shadow={1}
                    onClick={() => handleSelect(name)}
                    style={{
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                      minHeight: '80px',
                      backgroundColor: '#2276FC',
                    }}
                  >
                    <Icon size={24} style={{ color: 'white' }} />
                    <span
                      style={{
                        fontSize: '12px',
                        textAlign: 'center',
                        color: 'white',
                        width: '100%',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {name}
                    </span>
                  </Card>
                ))}
              </div>
            </Stack>
          </Box>
        </Dialog>
      )}
    </Stack>
  );
};
