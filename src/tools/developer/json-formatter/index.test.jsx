import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import JsonFormatter from "./index.jsx";

describe("JsonFormatter component", () => {
  it("shows strict line/column error and disables copy/download on invalid JSON", () => {
    render(<JsonFormatter />);
    const textarea = screen.getByLabelText(/Paste JSON/i);
    fireEvent.change(textarea, { target: { value: '{"a":1,}' } });
    expect(screen.getByRole("alert")).toHaveTextContent(/line 1, column 8/i);
    expect(screen.getByRole("button", { name: /Copy/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /Download/i })).toBeDisabled();
  });
});
