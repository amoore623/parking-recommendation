// Dashboard component for displaying parking recommendations

import ParkingForm from './parkingForm.jsx';
import RecommendationResults from './recommendationResults.jsx';

function Dashboard() {
    return (
        <main> 
            <h1>Smart Campus Parking Dashboard</h1>
            <ParkingForm />
            <section> 
                <h2>Campus map</h2> 
                    <p>map placeholder. </p> 
                    </section> 
                    <RecommendationResults/> 
                    </main> 
    ); 

} 

export default Dashboard; 