/** Stacking order of the layers that float above page content. */
export const zIndex = {
  appBar: 1100,
  drawer: 1200,
  modal: 1300,
  /** Above the modal, so menus and popovers opened inside a dialog stay visible. */
  popover: 1350,
  snackbar: 1400,
  tooltip: 1500,
} as const;

export type ZIndexToken = keyof typeof zIndex;
