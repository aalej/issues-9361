# Repro for issue 9361

## Versions

firebase-tools: v14.23.0 <br>

## Steps to reproduce

1. Run `firebase deploy --project PROJECT_ID`
   - Web app is deployed without any issues
2. Open "https://aalej-testing.web.app/api"
   - Responds with a JSON with random values

```json
{
  "products": [
    {
      "id": 1,
      "name": "Product A",
      "category": "Electronics"
    }
  ],
  "timestamp": 1762346946102,
  "randomUserData": {
    "results": [
      {
        "gender": "female",
        "name": {
          "title": "Miss",
          "first": "Sam",
          "last": "Morgan"
        },
        "location": {
          "street": {
            "number": 1097,
            "name": "Park Lane"
          },
          "city": "Belfast",
          "state": "County Armagh",
          "country": "United Kingdom",
          "postcode": "GK57 5QX",
          "coordinates": {
            "latitude": "-10.6639",
            "longitude": "61.5937"
          },
          "timezone": {
            "offset": "-5:00",
            "description": "Eastern Time (US & Canada), Bogota, Lima"
          }
        },
        "email": "sam.morgan@example.com",
        "login": {
          "uuid": "da141912-3771-48fb-be88-b9672500db6c",
          "username": "lazypanda627",
          "password": "kingfish",
          "salt": "BEgG0Rm5",
          "md5": "e4608ff5c94d7203a577848c0a223f44",
          "sha1": "ec64246ea935352b7b86669b85a99fa8467e4178",
          "sha256": "3277c5370c6d0e444463759459a9ebe87cf8765422a1431cbb6f725907b333c8"
        },
        "dob": {
          "date": "1969-04-17T00:34:58.247Z",
          "age": 56
        },
        "registered": {
          "date": "2011-11-20T10:37:19.840Z",
          "age": 13
        },
        "phone": "016973 16743",
        "cell": "07627 827038",
        "id": {
          "name": "NINO",
          "value": "TX 74 04 57 X"
        },
        "picture": {
          "large": "https://randomuser.me/api/portraits/women/16.jpg",
          "medium": "https://randomuser.me/api/portraits/med/women/16.jpg",
          "thumbnail": "https://randomuser.me/api/portraits/thumb/women/16.jpg"
        },
        "nat": "GB"
      }
    ],
    "info": {
      "seed": "74e66f273aa78602",
      "results": 1,
      "page": 1,
      "version": "1.4"
    }
  }
}
```
