# RAAHI API Contract & Frontend Integration Specification

> **Backend Status:** Ready & Verified  
> **API Version:** `v1`  
> **Base URL:** `http://localhost:5000/api/v1`  
> **Primary Demo Travel Date:** `2026-08-25`

---

## 📋 Overview
This document defines the complete API contract between the **RAAHI Backend Service** and the **Frontend Application**. All responses strictly follow the standardized RAAHI response schema with predictable HTTP status codes.

---

## 🏛️ Standard Response Format

### 1. Successful Response Wrapper (HTTP 200 / 201)
```json
{
  "success": true,
  "message": "Human-readable description of success",
  "data": { ... },
  "meta": {
    "dayOfWeek": "TUE",
    "journeyDate": "2026-08-25",
    "totalResults": 5,
    "classType": "3A"
  }
}
```

### 2. Error Response Wrapper (HTTP 4xx / 5xx)
```json
{
  "success": false,
  "errorCode": "INVALID_REQUEST | STATION_NOT_FOUND | NO_TRAINS_FOUND | SERVER_ERROR",
  "message": "Human-readable explanation of error",
  "details": [ "Specific validation issues or error context" ]
}
```

---

## 🔍 Train Search API

### `GET /api/v1/trains/search`
Search for direct trains between any two stations on a travel date for a given coach class.

#### Query Parameters
| Parameter | Type | Required | Description | Examples |
|---|---|---|---|---|
| `source` | `string` | **Yes** | Source station code, city name, or alias | `TATA`, `JAMSHEDPUR`, `tatanagar` |
| `destination` | `string` | **Yes** | Destination station code, city name, or alias | `NDLS`, `DELHI`, `new delhi` |
| `date` | `string` | **Yes** | Travel date in ISO format (`YYYY-MM-DD`) | `2026-08-25` |
| `class` | `string` | **Yes** | Coach class code or frontend alias | `AC3`, `3A`, `SL`, `SLEEPER`, `CC` |

---

### 🏷️ Supported Aliases

#### Station Aliases (Case-Insensitive)
| User Input | Resolved Station Code | Station Name |
|---|---|---|
| `JAMSHEDPUR`, `TATANAGAR`, `TATA` | `TATA` | Tatanagar Junction |
| `DELHI`, `NEW DELHI`, `NDLS` | `NDLS` | New Delhi Railway Station |
| `PRAYAGRAJ`, `ALLAHABAD`, `PRYJ` | `PRYJ` | Prayagraj Junction |
| `KANPUR`, `CNB` | `CNB` | Kanpur Central |
| `MUGHALSARAI`, `DDU` | `DDU` | Pt. Deen Dayal Upadhyaya Junction |
| `KOLKATA`, `HOWRAH`, `CALCUTTA`, `HWH` | `HWH` | Howrah Junction |
| `MUMBAI`, `BOMBAY`, `CSMT`, `CST` | `CSMT` | Chhatrapati Shivaji Maharaj Terminus |
| `CHENNAI`, `MADRAS`, `MAS` | `MAS` | Chennai Central |
| `BENGALURU`, `BANGALORE`, `SBC` | `SBC` | KSR Bengaluru City |
| `VARANASI`, `BANARAS`, `BSB` | `BSB` | Varanasi Junction |
| `LUCKNOW`, `LKO` | `LKO` | Lucknow Charbagh |
| `PATNA`, `PNBE` | `PNBE` | Patna Junction |
| `AHMEDABAD`, `ADI` | `ADI` | Ahmedabad Junction |
| `PUNE` | `PUNE` | Pune Junction |
| `JAIPUR`, `JP` | `JP` | Jaipur Junction |
| `BHUBANESWAR`, `BBS` | `BBS` | Bhubaneswar |
| `PURI` | `PURI` | Puri Terminus |

