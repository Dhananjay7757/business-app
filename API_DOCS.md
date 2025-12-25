# Vegetable Business Platform - API Documentation

Base URL: `http://localhost:5000`

## Authentication

Currently, the API does not require authentication. This should be implemented for production use.

---

## Health Check

### Check API Health
```http
GET /health
```

**Response:**
```json
{
  "status": "healthy",
  "database": "connected"
}
```

---

## Regions API

### Get All Regions
```http
GET /api/regions
```

**Query Parameters:**
- `state` (optional): Filter regions by state name

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "state": "Maharashtra",
      "district": "Nashik",
      "pincode": "422001",
      "created_at": "2024-01-01T00:00:00"
    }
  ]
}
```

### Add New Region
```http
POST /api/regions
Content-Type: application/json

{
  "state": "Maharashtra",
  "district": "Mumbai",
  "pincode": "400001"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 21,
    "state": "Maharashtra",
    "district": "Mumbai",
    "pincode": "400001"
  }
}
```

### Get All States
```http
GET /api/states
```

**Response:**
```json
{
  "success": true,
  "data": [
    "Maharashtra",
    "Gujarat",
    "Punjab"
  ]
}
```

### Get States Summary
```http
GET /api/states/summary
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "state": "Maharashtra",
      "districts_count": 2,
      "vegetables_available": 8,
      "average_price": 28.50
    }
  ]
}
```

---

## Vegetables API

### Get All Vegetables
```http
GET /api/vegetables
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Tomato",
      "category": "Fruit Vegetable",
      "unit": "kg",
      "created_at": "2024-01-01T00:00:00"
    }
  ]
}
```

### Add New Vegetable
```http
POST /api/vegetables
Content-Type: application/json

{
  "name": "Capsicum",
  "category": "Fruit Vegetable",
  "unit": "kg"
}
```

### Get Specific Vegetable
```http
GET /api/vegetables/:id
```

---

## Prices API

### Get Prices
```http
GET /api/prices
```

**Query Parameters:**
- `vegetable_id` (optional): Filter by vegetable ID
- `region_id` (optional): Filter by region ID
- `state` (optional): Filter by state name

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "vegetable_id": 1,
      "vegetable_name": "Tomato",
      "region_id": 1,
      "state": "Maharashtra",
      "district": "Nashik",
      "price": 25.50,
      "quantity_available": 5000,
      "unit": "kg",
      "date": "2024-01-15",
      "updated_at": "2024-01-15T10:30:00"
    }
  ],
  "count": 1
}
```

### Add Price Entry
```http
POST /api/prices
Content-Type: application/json

{
  "vegetable_id": 1,
  "region_id": 1,
  "price": 25.50,
  "quantity_available": 5000,
  "date": "2024-01-15"
}
```

### Compare Prices
```http
GET /api/prices/compare/:vegetable_id
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "price": 22.00,
      "state": "Maharashtra",
      "district": "Nashik",
      "potential_savings": 0
    },
    {
      "id": 2,
      "price": 35.00,
      "state": "Gujarat",
      "district": "Ahmedabad",
      "potential_savings": 13.00
    }
  ]
}
```

---

## Transport API

### Get Transport Routes
```http
GET /api/transport
```

**Query Parameters:**
- `from_region_id` (optional): Filter by source region
- `to_region_id` (optional): Filter by destination region

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "from_region_id": 1,
      "from_state": "Maharashtra",
      "from_district": "Nashik",
      "to_region_id": 2,
      "to_state": "Maharashtra",
      "to_district": "Pune",
      "distance_km": 185,
      "transport_mode": "Road",
      "cost_per_kg": 2.50,
      "estimated_time_hours": 4
    }
  ],
  "count": 1
}
```

### Add Transport Route
```http
POST /api/transport
Content-Type: application/json

{
  "from_region_id": 1,
  "to_region_id": 3,
  "distance_km": 425,
  "transport_mode": "Road",
  "cost_per_kg": 4.20,
  "estimated_time_hours": 8
}
```

### Calculate Transport Cost
```http
POST /api/transport/calculate
Content-Type: application/json

{
  "vegetable_id": 1,
  "from_region_id": 1,
  "to_region_id": 3,
  "quantity_kg": 1000
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "quantity_kg": 1000,
    "from_region": {
      "id": 1,
      "state": "Maharashtra",
      "district": "Nashik"
    },
    "to_region": {
      "id": 3,
      "state": "Gujarat",
      "district": "Ahmedabad"
    },
    "purchase_price_per_kg": 22.00,
    "selling_price_per_kg": 35.00,
    "transport_cost_per_kg": 4.20,
    "purchase_cost": 22000.00,
    "transport_cost": 4200.00,
    "total_cost": 26200.00,
    "selling_price": 35000.00,
    "profit": 8800.00,
    "profit_margin_percent": 33.59,
    "distance_km": 425,
    "transport_mode": "Road",
    "estimated_time_hours": 8
  }
}
```

---

## Analytics API

### Get Best Deals
```http
GET /api/analytics/best-deals
```

**Query Parameters:**
- `vegetable_id` (optional): Filter by vegetable ID
- `limit` (optional): Limit number of results (default: 10)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "vegetable_name": "Potato",
      "price": 15.00,
      "state": "Punjab",
      "district": "Ludhiana",
      "quantity_available": 15000
    }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Missing required fields"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Vegetable not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Internal server error"
}
```

---

## Rate Limiting

Currently, there is no rate limiting implemented. For production, implement rate limiting to prevent abuse.

## CORS

CORS is enabled for all origins in development. For production, configure specific allowed origins.

---

## Examples

### Python Example
```python
import requests

# Get all vegetables
response = requests.get('http://localhost:5000/api/vegetables')
vegetables = response.json()['data']

# Calculate transport cost
payload = {
    'vegetable_id': 1,
    'from_region_id': 1,
    'to_region_id': 3,
    'quantity_kg': 1000
}
response = requests.post(
    'http://localhost:5000/api/transport/calculate',
    json=payload
)
result = response.json()['data']
print(f"Profit: ₹{result['profit']}")
```

### JavaScript Example
```javascript
// Get prices for a specific state
fetch('http://localhost:5000/api/prices?state=Maharashtra')
  .then(response => response.json())
  .then(data => {
    console.log('Prices:', data.data);
  });

// Add new price entry
fetch('http://localhost:5000/api/prices', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    vegetable_id: 1,
    region_id: 1,
    price: 25.50,
    quantity_available: 5000
  })
})
  .then(response => response.json())
  .then(data => console.log('Success:', data));
```

---

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Rate limiting
- [ ] Pagination for large datasets
- [ ] WebSocket support for real-time updates
- [ ] Advanced filtering and search
- [ ] Export data to CSV/Excel
- [ ] Graphical analytics endpoints
