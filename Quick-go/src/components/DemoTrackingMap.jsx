import { useEffect, useRef, useState } from 'react'
import useSWR from 'swr'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './RoutePlanner.css'

function parsePoint(value) {
  const parts = value.split(',').map((part) => part.trim())
  if (parts.length !== 2 || parts.some((part) => !part)) return null
  const [lat, lng] = parts.map(Number)
  return Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? [lat, lng] : null
}

async function fetchRoute(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Route request failed')
  const result = await response.json()
  if (result.code !== 'Ok' || !result.routes?.[0]?.geometry?.coordinates?.length) throw new Error('No route found')
  return result.routes[0]
}

function formatDistance(meters) {
  return meters < 1000 ? `${Math.round(meters)} m` : `${(meters / 1000).toFixed(1)} km`
}

function instruction(step) {
  const { type, modifier, exit } = step.maneuver
  const road = step.name ? ` onto ${step.name}` : ''
  if (type === 'arrive') return 'Arrive at your destination'
  if (type === 'depart') return step.name ? `Start on ${step.name}` : 'Start your route'
  if (type === 'roundabout' || type === 'rotary') return `Enter the roundabout${exit ? ` and take exit ${exit}` : ''}${road}`
  if (type === 'merge') return `Merge${road}`
  if (type === 'fork') return `Keep ${modifier || 'ahead'}${road}`
  if (type === 'turn' || type === 'end of road') return `Turn ${modifier || 'ahead'}${road}`
  if (type === 'off ramp') return `Take the exit${road}`
  return step.name ? `Continue onto ${step.name}` : 'Continue along the road'
}

