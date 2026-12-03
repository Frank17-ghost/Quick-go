import { useEffect, useRef, useState } from 'react'
import { importLibrary, setOptions } from '@googlemaps/js-api-loader'
import './RoutePlanner.css'

const mapsKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY
if (mapsKey) setOptions({ key: mapsKey, v: 'weekly' })

function parsePoint(value) {
  const parts = value.split(',').map((part) => part.trim())
  if (parts.length !== 2 || parts.some((part) => !part)) return null
  const [lat, lng] = parts.map(Number)
  return Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? { lat, lng } : null
}

function formatDistance(meters) {
  return meters < 1000 ? `${Math.round(meters)} m` : `${(meters / 1000).toFixed(1)} km`
}

export function DemoTrackingMap() {
  const mapElement = useRef(null)
  const mapRef = useRef(null)
  const markerLibraryRef = useRef(null)
  const routeLibraryRef = useRef(null)
  const markersRef = useRef([])
  const polylinesRef = useRef([])
  const modeRef = useRef('pickup')
  const requestRef = useRef(0)
  const lastRequestRef = useRef(0)
  const [mode, setMode] = useState('pickup')
  const [pickup, setPickup] = useState('')
  const [destination, setDestination] = useState('')
  const [ready, setReady] = useState(false)
  const [mapError, setMapError] = useState('')
  const [routeError, setRouteError] = useState('')
  const [loading, setLoading] = useState(false)
  const [route, setRoute] = useState(null)

  useEffect(() => {
    let active = true
    let listener
    const previousAuthFailure = window.gm_authFailure
    window.gm_authFailure = () => {
      if (active) setMapError('Google Maps could not authorize this site. Check the API key, billing, and website restrictions.')
      previousAuthFailure?.()
    }

    async function initialize() {
      if (!mapsKey) {
        setMapError('Google Maps is not configured yet.')
        return
      }
      try {
        const [{ Map }, markers, routes] = await Promise.all([
          importLibrary('maps'), importLibrary('marker'), importLibrary('routes'),
        ])
        if (!active) return
        markerLibraryRef.current = markers
        routeLibraryRef.current = routes
        const map = new Map(mapElement.current, {
          center: { lat: 40.7532, lng: -73.9803 }, zoom: 14,
          mapId: 'DEMO_MAP_ID', scrollwheel: false, streetViewControl: true,
        })
        mapRef.current = map
        listener = map.addListener('click', ({ latLng }) => {
          if (!latLng) return
          const point = `${latLng.lat().toFixed(6)}, ${latLng.lng().toFixed(6)}`
          requestRef.current += 1
          setLoading(false)
          setRoute(null)
          setRouteError('')
          if (modeRef.current === 'pickup') {
            setPickup(point)
            modeRef.current = 'destination'
            setMode('destination')
          } else setDestination(point)
        })
        setReady(true)
      } catch {
        if (active) setMapError('Google Maps could not load. Check your connection and Maps API configuration.')
      }
    }
    initialize()
    return () => {
      active = false
      requestRef.current += 1
      listener?.remove()
      markersRef.current.forEach((marker) => { marker.map = null })
      polylinesRef.current.forEach((line) => line.setMap(null))
      mapRef.current = null
      window.gm_authFailure = previousAuthFailure
    }
  }, [])

  useEffect(() => {
    if (!ready || !mapRef.current) return
    markersRef.current.forEach((marker) => { marker.map = null })
    markersRef.current = []
    const { AdvancedMarkerElement, PinElement } = markerLibraryRef.current
    for (const [position, title, color] of [[parsePoint(pickup), 'Pickup', '#ee5a32'], [parsePoint(destination), 'Destination', '#18231f']]) {
      if (!position) continue
      const pin = new PinElement({ background: color, borderColor: color, glyphColor: '#ffffff' })
      markersRef.current.push(new AdvancedMarkerElement({ map: mapRef.current, position, title, content: pin.element }))
    }
  }, [ready, pickup, destination])

  useEffect(() => {
    polylinesRef.current.forEach((line) => line.setMap(null))
    polylinesRef.current = []
    if (!route || !mapRef.current) return
    polylinesRef.current = route.createPolylines()
    polylinesRef.current.forEach((line) => line.setMap(mapRef.current))
    if (route.viewport) mapRef.current.fitBounds(route.viewport, 35)
  }, [route])

  function selectMode(nextMode) {
    modeRef.current = nextMode
    setMode(nextMode)
  }

  function updatePoint(setter, value) {
    requestRef.current += 1
    setLoading(false)
    setter(value)
    setRoute(null)
    setRouteError('')
  }

  async function getDirections(event) {
    event.preventDefault()
    const origin = parsePoint(pickup)
    const destinationPoint = parsePoint(destination)
    if (!origin || !destinationPoint) {
      setRouteError('Enter two valid coordinates in latitude, longitude format, or select them on the map.')
      return
    }
    if (!ready || mapError) {
      setRouteError('The map is unavailable. Check the Maps API configuration and try again.')
      return
    }
    if (Date.now() - lastRequestRef.current < 1000) {
      setRouteError('Please wait a moment before requesting another route.')
      return
    }
    lastRequestRef.current = Date.now()
    const requestId = ++requestRef.current
    setRouteError('')
    setLoading(true)
    try {
      const { routes } = await routeLibraryRef.current.Route.computeRoutes({
        origin, destination: destinationPoint, travelMode: 'DRIVING',
        fields: ['path', 'viewport', 'distanceMeters', 'durationMillis', 'legs'],
      })
      if (requestId !== requestRef.current) return
      if (!routes?.length) throw new Error('No route found')
      setRoute(routes[0])
    } catch {
      if (requestId === requestRef.current) setRouteError('Directions are unavailable. Check your points, Google Maps API configuration, or try again.')
    } finally {
      if (requestId === requestRef.current) setLoading(false)
    }
  }

  const steps = route?.legs?.flatMap((leg) => leg.steps || []) || []
  return (
    <div className="demo-map-experience">
      <div className="route-map-hint">Click the map to set your {mode === 'pickup' ? 'pickup' : 'destination'} point, or enter coordinates below.</div>
      {mapError && <p className="route-error" role="alert">{mapError}</p>}
      <div ref={mapElement} className="tracking-demo-map" role="region" aria-label="Interactive Google map. Choose pickup and destination with the controls or coordinate fields below." />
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
          <p className="route-privacy">Get directions sends these coordinates to Google Maps to calculate a driving route.</p>
          {routeError && <p className="route-error" role="alert">{routeError}</p>}
          <button className="route-submit" type="submit" disabled={loading}>{loading ? 'Finding route…' : 'Get directions'}</button>
        </form>
        {route && <section className="route-results" aria-labelledby="route-results-title"><div className="route-results-heading"><div><span className="tracking-kicker">DRIVING ROUTE</span><h3 id="route-results-title">Your directions</h3></div><button type="button" onClick={() => { if (route.viewport) mapRef.current?.fitBounds(route.viewport, 35); mapElement.current?.scrollIntoView({ block: 'center' }) }}>Show route</button></div><p className="route-summary">{route.distanceMeters != null && <strong>{formatDistance(route.distanceMeters)}</strong>}{route.durationMillis != null && <strong>About {Math.max(1, Math.round(route.durationMillis / 60000))} min</strong>}<span>Estimated, without live tracking</span></p>{steps.length > 0 && <ol className="route-steps">{steps.map((step, index) => <li key={index}><span>{index + 1}</span><div><strong>{step.instructions || 'Continue along the route'}</strong>{step.distanceMeters > 0 && <small>{formatDistance(step.distanceMeters)}</small>}</div></li>)}</ol>}</section>}
        <p className="route-attribution">Map and routing by Google Maps.</p>
      </div>
    </div>
  )
}
