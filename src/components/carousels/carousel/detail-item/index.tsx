/**
 * DetailItem displays a label-value pair either inline or stacked.
 * In inline mode (default), uses a 6.25rem fixed-width label column.
 * Features primary-colored labels, white text values, and optional line clamping.
 * Responsive margins (mb-3 on mobile, mb-4 on sm breakpoint).
 */

import { LineClamp, Text } from '@/components/common/text';

interface DetailItemProps {
  label: string;
  value: string;
  inline?: boolean;
  lineClamp?: LineClamp;
}

export const DetailItem = ({ label, value, inline = true, lineClamp }: DetailItemProps) => (
  <div className={`mb-3 sm:mb-4 ${inline ? 'grid grid-cols-[6.25rem,1fr] items-baseline gap-2' : ''}`}>
    <Text variant="span" className="font-bold text-primary-400">
      {label}
    </Text>
    <Text variant="p" className={`text-white ${inline ? '' : 'mt-1.5'}`} lineClamp={lineClamp}>
      {value}
    </Text>
  </div>
);
