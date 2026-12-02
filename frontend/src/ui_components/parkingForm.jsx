// placeholder for the parking form data 
const buildings = [
    {id: "B1", name: "Lewis Science Center"}, 
    {id: "B2", name: "Math and Computer Science Building"}, 
    {id: "B3", name: "Student Center"}, 
    {id: "B4", name: "Torreyson Library"}, 
    {id: "B5", name: "Integrated Health Science building"}, 
    {id: "B6", name: "Thompson Hall"},
    {id: "B7", name: "Wingate"},
    {id: "B8", name: "Donaghey Hall"},
    {id: "B9", name: "Prince Center"},
    {id: "B10", name: "Doyne Health Science Center"},
    {id: "B11", name: "Old Main"},
    {id: "B12", name: "McAlister Hall"},
    {id: "B13", name: "Farris Hall"},
    {id: "B14", name: "TREC"},
    
]; 

const startingLocations = [

]; 

const permitTypes = [
    {id: "P1", name: "Commuter"}, 
    {id: "P2", name: "Resident"},
    {id: "P3", name: "Faculty/Staff"}, 
    {id: "P4", name: "Visitor"}, 
];

function ParkingForm() { 
    return( 
        <form onSubmit={(e) => e.preventDefault()}>
            <h2>Plan your parking</h2>

            <div> 
                <label htmlFor="building">Destination building</label>
                <select id="building"> 
                <option value =" " > Choose a building</option> 
                {buildings.map((b) => (
                    <option key ={b.id} value={b.id}>{b.name} </option> 
                ))} 
                </select>
            </div>

            <div> 
                <label htmlFor="start"> Starting point</label>
                <select id="start">
                <option value =" " > Choose a starting point</option>
                {startingLocations.map((s) => (
                    <option key ={s.id} value={s.id}>{s.name} </option> 
                ))} 
                </select>
            </div>

            <div> 
                <label htmlFor ="classTime">Class start time</label>
                <input id="classTime" type="datetime-local" />
            
            </div>

            <div> 
                <label htmlFor="permit">Permit type</label>
                <select id="permit">
                <option value =" " > Choose a permit type</option>
                {permitTypes.map((p) => (
                    <option key ={p.id} value={p.id}>{p.name} </option> 
                ))} 
                </select>
            </div>

            <button type="submit">Submit</button>
        </form>

                
    ); 

}// parking form function bracket

export default ParkingForm; 
