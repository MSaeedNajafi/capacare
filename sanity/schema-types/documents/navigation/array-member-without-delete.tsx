import type { InputProps } from 'sanity';

/**
 * Custom input component that removes the "Remove", "Duplicate" and "Copy" actions from array item context menus
 * Uses CSS to hide the Remove button which appears as the first item in the context menu
 */
export const ArrayMemberWithoutDelete = (props: InputProps) => {
  const arraySchemaName = props.elementProps.id;

  const removeDeleteButton = `
    div[data-ui="Menu"][aria-labelledby^="${arraySchemaName}"] div[data-ui="Stack"] button[data-ui="MenuItem"]:nth-child(1),
    div[data-ui="Menu"][aria-labelledby^="${arraySchemaName}"] div[data-ui="Stack"] button[data-ui="MenuItem"]:nth-child(2),
    div[data-ui="Menu"][aria-labelledby^="${arraySchemaName}"] div[data-ui="Stack"] button[data-ui="MenuItem"]:nth-child(3) {
      display: none;
    }
  `;

  return (
    <div>
      <style>{removeDeleteButton}</style>
      {props.renderDefault(props)}
    </div>
  );
};
