import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Image, FlatList, ActivityIndicator, Alert, Linking, Platform, Modal, Animated } from 'react-native';
import MapView, { Marker, UrlTile } from 'react-native-maps';
import { MapPin, Navigation, Star, ChevronLeft, ArrowRight, Heart, Settings, RefreshCw, ExternalLink, Phone, X } from 'lucide-react-native';
import * as Location from 'expo-location';

import { User } from '../types';

// ─── TYPES ────────────────────────────────────────────────────
interface Farm {
  id: string; name: string; lat: number; lon: number;
  distance: number; region: string; rating: number; image: string;
}
interface Props { user: User; onBook: () => void; onBack: () => void; favoriteFarms: string[]; toggleFavoriteFarm: (id: string) => void; }

// ─── CONSTANTS ────────────────────────────────────────────────
const UAE = { lat: 24.4195, lon: 54.4334 }; // Zayed University

const FARMS_DB: Omit<Farm, 'distance'>[] = [
  { id:'f1', name:'Al Ain Oasis', lat:24.2167, lon:55.7708, region:'Al Ain, Abu Dhabi', rating:4.5, image:'https://images.unsplash.com/photo-1596515134852-75d84651703c?auto=format&fit=crop&q=80&w=400' },
  { id:'f2', name:'Al Ain Date Market', lat:24.2108, lon:55.7448, region:'Al Ain, Abu Dhabi', rating:4.3, image:'https://images.unsplash.com/photo-1528825831115-b581a1ef9867?auto=format&fit=crop&q=80&w=400' },
  { id:'f3', name:'Liwa Date Farms', lat:23.1311, lon:53.7833, region:'Liwa, Abu Dhabi', rating:4.6, image:'https://images.unsplash.com/photo-1541334465-d01c70e28f32?auto=format&fit=crop&q=80&w=400' },
  { id:'f4', name:'Al Dhaid Agricultural Area', lat:25.2867, lon:55.8817, region:'Al Dhaid, Sharjah', rating:4.2, image:'https://images.unsplash.com/photo-1628151015968-3a4429e9ef04?auto=format&fit=crop&q=80&w=400' },
  { id:'f5', name:'RAK Heritage Date Farm', lat:25.6741, lon:55.9804, region:'Ras Al Khaimah', rating:4.4, image:'https://images.unsplash.com/photo-1628151015403-8be7f6772714?auto=format&fit=crop&q=80&w=400' },
  { id:'f6', name:'Fujairah Heritage Village', lat:25.1288, lon:56.3264, region:'Fujairah', rating:4.3, image:'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=400' },
];

// ─── UTILS ────────────────────────────────────────────────────
const haversine = (lat1:number, lon1:number, lat2:number, lon2:number) => {
  const R=6371, dLat=((lat2-lat1)*Math.PI)/180, dLon=((lon2-lon1)*Math.PI)/180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
  return R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
};
const isInUAE = (lat:number, lon:number) => lat>=22.5 && lat<=26.5 && lon>=51 && lon<=56.5;

// ─── OVERPASS SEARCH ──────────────────────────────────────────
const searchOverpass = async (lat:number, lon:number, radiusKm:number): Promise<Farm[]> => {
  const r = radiusKm*1000;
  const q = ['[out:json]', '[timeout:15]', `;(node["crop"="date"](around:${r},${lat},${lon});node["name"~"date|palm|نخيل|تمر|farm",i](around:${r},${lat},${lon});way["crop"="date"](around:${r},${lat},${lon});way["name"~"date|palm|نخيل|تمر|farm",i](around:${r},${lat},${lon}););out center body;`].join('');
  try {
    const res = await fetch('https://overpass-api.de/api/interpreter', {
      method:'POST', body:`data=${encodeURIComponent(q)}`,
      headers:{'Content-Type':'application/x-www-form-urlencoded'},
    });
    const data = await res.json();
    if (!data.elements?.length) return [];
    return data.elements.filter((e:any)=>e.tags?.name||e.tags?.crop).slice(0,15).map((e:any,i:number)=>{
      const fLat=e.lat||e.center?.lat||lat, fLon=e.lon||e.center?.lon||lon;
      return { id:`ov_${e.id||i}`, name:e.tags?.name||`Date Farm ${i+1}`, lat:fLat, lon:fLon,
        distance:Math.round(haversine(lat,lon,fLat,fLon)*10)/10,
        region:e.tags?.['addr:city']||'UAE', rating:4.5,
        image:'https://images.unsplash.com/photo-1596515134852-75d84651703c?auto=format&fit=crop&q=80&w=400',
      };
    }).sort((a:Farm,b:Farm)=>a.distance-b.distance);
  } catch { return []; }
};

