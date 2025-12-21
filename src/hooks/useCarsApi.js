import { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";

async function jsonFetch(url, options = {}) {
  const r = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  if (!r.ok) throw new Error(`Request failed: ${r.status}`);
  return r.status === 204 ? null : r.json();
}

export function useCarsApi() {
  const { dbBase } = useContext(AppContext);

  async function getCustomCars() {
    return jsonFetch(`${dbBase}/customCars`);
  }

  async function createCustomCar(car) {
    return jsonFetch(`${dbBase}/customCars`, {
      method: "POST",
      body: JSON.stringify(car),
    });
  }

  async function patchCustomCar(id, patch) {
    return jsonFetch(`${dbBase}/customCars/${id}`, {
      method: "PATCH",
      body: JSON.stringify(patch),
    });
  }

  return { getCustomCars, createCustomCar, patchCustomCar };
}