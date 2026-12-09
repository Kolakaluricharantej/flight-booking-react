
import { useState } from "react";
import "./App.css";

const flights = [
  {
    id: 1, airline: "IndiGo", code: "6E 721",
    from: "VGA", to: "HYD",
    departure: "08:10", arrival: "09:25",
    duration: 75, stops: "Non-stop",
    price: 4250, logo: "6E"
  },
  {
    id: 2, airline: "Air India Express", code: "IX 2741",
    from: "VGA", to: "HYD",
    departure: "11:30", arrival: "12:50",
    duration: 80, stops: "Non-stop",
    price: 4890, logo: "IX"
  },
  {
    id: 3, airline: "IndiGo", code: "6E 738",
    from: "VGA", to: "HYD",
    departure: "17:45", arrival: "19:05",
    duration: 80, stops: "Non-stop",
    price: 5120, logo: "6E"
  },
  {
    id: 4, airline: "Air India Express", code: "IX 2775",
    from: "VGA", to: "HYD",
    departure: "20:15", arrival: "21:35",
    duration: 80, stops: "Non-stop",
    price: 3999, logo: "IX"
  }
];

function App() {
  const [sortBy, setSortBy] = useState("price");

  const sortedFlights = [...flights].sort((a, b) => {
    if (sortBy === "price") return a.price - b.price;
    if (sortBy === "duration") return a.duration - b.duration;
    return a.departure.localeCompare(b.departure);
  });

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(price);

  const formatDuration = (minutes) =>
    `${Math.floor(minutes / 60)}h ${minutes % 60}m`;

  return (
    <div className="app">
      <nav className="navbar">
        <div className="brand">✈ SkyWay</div>
        <div className="nav-links">
          <a href="#flights">Flights</a>
          <a href="#about">About</a>
          <button className="login-btn">Sign In</button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="tag">YOUR JOURNEY STARTS HERE</span>
          <h1>
            Discover the world.<br />
            <span>Fly without limits.</span>
          </h1>
          <p>
            Compare flights, explore destinations and find fares
            that fit your journey.
          </p>

          <div className="search-box">
            <div className="search-field">
              <small>FROM</small>
              <strong>Vijayawada</strong>
              <span>VGA · India</span>
            </div>

            <div className="swap">⇄</div>

            <div className="search-field">
              <small>TO</small>
              <strong>Hyderabad</strong>
              <span>HYD · India</span>
            </div>

            <div className="search-field date-field">
              <small>DEPARTURE</small>
              <strong>20 Dec 2026</strong>
              <span>One way</span>
            </div>

            <button
              className="search-btn"
              onClick={() =>
                document.getElementById("flights").scrollIntoView({
                  behavior: "smooth"
                })
              }
            >
              Search Flights
            </button>
          </div>
        </div>
      </section>

      <main id="flights" className="results">
        <div className="section-heading">
          <div>
            <span className="tag">FLIGHT EXPLORER</span>
            <h2>Available Flights</h2>
            <p>Vijayawada → Hyderabad · 20 December 2026</p>
          </div>

          <div className="sort">
            <label htmlFor="sort">Sort by</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="price">Lowest Price</option>
              <option value="duration">Shortest Duration</option>
              <option value="departure">Departure Time</option>
            </select>
          </div>
        </div>

        <div className="flight-list">
          {sortedFlights.map((flight) => (
            <article className="flight-card" key={flight.id}>
              <div className="airline">
                <div className="airline-logo">{flight.logo}</div>
                <div>
                  <h3>{flight.airline}</h3>
                  <span>{flight.code}</span>
                </div>
              </div>

              <div className="timing">
                <div>
                  <h2>{flight.departure}</h2>
                  <span>{flight.from}</span>
                </div>

                <div className="route">
                  <small>{formatDuration(flight.duration)}</small>
                  <div className="route-line">
                    <span>✈</span>
                  </div>
                  <small className="nonstop">{flight.stops}</small>
                </div>

                <div>
                  <h2>{flight.arrival}</h2>
                  <span>{flight.to}</span>
                </div>
              </div>

              <div className="price">
                <small>Starting from</small>
                <h2>{formatPrice(flight.price)}</h2>
                <span>Per person</span>
                <button
                  onClick={() =>
                    alert(
                      `You selected ${flight.airline} (${flight.code}). This is a demo booking.`
                    )
                  }
                >
                  Book Now →
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="notice">
          ⓘ Sample flight schedules and fares for demonstration only.
          Not connected to a live airline booking service.
        </div>
      </main>

      <footer id="about">
        <div className="brand">✈ SkyWay</div>
        <p>Making every journey simpler.</p>
        <span>© 2026 SkyWay. Demo flight booking interface.</span>
      </footer>
    </div>
  );
}

export default App;
