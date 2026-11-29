import { useEffect, useRef, useState } from 'react'
import type { Map as MapLibreMap, Marker as MapLibreMarker } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import 'maplibre-gl/dist/maplibre-gl.css'

type MapPanelMode = 'hikers' | 'weather' | 'seismic'
type MarkerKind = 'hikers' | 'trailhead' | 'incident' | 'summit' | 'wind'

const MEGATONG_CENTER: [number, number] = [125.5493518, 7.5885859]
const offset = (dx: number, dy: number): [number, number] => [MEGATONG_CENTER[0] + dx, MEGATONG_CENTER[1] + dy]

const trailRoutes = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', properties: { color: '#10B981' }, geometry: { type: 'LineString', coordinates: [offset(-0.046, -0.044), offset(-0.031, -0.035), offset(-0.024, -0.016), offset(-0.008, -0.008), MEGATONG_CENTER, offset(0.017, 0.007), offset(0.03, 0.022), offset(0.046, 0.034)] } },
    { type: 'Feature', properties: { color: '#32AFA1' }, geometry: { type: 'LineString', coordinates: [offset(-0.022, 0.045), offset(-0.01, 0.034), offset(0.002, 0.026), offset(0.016, 0.019), offset(0.028, 0.014), offset(0.04, 0.025), offset(0.056, 0.029)] } },
    { type: 'Feature', properties: { color: '#62BA7E' }, geometry: { type: 'LineString', coordinates: [offset(-0.036, 0.008), offset(-0.016, 0.004), offset(0.004, -0.006), offset(0.021, -0.019), offset(0.043, -0.024)] } },
  ],
} as const

const rainArea = {
  type: 'FeatureCollection',
  features: [{
    type: 'Feature',
    properties: {},
    geometry: {
      type: 'Polygon',
      coordinates: [[offset(-0.12, -0.015), offset(-0.1, 0.11), offset(-0.01, 0.14), offset(0.11, 0.105), offset(0.16, 0.02), offset(0.07, -0.055), offset(-0.04, -0.07), offset(-0.12, -0.015)]],
    },
  }],
} as const

const faultLines = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [offset(-0.55, -0.2), offset(-0.32, -0.09), offset(-0.14, 0.02), offset(0.04, 0.13), offset(0.29, 0.25), offset(0.54, 0.32)] } },
    { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [offset(-0.35, 0.42), offset(-0.19, 0.25), offset(-0.04, 0.11), offset(0.14, -0.06), offset(0.31, -0.23)] } },
  ],
} as const

const epicenters = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', properties: { magnitude: 'M 2.4', radius: 25 }, geometry: { type: 'Point', coordinates: offset(-0.12, 0.065) } },
    { type: 'Feature', properties: { magnitude: 'M 1.8', radius: 17 }, geometry: { type: 'Point', coordinates: offset(0.31, -0.12) } },
    { type: 'Feature', properties: { magnitude: 'M 1.4', radius: 13 }, geometry: { type: 'Point', coordinates: offset(-0.42, 0.28) } },
  ],
} as const

function createMarker(kind: MarkerKind, label: string) {
  const marker = document.createElement('button')
  marker.type = 'button'
  marker.setAttribute('aria-label', label)
  marker.title = label

  if (kind === 'hikers') {
    marker.className = 'trail-map-cluster'
    marker.textContent = label.split(' ')[0]
  } else if (kind === 'summit') {
    marker.className = 'trail-map-summit'
    marker.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19l7-12 4 7 2-3 5 8H3z" /><path d="M14 15l2 2 4-4" /></svg>'
  } else if (kind === 'incident') {
    marker.className = 'trail-map-incident'
    marker.textContent = '!'
  } else if (kind === 'wind') {
    marker.className = 'trail-map-wind'
    marker.textContent = '↗'
  } else {
    marker.className = 'trail-map-trailhead'
    marker.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V5m0 0c5-4 9 4 14 0v11c-5 4-9-4-14 0" /></svg>'
  }
  return marker
}

function addTerrain(map: MapLibreMap, enabled: boolean) {
  map.addSource('terrain-dem', {
    type: 'raster-dem',
    tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
    tileSize: 256,
    encoding: 'terrarium',
    maxzoom: 15,
    attribution: 'Terrain data © Mapzen; SRTM courtesy of NASA/USGS',
  })
  map.setTerrain(enabled ? { source: 'terrain-dem', exaggeration: 1.15 } : null)
  const firstSymbol = map.getStyle().layers?.find((layer) => layer.type === 'symbol')?.id
  map.addLayer({
    id: 'terrain-hillshade',
    source: 'terrain-dem',
    type: 'hillshade',
    paint: { 'hillshade-shadow-color': '#587862', 'hillshade-highlight-color': '#ffffff', 'hillshade-exaggeration': 0.2, 'hillshade-illumination-direction': 315 },
    layout: { visibility: enabled ? 'visible' : 'none' },
  }, firstSymbol)
}

