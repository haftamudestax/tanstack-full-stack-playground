// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  AppThemeProvider,
  BrandButton,
  BrandCard,
  BrandInput,
  BrandModal,
  BrandProgress,
  BrandTextArea,
} from "../src";

const show = (element: ReactElement) => render(element, { wrapper: AppThemeProvider });

afterEach(cleanup);

describe("BrandButton", () => {
  it("is a contained primary button by default and handles clicks", () => {
    const onClick = vi.fn();
    show(<BrandButton onClick={onClick}>Save</BrandButton>);
    const button = screen.getByRole("button", { name: "Save" });

    fireEvent.click(button);

    expect(onClick).toHaveBeenCalledOnce();
    expect(button.getAttribute("type")).toBe("button");
    expect(button.className).toContain("MuiButton-contained");
    expect(button.className).toContain("MuiButton-colorPrimary");
  });

  it("applies variant, color, size and full width", () => {
    show(
      <BrandButton variant="outlined" color="secondary" size="large" fullWidth>
        Save
      </BrandButton>,
    );
    const { className } = screen.getByRole("button", { name: "Save" });

    expect(className).toContain("MuiButton-outlined");
    expect(className).toContain("MuiButton-colorSecondary");
    expect(className).toContain("MuiButton-sizeLarge");
    expect(className).toContain("MuiButton-fullWidth");
  });

  it.each([{ disabled: true }, { loading: true }])("blocks clicks when %o", (state) => {
    const onClick = vi.fn();
    show(
      <BrandButton {...state} onClick={onClick}>
        Save
      </BrandButton>,
    );
    const button = screen.getByRole<HTMLButtonElement>("button", { name: /Save/ });

    fireEvent.click(button);

    expect(button.disabled).toBe(true);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("shows a progress indicator and reports busy while loading", () => {
    show(<BrandButton loading>Save</BrandButton>);

    expect(screen.getByRole("progressbar")).toBeTruthy();
    expect(screen.getByRole("button").getAttribute("aria-busy")).toBe("true");
  });
});

describe("BrandInput", () => {
  it("connects the label and helper text to the input", () => {
    show(<BrandInput label="Email" type="email" helperText="Work address" required />);
    const input = screen.getByRole<HTMLInputElement>("textbox", { name: /Email/ });
    const helper = screen.getByText("Work address");

    expect(input.type).toBe("email");
    expect(input.required).toBe(true);
    expect(input.getAttribute("aria-describedby")).toBe(helper.id);
    expect(input.getAttribute("aria-invalid")).toBe("false");
  });

  it("replaces the helper text with the error message", () => {
    show(<BrandInput label="Email" helperText="Work address" errorMessage="Enter an email" />);
    const input = screen.getByRole("textbox", { name: "Email" });

    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBe(screen.getByText("Enter an email").id);
    expect(screen.queryByText("Work address")).toBeNull();
  });

  it("works controlled and uncontrolled", () => {
    const onChange = vi.fn();
    show(
      <>
        <BrandInput label="Controlled" value="fixed" onChange={onChange} />
        <BrandInput label="Uncontrolled" defaultValue="start" />
      </>,
    );
    const controlled = screen.getByRole<HTMLInputElement>("textbox", { name: "Controlled" });
    const uncontrolled = screen.getByRole<HTMLInputElement>("textbox", { name: "Uncontrolled" });

    fireEvent.change(controlled, { target: { value: "typed" } });
    fireEvent.change(uncontrolled, { target: { value: "typed" } });

    expect(onChange).toHaveBeenCalledOnce();
    expect(controlled.value).toBe("fixed");
    expect(uncontrolled.value).toBe("typed");
  });
});

describe("BrandTextArea", () => {
  it("is a multiline field with a label and error", () => {
    show(<BrandTextArea label="Notes" errorMessage="Required" />);
    const field = screen.getByRole("textbox", { name: "Notes" });

    expect(field.tagName).toBe("TEXTAREA");
    expect(field.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByText("Required")).toBeTruthy();
  });
});

describe("BrandCard", () => {
  it.each(["default", "outlined", "elevated", "soft"] as const)("renders the %s variant", (v) => {
    const { container } = show(
      <BrandCard variant={v} title="Title" subtitle="Subtitle" actions={<button>Act</button>}>
        Body
      </BrandCard>,
    );

    expect(container.querySelector(`[data-variant="${v}"]`)).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Title", level: 3 })).toBeTruthy();
    expect(screen.getByText("Subtitle")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Act" })).toBeTruthy();
  });

  it.each(["small", "medium", "large"] as const)("renders the %s size", (size) => {
    const { container } = show(<BrandCard size={size}>Body</BrandCard>);

    expect(container.querySelector(`[data-size="${size}"]`)).toBeTruthy();
  });

  it("is only full width when asked", () => {
    const { container } = show(
      <>
        <BrandCard>Narrow</BrandCard>
        <BrandCard fullWidth>Wide</BrandCard>
      </>,
    );
    const [narrow, wide] = container.querySelectorAll("[data-variant]");

    expect(getComputedStyle(narrow!).width).toBe("fit-content");
    expect(getComputedStyle(wide!).width).toBe("100%");
  });
});

describe("BrandModal", () => {
  const modal = (open: boolean, onClose: () => void) => (
    <BrandModal open={open} onClose={onClose} title="Confirm" actions={<button>OK</button>}>
      Are you sure?
    </BrandModal>
  );

  it("is a dialog named by its title, and closes with the button or Escape", () => {
    const onClose = vi.fn();
    show(modal(true, onClose));
    const dialog = screen.getByRole("dialog", { name: "Confirm" });

    fireEvent.click(screen.getByRole("button", { name: "Close dialog" }));
    fireEvent.keyDown(dialog, { key: "Escape" });

    expect(onClose).toHaveBeenCalledTimes(2);
    expect(screen.getByRole("button", { name: "OK" })).toBeTruthy();
  });

  it("is removed once closed", async () => {
    const view = show(modal(true, vi.fn()));

    view.rerender(modal(false, vi.fn()));

    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});

describe("BrandProgress", () => {
  it.each(["linear", "circular"] as const)("reports a determinate %s value", (variant) => {
    show(<BrandProgress variant={variant} label="Upload" value={42} showPercentage />);
    const bar = screen.getByRole("progressbar", { name: "Upload" });

    expect(bar.getAttribute("aria-valuenow")).toBe("42");
    expect(screen.getByText("42%")).toBeTruthy();
  });

  it.each(["linear", "circular"] as const)("is indeterminate without a %s value", (variant) => {
    show(<BrandProgress variant={variant} showPercentage />);
    const bar = screen.getByRole("progressbar", { name: "Progress" });

    expect(bar.getAttribute("aria-valuenow")).toBeNull();
    expect(screen.queryByText(/%$/)).toBeNull();
  });

  it("keeps the value between 0 and 100", () => {
    show(<BrandProgress value={140} showPercentage />);

    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100");
  });
});
