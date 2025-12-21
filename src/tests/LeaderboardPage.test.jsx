import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";
import LeaderboardPage from "../pages/LeaderboardPage.jsx";

vi.mock("../hooks/useCarsApi.js", () => ({
  useCarsApi: () => ({
    getQuickest: async () => ({
      results: [
        { id: 1, year: 2016, make: "Porsche", model: "911", trim: "Turbo S", zeroTo100Kph: 2.9, zeroTo60Mph: 2.78 },
      ],
    }),
    getCustomCars: async () => ([
      { id: 99, year: 2020, make: "Audi", model: "RS3", trim: "", zeroTo100Kph: 3.9, zeroTo60Mph: 3.74, notes: "stage 1" },
    ]),
  }),
}));

function wrap(ui) {
  return (
    <BrowserRouter>
      <AppContext.Provider value={{ proxyBase: "http://localhost:4000", dbBase: "http://localhost:4001", role: "user", setRole: () => {} }}>
        {ui}
      </AppContext.Provider>
    </BrowserRouter>
  );
}

describe("LeaderboardPage", () => {
  it("shows merged results", async () => {
    render(wrap(<LeaderboardPage />));
    expect(await screen.findByText(/Porsche 911/i)).toBeInTheDocument();
    expect(await screen.findByText(/Audi RS3/i)).toBeInTheDocument();
    expect(await screen.findByText(/CUSTOM/i)).toBeInTheDocument();
  });
});