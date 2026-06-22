"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { LOCATIONS } from "@/lib/locations";

const MARKER_ICON = L.divIcon({
  className: "",
  html: `<span style="display:block;width:14px;height:14px;background:#1F1A17;border:2px solid #FFFFFF;border-radius:50%;box-shadow:0 2px 6px rgba(23,17,14,0.22);"></span>`,
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

export function LocationMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      },
    ).addTo(map);

    const bounds = L.latLngBounds([]);

    LOCATIONS.forEach((loc) => {
      const marker = L.marker([loc.lat, loc.lng], { icon: MARKER_ICON }).addTo(
        map,
      );
      marker.bindPopup(
        `<div style="font-family:Georgia,serif;font-size:14px;color:#1F1A17;margin:2px 0;">${loc.address}</div>`,
      );
      bounds.extend([loc.lat, loc.lng]);
    });

    map.fitBounds(bounds, { padding: [48, 48], maxZoom: 14 });
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div className="mt-10 border border-border bg-surface md:mt-12">
      <div
        ref={containerRef}
        className="location-map h-[320px] w-full md:h-[400px]"
        aria-label="Map showing Coffee District locations in Amsterdam"
      />
    </div>
  );
}
