import ParkingForm from "./parkingForm";
import RecommendationResults from "./recommendationResults";

// TEMPORARY data for Day 3. On Day 4 these come from the backend instead.
const tempBuildings = [
  { building_id: "B1", name: "Science Hall" },
  { building_id: "B2", name: "Library" },
  { building_id: "B3", name: "Student Union" },
];

const tempStartingLocations = [
  { starting_location_id: "S1", name: "North Entrance" },
  { starting_location_id: "S2", name: "South Entrance" },
];

// The main page. Holds the data and passes it down to the components.
function Dashboard() {
  // Runs when the form is valid and submitted.
  // For now it just prints the request; Day 7 sends it to the backend.
  function handleSubmit(request) {
    console.log("Request to send:", request);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Smart Campus Parking</h1>
        <p className="muted">
          Find a lot that gets you to class on time. Availability and travel times are estimates.
        </p>
      </header>

      <main className="layout">
        <div className="column">
          <ParkingForm
            buildings={tempBuildings}
            startingLocations={tempStartingLocations}
            onSubmit={handleSubmit}
          />
          <RecommendationResults />
        </div>
        <div className="column">
          <section className="panel">
            <h2>Campus map</h2>
            <p className="muted">The map is coming on Day 5.</p>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;