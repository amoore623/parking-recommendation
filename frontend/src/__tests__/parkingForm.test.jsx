import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ParkingForm from "../ui_components/parkingForm";

const buildings = [
  { building_id: "B1", name: "Science Hall" },
  { building_id: "B2", name: "Library" },
];
const startingLocations = [{ starting_location_id: "S1", name: "North Entrance" }];

function renderForm(props = {}) {
  const onSubmit = vi.fn();
  render(
    <ParkingForm
      buildings={buildings}
      startingLocations={startingLocations}
      onSubmit={onSubmit}
      {...props}
    />
  );
  return { onSubmit, user: userEvent.setup() };
}

// A datetime-local value one week from now, so the test never goes stale.
function futureLocalValue() {
  const d = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T10:00`;
}

describe("ParkingForm", () => {
  it("fills dropdowns from the data it receives", () => {
    renderForm();
    expect(screen.getByRole("option", { name: "Science Hall" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "North Entrance" })).toBeInTheDocument();
  });

  it("shows all errors and does not submit an empty form", async () => {
    const { onSubmit, user } = renderForm();
    await user.click(screen.getByRole("button", { name: "Find parking" }));

    expect(screen.getByText(/choose a destination building/i)).toBeInTheDocument();
    expect(screen.getByText(/where you're starting from/i)).toBeInTheDocument();
    expect(screen.getByText(/enter your class start/i)).toBeInTheDocument();
    expect(screen.getByText(/choose your permit/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Destination building")).toHaveAttribute("aria-invalid", "true");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("clears a field's error once the user fixes it", async () => {
    const { user } = renderForm();
    await user.click(screen.getByRole("button", { name: "Find parking" }));
    await user.selectOptions(screen.getByLabelText("Destination building"), "B2");
    expect(screen.queryByText(/choose a destination building/i)).not.toBeInTheDocument();
  });

  it("submits a correctly structured request", async () => {
    const { onSubmit, user } = renderForm();
    const time = futureLocalValue();

    await user.selectOptions(screen.getByLabelText("Destination building"), "B1");
    await user.selectOptions(screen.getByLabelText("Starting point"), "S1");
    await user.type(screen.getByLabelText("Class start time"), time);
    await user.selectOptions(screen.getByLabelText("Permit type"), "Student");
    await user.click(screen.getByRole("button", { name: "Find parking" }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    const request = onSubmit.mock.calls[0][0];
    expect(request).toMatchObject({
      building_id: "B1",
      starting_location_id: "S1",
      permit_type: "Student",
    });
    expect(request.class_start_time).toMatch(
      new RegExp(`^${time}:00[+-]\\d{2}:\\d{2}$`)
    );
  });

  it("reset clears the form and errors", async () => {
    const onReset = vi.fn();
    const { user } = renderForm({ onReset });
    await user.click(screen.getByRole("button", { name: "Find parking" }));
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.queryByText(/choose a destination building/i)).not.toBeInTheDocument();
    expect(onReset).toHaveBeenCalled();
  });

  it("shows a loading error from the server", () => {
    renderForm({ optionsError: "Can't reach the parking server." });
    expect(screen.getByRole("alert")).toHaveTextContent("Can't reach the parking server.");
  });

  it("disables the button while submitting", () => {
    renderForm({ submitting: true });
    expect(screen.getByRole("button", { name: "Finding parking…" })).toBeDisabled();
  });
});