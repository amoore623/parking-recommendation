# API Contract: POST /recommendations 

## Request (frontend -> backend)
```json 
{
    "buildingID": "B1", 
    "startingLocationID": "S1", 
    "classStartTime": "2026-12-01T10:00:00-06:00", 
    "permitType":"Student" 

}
```

## Response (backend -> frontend)
```json 
{
    "recommendations": [
        {
            "rank": 1, 
            "lotID": "L1", 
            "name": "Lot A",
            "latitude": 0.0, 
            "longitute": 0.0,
            "dataSource": "simulated",
            "updated_at": "2026-12-01T09:30:00-06:00", 
            "parkingSearchTime": 5,
            "walkingTime": 3,
            "totalMinutes": 8, 
            "ETA": "blank",
            "onTime": true, 
            "explaination": "Closest lot to your building."

        }
    ]
}
```
## notes and disclaimer
 the times use the ISO format America/Chicago offset 
 'data_source' is "observed", simulated", or "predicted"
 
 disclaimer: at this moment of time this contract has filler names and values and will be changed after we agree on it