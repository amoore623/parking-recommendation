// the form validation for the trip form
export const EMPTY_TRIP = {
  building_id: "",
  starting_location_id: "",
  class_start_time: "",
  permit_type: "",
};

// Checks the form and returns { fieldName: "message" } for every problem.
// An empty object means the form is valid.
// `now` can be passed in so tests don't depend on the real clock.
export function validateTrip(form, now = new Date()) {
  const errors = {};

  if (!form.building_id) {
    errors.building_id = "Please choose a destination building.";
  }
  if (!form.starting_location_id) {
    errors.starting_location_id = "Please choose where you're starting from.";
  }
  if (!form.class_start_time) {
    errors.class_start_time = "Please enter your class start date and time.";
  } else {
    const time = new Date(form.class_start_time);
    if (Number.isNaN(time.getTime())) {
      errors.class_start_time = "That date and time isn't valid.";
    } else if (time <= now) {
      errors.class_start_time = "Class start time must be in the future.";
    }
  }
  if (!form.permit_type) {
    errors.permit_type = "Please choose your permit type.";
  }

  return errors;
}

// Turns a datetime-local value like "2026-12-01T10:00" into
// "2026-12-01T10:00:00-06:00" (adds seconds and the browser's timezone offset).
export function toIsoWithOffset(localValue) {
  const date = new Date(localValue);
  const offsetMinutes = -date.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? "+" : "-";
  const abs = Math.abs(offsetMinutes);
  const hours = String(Math.floor(abs / 60)).padStart(2, "0");
  const minutes = String(abs % 60).padStart(2, "0");
  return `${localValue}:00${sign}${hours}:${minutes}`;
}

// Builds the exact request body from the API contract.
export function buildRecommendationRequest(form) {
  return {
    building_id: form.building_id,
    starting_location_id: form.starting_location_id,
    class_start_time: toIsoWithOffset(form.class_start_time),
    permit_type: form.permit_type,
  };
}