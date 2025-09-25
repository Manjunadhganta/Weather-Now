## Screenshots

### Home Page
![Home Page](screenshots/home.png)


# Weather Now

**Weather Now** is a clean and minimal React application that allows users to quickly check current weather conditions for any city. The app is designed for outdoor enthusiasts who need fast, real-time weather information.

---

## User Persona

- **Name:** Jamie  
- **Occupation:** Outdoor Enthusiast  
- **Need:** Jamie wants to check the current weather conditions quickly for any city.

---

## Features

- Search for any city to get current weather conditions.
- Autocomplete suggestions while typing city names.
- Display includes:
  - Temperature (°C)
  - Weather description (e.g., Clear Sky, Rain Moderate)
  - Wind speed and direction
  - Weather icon based on current conditions
- Loading spinner while fetching data.
- Error handling if a city or weather data is not found.

---

## Technologies Used

- **Frontend:** React, Vite, Tailwind CSS  
- **State Management:** React Hooks (`useState`, `useEffect`, `useRef`)  
- **APIs Used:** 
  - **OpenStreetMap (Nominatim)** → to convert city names into latitude and longitude (geocoding)
  - **Open-Meteo API** → to fetch current weather data using coordinates  

---

## API Details

### Open-Meteo API
- Provides **current weather data** based on latitude and longitude.
- Returns:
  - Temperature
  - Wind speed and direction
  - Weather code (mapped to icons and description)
- **Limitations:**
  - Does **not provide city names** or detailed location metadata.
  - Limited to **basic current weather information**; no hourly/daily forecasts by default.
  - Free and public, but may have rate limits for heavy usage.

### OpenStreetMap (Nominatim)
- Used to **convert city names into coordinates**.
- Returns `display_name` (for city display), latitude, and longitude.
- Ensures that Open-Meteo receives accurate coordinates for weather data.

---

## How It Works

1. User types a city name in the search box.
2. App fetches **autocomplete suggestions** from OpenStreetMap API.
3. On selecting a city, the app retrieves its **latitude and longitude**.
4. Open-Meteo API is called with these coordinates to fetch **current weather**.
5. Weather data is displayed including **temperature, wind, description, and icons**.

---


## Installation & Running Locally

Clone the repository, install dependencies, and start the development server:

```bash
git clone https://github.com/Manjunadhganta/Weather-Now.git
cd Weather-Now
npm install
npm run dev
