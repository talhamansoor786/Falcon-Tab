/**
 * weatherfx/conditions.js — maps Falcon Tab's Open-Meteo weather data onto
 * the 29 animated scene modes of the weatherfx engine.
 *
 * Classic script; exposes window.WeatherFXConditions.
 *
 * Inputs mirror dashboard.js's weather pipeline:
 *   code     WMO weather code (data.current.weather_code)
 *   tempC    current temperature in °C
 *   windKmh  wind speed in km/h
 *   isDay    data.current.is_day (0/1)
 *   utcOffsetSeconds  data.utc_offset_seconds (from timezone=auto), for dusk windows
 *
 * Overrides for testing (set before dashboard render):
 *   window._testWeatherScene = { mode, timeOfDay, intensity }
 */
(function () {
	"use strict";

	/** Derive scene timeOfDay from API is_day + local hour (dawn/dusk windows). */
	function computeTimeOfDay(isDay, localHour) {
		const h = ((localHour % 24) + 24) % 24;
		if (!isDay) return h >= 5 && h < 8 ? "dusk" : "night"; // pre-dawn darkness vs early dawn light
		if ((h >= 5 && h < 8) || (h >= 17 && h < 20)) return "dusk";
		return "day";
	}

	/**
	 * Map live weather data to a weatherfx scene descriptor.
	 * @returns {{ mode: string, timeOfDay: 'day'|'dusk'|'night', intensity: 'light'|'moderate'|'severe' }}
	 */
	function mapToScene(code, tempC, windKmh, isDay, utcOffsetSeconds) {
		if (window._testWeatherScene) return window._testWeatherScene;

		code = code | 0;
		windKmh = windKmh || 0;

		// Local hour from UTC + offset (Open-Meteo timezone=auto)
		let localHour = 12;
		if (utcOffsetSeconds != null) {
			localHour = new Date(Date.now() + utcOffsetSeconds * 1000).getUTCHours();
		}
		const timeOfDay = computeTimeOfDay(isDay, localHour);

		// --- Wind-driven extremes (checked first, like determineExactCondition) ---
		if (windKmh > 118 && code >= 50) return { mode: "hurricane", timeOfDay, intensity: "severe" };
		if (windKmh > 80 && code >= 50) return { mode: "tropical-storm", timeOfDay, intensity: "severe" };
		if (windKmh > 60 && code >= 71 && code <= 77) return { mode: "blowing-snow", timeOfDay, intensity: "severe" };
		if (windKmh > 60 && code < 10) return { mode: "dust", timeOfDay, intensity: "severe" }; // sandstorm
		if (windKmh > 40 && code < 10) return { mode: "dust", timeOfDay, intensity: "moderate" };

		// --- Temperature-driven ---
		if (tempC != null && tempC > 35 && code <= 3) return { mode: "clear", timeOfDay, intensity: "light" };
		if (tempC != null && tempC < -10 && code <= 3) return { mode: "frigid", timeOfDay, intensity: "moderate" };

		// --- Clear-sky wind feel ---
		if (windKmh > 40 && code <= 3) return { mode: "windy", timeOfDay, intensity: "moderate" };
		if (windKmh > 20 && code <= 3) return { mode: "breezy", timeOfDay, intensity: "moderate" };

		// --- Wintry mix: rain near freezing ---
		const nearFreezing = tempC != null && tempC <= 2 && tempC >= -2;
		if (code >= 51 && code <= 67 && nearFreezing) return { mode: "wintry-mix", timeOfDay, intensity: "moderate" };

		switch (code) {
			case 0:
			case 1:
				return { mode: "clear", timeOfDay, intensity: "light" };
			case 2:
				return { mode: "cloudy", timeOfDay, intensity: "light" };
			case 3:
				return { mode: "cloudy", timeOfDay, intensity: "moderate" };
			case 45:
				return { mode: "fog", timeOfDay, intensity: "moderate" };
			case 48:
				return { mode: "haze", timeOfDay, intensity: "moderate" };
			case 51:
				return { mode: "drizzle", timeOfDay, intensity: "light" };
			case 53:
				return { mode: "drizzle", timeOfDay, intensity: "moderate" };
			case 55:
				return { mode: "drizzle", timeOfDay, intensity: "severe" };
			case 56:
				return { mode: "freezing-drizzle", timeOfDay, intensity: "moderate" };
			case 57:
				return { mode: "freezing-rain", timeOfDay, intensity: "moderate" };
			case 61:
				return isDay
					? { mode: "sun-showers", timeOfDay, intensity: "light" }
					: { mode: "rain", timeOfDay, intensity: "light" };
			case 63:
				return { mode: "rain", timeOfDay, intensity: "moderate" };
			case 65:
				return { mode: "heavy-rain", timeOfDay, intensity: "severe" };
			case 66:
			case 67:
				return { mode: "freezing-rain", timeOfDay, intensity: "moderate" };
			case 71:
				return { mode: "flurries", timeOfDay, intensity: "light" };
			case 73:
				return { mode: "snow", timeOfDay, intensity: "moderate" };
			case 75:
			case 86:
				return { mode: "snow", timeOfDay, intensity: "severe" };
			case 77:
				return { mode: "sleet", timeOfDay, intensity: "moderate" };
			case 80:
				return isDay
					? { mode: "sun-showers", timeOfDay, intensity: "moderate" }
					: { mode: "rain", timeOfDay, intensity: "moderate" };
			case 81:
				return { mode: "rain", timeOfDay, intensity: "moderate" };
			case 82:
				return { mode: "heavy-rain", timeOfDay, intensity: "severe" };
			case 85:
				return { mode: "blowing-snow", timeOfDay, intensity: "moderate" };
			case 95:
				return { mode: "isolated-thunderstorm", timeOfDay, intensity: windKmh > 40 ? "severe" : "moderate" };
			case 96:
				return { mode: "hail", timeOfDay, intensity: "moderate" };
			case 99:
				return { mode: "strong-storms", timeOfDay, intensity: "severe" };
		}
		return { mode: "clear", timeOfDay, intensity: "light" };
	}

	window.WeatherFXConditions = { mapToScene, computeTimeOfDay };
})();