export function DemoTrackingMap() {
  const mapElement = useRef(null)
  const mapRef = useRef(null)
  const markersRef = useRef([])
  const routeLayerRef = useRef(null)
  const modeRef = useRef('pickup')
  const lastRequestRef = useRef(0)
  const [mode, setMode] = useState('pickup')
  const [pickup, setPickup] = useState('')
  const [destination, setDestination] = useState('')
  const [routeUrl, setRouteUrl] = useState(null)
  const [validation, setValidation] = useState('')
  const { data: route, error, isLoading, mutate } = useSWR(routeUrl, fetchRoute, { revalidateOnFocus: false, revalidateOnReconnect: false, shouldRetryOnError: false })

  useEffect(() => {
    const map = L.map(mapElement.current, { scrollWheelZoom: false }).setView([40.7532, -73.9803], 14)
    mapRef.current = map
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map)
    map.on('click', ({ latlng }) => {
      const point = `${latlng.lat.toFixed(6)}, ${latlng.lng.toFixed(6)}`
      if (modeRef.current === 'pickup') {
        setPickup(point)
        modeRef.current = 'destination'
        setMode('destination')
      } else {
        setDestination(point)
      }
      setRouteUrl(null)
      setValidation('')
    })
    return () => {
      mapRef.current = null
      map.remove()
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    markersRef.current.forEach((marker) => marker.remove())
    markersRef.current = []
    for (const [point, label, color] of [[parsePoint(pickup), 'Pickup', '#ee5a32'], [parsePoint(destination), 'Destination', '#18231f']]) {
      if (point) markersRef.current.push(L.circleMarker(point, { radius: 10, color: '#fff', weight: 3, fillColor: color, fillOpacity: 1 }).addTo(map).bindTooltip(label))
    }
  }, [pickup, destination])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    routeLayerRef.current?.remove()
    routeLayerRef.current = null
    if (route) {
      routeLayerRef.current = L.geoJSON(route.geometry, { style: { color: '#ed5a32', weight: 5, opacity: 0.9 } }).addTo(map)
      map.fitBounds(routeLayerRef.current.getBounds(), { padding: [35, 35], maxZoom: 16 })
    }
  }, [route])

  function selectMode(nextMode) {
    modeRef.current = nextMode
    setMode(nextMode)
  }

  function updatePoint(setter, value) {
    setter(value)
    setRouteUrl(null)
    setValidation('')
  }

  function getDirections(event) {
    event.preventDefault()
    const from = parsePoint(pickup)
    const to = parsePoint(destination)
    if (!from || !to) {
      setValidation('Enter two valid coordinates in latitude, longitude format, or select them on the map.')
      return
    }
    if (Date.now() - lastRequestRef.current < 1000) {
      setValidation('Please wait a moment before requesting another route.')
      return
    }
    lastRequestRef.current = Date.now()
    setValidation('')
    const url = `https://router.project-osrm.org/route/v1/driving/${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&steps=true&geometries=geojson`
    if (url === routeUrl) mutate()
    else setRouteUrl(url)
  }

  return (
    <div className="demo-map-experience">
      <div className="route-map-hint">Click the map to set your {mode === 'pickup' ? 'pickup' : 'destination'} point, or enter coordinates below.</div>
      <div ref={mapElement} className="tracking-demo-map" role="region" aria-label="Interactive street map. Choose pickup and destination with the controls or coordinate fields below." />
      <div className="demo-map-panel">
        <div className="demo-map-legend" aria-label="Map legend"><span><i className="demo-map-dot courier" />Pickup</span><span><i className="demo-map-dot destination" />Destination</span></div>
        <div className="route-point-controls" role="group" aria-label="Choose which point to place on the map">
          <button type="button" aria-pressed={mode === 'pickup'} onClick={() => selectMode('pickup')}>Set pickup on map</button>
          <button type="button" aria-pressed={mode === 'destination'} onClick={() => selectMode('destination')}>Set destination on map</button>
        </div>
        <form onSubmit={getDirections} className="route-form">
          <label htmlFor="route-pickup">Pickup coordinates</label>
          <input id="route-pickup" value={pickup} onChange={(event) => updatePoint(setPickup, event.target.value)} placeholder="Latitude, longitude" />
          <label htmlFor="route-destination">Destination coordinates</label>
          <input id="route-destination" value={destination} onChange={(event) => updatePoint(setDestination, event.target.value)} placeholder="Latitude, longitude" />
          <p className="route-privacy">Get directions sends these coordinates to the public OSRM service, which may log requests. Routing is provided on a best-effort basis.</p>
          {validation && <p className="route-error" role="alert">{validation}</p>}
          <button className="route-submit" type="submit" disabled={isLoading}>{isLoading ? 'Finding route…' : 'Get directions'}</button>
        </form>
        {error && <div className="route-error" role="status">Directions are unavailable. Check your points or try again. <button type="button" onClick={getDirections}>Retry</button></div>}
        {route && <section className="route-results" aria-labelledby="route-results-title"><div className="route-results-heading"><div><span className="tracking-kicker">DRIVING ROUTE</span><h3 id="route-results-title">Your directions</h3></div><button type="button" onClick={() => { if (routeLayerRef.current) mapRef.current?.fitBounds(routeLayerRef.current.getBounds(), { padding: [35, 35], maxZoom: 16 }); mapElement.current?.scrollIntoView({ block: 'center' }) }}>Show route</button></div><p className="route-summary"><strong>{formatDistance(route.distance)}</strong><span>·</span><strong>About {Math.max(1, Math.round(route.duration / 60))} min</strong><span>Estimated, without live traffic</span></p><ol className="route-steps">{route.legs.flatMap((leg) => leg.steps).map((step, index) => <li key={index}><span>{index + 1}</span><div><strong>{instruction(step)}</strong>{step.distance > 0 && <small>{formatDistance(step.distance)}</small>}</div></li>)}</ol></section>}
        <p className="route-attribution">Routing by <a href="https://project-osrm.org/" target="_blank" rel="noreferrer">OSRM</a> · Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a> · <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noreferrer">Fix the map</a></p>
      </div>
    </div>
  )
}