#### Coach Class Aliases (Case-Insensitive)
| User Input | Canonical Class | Class Description |
|---|---|---|
| `1A`, `AC1`, `FIRST_AC` | `1A` | AC First Class |
| `2A`, `AC2`, `SECOND_AC` | `2A` | AC 2 Tier |
| `3A`, `AC3`, `THIRD_AC` | `3A` | AC 3 Tier |
| `3E`, `AC3E`, `AC_3E` | `3E` | AC 3 Economy |
| `SL`, `SLEEPER`, `SLP` | `SL` | Sleeper Class |
| `CC`, `CHAIR_CAR`, `AC_CHAIR` | `CC` | AC Chair Car |
| `EC`, `EXECUTIVE`, `EXEC` | `EC` | Executive Chair Car |
| `EA`, `ANUBHUTI` | `EA` | Executive Anubhuti |
| `2S`, `SECOND_SITTING`, `GEN` | `2S` | Second Sitting |

---

### 📊 Journey Score Calculation Formula
Results are automatically sorted in **descending order** by `journeyScore` ($0–100$):

$$\text{Journey Score} = (\text{Fare} \times 30\%) + (\text{Duration} \times 25\%) + (\text{Availability} \times 20\%) + (\text{Punctuality} \times 15\%) + (\text{Connection Risk} \times 10\%)$$

- **Fare (30%)**: Cost-efficiency relative to distance ($₹/\text{km}$).
- **Duration (25%)**: Average speed and shortest travel time.
- **Availability (20%)**: `AVAILABLE` ($70–100$ pts), `RAC` ($45$ pts), `WL` ($20$ pts), `REGRET` ($0$ pts).
- **Punctuality (15%)**: Train prestige rating (Vande Bharat: 95, Rajdhani: 92, Shatabdi: 90, Superfast: 80, Express: 70).
- **Connection Risk (10%)**: Direct trains receive a perfect score ($100$ pts).

---

## 📦 Request & Response Examples

### Example 1: Successful Search (HTTP 200 OK)
```http
GET /api/v1/trains/search?source=TATA&destination=NDLS&date=2026-08-25&class=AC3
```

#### Response Body:
```json
{
  "success": true,
  "message": "Found 5 train(s) from Jamshedpur to New Delhi.",
  "data": {
    "query": {
      "source": "TATA",
      "destination": "NDLS",
      "date": "2026-08-25",
      "class": "3A"
    },
    "sourceStation": {
      "code": "TATA",
      "name": "Tatanagar Junction",
      "city": "Jamshedpur",
      "state": "Jharkhand",
      "zone": "SER"
    },
    "destinationStation": {
      "code": "NDLS",
      "name": "New Delhi Railway Station",
      "city": "New Delhi",
      "state": "Delhi",
      "zone": "NR"
    },
    "trains": [
      {
        "trainNumber": "22823",
        "trainName": "Bhubaneswar Tejas Rajdhani Express",
        "trainType": "Rajdhani",
        "hasPantry": true,
        "runsOnDays": ["TUE", "THU", "FRI", "SUN"],
        "source": {
          "stationCode": "TATA",
          "stationName": "Tatanagar Junction",
          "city": "Jamshedpur",
          "departureTime": "15:55",
          "dayCount": 1,
          "platform": 1
        },
        "destination": {
          "stationCode": "NDLS",
          "stationName": "New Delhi Railway Station",
          "city": "New Delhi",
          "arrivalTime": "09:55",
          "dayCount": 2,
          "platform": 1
        },
        "duration": {
          "hours": 18,
          "minutes": 0,
          "totalMinutes": 1080,
          "display": "18h 0m"
        },
        "distanceKm": 1343,
        "classType": "3A",
        "fare": 1830,
        "currency": "INR",
        "availability": {
          "status": "AVAILABLE",
          "availableSeats": 132,
          "heldSeats": 22,
          "bookedSeats": 38,
          "totalSeats": 192
        },
        "journeyScore": 81
      },
      {
        "trainNumber": "12801",
        "trainName": "Purushottam Express",
        "trainType": "Superfast",
        "hasPantry": true,
        "runsOnDays": ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
        "source": {
          "stationCode": "TATA",
          "stationName": "Tatanagar Junction",
          "city": "Jamshedpur",
          "departureTime": "06:32",
          "dayCount": 2,
          "platform": 3
        },
        "destination": {
          "stationCode": "NDLS",
          "stationName": "New Delhi Railway Station",
          "city": "New Delhi",
          "arrivalTime": "04:00",
          "dayCount": 3,
          "platform": 12
        },
        "duration": {
          "hours": 21,
          "minutes": 28,
          "totalMinutes": 1288,
          "display": "21h 28m"
        },
        "distanceKm": 1345,
        "classType": "3A",
        "fare": 1360,
        "currency": "INR",
        "availability": {
          "status": "AVAILABLE",
          "availableSeats": 132,
          "heldSeats": 22,
          "bookedSeats": 38,
          "totalSeats": 192
        },
        "journeyScore": 77
      }
    ]
  },
  "meta": {
    "dayOfWeek": "TUE",
    "journeyDate": "2026-08-25",
    "totalResults": 5,
    "classType": "3A"
  }
}
```

