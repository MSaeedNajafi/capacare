import type { InputProps } from 'sanity';

/**
 * Custom input component that removes the "Remove", "Duplicate" and "Copy" actions from array item context menus
 * Hides Add item -button from the array.
 * Uses CSS to hide the Remove button which appears as the first item in the context menu
 */
export const ArrayMemberWithoutDelete = (props: InputProps) => {
  const arraySchemaName = props.elementProps.id;

  const removeButtons = `
    /* Hide delete, duplicate, and copy buttons from context menu */
    div[data-ui="Menu"][aria-labelledby^="${arraySchemaName}"] div[data-ui="Stack"] button[data-ui="MenuItem"]:nth-child(1),
    div[data-ui="Menu"][aria-labelledby^="${arraySchemaName}"] div[data-ui="Stack"] button[data-ui="MenuItem"]:nth-child(2),
    div[data-ui="Menu"][aria-labelledby^="${arraySchemaName}"] div[data-ui="Stack"] button[data-ui="MenuItem"]:nth-child(3),
    /* Hide the Add Item button */
    button[data-ui="Button"][data-testid="add-single-object-button"] {
      display: none;
    }
  `;

  return (
    <div>
      <style>{removeButtons}</style>
      {props.renderDefault(props)}
    </div>
  );
};
