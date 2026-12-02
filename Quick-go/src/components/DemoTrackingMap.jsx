import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const start = [40.7484, -73.9857]
const destination = [40.758, -73.975]

function positionAt(progress) {
  return [start[0] + (destination[0] - start[0]) * progress / 100, start[1] + (destination[1] - start[1]) * progress / 100]
}

export function DemoTrackingMap() {
  const mapElement = useRef(null)
  const mapRef = useRef(null)
  const courierRef = useRef(null)
  const completedRouteRef = useRef(null)
  const [progress, setProgress] = useState(25)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const map = L.map(mapElement.current, { scrollWheelZoom: false }).setView([40.7532, -73.9803], 14)
    mapRef.current = map
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map)
    L.polyline([start, destination], { color: '#ed5a32', weight: 4, dashArray: '8 9', opacity: 0.55 }).addTo(map)
    completedRouteRef.current = L.polyline([start, positionAt(25)], { color: '#ed5a32', weight: 5, opacity: 0.9 }).addTo(map)
    L.circleMarker(start, { radius: 6, color: '#fff', weight: 2, fillColor: '#66776b', fillOpacity: 1 }).addTo(map).bindTooltip('Sample pickup')
    L.circleMarker(destination, { radius: 10, color: '#fff', weight: 3, fillColor: '#18231f', fillOpacity: 1 }).addTo(map).bindTooltip('Sample destination')
    courierRef.current = L.circleMarker(positionAt(25), { radius: 11, color: '#fff', weight: 3, fillColor: '#ee5a32', fillOpacity: 1 }).addTo(map).bindTooltip('Sample courier')
    return () => {
      mapRef.current = null
      courierRef.current = null
      completedRouteRef.current = null
      map.remove()
    }
  }, [])

  useEffect(() => {
    const position = positionAt(progress)
    courierRef.current?.setLatLng(position)
    completedRouteRef.current?.setLatLngs([start, position])
  }, [progress])

  useEffect(() => {
    if (!playing) return undefined
    const timer = window.setInterval(() => setProgress((current) => current >= 100 ? 0 : current + 1), 800)
    return () => window.clearInterval(timer)
  }, [playing])

  function showRoute() {
    mapRef.current?.fitBounds([start, destination], { padding: [40, 40], maxZoom: 15 })
  }

  return (
    <div className="demo-map-experience">
      <div ref={mapElement} className="tracking-demo-map" role="region" aria-label="Interactive sample map of an example delivery in New York. This is not a real delivery." />
      <div className="demo-map-panel">
        <div className="demo-map-legend" aria-label="Map legend">
          <span><i className="demo-map-dot courier" />Sample courier</span>
          <span><i className="demo-map-dot destination" />Sample destination</span>
        </div>
        <div className="demo-playback-heading"><div><strong>Delivery simulation</strong><span>Illustrative straight-line route</span></div><span className="demo-progress-value">{progress}%</span></div>
        <label className="demo-range-label" htmlFor="demo-progress">Example route progress</label>
        <input id="demo-progress" className="demo-progress" type="range" min="0" max="100" value={progress} onChange={(event) => { setPlaying(false); setProgress(Number(event.target.value)) }} />
        <div className="demo-map-actions">
          <button type="button" className="demo-map-primary" onClick={() => setPlaying((current) => !current)}>{playing ? 'Pause simulation' : 'Play simulation'}</button>
          <button type="button" onClick={() => { setProgress(0); setPlaying(false) }}>Restart</button>
          <button type="button" onClick={showRoute}>Show full route</button>
        </div>
      </div>
    </div>
  )
}