---

### Example 2: Invalid Parameters (HTTP 400 Bad Request)
```http
GET /api/v1/trains/search?source=TATA&date=2026-08-25
```
```json
{
  "success": false,
  "errorCode": "INVALID_REQUEST",
  "message": "One or more query parameters are invalid.",
  "details": [
    "Query parameter \"destination\" is required.",
    "Query parameter \"class\" is required. Accepted values: 1A, 2A, 3A, AC3, 3E, SL, SLEEPER, CC, EC, EA, 2S."
  ]
}
```

### Example 3: Station Not Found (HTTP 404 Not Found)
```http
GET /api/v1/trains/search?source=UNKNOWN_CITY&destination=NDLS&date=2026-08-25&class=3A
```
```json
{
  "success": false,
  "errorCode": "STATION_NOT_FOUND",
  "message": "Station \"UNKNOWN_CITY\" was not found.",
  "details": {
    "field": "source"
  }
}
```

### Example 4: No Trains Found (HTTP 404 Not Found)
```http
GET /api/v1/trains/search?source=PURI&destination=MYS&date=2026-08-25&class=1A
```
```json
{
  "success": false,
  "errorCode": "NO_TRAINS_FOUND",
  "message": "No trains found from Puri Terminus (PURI) to Mysuru Junction (MYS) on 2026-08-25 in class 1A.",
  "details": {
    "source": {
      "code": "PURI",
      "name": "Puri Terminus",
      "city": "Puri"
    },
    "destination": {
      "code": "MYS",
      "name": "Mysuru Junction",
      "city": "Mysuru"
    },
    "dayOfWeek": "TUE",
    "journeyDate": "2026-08-25",
    "totalResults": 0,
    "classType": "1A"
  }
}
```

---

## ⚡ Client Code Snippets

### Axios
```javascript
import axios from 'axios';

const searchTrains = async (source, destination, date, coachClass) => {
  try {
    const response = await axios.get('http://localhost:5000/api/v1/trains/search', {
      params: {
        source,
        destination,
        date,
        class: coachClass
      }
    });
    return response.data; // { success: true, data: { trains: [...] } }
  } catch (error) {
    if (error.response) {
      console.error('API Error:', error.response.data.errorCode, error.response.data.message);
      return error.response.data;
    }
    throw error;
  }
};
```

### Fetch API
```javascript
const searchTrains = async (source, destination, date, coachClass) => {
  const url = new URL('http://localhost:5000/api/v1/trains/search');
  url.searchParams.append('source', source);
  url.searchParams.append('destination', destination);
  url.searchParams.append('date', date);
  url.searchParams.append('class', coachClass);

  const res = await fetch(url.toString());
  const data = await res.json();
  return data;
};
```

---

## 🎯 Demo Scenarios Ready to Test

1. **Scenario A (Direct AC Trains)**:  
   `GET /api/v1/trains/search?source=TATA&destination=NDLS&date=2026-08-25&class=AC3`  
   *Result:* Returns 5 direct trains sorted by Journey Score.

2. **Scenario B (Connecting Route)**:  
   - Direct Train `20817` is fully booked.
   - Leg 1 `TATA` -> `PRYJ` (Train `18309`, 06:15 - 15:40).
   - Transfer at `PRYJ`: 50 min buffer.
   - Leg 2 `PRYJ` -> `NDLS` (Train `22435` Vande Bharat, 16:30 - 23:00).

3. **Scenario C (Guaranteed Confirmed Seat)**:  
   Train `22823` (Bhubaneswar Tejas Rajdhani Express) contains Coach `B2` Seat `42` with status `AVAILABLE` on `2026-08-25`.
