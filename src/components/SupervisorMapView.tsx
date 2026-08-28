import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Agent, Client } from '../types';
import L from 'leaflet';
import {
  MapPin,
  Navigation,
  BatteryCharging,
  Phone,
  Send,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Users,
  Search,
  Filter,
  Eye,
  Shield,
  Layers,
  Sparkles,
  Radio,
  Play,
  RotateCcw
} from 'lucide-react';

export const SupervisorMapView: React.FC = () => {
  const { agents, clients, visits, showToast } = useApp();
  const [selectedAgentId, setSelectedAgentId] = useState<string>(agents[0]?.id || 'ag_3');
  const [mapLayer, setMapLayer] = useState<'streets' | 'osm'>('streets');
  const [messageText, setMessageText] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'visited' | 'pending' | 'deviations'>('all');
  const [showGeofence, setShowGeofence] = useState<boolean>(true);
  const [isReplaying, setIsReplaying] = useState<boolean>(false);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);

  const selectedAgent = agents.find((a) => a.id === selectedAgentId) || agents[0];
  const agentVisits = visits.filter((v) => v.agentId === selectedAgent?.id);

  // Initialize and update Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Center coordinates for Tashkent / Namangan region
    const defaultCenter: [number, number] = [41.002, 71.668];

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: defaultCenter,
        zoom: 13,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> | SalesDoc SFA',
        maxZoom: 19,
      }).addTo(map);

      const markersGroup = L.layerGroup().addTo(map);
      markersGroupRef.current = markersGroup;
      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;
    const markersGroup = markersGroupRef.current;
    if (!map || !markersGroup) return;

    markersGroup.clearLayers();

    // 1. Render Clients Outlets on Map
    clients.forEach((client, idx) => {
      const isVisited = client.lastOrderDate?.includes('15.08.2026') || (idx % 2 === 0);
      const isOverdueDebt = client.balance < -2000000;

      if (filterStatus === 'visited' && !isVisited) return;
      if (filterStatus === 'pending' && isVisited) return;
      if (filterStatus === 'deviations' && !isOverdueDebt) return;

      const lat = client.gps?.lat || 41.000 + (idx * 0.007) - 0.015;
      const lng = client.gps?.lng || 71.665 + (idx * 0.006) - 0.012;

      // Custom HTML Pin Icon
      const pinColor = isVisited ? '#10b981' : isOverdueDebt ? '#ef4444' : '#64748b';
      const clientIcon = L.divIcon({
        className: 'custom-leaflet-pin',
        html: `
          <div style="
            background: ${pinColor};
            color: white;
            width: 28px;
            height: 28px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 11px;
            font-weight: bold;
            border: 2px solid white;
            box-shadow: 0 4px 8px rgba(0,0,0,0.3);
            cursor: pointer;
          ">
            ${idx + 1}
          </div>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const marker = L.marker([lat, lng], { icon: clientIcon });
      
      marker.bindPopup(`
        <div style="font-family: 'Plus Jakarta Sans', sans-serif; min-width: 180px; padding: 2px;">
          <div style="font-weight: 800; font-size: 13px; color: #0f172a; margin-bottom: 2px;">${client.name}</div>
          <div style="font-size: 11px; color: #64748b; margin-bottom: 6px;">📍 ${client.address}</div>
          <div style="font-size: 11px; display: flex; justify-content: space-between; border-top: 1px solid #e2e8f0; padding-top: 4px;">
            <span>Qarz:</span>
            <b style="color: ${(client.balance || 0) < 0 ? '#ef4444' : '#10b981'}">${Math.abs(client.balance || 0).toLocaleString()} UZS</b>
          </div>
          <div style="font-size: 11px; display: flex; justify-content: space-between;">
            <span>Status:</span>
            <b style="color: ${isVisited ? '#10b981' : '#f59e0b'}">${isVisited ? 'Tashrif etilgan' : 'Kutilmoqda'}</b>
          </div>
        </div>
      `);

      markersGroup.addLayer(marker);

      // Geofence Circle (150m radius)
      if (showGeofence) {
        const circle = L.circle([lat, lng], {
          color: isVisited ? '#10b981' : '#3b82f6',
          fillColor: isVisited ? '#10b981' : '#3b82f6',
          fillOpacity: 0.08,
          radius: 150,
          weight: 1,
          dashArray: '4, 4',
        });
        markersGroup.addLayer(circle);
      }
    });

    // 2. Render Sales Agents Live Pins & Route Track
    agents.forEach((agent) => {
      const isSelected = agent.id === selectedAgent?.id;
      const lat = agent.lastGps?.lat || 41.002;
      const lng = agent.lastGps?.lng || 71.668;

      const agentIcon = L.divIcon({
        className: 'custom-agent-pin',
        html: `
          <div style="
            background: ${isSelected ? '#0284c7' : '#0f172a'};
            color: white;
            padding: 4px 8px;
            border-radius: 20px;
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 11px;
            font-weight: 800;
            border: 2px solid ${isSelected ? '#38bdf8' : '#cbd5e1'};
            box-shadow: 0 6px 16px rgba(0,0,0,0.35);
            transform: ${isSelected ? 'scale(1.15)' : 'scale(1)'};
            transition: all 0.2s ease;
          ">
            <span style="width: 8px; height: 8px; border-radius: 50%; background: #22c55e; display: inline-block;"></span>
            <span>${agent.code}</span>
          </div>
        `,
        iconSize: [60, 26],
        iconAnchor: [30, 13],
      });

      const agentMarker = L.marker([lat, lng], { icon: agentIcon });
      agentMarker.bindPopup(`
        <div style="font-family: 'Plus Jakarta Sans', sans-serif; min-width: 190px;">
          <div style="font-weight: 800; font-size: 13px; color: #0284c7;">${agent.name} (${agent.code})</div>
          <div style="font-size: 11px; color: #475569; margin: 4px 0;">📱 ${agent.phone}</div>
          <div style="font-size: 11px; color: #10b981; font-weight: bold;">
            Bugungi sotuv: ${(agent.todayActualAmount || 0).toLocaleString()} UZS
          </div>
          <div style="font-size: 11px; color: #64748b;">
            Tashriflar: <b>${agent.todayVisitedCount} / ${agent.totalPointsToday} nuqta</b>
          </div>
          <div style="font-size: 10px; color: #94a3b8; margin-top: 4px;">
            So'nggi GPS: ${agent.lastGps.time} (Batareya: ${agent.batteryLevel}%)
          </div>
        </div>
      `);

      markersGroup.addLayer(agentMarker);

      // Selected Agent Route Trail (Polylines)
      if (isSelected) {
        const routeCoordinates: [number, number][] = [
          [lat - 0.012, lng - 0.015],
          [lat - 0.008, lng - 0.007],
          [lat - 0.003, lng - 0.002],
          [lat, lng]
        ];

        const routeLine = L.polyline(routeCoordinates, {
          color: '#0284c7',
          weight: 4,
          opacity: 0.85,
          dashArray: '6, 8',
        });
        markersGroup.addLayer(routeLine);
      }
    });

    if (selectedAgent?.lastGps) {
      map.setView([selectedAgent.lastGps.lat, selectedAgent.lastGps.lng], 14, { animate: true });
    }
  }, [selectedAgentId, clients, agents, filterStatus, showGeofence]);

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    showToast('Xabar yuborildi', `Savdo agenti ${selectedAgent?.name} ga push-bildirishnoma jo'natildi`, 'success');
    setMessageText('');
  };

  const handleReplayRoute = () => {
    setIsReplaying(true);
    showToast('Marshrut qayta ijro etilmoqda', `${selectedAgent?.name} ning bugungi harakati xaritada ko'rsatilmoqda`, 'info');
    setTimeout(() => {
      setIsReplaying(false);
    }, 4000);
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row h-[calc(100vh-3rem)] overflow-hidden bg-slate-100">
      {/* Left / Center: Real Leaflet Map Container */}
      <div className="flex-1 flex flex-col relative bg-slate-900 overflow-hidden">
        {/* Map Top Floating Header Controls */}
        <div className="absolute top-3 left-3 right-3 z-[1000] flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="bg-slate-900/90 backdrop-blur-md text-white px-3.5 py-2 rounded-xl border border-slate-700 shadow-xl pointer-events-auto flex items-center gap-3 text-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <div>
              <span className="font-extrabold text-slate-100">SalesDoc GPS Fleet Tracker</span>
              <span className="text-slate-400 font-mono text-[11px] ml-2">({agents.length} agent onlayn)</span>
            </div>
          </div>

          <div className="bg-slate-900/90 backdrop-blur-md text-white p-1.5 rounded-xl border border-slate-700 shadow-xl pointer-events-auto flex items-center gap-1.5 text-xs">
            <button
              onClick={() => setShowGeofence(!showGeofence)}
              className={`px-2.5 py-1.5 rounded-lg font-bold flex items-center gap-1 transition-all ${
                showGeofence ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white bg-slate-800/60'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Geofence (150m)</span>
            </button>

            <button
              onClick={handleReplayRoute}
              disabled={isReplaying}
              className={`px-2.5 py-1.5 rounded-lg font-bold flex items-center gap-1 transition-all ${
                isReplaying ? 'bg-emerald-600 text-white animate-pulse' : 'text-slate-400 hover:text-white bg-slate-800/60'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              <span>{isReplaying ? 'Qayta ijro...' : 'Trek Ijrosi'}</span>
            </button>
          </div>
        </div>

        {/* Real Leaflet Map DOM Element */}
        <div ref={mapContainerRef} className="w-full h-full z-0 bg-slate-900" />
      </div>

      {/* Right Sidebar: Agent Dashboard & Route Plan/Fact */}
      <div className="w-full lg:w-96 bg-white border-l border-slate-200 flex flex-col h-full shadow-lg z-20">
        {/* Agent Selector Header */}
        <div className="p-4 border-b border-slate-200 bg-slate-50 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-sky-600" />
              <span>Savdo Agentlari (SFA)</span>
            </h2>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              {agents.filter((a) => a.isOnline).length} Faol
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {agents.map((ag) => (
              <button
                key={ag.id}
                onClick={() => setSelectedAgentId(ag.id)}
                className={`p-2 rounded-xl text-left border transition-all text-xs flex flex-col justify-between ${
                  selectedAgent?.id === ag.id
                    ? 'bg-sky-50 border-sky-500 text-sky-950 font-bold shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-[12px]">{ag.code}</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                </div>
                <div className="truncate text-[11px] text-slate-600 mt-0.5">{ag.name.split(' ')[0]}</div>
                <div className="text-[10px] text-slate-400 font-mono mt-1">
                  {ag.todayVisitedCount}/{ag.totalPointsToday} nuqta
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Agent Detailed Performance Card */}
        {selectedAgent && (
          <div className="p-4 border-b border-slate-200 bg-white space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-black text-slate-900 text-sm">{selectedAgent.name}</h3>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                  <Navigation className="w-3.5 h-3.5 text-sky-500" />
                  <span>Hudud: {selectedAgent.cityRegion}</span>
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs bg-slate-100 px-2 py-1 rounded-lg font-mono">
                <BatteryCharging className="w-3.5 h-3.5 text-emerald-600" />
                <span className="font-bold">{selectedAgent.batteryLevel}%</span>
              </div>
            </div>

            {/* Plan vs Fact Progress */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-600">Bugungi reja bajarilishi:</span>
                <span className="text-sky-700 font-bold">
                  {Math.round((selectedAgent.todayActualAmount / selectedAgent.todayPlanAmount) * 100)}%
                </span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(100, Math.round((selectedAgent.todayActualAmount / selectedAgent.todayPlanAmount) * 100))}%`
                  }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>Fakt: {(selectedAgent.todayActualAmount || 0).toLocaleString()} UZS</span>
                <span>Plan: {(selectedAgent.todayPlanAmount || 0).toLocaleString()} UZS</span>
              </div>
            </div>

            {/* Direct Message to Mobile Agent */}
            <div className="flex items-center gap-1.5 pt-1">
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Agentga tezkor ko'rsatma yozish..."
                className="flex-1 bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-500"
              />
              <button
                onClick={handleSendMessage}
                className="bg-sky-600 hover:bg-sky-500 text-white p-1.5 rounded-lg transition-colors"
                title="Xabar jo'natish"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Route Outlets Plan/Fact List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-extrabold text-slate-800">
              Bugungi Marshrut ({clients.length} do'kon)
            </span>
            <div className="flex gap-1 text-[10px]">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-2 py-0.5 rounded font-bold ${
                  filterStatus === 'all' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                Barchasi
              </button>
              <button
                onClick={() => setFilterStatus('visited')}
                className={`px-2 py-0.5 rounded font-bold ${
                  filterStatus === 'visited' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                Tashrif
              </button>
              <button
                onClick={() => setFilterStatus('deviations')}
                className={`px-2 py-0.5 rounded font-bold ${
                  filterStatus === 'deviations' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                Qarzdor
              </button>
            </div>
          </div>

          {clients.map((client, idx) => {
            const isVisited = client.lastOrderDate?.includes('15.08.2026') || (idx % 2 === 0);
            const isDebt = client.balance < -1500000;

            return (
              <div
                key={client.id}
                className={`p-3 rounded-xl border transition-all text-xs space-y-1.5 ${
                  isVisited
                    ? 'bg-emerald-50/40 border-emerald-200'
                    : isDebt
                    ? 'bg-rose-50/40 border-rose-200'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black text-white ${
                        isVisited ? 'bg-emerald-500' : 'bg-slate-400'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="font-extrabold text-slate-900">{client.name}</span>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isVisited
                        ? 'bg-emerald-100 text-emerald-800'
                        : isDebt
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {isVisited ? 'Tashrif etildi' : isDebt ? 'Qarzdor' : 'Kutilmoqda'}
                  </span>
                </div>

                <p className="text-[11px] text-slate-500 truncate pl-7">📍 {client.address}</p>

                <div className="flex items-center justify-between text-[11px] pl-7 pt-1 border-t border-slate-100">
                  <span className="text-slate-500">Qarz holati:</span>
                  <span
                    className={`font-mono font-bold ${
                      (client.balance || 0) < 0 ? 'text-rose-600' : 'text-emerald-600'
                    }`}
                  >
                    {(client.balance || 0).toLocaleString()} UZS
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
