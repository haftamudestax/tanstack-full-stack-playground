import Dialog, { type DialogProps } from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import { useTheme } from "@mui/material/styles";
import SvgIcon from "@mui/material/SvgIcon";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useId, type ReactNode } from "react";

export type BrandModalProps = {
  open: boolean;
  /** Called for the close button, the Escape key and a backdrop click. */
  onClose: () => void;
  /** Also the dialog's accessible name. */
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  showCloseButton?: boolean;
  maxWidth?: Exclude<DialogProps["maxWidth"], undefined>;
  /** Fill the screen below the `sm` breakpoint. */
  fullScreenOnMobile?: boolean;
};

export function BrandModal({
  open,
  onClose,
  title,
  children,
  actions,
  showCloseButton = true,
  maxWidth = "sm",
  fullScreenOnMobile = true,
}: BrandModalProps) {
  const theme = useTheme();
  // False during server rendering and the first client render, so both produce the same markup.
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const titleId = useId();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth
      fullScreen={fullScreenOnMobile && isMobile}
      aria-labelledby={titleId}
    >
      <DialogTitle id={titleId} sx={{ pr: showCloseButton ? 8 : 3 }}>
        {title}
      </DialogTitle>
      {showCloseButton ? (
        <IconButton
          aria-label="Close dialog"
          onClick={onClose}
          sx={{ position: "absolute", top: 16, right: 16 }}
        >
          <SvgIcon fontSize="small">
            <path d="M18.3 5.71 12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.3 19.71 2.89 18.3 9.17 12 2.89 5.71 4.3 4.29l6.29 6.3 6.3-6.3z" />
          </SvgIcon>
        </IconButton>
      ) : null}
      <DialogContent>{children}</DialogContent>
      {actions ? <DialogActions>{actions}</DialogActions> : null}
    </Dialog>
  );
}
