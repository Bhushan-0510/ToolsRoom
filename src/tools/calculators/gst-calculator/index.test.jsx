import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import GstCalculator from "./index.jsx";

describe("GstCalculator component", () => {
  it("shows validation error on negative amount and disables copy", () => {
    render(<GstCalculator />);
    const input = screen.getByLabelText(/Base Amount/i);
    fireEvent.change(input, { target: { value: "-10" } });
    expect(screen.getAllByRole("alert")[0]).toHaveTextContent(/non-negative/i);
    expect(screen.getByRole("button", { name: /Copy breakdown/i })).toBeDisabled();
  });

  it("switches to Remove GST and computes 1000 from 1180 at 18%", () => {
    render(<GstCalculator />);
    fireEvent.click(screen.getByRole("radio", { name: /Remove GST/i }));
    const input = screen.getByLabelText(/Total Inclusive Amount/i);
    fireEvent.change(input, { target: { value: "1180" } });
    expect(screen.getByText("₹1,000.00")).toBeInTheDocument();
  });
});
