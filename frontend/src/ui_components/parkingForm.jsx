import { useState } from "react";
import { EMPTY_TRIP, validateTrip, buildRecommendationRequest } from "../utilities/validation";
import { PERMIT_TYPES } from "../config/constants";

// One labelled dropdown or input with its error message underneath.
function Field({ id, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

// The trip form. It doesn't talk to the backend itself:
// it validates, builds the request, and hands it to onSubmit.
function ParkingForm({
  buildings = [],
  startingLocations = [],
  optionsLoading = false,
  optionsError = "",
  submitting = false,
  onSubmit,
  onReset,
}) {
  const [form, setForm] = useState(EMPTY_TRIP);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validateTrip(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    onSubmit?.(buildRecommendationRequest(form));
  }

  function handleReset() {
    setForm(EMPTY_TRIP);
    setErrors({});
    onReset?.();
  }

  // Props shared by every input: value, change handler and accessibility hooks.
  const fieldProps = (name) => ({
    id: name,
    name,
    value: form[name],
    onChange: handleChange,
    disabled: submitting,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const placeholder = (text) => (optionsLoading ? "Loading…" : text);

  return (
    <form className="panel parking-form" onSubmit={handleSubmit} noValidate>
      <h2>Plan your parking</h2>

      {optionsError && (
        <p className="alert alert-error" role="alert">
          {optionsError}
        </p>
      )}

      <Field id="building_id" label="Destination building" error={errors.building_id}>
        <select {...fieldProps("building_id")}>
          <option value="">{placeholder("Choose a building")}</option>
          {buildings.map((b) => (
            <option key={b.building_id} value={b.building_id}>
              {b.name}
            </option>
          ))}
        </select>
      </Field>

      <Field id="starting_location_id" label="Starting point" error={errors.starting_location_id}>
        <select {...fieldProps("starting_location_id")}>
          <option value="">{placeholder("Choose a starting point")}</option>
          {startingLocations.map((s) => (
            <option key={s.starting_location_id} value={s.starting_location_id}>
              {s.name}
            </option>
          ))}
        </select>
      </Field>

      <Field id="class_start_time" label="Class start time" error={errors.class_start_time}>
        <input type="datetime-local" {...fieldProps("class_start_time")} />
      </Field>

      <Field id="permit_type" label="Permit type" error={errors.permit_type}>
        <select {...fieldProps("permit_type")}>
          <option value="">Choose a permit</option>
          {PERMIT_TYPES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </Field>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Finding parking…" : "Find parking"}
        </button>
        <button type="button" className="btn" onClick={handleReset} disabled={submitting}>
          Reset
        </button>
      </div>
    </form>
  );
}

export default ParkingForm;