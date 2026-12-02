//mock results for testing before backend 

const mockResults = [
    {
        lotID: "L1", name: "Lot A", rank:1, 
        totalTime: 15, ETA: "10:15 AM", onTime: true, 
        explaination: "Lot A is the closest lot to your destination and has available spaces."

    }, 
    {
        lotID: "L2", name: "Lot B", rank:2, 
        totalTime: 20, ETA: "10:20 AM", onTime: true, 
        explaination: "Lot B is a bit further away but still has available spaces."
    }, 
    {
        lotID: "L3", name: "Lot C", rank:3, 
        totalTime: 25, ETA: "10:25 AM", onTime: false, 
        explaination: "Lot C is the furthest lot and may not have available spaces."
    }, 
]; 

function RecommendationResults() {
    return (
        <section>
            <h2>Recommended Parking Lots</h2>
            {mockResults.map((lot) => (
                <div key={lot.lotID}>
                    <h3>#{lot.rank} {lot.name}</h3>
                    <p>
                        Total Time: {lot.totalTime} minutes * Arrive {lot.ETA}
                        {" "}{lot.onTime ? "(on time)" : "(late)"} 
                    </p>
                    <p>{lot.explaination}</p>
                </div>
            ))}
        </section>
    );
}

export default RecommendationResults;