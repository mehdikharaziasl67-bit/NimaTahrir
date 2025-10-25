# Slider API Documentation

## Endpoint
`GET /sliders`

## Response Format
```json
[
  {
    "id": 1,
    "image": "https://example.com/image.jpg",
    "title": "Slider Title",
    "subtitle": "Slider subtitle text",
    "link": "/products/category/1",
    "cta_text": "Call to action text",
    "badge": "Special",
    "order": 1,
    "rating": 4.5,
    "price": "100,000 تومان",
    "discount_price": "80,000 تومان",
    "is_active": true,
    "created_at": "2023-01-01T00:00:00.000Z",
    "updated_at": "2023-01-01T00:00:00.000Z"
  }
]
```

## Fields Description

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | integer | Yes | Unique identifier for the slider |
| image | string (URL) | Yes | Image URL for the slider background |
| title | string | Yes | Main title text |
| subtitle | string | Yes | Subtitle/description text |
| link | string (URL) | No | Link when user clicks on the slider |
| cta_text | string | No | Call to action button text |
| badge | string | No | Special badge text (e.g., "New", "Special") |
| order | integer | Yes | Order of display (lower numbers appear first) |
| rating | float | No | Product rating (0-5) |
| price | string | No | Original price |
| discount_price | string | No | Discounted price |
| is_active | boolean | Yes | Whether the slider is active |
| created_at | datetime | Yes | Creation timestamp |
| updated_at | datetime | Yes | Last update timestamp |

## Example Implementation

### Request
```bash
curl -X GET http://localhost:8000/api/sliders
```

### Response
```json
[
  {
    "id": 1,
    "image": "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    "title": "تخفیف ویژه تابستان",
    "subtitle": "تا ۵۰٪ تخفیف روی تمام محصولات نوشت‌افزار",
    "link": "/products",
    "cta_text": "همین حالا خرید کن",
    "badge": "ویژه",
    "order": 1,
    "rating": 4.8,
    "price": "۱۲۰,۰۰۰ تومان",
    "discount_price": "۶۰,۰۰۰ تومان",
    "is_active": true,
    "created_at": "2023-06-01T00:00:00.000Z",
    "updated_at": "2023-06-01T00:00:00.000Z"
  }
]
```