import { NavbarProps, useWorkspace } from 'sanity';
import { Card, Stack, Text } from '@sanity/ui';
import { capitalize } from '@/lib/utils/capitalize/capitalize';

export const CustomNavbar = (props: NavbarProps) => {
  const { dataset } = useWorkspace();

  return (
    <Stack>
      <Card padding={3} tone="default">
        <Text size={1}>{capitalize(dataset)}</Text>
      </Card>
      {props.renderDefault(props)} {/* Render the default navbar */}
    </Stack>
  );
};
