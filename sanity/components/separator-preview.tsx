import React from 'react';

export const SeparatorPreview = () => {
  return (
    <div style={{ padding: '1em 0' }}>
      <span
        style={{
          position: 'absolute',
          width: '1px',
          height: '1px',
          padding: 0,
          margin: '-1px',
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          borderWidth: 0,
        }}
      >
        Horizontal line separator
      </span>
      <hr
        style={{
          border: 'none',
          borderTop: '2px solid #e2e8f0',
          margin: 0,
        }}
      />
    </div>
  );
};