// ─── SKELETON ─────────────────────────────────────────────────
const Skeleton = () => (
  <View className="bg-white rounded-[24px] overflow-hidden shadow-sm border border-[#B2533E]/5 mx-5 mb-3">
    <View className="flex-row p-4 gap-4">
      <View className="w-24 h-24 rounded-[20px] bg-[#EAE2D3]" />
      <View className="flex-1 py-1 gap-3">
        <View className="w-3/4 h-4 rounded-full bg-[#EAE2D3]" />
        <View className="w-1/2 h-3 rounded-full bg-[#EAE2D3]" />
        <View className="w-1/3 h-3 rounded-full bg-[#EAE2D3]" />
      </View>
    </View>
  </View>
);

// ─── PULSING DOT ──────────────────────────────────────────────
const PulsingDot = () => {
  const scale = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(Animated.sequence([
      Animated.timing(scale, { toValue:1.8, duration:1000, useNativeDriver:true }),
      Animated.timing(scale, { toValue:1, duration:1000, useNativeDriver:true }),
    ])).start();
  }, []);
  return (
    <View style={{ alignItems:'center', justifyContent:'center' }}>
      <Animated.View style={{ position:'absolute', width:30, height:30, borderRadius:15, backgroundColor:'rgba(178,83,62,0.25)', transform:[{scale}] }} />
      <View style={{ width:14, height:14, borderRadius:7, backgroundColor:'#B2533E', borderWidth:3, borderColor:'white' }} />
    </View>
  );
};

