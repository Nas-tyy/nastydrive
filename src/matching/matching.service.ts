import { Injectable } from '@nestjs/common';
const DRIVERS = [
  { id: 'd1', name: 'Alice', lat: 48.8566, lng: 2.3522, category: 'eco', rating: 4.9, available: true },
  { id: 'd2', name: 'Bob', lat: 48.8600, lng: 2.3410, category: 'comfort', rating: 4.7, available: true },
  { id: 'd3', name: 'Carlos', lat: 48.8530, lng: 2.3499, category: 'eco', rating: 4.8, available: true }
];
@Injectable()
export class MatchingService {
  findBestDriver(pickup: {lat:number,lng:number}, category='eco') {
    function haversine(a,b){
      const R = 6371;
      const dLat = (b.lat-a.lat)*Math.PI/180;
      const dLon = (b.lng-a.lng)*Math.PI/180;
      const lat1 = a.lat*Math.PI/180;
      const lat2 = b.lat*Math.PI/180;
      const sinDLat = Math.sin(dLat/2);
      const sinDLon = Math.sin(dLon/2);
      const h = sinDLat*sinDLat + sinDLon*sinDLon * Math.cos(lat1)*Math.cos(lat2);
      return 2*R*Math.asin(Math.sqrt(h));
    }
    const candidates = DRIVERS.filter(d=>d.available && d.category===category);
    if(candidates.length===0) return null;
    candidates.forEach(c=> c._dist = haversine(pickup, c));
    candidates.sort((a,b)=> (a._dist - b._dist) - (b.rating - a.rating)*0.1);
    const best = candidates[0];
    best.available = false;
    return best;
  }
}