function addRoutes(map: MapLibreMap) {
  map.addSource('trail-routes', { type: 'geojson', data: trailRoutes })
  map.addLayer({ id: 'trail-routes-casing', type: 'line', source: 'trail-routes', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': 7, 'line-opacity': 0.94 } })
  map.addLayer({ id: 'trail-routes-line', type: 'line', source: 'trail-routes', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ['get', 'color'], 'line-width': 3.5 } })
}

function addRainOverlay(map: MapLibreMap) {
  map.addSource('rain-area', { type: 'geojson', data: rainArea })
  map.addLayer({ id: 'rain-area-fill', type: 'fill', source: 'rain-area', paint: { 'fill-color': '#39a9cf', 'fill-opacity': 0.3 } })
  map.addLayer({ id: 'rain-area-edge', type: 'line', source: 'rain-area', paint: { 'line-color': '#318eb9', 'line-width': 1.5, 'line-opacity': 0.65 } })
}

function addFaultOverlay(map: MapLibreMap) {
  map.addSource('fault-lines', { type: 'geojson', data: faultLines })
  map.addLayer({ id: 'fault-lines-dashed', type: 'line', source: 'fault-lines', paint: { 'line-color': '#bd7f5a', 'line-width': 1.5, 'line-opacity': 0.72, 'line-dasharray': [2, 2] } })
  map.addSource('epicenters', { type: 'geojson', data: epicenters })
  map.addLayer({
    id: 'epicenter-ripples',
    type: 'circle',
    source: 'epicenters',
    paint: {
      'circle-radius': ['get', 'radius'],
      'circle-color': '#ed7e35',
      'circle-opacity': 0.11,
      'circle-stroke-color': '#e77833',
      'circle-stroke-opacity': 0.75,
      'circle-stroke-width': 2,
    },
  })
  map.addLayer({
    id: 'epicenter-centers',
    type: 'circle',
    source: 'epicenters',
    paint: {
      'circle-radius': ['interpolate', ['linear'], ['get', 'radius'], 13, 4, 25, 7],
      'circle-color': '#dc563f',
      'circle-stroke-color': '#fff',
      'circle-stroke-width': 2,
    },
  })
}

function addMarkers(map: MapLibreMap, maplibre: typeof import('maplibre-gl'), mode: MapPanelMode) {
  const markers: MapLibreMarker[] = []
  const add = (kind: MarkerKind, text: string, coordinates: [number, number]) => {
    markers.push(new maplibre.Marker({ element: createMarker(kind, text), anchor: 'center' }).setLngLat(coordinates).addTo(map))
  }

  if (mode === 'hikers') {
    add('hikers', '12 hikers on Pine Ridge Loop', offset(-0.004, -0.003))
    add('hikers', '8 hikers on Lakeview Trail', offset(0.04, 0.025))
    add('hikers', '5 hikers on Summit Approach', offset(0.012, -0.018))
    add('summit', 'Mt. Megatong summit', MEGATONG_CENTER)
    add('trailhead', 'Megatong trailhead', offset(-0.046, -0.044))
    add('trailhead', 'Megatong campsite', offset(0.046, 0.034))
    add('incident', 'Overdue hiker · needs check-in', offset(0.024, -0.014))
  }

  if (mode === 'weather') {
    add('wind', 'Wind flow NE · 18 km/h', offset(-0.07, 0.07))
    add('wind', 'Wind flow NE · 18 km/h', offset(0.04, 0.025))
    add('wind', 'Wind flow NE · 18 km/h', offset(0.13, -0.015))
  }
  return markers
}

const panelDetails: Record<MapPanelMode, { title: string; subtitle: string; center: [number, number]; zoom: number; height: string }> = {
  hikers: { title: 'Live Hiker & Trail Map', subtitle: 'Mt. Megatong · Trail routes and field locations', center: MEGATONG_CENTER, zoom: 13, height: 'h-[520px] sm:h-[660px]' },
  weather: { title: 'Mountain Weather & Rain Radar Map', subtitle: 'Regional precipitation overlay · Sample radar', center: MEGATONG_CENTER, zoom: 10.3, height: 'h-[270px] sm:h-[310px]' },
  seismic: { title: 'Earthquake & Seismic Activity Map', subtitle: 'Regional epicenters and illustrative fault traces', center: MEGATONG_CENTER, zoom: 8.5, height: 'h-[270px] sm:h-[310px]' },
}

export default function TrailMapPanel({ mode }: { mode: MapPanelMode }) {
  const details = panelDetails[mode]
  const mapContainer = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const markersRef = useRef<MapLibreMarker[]>([])
  const [mapError, setMapError] = useState('')

  useEffect(() => {
    const container = mapContainer.current
    if (!container) return

    let disposed = false
    let resizeObserver: ResizeObserver | null = null
    void import('maplibre-gl').then((maplibre) => {
      if (disposed) return
      if (!document.createElement('canvas').getContext('webgl2')) {
        setMapError('WebGL is unavailable in this browser.')
        return
      }
      maplibre.setWorkerUrl(workerUrl)
      const map = new maplibre.Map({
        container,
        style: 'https://tiles.openfreemap.org/styles/liberty',
        center: details.center,
        zoom: details.zoom,
        pitch: mode === 'hikers' ? 52 : 0,
        bearing: mode === 'hikers' ? -18 : 0,
        maxPitch: 70,
        attributionControl: false,
      })
      mapRef.current = map
      resizeObserver = new ResizeObserver(() => map.resize())
      resizeObserver.observe(container)
      map.addControl(new maplibre.AttributionControl({ compact: true }), 'bottom-left')
      map.addControl(new maplibre.NavigationControl({ showCompass: true, showZoom: true, visualizePitch: mode === 'hikers' }), 'bottom-right')

      map.on('load', () => {
        if (disposed) return
        map.resize()
        addTerrain(map, mode === 'hikers')
        if (mode === 'hikers') addRoutes(map)
        if (mode === 'weather') addRainOverlay(map)
        if (mode === 'seismic') addFaultOverlay(map)
        markersRef.current = addMarkers(map, maplibre, mode)
      })
      map.on('error', (event) => {
        if (!disposed) setMapError(`Map error: ${event.error.message}`)
      })
    }).catch(() => {
      if (!disposed) setMapError('Map renderer failed to load. Check your network connection.')
    })

    return () => {
      disposed = true
      resizeObserver?.disconnect()
      markersRef.current.forEach((marker) => marker.remove())
      markersRef.current = []
      mapRef.current?.remove()
      mapRef.current = null
    }
  }, [details.center, details.zoom, mode])

  return (
    <section className="overflow-hidden rounded-xl border border-[#e8efea] bg-white p-3.5 sm:p-4" aria-label={details.title}>
      <header className="mb-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-[12px] font-semibold text-[#2b4034] sm:text-[13px]">{details.title}</h2>
          <p className="mt-1 text-[9px] text-[#96a39a]">{details.subtitle}</p>
        </div>
        {mode === 'weather' && <span className="shrink-0 rounded-full bg-[#EFF9FB] px-2.5 py-1 text-[8px] font-semibold text-[#247f9e] sm:text-[9px]">65% Rain · 18 km/h Wind</span>}
        {mode === 'seismic' && <span className="shrink-0 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[8px] font-semibold text-[#047857] sm:text-[9px]">M 2.4 · Low Risk</span>}
      </header>
      <div className={`relative overflow-hidden rounded-lg border border-[#e1ece4] bg-[#edf6ee] ${details.height}`}>
        <div ref={mapContainer} className="absolute inset-0 size-full" />
        {mode === 'weather' && <div className="pointer-events-none absolute left-3 top-3 z-10 rounded-lg border border-white/80 bg-white/90 px-2.5 py-1.5 shadow-sm backdrop-blur"><p className="text-[16px] font-bold leading-none text-[#294236]">21°C</p><p className="mt-1 text-[8px] text-[#7c8b82]">Summit</p></div>}
        {mode === 'hikers' && <div className="pointer-events-none absolute bottom-3 left-3 z-10 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-white/80 bg-white/90 px-2.5 py-2 text-[8px] text-[#64776b] shadow-sm backdrop-blur">
          <span className="flex items-center gap-1"><i className="size-2 rounded-full bg-[#10B981] ring-2 ring-[#d9f6e5]" />Hiker groups</span>
          <span className="flex items-center gap-1"><i className="h-[3px] w-3 rounded bg-[#10B981]" />Trail</span>
          <span className="flex items-center gap-1"><i className="size-2 rounded bg-[#059669]" />Camp</span>
          <span className="flex items-center gap-1"><i className="grid size-3 place-items-center rounded-full bg-[#e45c4f] text-[8px] font-bold not-italic text-white">!</i>Overdue</span>
        </div>}
        {mode === 'weather' && <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-lg border border-white/80 bg-white/90 px-2.5 py-1.5 text-[8px] text-[#64776b] shadow-sm backdrop-blur"><span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-[#48acd0]/70 ring-1 ring-[#318eb9]" />Precipitation radar</span></div>}
        {mode === 'seismic' && <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-lg border border-white/80 bg-white/90 px-2.5 py-1.5 text-[8px] text-[#64776b] shadow-sm backdrop-blur"><span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-[#e77833] ring-2 ring-[#f7d1b3]" />Epicenter</span><span className="ml-3 inline-flex items-center gap-1.5"><i className="h-px w-3 border-t border-dashed border-[#bd7f5a]" />Fault trace</span></div>}
        {mapError && <div role="alert" className="absolute left-3 right-3 top-3 z-20 rounded-lg border border-[#f1d8d1] bg-white/95 px-3 py-2 text-[9px] leading-relaxed text-[#9b433a] shadow-md">{mapError}</div>}
      </div>
      <footer className="mt-2 flex items-center justify-between gap-2 text-[8px] text-[#98a59c]">
        <span>MapLibre · OpenStreetMap · illustrative layers</span>
        {mode === 'seismic' && <span className="font-medium text-[#74857a]">Depth 12 km · 18 km NE</span>}
        {mode === 'hikers' && <span className="font-medium text-[#74857a]">3 groups on trail</span>}
        {mode === 'weather' && <span className="font-medium text-[#74857a]">Wind flow · NE</span>}
      </footer>
    </section>
  )
}