// ─── MAIN COMPONENT ──────────────────────────────────────────
const MapVisitScreen: React.FC<Props> = ({ user, onBook, onBack, favoriteFarms, toggleFavoriteFarm }) => {
  const [loc, setLoc] = useState<{lat:number;lon:number}|null>(null);
  const [farms, setFarms] = useState<Farm[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFavorites, setShowFavorites] = useState(false);
  const [radius, setRadius] = useState(150);
  const [showSettings, setShowSettings] = useState(false);
  const [selectedFarm, setSelectedFarm] = useState<Farm|null>(null);
  const mapRef = useRef<MapView>(null);
  const listRef = useRef<FlatList>(null);

  const filteredFarms = showFavorites ? farms.filter(f => favoriteFarms.includes(f.id)) : farms;

  const buildList = (lat:number, lon:number, r:number) =>
    FARMS_DB.map(f=>({...f, distance:Math.round(haversine(lat,lon,f.lat,f.lon)*10)/10}))
      .filter(f=>f.distance<=r).sort((a,b)=>a.distance-b.distance);

  // ─── INIT ──────────────────────────────────────────────────
  useEffect(() => {
    (async () => {
      let lat=UAE.lat, lon=UAE.lon;
      try {
        const {status} = await Location.requestForegroundPermissionsAsync();
        if (status === 'granted') {
          const l = await Location.getCurrentPositionAsync({accuracy:Location.Accuracy.High});
          lat = l.coords.latitude; 
          lon = l.coords.longitude;
        } else {
          Alert.alert('Location Required','Enable location to find nearby farms.',[
            {text:'Cancel',style:'cancel'}, {text:'Open Settings',onPress:()=>Linking.openSettings()}
          ]);
        }
      } catch {}
      setLoc({lat,lon});
      setFarms(buildList(lat,lon,radius));
      setLoading(false);
      // Try Overpass in background
      searchOverpass(lat,lon,radius).then(r=>{ if(r.length>0) setFarms(prev=>[...prev,...r].sort((a,b)=>a.distance-b.distance)); });
    })();
  }, []);

  const openDirections = (farm:Farm) => {
    if (!loc) return;
    if (Platform.OS==='ios') {
      Linking.openURL(`http://maps.apple.com/?saddr=${loc.lat},${loc.lon}&daddr=${farm.lat},${farm.lon}&dirflg=d`);
    } else {
      Linking.openURL(`google.navigation:q=${farm.lat},${farm.lon}`);
    }
  };

  const scrollToFarm = (idx:number) => {
    listRef.current?.scrollToIndex({index:idx, animated:true, viewPosition:0.5});
  };

  // ─── FARM CARD ─────────────────────────────────────────────
  const renderCard = ({item, index}:{item:Farm; index:number}) => (
    <View className="bg-white rounded-[24px] overflow-hidden shadow-sm border border-[#B2533E]/5 mx-5 mb-3">
      <TouchableOpacity onPress={()=>setSelectedFarm(item)} activeOpacity={0.8}>
        <View className="flex-row p-4 gap-4">
          <View className="flex-1 py-1">
            <View className="flex-row justify-between items-start">
              <Text className="font-bold text-[#3E2723] text-sm flex-1 mr-2">{item.name}</Text>
              <TouchableOpacity onPress={()=>toggleFavoriteFarm(item.id)}>
                <Heart size={16} color={favoriteFarms.includes(item.id)?'#ef4444':'#8D6E63'} fill={favoriteFarms.includes(item.id)?'#ef4444':'transparent'} />
              </TouchableOpacity>
            </View>
            <View className="flex-row items-center gap-1.5 mt-1">
              <Star size={11} color="#eab308" fill="#eab308" />
              <Text className="text-[10px] font-black text-yellow-500">{item.rating}</Text>
            </View>
            <Text className="text-[10px] font-bold text-[#B2533E] mt-1.5 uppercase tracking-wider">{item.region}</Text>
            <View className="flex-row items-center gap-1.5 mt-1.5">
              <Navigation size={12} color="#B2533E" />
              <Text className="text-[11px] font-bold text-[#3E2723]">{item.distance} km away</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
      <View className="flex-row border-t border-[#F5F2E8]">
        <TouchableOpacity onPress={()=>openDirections(item)} className="flex-1 py-3.5 flex-row items-center justify-center gap-1.5 border-r border-[#F5F2E8]">
          <ExternalLink size={13} color="#8D6E63" />
          <Text className="text-[10px] font-bold text-[#8D6E63] uppercase tracking-wider">Directions</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={()=>Linking.openURL(`https://www.tripadvisor.com/Search?q=${encodeURIComponent(item.name + ' UAE')}`)} className="flex-1 py-3.5 bg-[#B2533E] flex-row items-center justify-center gap-1.5">
          <Text className="text-white text-[10px] font-black uppercase tracking-widest">Search Tours</Text>
          <ArrowRight size={12} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const radiusOpts = [25, 50, 100, 300, 20000]; // 20000km is 'Global'

  return (
    <View className="flex-1">
      {/* Header */}
      <View className="flex-row items-center justify-between px-5 pt-2 pb-3">
        <View className="flex-row items-center gap-4">
          <TouchableOpacity onPress={onBack} className="p-2 bg-white rounded-xl shadow-sm">
            <ChevronLeft size={20} color="#3E2723" />
          </TouchableOpacity>
          <View>
            <Text className="text-xl font-bold text-[#3E2723]">Heritage Map</Text>
            <Text className="text-xs text-[#8D6E63]">Locate authentic date farms</Text>
          </View>
        </View>
        <View className="flex-row gap-2">
          <TouchableOpacity onPress={()=>{if(loc){setFarms(buildList(loc.lat,loc.lon,radius));}}} className="p-2 bg-white rounded-xl shadow-sm">
            <RefreshCw size={16} color="#B2533E" />
          </TouchableOpacity>
          <TouchableOpacity onPress={()=>setShowSettings(true)} className="p-2 bg-white rounded-xl shadow-sm">
            <Settings size={16} color="#8D6E63" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Map */}
      <View className="mx-5 rounded-[24px] overflow-hidden shadow-lg border-4 border-white" style={{height:260}}>
        {loc ? (
          <MapView
            ref={mapRef}
            style={{flex:1}}
            showsUserLocation={true}
            showsMyLocationButton={true}
            initialRegion={{latitude:loc.lat, longitude:loc.lon, latitudeDelta:0.8, longitudeDelta:0.8}}
          >
            <UrlTile urlTemplate="https://tile.openstreetmap.org/{z}/{x}/{y}.png" maximumZ={19} />
            {filteredFarms.map((f, i) => (
              <Marker key={f.id} coordinate={{latitude:f.lat, longitude:f.lon}}
                title={f.name} description={`${f.distance} km · ⭐ ${f.rating}`}
                onPress={() => scrollToFarm(i)}
              >
                <Text style={{fontSize:24}}>🌴</Text>
              </Marker>
            ))}
          </MapView>
        ) : (
          <View className="flex-1 items-center justify-center bg-[#E0D4C0]">
            <ActivityIndicator size="large" color="#B2533E" />
            <Text className="text-xs text-[#8D6E63] mt-3 font-bold">Locating you...</Text>
          </View>
        )}
      </View>

      {/* Farm Count */}
      <View className="flex-row justify-between items-center px-6 pt-5 pb-2">
        <Text className="font-bold text-[#3E2723]">Nearby Destinations</Text>
        <View className="flex-row items-center gap-2">
          <View className="bg-[#B2533E]/10 px-2.5 py-1 rounded-full">
            <Text className="text-[10px] font-bold text-[#B2533E]">{radius >= 20000 ? 'Global' : `${radius} km`}</Text>
          </View>
          <Text className="text-xs text-[#8D6E63]">{filteredFarms.length} found</Text>
        </View>
      </View>

      {/* Tabs */}
      <View className="flex-row items-center gap-3 px-5 pb-4">
        <TouchableOpacity 
          onPress={() => setShowFavorites(false)}
          className={`px-6 py-3 rounded-[20px] shadow-sm border border-[#3E2723]/5 ${!showFavorites ? 'bg-[#B2533E]' : 'bg-white'}`}
        >
          <Text className={`font-jk-extrabold text-[12px] tracking-[0.1em] uppercase ${!showFavorites ? 'text-white' : 'text-[#8D6E63]'}`}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => setShowFavorites(true)}
          className={`px-6 py-3 rounded-[20px] shadow-sm border border-[#3E2723]/5 ${showFavorites ? 'bg-[#B2533E]' : 'bg-white'}`}
        >
          <Text className={`font-jk-extrabold text-[12px] tracking-[0.1em] uppercase ${showFavorites ? 'text-white' : 'text-[#8D6E63]'}`}>Favorites</Text>
        </TouchableOpacity>
      </View>

      {/* Farm List */}
      {loading ? (
        <View><Skeleton /><Skeleton /><Skeleton /></View>
      ) : filteredFarms.length === 0 ? (
        <View className="items-center py-10">
          <Text className="text-3xl mb-2">{showFavorites ? '💔' : '🏜️'}</Text>
          <Text className="font-bold text-[#3E2723]">{showFavorites ? 'No favorites saved yet' : 'No farms in range'}</Text>
          {!showFavorites && (
            <TouchableOpacity 
              onPress={() => { setRadius(20000); setFarms(buildList(loc!.lat, loc!.lon, 20000)); }}
              className="mt-3 bg-[#B2533E] px-4 py-2 rounded-xl"
            >
              <Text className="text-white font-bold text-xs">Search Globally</Text>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <FlatList
          ref={listRef}
          data={filteredFarms}
          keyExtractor={f=>f.id}
          renderItem={renderCard}
          contentContainerStyle={{paddingBottom:20}}
          showsVerticalScrollIndicator={false}
          onScrollToIndexFailed={()=>{}}
        />
      )}

      {/* Farm Detail Modal */}
      <Modal visible={!!selectedFarm} transparent animationType="slide">
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-[#F5F2E8] rounded-t-[32px] border-t-4 border-white" style={{padding:24, paddingBottom:40}}>
            <View className="w-10 h-1.5 bg-[#8D6E63]/30 rounded-full self-center mb-5" />
            <View className="flex-row justify-between items-start mb-4">
              <View className="flex-1 mr-4">
                <Text className="text-xl font-bold text-[#3E2723]">{selectedFarm?.name}</Text>
                <Text className="text-xs text-[#B2533E] font-bold mt-1 uppercase tracking-wider">{selectedFarm?.region}</Text>
              </View>
              <TouchableOpacity onPress={()=>setSelectedFarm(null)} className="bg-white p-2 rounded-full shadow-sm">
                <X size={18} color="#3E2723" />
              </TouchableOpacity>
            </View>
            <View className="flex-row gap-4 mb-5">
              <View className="flex-row items-center gap-1.5 bg-yellow-50 px-3 py-2 rounded-xl">
                <Star size={14} color="#eab308" fill="#eab308" />
                <Text className="text-sm font-bold text-yellow-600">{selectedFarm?.rating}</Text>
              </View>
              <View className="flex-row items-center gap-1.5 bg-red-50 px-3 py-2 rounded-xl">
                <Navigation size={14} color="#B2533E" />
                <Text className="text-sm font-bold text-[#B2533E]">{selectedFarm?.distance} km</Text>
              </View>
            </View>
            <View className="flex-row gap-3">
              <TouchableOpacity onPress={()=>{if(selectedFarm) openDirections(selectedFarm);}}
                className="flex-1 bg-[#B2533E] rounded-[16px] flex-row items-center justify-center gap-2" style={{paddingVertical:14}}>
                <MapPin size={16} color="#FFFFFF" />
                <Text className="text-white font-bold text-sm">Directions</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={()=>Linking.openURL('https://wa.me/971000000000')}
                className="bg-[#25D366] rounded-[16px] items-center justify-center" style={{paddingVertical:14, paddingHorizontal:18}}>
                <Text className="text-white font-bold text-sm">WhatsApp</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Settings Modal */}
      <Modal visible={showSettings} transparent animationType="fade">
        <View className="flex-1 bg-black/50 justify-center items-center px-6">
          <View className="bg-[#F5F2E8] w-full rounded-[28px] shadow-2xl border-4 border-white" style={{padding:24}}>
            <Text className="text-xl font-bold text-[#3E2723] mb-5">Search Settings</Text>
            <Text className="text-xs font-bold text-[#8D6E63] mb-3 uppercase tracking-wider">Search Radius</Text>
            <View className="flex-row flex-wrap gap-2 mb-6">
              {radiusOpts.map(r=>(
                <TouchableOpacity key={r} onPress={()=>setRadius(r)}
                  className={`px-4 py-2.5 rounded-[14px] border-2 ${radius===r?'bg-[#B2533E] border-[#B2533E]':'bg-white border-[#EAE2D3]'}`}>
                  <Text className={`text-xs font-bold ${radius===r?'text-white':'text-[#3E2723]'}`}>{r >= 20000 ? 'Global' : `${r} km`}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity onPress={()=>{setShowSettings(false);if(loc)setFarms(buildList(loc.lat,loc.lon,radius));}}
              className="w-full bg-[#B2533E] rounded-[16px] items-center justify-center shadow-md" style={{paddingVertical:16}}>
              <Text className="text-white font-bold text-sm">Apply & Search</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>setShowSettings(false)} className="w-full items-center mt-3" style={{paddingVertical:12}}>
              <Text className="text-[#8D6E63] font-bold text-xs">Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default MapVisitScreen;
