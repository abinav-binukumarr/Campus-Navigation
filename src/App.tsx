import { useState } from 'react';
import { 
  Search, BookOpen, Map, Users, MapPin, Clock, Phone, Mail, ArrowLeft, Settings, 
  User, Bell, Moon, Sun, Menu, X, Building2, Navigation, Zap, Library, 
  Coffee, Dumbbell, ShoppingBag, Laptop, GraduationCap, Home as HomeIcon,
  ChevronRight, Star, CheckCircle2, Send, ChevronDown, Stairs, DoorOpen, XCircle
} from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Switch } from './components/ui/switch';
import { Textarea } from './components/ui/textarea';

type Screen = 
  | 'landing' 
  | 'find-classes' 
  | 'building-details' 
  | 'campus-map' 
  | 'services' 
  | 'service-details' 
  | 'about' 
  | 'contact'
  | 'settings';

interface Room {
  id: string;
  name: string;
  type: 'classroom' | 'lab' | 'office' | 'common';
}

interface FloorPlan {
  floorNumber: number;
  rooms: Room[];
}

interface Building {
  id: number;
  name: string;
  description: string;
  floors: number;
  totalRooms: number;
  floorPlans: FloorPlan[];
  hours: string;
  accessibility: string[];
}

interface Service {
  id: number;
  name: string;
  icon: any;
  description: string;
  hours: string;
  location: string;
  contact: string;
  email: string;
}

interface NavigationData {
  building?: Building;
  service?: Service;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [navigationData, setNavigationData] = useState<NavigationData>({});
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState('English');
  const [selectedFloor, setSelectedFloor] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const handleNavigate = (screen: string, data?: any) => {
    setCurrentScreen(screen as Screen);
    if (data) {
      setNavigationData(data);
    }
    setMobileMenuOpen(false);
    setSelectedFloor(1);
    setSelectedRoom(null);
    window.scrollTo(0, 0);
  };

  // Updated Buildings Data - Only 4 Buildings
  const buildings: Building[] = [
    {
      id: 1,
      name: 'Science Hall',
      description: 'State-of-the-art science facilities with modern laboratories and research spaces.',
      floors: 3,
      totalRooms: 12,
      hours: 'Mon-Fri: 7:00 AM - 10:00 PM, Sat-Sun: 9:00 AM - 6:00 PM',
      accessibility: ['Wheelchair accessible', 'Elevator available', 'Accessible restrooms', 'Emergency exits on all floors'],
      floorPlans: [
        {
          floorNumber: 1,
          rooms: [
            { id: 'SH-101', name: 'SH-101', type: 'classroom' },
            { id: 'SH-102', name: 'SH-102', type: 'classroom' },
            { id: 'SH-103', name: 'Chemistry Lab A', type: 'lab' },
            { id: 'SH-104', name: 'Physics Lab', type: 'lab' }
          ]
        },
        {
          floorNumber: 2,
          rooms: [
            { id: 'SH-201', name: 'SH-201', type: 'classroom' },
            { id: 'SH-202', name: 'SH-202', type: 'classroom' },
            { id: 'SH-203', name: 'Biology Lab', type: 'lab' },
            { id: 'SH-204', name: 'Research Lab', type: 'lab' }
          ]
        },
        {
          floorNumber: 3,
          rooms: [
            { id: 'SH-301', name: 'SH-301', type: 'classroom' },
            { id: 'SH-302', name: 'SH-302', type: 'classroom' },
            { id: 'SH-303', name: 'Lecture Hall', type: 'classroom' },
            { id: 'SH-304', name: 'Faculty Office', type: 'office' }
          ]
        }
      ]
    },
    {
      id: 2,
      name: 'Engineering Complex',
      description: 'Modern engineering facility with cutting-edge technology and innovation labs.',
      floors: 4,
      totalRooms: 15,
      hours: 'Mon-Fri: 6:00 AM - 11:00 PM, Sat-Sun: 8:00 AM - 8:00 PM',
      accessibility: ['Wheelchair accessible', 'Elevator available', 'Accessible restrooms', 'Braille signage', 'Automatic doors'],
      floorPlans: [
        {
          floorNumber: 1,
          rooms: [
            { id: 'ENG-100', name: 'ENG-100', type: 'classroom' },
            { id: 'ENG-101', name: 'ENG-101', type: 'classroom' },
            { id: 'ENG-102', name: 'Maker Space', type: 'lab' }
          ]
        },
        {
          floorNumber: 2,
          rooms: [
            { id: 'ENG-200', name: 'ENG-200', type: 'classroom' },
            { id: 'ENG-201', name: 'ENG-201', type: 'classroom' },
            { id: 'ENG-202', name: 'CAD Lab', type: 'lab' },
            { id: 'ENG-203', name: 'Electronics Lab', type: 'lab' }
          ]
        },
        {
          floorNumber: 3,
          rooms: [
            { id: 'ENG-300', name: 'ENG-300', type: 'classroom' },
            { id: 'ENG-301', name: 'ENG-301', type: 'classroom' },
            { id: 'ENG-302', name: 'Robotics Lab', type: 'lab' },
            { id: 'ENG-303', name: 'Project Space', type: 'lab' }
          ]
        },
        {
          floorNumber: 4,
          rooms: [
            { id: 'ENG-400', name: 'ENG-400', type: 'classroom' },
            { id: 'ENG-401', name: 'Design Studio', type: 'classroom' },
            { id: 'ENG-402', name: 'Faculty Offices', type: 'office' }
          ]
        }
      ]
    },
    {
      id: 3,
      name: 'Business Building',
      description: 'Premium facility for business education with modern classrooms and collaboration spaces.',
      floors: 5,
      totalRooms: 18,
      hours: 'Mon-Fri: 7:00 AM - 10:00 PM, Sat-Sun: 10:00 AM - 6:00 PM',
      accessibility: ['Wheelchair accessible', 'Elevator available', 'Accessible restrooms', 'Audio-visual accessibility'],
      floorPlans: [
        {
          floorNumber: 1,
          rooms: [
            { id: 'BUS-101', name: 'BUS-101', type: 'classroom' },
            { id: 'BUS-102', name: 'BUS-102', type: 'classroom' },
            { id: 'BUS-103', name: 'Auditorium', type: 'classroom' }
          ]
        },
        {
          floorNumber: 2,
          rooms: [
            { id: 'BUS-201', name: 'BUS-201', type: 'classroom' },
            { id: 'BUS-202', name: 'BUS-202', type: 'classroom' },
            { id: 'BUS-203', name: 'Case Study Room', type: 'classroom' }
          ]
        },
        {
          floorNumber: 3,
          rooms: [
            { id: 'BUS-301', name: 'BUS-301', type: 'classroom' },
            { id: 'BUS-302', name: 'BUS-302', type: 'classroom' },
            { id: 'BUS-303', name: 'Trading Floor', type: 'lab' },
            { id: 'BUS-304', name: 'Computer Lab', type: 'lab' }
          ]
        },
        {
          floorNumber: 4,
          rooms: [
            { id: 'BUS-401', name: 'BUS-401', type: 'classroom' },
            { id: 'BUS-402', name: 'Conference Room A', type: 'classroom' },
            { id: 'BUS-403', name: 'Conference Room B', type: 'classroom' },
            { id: 'BUS-404', name: 'Career Center', type: 'office' }
          ]
        },
        {
          floorNumber: 5,
          rooms: [
            { id: 'BUS-501', name: 'Executive Suite', type: 'classroom' },
            { id: 'BUS-502', name: 'Student Lounge', type: 'common' },
            { id: 'BUS-503', name: 'Faculty Offices', type: 'office' }
          ]
        }
      ]
    },
    {
      id: 4,
      name: 'Liberal Arts Center',
      description: 'Historic building housing humanities, arts, and social sciences programs.',
      floors: 3,
      totalRooms: 10,
      hours: 'Mon-Fri: 8:00 AM - 9:00 PM, Sat-Sun: Closed',
      accessibility: ['Wheelchair accessible', 'Elevator available', 'Accessible restrooms'],
      floorPlans: [
        {
          floorNumber: 1,
          rooms: [
            { id: 'LAC-101', name: 'LAC-101', type: 'classroom' },
            { id: 'LAC-102', name: 'LAC-102', type: 'classroom' },
            { id: 'LAC-103', name: 'Art Studio', type: 'lab' }
          ]
        },
        {
          floorNumber: 2,
          rooms: [
            { id: 'LAC-201', name: 'LAC-201', type: 'classroom' },
            { id: 'LAC-202', name: 'LAC-202', type: 'classroom' },
            { id: 'LAC-203', name: 'Language Lab', type: 'lab' },
            { id: 'LAC-204', name: 'Seminar Room', type: 'classroom' }
          ]
        },
        {
          floorNumber: 3,
          rooms: [
            { id: 'LAC-301', name: 'LAC-301', type: 'classroom' },
            { id: 'LAC-302', name: 'Theater', type: 'classroom' },
            { id: 'LAC-303', name: 'Music Room', type: 'lab' }
          ]
        }
      ]
    }
  ];

  const services: Service[] = [
    {
      id: 1,
      name: 'Library',
      icon: Library,
      description: 'Extensive book collection, digital resources, and quiet study spaces.',
      hours: '24/7 during semester',
      location: 'Central Campus',
      contact: '(555) 123-4567',
      email: 'library@university.edu'
    },
    {
      id: 2,
      name: 'Cafeteria',
      icon: Coffee,
      description: 'Multiple dining options with diverse cuisines and meal plans.',
      hours: 'Mon-Fri: 7:00 AM - 10:00 PM',
      location: 'Student Center',
      contact: '(555) 234-5678',
      email: 'dining@university.edu'
    },
    {
      id: 3,
      name: 'Gym',
      icon: Dumbbell,
      description: 'Modern fitness center with equipment, pool, and group classes.',
      hours: 'Mon-Fri: 5:00 AM - 11:00 PM',
      location: 'Recreation Complex',
      contact: '(555) 345-6789',
      email: 'gym@university.edu'
    },
    {
      id: 4,
      name: 'Bookstore',
      icon: ShoppingBag,
      description: 'Textbooks, supplies, and university merchandise.',
      hours: 'Mon-Fri: 8:00 AM - 6:00 PM',
      location: 'Student Center, Ground Floor',
      contact: '(555) 456-7890',
      email: 'bookstore@university.edu'
    },
    {
      id: 5,
      name: 'IT Helpdesk',
      icon: Laptop,
      description: 'Technical support for students, software access, and device help.',
      hours: 'Mon-Fri: 8:00 AM - 8:00 PM',
      location: 'Technology Building',
      contact: '(555) 567-8901',
      email: 'ithelpdesk@university.edu'
    },
    {
      id: 6,
      name: 'Academic Advising',
      icon: GraduationCap,
      description: 'Course planning, degree requirements, and academic guidance.',
      hours: 'Mon-Fri: 9:00 AM - 5:00 PM',
      location: 'Administration Building',
      contact: '(555) 678-9012',
      email: 'advising@university.edu'
    },
    {
      id: 7,
      name: 'Registrar',
      icon: Users,
      description: 'Enrollment services, transcripts, and registration support.',
      hours: 'Mon-Fri: 9:00 AM - 5:00 PM',
      location: 'Administration Building',
      contact: '(555) 789-0123',
      email: 'registrar@university.edu'
    },
    {
      id: 8,
      name: 'Residence Office',
      icon: HomeIcon,
      description: 'Housing services, room assignments, and residential support.',
      hours: 'Mon-Fri: 8:00 AM - 6:00 PM',
      location: 'Residence Hall A',
      contact: '(555) 890-1234',
      email: 'housing@university.edu'
    }
  ];

  // Floor Plan Renderer
  const renderFloorPlan = (building: Building, floor: number) => {
    const floorPlan = building.floorPlans.find(fp => fp.floorNumber === floor);
    if (!floorPlan) return null;

    const rooms = floorPlan.rooms;
    const roomsPerRow = Math.ceil(rooms.length / 2);

    return (
      <svg viewBox="0 0 600 400" className="w-full h-auto">
        {/* Building Outline */}
        <rect 
          x="50" y="50" width="500" height="300" 
          fill={darkMode ? '#334155' : '#f1f5f9'} 
          stroke={darkMode ? '#475569' : '#cbd5e1'} 
          strokeWidth="3" 
          rx="8" 
        />
        
        {/* Main Hallway */}
        <rect 
          x="50" y="175" width="500" height="50" 
          fill={darkMode ? '#1e293b' : '#e2e8f0'} 
          opacity="0.5"
        />
        
        {/* Entrance */}
        <rect 
          x="270" y="330" width="60" height="20" 
          fill={darkMode ? '#10b981' : '#34d399'} 
          rx="4"
        />
        <text 
          x="300" y="345" 
          fill="white" 
          fontSize="12" 
          fontWeight="600" 
          textAnchor="middle"
        >
          ENTRANCE
        </text>
        
        {/* Elevator Icon */}
        <rect 
          x="480" y="185" width="30" height="30" 
          fill={darkMode ? '#64748b' : '#94a3b8'} 
          rx="4"
        />
        <text 
          x="495" y="203" 
          fill="white" 
          fontSize="14" 
          fontWeight="bold" 
          textAnchor="middle"
        >
          E
        </text>
        
        {/* Stairs Icon */}
        <g>
          <rect x="90" y="185" width="30" height="30" fill={darkMode ? '#64748b' : '#94a3b8'} rx="4" />
          <path d="M 95 210 L 100 210 L 100 205 L 105 205 L 105 200 L 110 200 L 110 195 L 115 195" 
            stroke="white" strokeWidth="2" fill="none" />
        </g>
        
        {/* Rooms - Top Row */}
        {rooms.slice(0, roomsPerRow).map((room, index) => {
          const x = 70 + (index * 140);
          const y = 70;
          const roomColor = 
            room.type === 'lab' ? (darkMode ? '#8b5cf6' : '#a78bfa') :
            room.type === 'office' ? (darkMode ? '#f59e0b' : '#fbbf24') :
            darkMode ? '#3b82f6' : '#60a5fa';
          
          return (
            <g 
              key={room.id}
              className="cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => setSelectedRoom(room)}
            >
              <rect 
                x={x} y={y} width="120" height="80" 
                fill={roomColor} 
                rx="6"
                stroke={selectedRoom?.id === room.id ? '#ffffff' : 'none'}
                strokeWidth="3"
              />
              <text 
                x={x + 60} y={y + 45} 
                fill="white" 
                fontSize="13" 
                fontWeight="600" 
                textAnchor="middle"
              >
                {room.name}
              </text>
              <text 
                x={x + 60} y={y + 62} 
                fill="white" 
                fontSize="10" 
                textAnchor="middle"
                opacity="0.9"
              >
                {room.type.charAt(0).toUpperCase() + room.type.slice(1)}
              </text>
            </g>
          );
        })}
        
        {/* Rooms - Bottom Row */}
        {rooms.slice(roomsPerRow).map((room, index) => {
          const x = 70 + (index * 140);
          const y = 245;
          const roomColor = 
            room.type === 'lab' ? (darkMode ? '#8b5cf6' : '#a78bfa') :
            room.type === 'office' ? (darkMode ? '#f59e0b' : '#fbbf24') :
            room.type === 'common' ? (darkMode ? '#10b981' : '#34d399') :
            darkMode ? '#3b82f6' : '#60a5fa';
          
          return (
            <g 
              key={room.id}
              className="cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => setSelectedRoom(room)}
            >
              <rect 
                x={x} y={y} width="120" height="70" 
                fill={roomColor} 
                rx="6"
                stroke={selectedRoom?.id === room.id ? '#ffffff' : 'none'}
                strokeWidth="3"
              />
              <text 
                x={x + 60} y={y + 40} 
                fill="white" 
                fontSize="13" 
                fontWeight="600" 
                textAnchor="middle"
              >
                {room.name}
              </text>
              <text 
                x={x + 60} y={y + 56} 
                fill="white" 
                fontSize="10" 
                textAnchor="middle"
                opacity="0.9"
              >
                {room.type.charAt(0).toUpperCase() + room.type.slice(1)}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  // Navbar Component
  const Navbar = () => (
    <nav className={`sticky top-0 z-50 ${darkMode ? 'bg-slate-900 border-b border-slate-800' : 'bg-white border-b border-slate-200'} shadow-sm`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => handleNavigate('landing')}
          >
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <span className={`text-lg ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Campus Navigator
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => handleNavigate('landing')}
              className={`transition-colors ${darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-blue-600'}`}
            >
              Home
            </button>
            <button 
              onClick={() => handleNavigate('find-classes')}
              className={`transition-colors ${darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-blue-600'}`}
            >
              Find Classes
            </button>
            <button 
              onClick={() => handleNavigate('campus-map')}
              className={`transition-colors ${darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-blue-600'}`}
            >
              Campus Map
            </button>
            <button 
              onClick={() => handleNavigate('services')}
              className={`transition-colors ${darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-blue-600'}`}
            >
              Services
            </button>
            <button 
              onClick={() => handleNavigate('about')}
              className={`transition-colors ${darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-blue-600'}`}
            >
              About
            </button>
            <Button 
              onClick={() => handleNavigate('settings')}
              variant="ghost"
              size="icon"
              className={darkMode ? 'text-slate-300 hover:text-white' : ''}
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className={`w-6 h-6 ${darkMode ? 'text-white' : 'text-slate-900'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${darkMode ? 'text-white' : 'text-slate-900'}`} />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className={`md:hidden py-4 ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
            <div className="flex flex-col gap-4">
              <button onClick={() => handleNavigate('landing')} className={`text-left ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Home</button>
              <button onClick={() => handleNavigate('find-classes')} className={`text-left ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Find Classes</button>
              <button onClick={() => handleNavigate('campus-map')} className={`text-left ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Campus Map</button>
              <button onClick={() => handleNavigate('services')} className={`text-left ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Services</button>
              <button onClick={() => handleNavigate('about')} className={`text-left ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>About</button>
              <button onClick={() => handleNavigate('settings')} className={`text-left ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Settings</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );

  // Footer Component
  const Footer = () => (
    <footer className={`${darkMode ? 'bg-slate-900 border-t border-slate-800' : 'bg-slate-50 border-t border-slate-200'} py-12`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>About</h3>
            <ul className="space-y-2">
              <li><button onClick={() => handleNavigate('about')} className={`text-sm transition-colors ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-blue-600'}`}>Our Story</button></li>
              <li><a href="#" className={`text-sm transition-colors ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-blue-600'}`}>Team</a></li>
            </ul>
          </div>
          <div>
            <h3 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Support</h3>
            <ul className="space-y-2">
              <li><button onClick={() => handleNavigate('contact')} className={`text-sm transition-colors ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-blue-600'}`}>Contact Us</button></li>
              <li><a href="#" className={`text-sm transition-colors ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-blue-600'}`}>Help Center</a></li>
            </ul>
          </div>
          <div>
            <h3 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Campus Map</h3>
            <ul className="space-y-2">
              <li><button onClick={() => handleNavigate('campus-map')} className={`text-sm transition-colors ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-blue-600'}`}>View Full Map</button></li>
              <li><button onClick={() => handleNavigate('find-classes')} className={`text-sm transition-colors ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-blue-600'}`}>Buildings</button></li>
            </ul>
          </div>
          <div>
            <h3 className={`mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Stay Updated</h3>
            <div className="flex gap-2">
              <Input type="email" placeholder="Enter your email" className={darkMode ? 'bg-slate-800 border-slate-700 text-white' : ''} />
              <Button className="bg-blue-600 hover:bg-blue-700">Subscribe</Button>
            </div>
          </div>
        </div>
        <div className={`mt-8 pt-8 border-t text-center ${darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-600'}`}>
          <p className="text-sm">© 2025 Campus Navigator. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );

  // LANDING PAGE - Same as before with all sections
  const LandingPage = () => (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950' : 'bg-white'}`}>
      <Navbar />
      <section className={`py-20 ${darkMode ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950' : 'bg-gradient-to-br from-blue-50 via-white to-blue-50'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className={`mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Find Your Way Around Campus</h1>
              <p className={`text-xl mb-8 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Navigate your campus with ease using our intuitive platform to find classrooms, buildings, and essential student services.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button onClick={() => handleNavigate('find-classes')} className="bg-blue-600 hover:bg-blue-700 px-8 h-12">
                  Start Exploring
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
                <Button onClick={() => handleNavigate('campus-map')} variant="outline" className={`px-8 h-12 ${darkMode ? 'border-slate-700 text-white hover:bg-slate-800' : ''}`}>
                  <Map className="w-5 h-5 mr-2" />
                  Open Map
                </Button>
              </div>
            </div>
            <div>
              <svg viewBox="0 0 500 400" className="w-full h-auto">
                <rect x="0" y="0" width="500" height="200" fill={darkMode ? '#1e293b' : '#dbeafe'} />
                <rect x="0" y="200" width="500" height="200" fill={darkMode ? '#0f172a' : '#bfdbfe'} />
                <rect x="180" y="80" width="140" height="100" fill={darkMode ? '#3b82f6' : '#2563eb'} rx="8" />
                <rect x="190" y="95" width="18" height="25" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="215" y="95" width="18" height="25" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="240" y="95" width="18" height="25" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="265" y="95" width="18" height="25" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="290" y="95" width="18" height="25" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="190" y="130" width="18" height="25" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="215" y="130" width="18" height="25" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="240" y="130" width="18" height="25" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="265" y="130" width="18" height="25" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="290" y="130" width="18" height="25" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="235" y="165" width="30" height="15" fill={darkMode ? '#1e40af' : '#1e3a8a'} rx="2" />
                <rect x="80" y="120" width="70" height="60" fill={darkMode ? '#60a5fa' : '#3b82f6'} rx="6" />
                <rect x="88" y="130" width="15" height="18" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="110" y="130" width="15" height="18" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="88" y="155" width="15" height="18" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="110" y="155" width="15" height="18" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="350" y="120" width="70" height="60" fill={darkMode ? '#60a5fa' : '#3b82f6'} rx="6" />
                <rect x="358" y="130" width="15" height="18" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="380" y="130" width="15" height="18" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="358" y="155" width="15" height="18" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <rect x="380" y="155" width="15" height="18" fill={darkMode ? '#1e293b' : '#e0f2fe'} rx="2" />
                <circle cx="40" cy="160" r="15" fill={darkMode ? '#10b981' : '#34d399'} />
                <rect x="37" y="160" width="6" height="20" fill={darkMode ? '#047857' : '#10b981'} />
                <circle cx="460" cy="160" r="15" fill={darkMode ? '#10b981' : '#34d399'} />
                <rect x="457" y="160" width="6" height="20" fill={darkMode ? '#047857' : '#10b981'} />
                <rect x="220" y="180" width="60" height="100" fill={darkMode ? '#475569' : '#93c5fd'} opacity="0.3" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className={`py-20 ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Everything You Need to Navigate Campus</h2>
            <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Powerful features designed to make your campus experience seamless</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <Card className={`text-center hover:shadow-lg transition-all ${darkMode ? 'bg-slate-800 border-slate-700' : ''}`}>
              <CardContent className="pt-8">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${darkMode ? 'bg-blue-900' : 'bg-blue-100'}`}>
                  <Search className={`w-8 h-8 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className={`mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Find Classrooms Easily</h3>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Quick search to locate any classroom or building on campus</p>
              </CardContent>
            </Card>
            <Card className={`text-center hover:shadow-lg transition-all ${darkMode ? 'bg-slate-800 border-slate-700' : ''}`}>
              <CardContent className="pt-8">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${darkMode ? 'bg-blue-900' : 'bg-blue-100'}`}>
                  <Building2 className={`w-8 h-8 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className={`mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Explore Buildings</h3>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Browse detailed information about every building</p>
              </CardContent>
            </Card>
            <Card className={`text-center hover:shadow-lg transition-all ${darkMode ? 'bg-slate-800 border-slate-700' : ''}`}>
              <CardContent className="pt-8">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${darkMode ? 'bg-blue-900' : 'bg-blue-100'}`}>
                  <Users className={`w-8 h-8 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className={`mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Locate Student Services</h3>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Find libraries, dining, gyms, and support services</p>
              </CardContent>
            </Card>
            <Card className={`text-center hover:shadow-lg transition-all ${darkMode ? 'bg-slate-800 border-slate-700' : ''}`}>
              <CardContent className="pt-8">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${darkMode ? 'bg-blue-900' : 'bg-blue-100'}`}>
                  <Navigation className={`w-8 h-8 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className={`mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Plan Routes Quickly</h3>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Get directions and plan your path between locations</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className={`py-12 ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <p className={`text-center text-sm mb-8 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>TRUSTED BY DEPARTMENTS ACROSS CAMPUS</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50">
            <div className="flex items-center gap-2">
              <Library className={`w-8 h-8 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`} />
              <span className={darkMode ? 'text-slate-500' : 'text-slate-500'}>Library</span>
            </div>
            <div className="flex items-center gap-2">
              <Laptop className={`w-8 h-8 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`} />
              <span className={darkMode ? 'text-slate-500' : 'text-slate-500'}>IT Services</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className={`w-8 h-8 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`} />
              <span className={darkMode ? 'text-slate-500' : 'text-slate-500'}>Student Union</span>
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap className={`w-8 h-8 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`} />
              <span className={darkMode ? 'text-slate-500' : 'text-slate-500'}>Academics</span>
            </div>
            <div className="flex items-center gap-2">
              <Dumbbell className={`w-8 h-8 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`} />
              <span className={darkMode ? 'text-slate-500' : 'text-slate-500'}>Athletics</span>
            </div>
          </div>
        </div>
      </section>

      <section className={`py-20 ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>What Students Are Saying</h2>
            <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Real experiences from students using Campus Navigator</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className={`hover:shadow-lg transition-all ${darkMode ? 'bg-slate-800 border-slate-700' : ''}`}>
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className={`mb-6 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  "Campus Navigator saved me so much time finding my classes! As a freshman, I was constantly lost. This app is a lifesaver."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-blue-100 flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className={darkMode ? 'text-white' : 'text-slate-900'}>Sarah Johnson</p>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Freshman, Class of 2028</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className={`hover:shadow-lg transition-all ${darkMode ? 'bg-slate-800 border-slate-700' : ''}`}>
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className={`mb-6 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  "The interactive map feature is incredible. I can plan my entire route between classes and never be late again."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-green-100 flex items-center justify-center">
                    <User className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className={darkMode ? 'text-white' : 'text-slate-900'}>Michael Chen</p>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Sophomore, Class of 2027</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className={`hover:shadow-lg transition-all ${darkMode ? 'bg-slate-800 border-slate-700' : ''}`}>
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className={`mb-6 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  "Finding student services has never been easier. From the library to the gym, everything is just a click away."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-purple-100 flex items-center justify-center">
                    <User className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className={darkMode ? 'text-white' : 'text-slate-900'}>Emily Rodriguez</p>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Junior, Class of 2026</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-white mb-4">Ready to Start Navigating?</h2>
          <p className="text-blue-100 text-xl mb-8">Join thousands of students who navigate campus with confidence every day</p>
          <Button onClick={() => handleNavigate('find-classes')} size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-8 h-14">
            Get Started Now
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
      <Footer />
    </div>
  );

  // FIND CLASSES PAGE - Completely Redesigned
  const FindClassesPage = () => (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950' : 'bg-gradient-to-br from-blue-50 via-white to-blue-50'}`}>
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Find Classes</h1>
          <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Browse academic buildings and locate your classrooms</p>
        </div>

        {/* Search Bar */}
        <div className="mb-12">
          <div className="relative max-w-2xl">
            <Search className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${darkMode ? 'text-slate-400' : 'text-slate-400'}`} />
            <Input
              type="text"
              placeholder="Search for a classroom or building..."
              className={`pl-12 h-14 ${darkMode ? 'bg-slate-900 border-slate-800 text-white placeholder:text-slate-500' : 'border-slate-300'}`}
            />
          </div>
        </div>

        {/* Building Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {buildings.map((building) => (
            <Card
              key={building.id}
              className={`cursor-pointer hover:shadow-xl transition-all transform hover:-translate-y-1 ${darkMode ? 'bg-slate-900 border-slate-800' : ''}`}
              onClick={() => handleNavigate('building-details', { building })}
            >
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${darkMode ? 'bg-blue-900' : 'bg-blue-100'}`}>
                    <Building2 className={`w-7 h-7 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                  </div>
                  <div className="flex-1">
                    <CardTitle className={darkMode ? 'text-white' : ''}>{building.name}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className={`mb-4 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {building.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`text-xs px-3 py-1 rounded-full ${darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'}`}>
                    {building.floors} Floors
                  </span>
                  <span className={`text-xs px-3 py-1 rounded-full ${darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'}`}>
                    {building.totalRooms} Rooms
                  </span>
                </div>
                <Button className={`w-full ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : ''}`}>
                  View Details
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );

  // BUILDING DETAILS PAGE - Completely Redesigned with Floor Selector
  const BuildingDetailsPage = () => {
    const building = navigationData.building;
    if (!building) {
      handleNavigate('find-classes');
      return null;
    }

    const currentFloorPlan = building.floorPlans.find(fp => fp.floorNumber === selectedFloor);

    return (
      <div className={`min-h-screen ${darkMode ? 'bg-slate-950' : 'bg-gradient-to-br from-blue-50 via-white to-blue-50'}`}>
        <Navbar />
        
        <div className="max-w-6xl mx-auto px-6 py-12">
          <Button
            variant="ghost"
            onClick={() => handleNavigate('find-classes')}
            className={`mb-6 ${darkMode ? 'text-slate-300 hover:text-white' : ''}`}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Buildings
          </Button>

          <Card className={darkMode ? 'bg-slate-900 border-slate-800' : ''}>
            <CardHeader>
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <CardTitle className={`text-3xl mb-2 ${darkMode ? 'text-white' : ''}`}>{building.name}</CardTitle>
                  <CardDescription className={darkMode ? 'text-slate-400' : ''}>
                    {building.description}
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <div className={`px-4 py-2 rounded-full ${darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-700'}`}>
                    {building.floors} Floors
                  </div>
                  <div className={`px-4 py-2 rounded-full ${darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-700'}`}>
                    {building.totalRooms} Rooms
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-8">
              {/* Floor Selector */}
              <div>
                <h3 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Select Floor</h3>
                <div className="flex flex-wrap gap-2">
                  {building.floorPlans.map((floor) => (
                    <Button
                      key={floor.floorNumber}
                      onClick={() => {
                        setSelectedFloor(floor.floorNumber);
                        setSelectedRoom(null);
                      }}
                      variant={selectedFloor === floor.floorNumber ? 'default' : 'outline'}
                      className={selectedFloor === floor.floorNumber ? 'bg-blue-600 hover:bg-blue-700' : (darkMode ? 'border-slate-700 text-white hover:bg-slate-800' : '')}
                    >
                      Floor {floor.floorNumber}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Floor Layout */}
              <div>
                <h3 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Floor {selectedFloor} Layout
                </h3>
                <div className={`p-6 rounded-2xl ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
                  {renderFloorPlan(building, selectedFloor)}
                </div>
                <p className={`mt-3 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  💡 Click on any room to view details
                </p>
              </div>

              {/* Selected Room Info */}
              {selectedRoom && (
                <div className={`p-4 rounded-lg border-2 ${darkMode ? 'bg-slate-800 border-blue-600' : 'bg-blue-50 border-blue-300'}`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className={`mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{selectedRoom.name}</h4>
                      <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        Type: {selectedRoom.type.charAt(0).toUpperCase() + selectedRoom.type.slice(1)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedRoom(null)}
                      className={darkMode ? 'text-slate-400 hover:text-white' : ''}
                    >
                      <XCircle className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Classroom List */}
              <div>
                <h3 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Rooms on Floor {selectedFloor}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {currentFloorPlan?.rooms.map((room) => (
                    <div
                      key={room.id}
                      className={`p-3 rounded-xl text-center cursor-pointer transition-all ${
                        room.type === 'lab' 
                          ? (darkMode ? 'bg-purple-900/50 text-purple-300' : 'bg-purple-100 text-purple-900')
                          : room.type === 'office'
                          ? (darkMode ? 'bg-amber-900/50 text-amber-300' : 'bg-amber-100 text-amber-900')
                          : room.type === 'common'
                          ? (darkMode ? 'bg-green-900/50 text-green-300' : 'bg-green-100 text-green-900')
                          : (darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-900')
                      } hover:scale-105`}
                      onClick={() => setSelectedRoom(room)}
                    >
                      <p className="text-sm">{room.name}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hours */}
              <div>
                <h3 className={`mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Hours of Operation</h3>
                <div className={`p-4 rounded-xl flex items-center gap-3 ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
                  <Clock className={`w-5 h-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{building.hours}</span>
                </div>
              </div>

              {/* Accessibility */}
              <div>
                <h3 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Accessibility Information</h3>
                <div className="space-y-2">
                  {building.accessibility.map((item, index) => (
                    <div key={index} className={`p-3 rounded-lg flex items-center gap-3 ${darkMode ? 'bg-slate-800' : 'bg-green-50'}`}>
                      <CheckCircle2 className={`w-5 h-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigate Button */}
              <Button onClick={() => handleNavigate('campus-map')} className={`w-full h-12 ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : ''}`}>
                <Navigation className="w-5 h-5 mr-2" />
                View on Campus Map
              </Button>
            </CardContent>
          </Card>
        </div>

        <Footer />
      </div>
    );
  };

  // CAMPUS MAP PAGE - Updated with 4 Buildings
  const CampusMapPage = () => (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950' : 'bg-gradient-to-br from-blue-50 via-white to-blue-50'}`}>
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Campus Map</h1>
          <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Interactive map of all campus buildings and facilities</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Side Panel */}
          <Card className={`lg:col-span-1 ${darkMode ? 'bg-slate-900 border-slate-800' : ''}`}>
            <CardHeader>
              <CardTitle className={darkMode ? 'text-white' : ''}>Locations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className={`text-xs uppercase mb-2 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>Academic Buildings</p>
                  <div className="space-y-2">
                    {buildings.map((building) => (
                      <button
                        key={building.id}
                        onClick={() => handleNavigate('building-details', { building })}
                        className={`w-full text-left p-3 rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-blue-50 text-slate-700'}`}
                      >
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4" />
                          <p className={`text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>{building.name}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className={`text-xs uppercase mb-2 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>Student Services</p>
                  <div className="space-y-2">
                    {services.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => handleNavigate('service-details', { service })}
                        className={`w-full text-left p-3 rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-blue-50 text-slate-700'}`}
                      >
                        <div className="flex items-center gap-2">
                          <service.icon className="w-4 h-4" />
                          <p className={`text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>{service.name}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Map */}
          <Card className={`lg:col-span-3 ${darkMode ? 'bg-slate-900 border-slate-800' : ''}`}>
            <CardContent className="p-8">
              <svg viewBox="0 0 1000 800" className="w-full h-auto">
                <rect x="0" y="0" width="1000" height="800" fill={darkMode ? '#1e293b' : '#e0f2fe'} />
                
                {/* Pathways */}
                <rect x="0" y="380" width="1000" height="40" fill={darkMode ? '#475569' : '#cbd5e1'} />
                <rect x="480" y="0" width="40" height="800" fill={darkMode ? '#475569' : '#cbd5e1'} />
                <rect x="200" y="380" width="600" height="5" fill={darkMode ? '#94a3b8' : '#f1f5f9'} />
                <rect x="480" y="100" width="5" height="600" fill={darkMode ? '#94a3b8' : '#f1f5f9'} />
                
                {/* Academic Buildings - 4 Only */}
                
                {/* Science Hall */}
                <g onClick={() => handleNavigate('building-details', { building: buildings[0] })} className="cursor-pointer hover:opacity-80 transition-opacity">
                  <rect x="80" y="80" width="140" height="100" fill={darkMode ? '#3b82f6' : '#2563eb'} rx="8" />
                  <text x="150" y="125" fill="white" fontSize="15" fontWeight="700" textAnchor="middle">Science Hall</text>
                  <text x="150" y="145" fill="white" fontSize="11" textAnchor="middle" opacity="0.9">3 Floors · 12 Rooms</text>
                </g>
                
                {/* Engineering Complex */}
                <g onClick={() => handleNavigate('building-details', { building: buildings[1] })} className="cursor-pointer hover:opacity-80 transition-opacity">
                  <rect x="780" y="80" width="140" height="100" fill={darkMode ? '#3b82f6' : '#2563eb'} rx="8" />
                  <text x="850" y="120" fill="white" fontSize="14" fontWeight="700" textAnchor="middle">Engineering</text>
                  <text x="850" y="135" fill="white" fontSize="14" fontWeight="700" textAnchor="middle">Complex</text>
                  <text x="850" y="155" fill="white" fontSize="11" textAnchor="middle" opacity="0.9">4 Floors · 15 Rooms</text>
                </g>
                
                {/* Business Building */}
                <g onClick={() => handleNavigate('building-details', { building: buildings[2] })} className="cursor-pointer hover:opacity-80 transition-opacity">
                  <rect x="80" y="620" width="140" height="100" fill={darkMode ? '#3b82f6' : '#2563eb'} rx="8" />
                  <text x="150" y="660" fill="white" fontSize="14" fontWeight="700" textAnchor="middle">Business</text>
                  <text x="150" y="675" fill="white" fontSize="14" fontWeight="700" textAnchor="middle">Building</text>
                  <text x="150" y="695" fill="white" fontSize="11" textAnchor="middle" opacity="0.9">5 Floors · 18 Rooms</text>
                </g>
                
                {/* Liberal Arts Center */}
                <g onClick={() => handleNavigate('building-details', { building: buildings[3] })} className="cursor-pointer hover:opacity-80 transition-opacity">
                  <rect x="780" y="620" width="140" height="100" fill={darkMode ? '#3b82f6' : '#2563eb'} rx="8" />
                  <text x="850" y="660" fill="white" fontSize="13" fontWeight="700" textAnchor="middle">Liberal Arts</text>
                  <text x="850" y="675" fill="white" fontSize="13" fontWeight="700" textAnchor="middle">Center</text>
                  <text x="850" y="695" fill="white" fontSize="11" textAnchor="middle" opacity="0.9">3 Floors · 10 Rooms</text>
                </g>
                
                {/* Student Services */}
                <g onClick={() => handleNavigate('service-details', { service: services[0] })} className="cursor-pointer hover:opacity-80 transition-opacity">
                  <rect x="280" y="80" width="120" height="90" fill={darkMode ? '#8b5cf6' : '#a78bfa'} rx="8" />
                  <text x="340" y="130" fill="white" fontSize="14" fontWeight="600" textAnchor="middle">Library</text>
                </g>
                
                <g onClick={() => handleNavigate('service-details', { service: services[1] })} className="cursor-pointer hover:opacity-80 transition-opacity">
                  <rect x="600" y="80" width="120" height="90" fill={darkMode ? '#f59e0b' : '#fbbf24'} rx="8" />
                  <text x="660" y="130" fill="white" fontSize="14" fontWeight="600" textAnchor="middle">Cafeteria</text>
                </g>
                
                <g onClick={() => handleNavigate('service-details', { service: services[2] })} className="cursor-pointer hover:opacity-80 transition-opacity">
                  <rect x="80" y="240" width="120" height="90" fill={darkMode ? '#10b981' : '#34d399'} rx="8" />
                  <text x="140" y="290" fill="white" fontSize="14" fontWeight="600" textAnchor="middle">Gym</text>
                </g>
                
                <g onClick={() => handleNavigate('service-details', { service: services[3] })} className="cursor-pointer hover:opacity-80 transition-opacity">
                  <rect x="280" y="240" width="120" height="90" fill={darkMode ? '#ec4899' : '#f472b6'} rx="8" />
                  <text x="340" y="290" fill="white" fontSize="14" fontWeight="600" textAnchor="middle">Bookstore</text>
                </g>
                
                <g onClick={() => handleNavigate('service-details', { service: services[4] })} className="cursor-pointer hover:opacity-80 transition-opacity">
                  <rect x="600" y="240" width="120" height="90" fill={darkMode ? '#06b6d4' : '#22d3ee'} rx="8" />
                  <text x="660" y="285" fill="white" fontSize="13" fontWeight="600" textAnchor="middle">IT Helpdesk</text>
                </g>
                
                <g onClick={() => handleNavigate('service-details', { service: services[5] })} className="cursor-pointer hover:opacity-80 transition-opacity">
                  <rect x="800" y="240" width="120" height="90" fill={darkMode ? '#8b5cf6' : '#a78bfa'} rx="8" />
                  <text x="860" y="280" fill="white" fontSize="12" fontWeight="600" textAnchor="middle">Academic</text>
                  <text x="860" y="295" fill="white" fontSize="12" fontWeight="600" textAnchor="middle">Advising</text>
                </g>
                
                <g onClick={() => handleNavigate('service-details', { service: services[6] })} className="cursor-pointer hover:opacity-80 transition-opacity">
                  <rect x="280" y="470" width="120" height="90" fill={darkMode ? '#f59e0b' : '#fbbf24'} rx="8" />
                  <text x="340" y="520" fill="white" fontSize="14" fontWeight="600" textAnchor="middle">Registrar</text>
                </g>
                
                <g onClick={() => handleNavigate('service-details', { service: services[7] })} className="cursor-pointer hover:opacity-80 transition-opacity">
                  <rect x="600" y="470" width="120" height="90" fill={darkMode ? '#10b981' : '#34d399'} rx="8" />
                  <text x="660" y="510" fill="white" fontSize="13" fontWeight="600" textAnchor="middle">Residence</text>
                  <text x="660" y="525" fill="white" fontSize="13" fontWeight="600" textAnchor="middle">Office</text>
                </g>
                
                {/* Greenery */}
                <circle cx="440" cy="220" r="20" fill={darkMode ? '#10b981' : '#34d399'} />
                <rect x="435" y="220" width="10" height="25" fill={darkMode ? '#047857' : '#10b981'} />
                
                <circle cx="560" cy="220" r="20" fill={darkMode ? '#10b981' : '#34d399'} />
                <rect x="555" y="220" width="10" height="25" fill={darkMode ? '#047857' : '#10b981'} />
                
                <circle cx="440" cy="600" r="20" fill={darkMode ? '#10b981' : '#34d399'} />
                <rect x="435" y="600" width="10" height="25" fill={darkMode ? '#047857' : '#10b981'} />
                
                <circle cx="560" cy="600" r="20" fill={darkMode ? '#10b981' : '#34d399'} />
                <rect x="555" y="600" width="10" height="25" fill={darkMode ? '#047857' : '#10b981'} />
                
                {/* Central Plaza */}
                <circle cx="500" cy="400" r="70" fill={darkMode ? '#0f766e' : '#5eead4'} opacity="0.5" />
                <text x="500" y="405" fill={darkMode ? '#fff' : '#0f766e'} fontSize="16" fontWeight="600" textAnchor="middle">Central Plaza</text>
                
                {/* Parking */}
                <rect x="80" y="380" width="60" height="40" fill={darkMode ? '#64748b' : '#94a3b8'} rx="4" />
                <text x="110" y="403" fill="white" fontSize="10" textAnchor="middle">Parking</text>
                
                <rect x="860" y="380" width="60" height="40" fill={darkMode ? '#64748b' : '#94a3b8'} rx="4" />
                <text x="890" y="403" fill="white" fontSize="10" textAnchor="middle">Parking</text>
              </svg>

              <div className={`mt-6 p-4 rounded-lg ${darkMode ? 'bg-slate-800' : 'bg-blue-50'}`}>
                <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-blue-900'}`}>
                  💡 Click on any building or service to view detailed information
                </p>
              </div>

              <div className={`mt-4 p-4 rounded-lg ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
                <p className={`text-sm mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Map Legend:</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-blue-600"></div>
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Academic</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-6 h-6 rounded ${darkMode ? 'bg-purple-600' : 'bg-purple-400'}`}></div>
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Library/Study</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-6 h-6 rounded ${darkMode ? 'bg-amber-600' : 'bg-amber-400'}`}></div>
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Dining/Admin</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-6 h-6 rounded ${darkMode ? 'bg-green-600' : 'bg-green-400'}`}></div>
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Wellness</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );

  // Student Services Pages
  const StudentServicesPage = () => (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950' : 'bg-gradient-to-br from-blue-50 via-white to-blue-50'}`}>
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Student Services</h1>
          <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Everything you need for a successful campus experience</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Card key={service.id} className={`cursor-pointer hover:shadow-xl transition-all transform hover:-translate-y-1 ${darkMode ? 'bg-slate-900 border-slate-800' : ''}`} onClick={() => handleNavigate('service-details', { service })}>
              <CardContent className="pt-6 text-center">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${darkMode ? 'bg-blue-900' : 'bg-blue-100'}`}>
                  <service.icon className={`w-8 h-8 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className={`mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{service.name}</h3>
                <p className={`text-sm mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{service.description}</p>
                <Button variant="outline" size="sm" className={`w-full ${darkMode ? 'border-slate-700 text-white hover:bg-slate-800' : ''}`}>View Details</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );

  const ServiceDetailsPage = () => {
    const service = navigationData.service;
    if (!service) {
      handleNavigate('services');
      return null;
    }
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-slate-950' : 'bg-gradient-to-br from-blue-50 via-white to-blue-50'}`}>
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-12">
          <Button variant="ghost" onClick={() => handleNavigate('services')} className={`mb-6 ${darkMode ? 'text-slate-300 hover:text-white' : ''}`}>
            <ArrowLeft className="w-4 h-4 mr-2" />Back to Services
          </Button>
          <Card className={darkMode ? 'bg-slate-900 border-slate-800' : ''}>
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 ${darkMode ? 'bg-blue-900' : 'bg-blue-100'}`}>
                  <service.icon className={`w-10 h-10 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className="flex-1">
                  <CardTitle className={`text-3xl mb-2 ${darkMode ? 'text-white' : ''}`}>{service.name}</CardTitle>
                  <CardDescription className={darkMode ? 'text-slate-400' : ''}>Essential Campus Service</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-8">
              <div>
                <h3 className={`mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>About This Service</h3>
                <p className={`text-lg ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{service.description}</p>
              </div>
              <div className={`p-12 rounded-2xl text-center ${darkMode ? 'bg-slate-800' : 'bg-gradient-to-br from-blue-50 to-blue-100'}`}>
                <service.icon className={`w-24 h-24 mx-auto ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
                  <div className="flex items-start gap-3">
                    <Clock className={`w-5 h-5 mt-1 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                    <div>
                      <h4 className={`mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Hours</h4>
                      <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>{service.hours}</p>
                    </div>
                  </div>
                </div>
                <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
                  <div className="flex items-start gap-3">
                    <MapPin className={`w-5 h-5 mt-1 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                    <div>
                      <h4 className={`mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Location</h4>
                      <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>{service.location}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Contact Information</h3>
                <div className="space-y-3">
                  <div className={`p-4 rounded-xl flex items-center gap-3 ${darkMode ? 'bg-slate-800' : 'bg-blue-50'}`}>
                    <Phone className={`w-5 h-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{service.contact}</span>
                  </div>
                  <div className={`p-4 rounded-xl flex items-center gap-3 ${darkMode ? 'bg-slate-800' : 'bg-blue-50'}`}>
                    <Mail className={`w-5 h-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{service.email}</span>
                  </div>
                </div>
              </div>
              <Button onClick={() => handleNavigate('campus-map')} className={`w-full h-12 ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : ''}`}>
                <MapPin className="w-5 h-5 mr-2" />View on Map
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  };

  const AboutPage = () => (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950' : 'bg-white'}`}>
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-12 text-center">
          <h1 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>About Campus Navigator</h1>
          <p className={`text-xl ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Making campus navigation simple and accessible for everyone</p>
        </div>
        <div className="space-y-12">
          <Card className={darkMode ? 'bg-slate-900 border-slate-800' : ''}>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Our Mission</h2>
                  <p className={`mb-4 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Campus Navigator was created to help students, faculty, and visitors find their way around campus effortlessly.</p>
                  <p className={darkMode ? 'text-slate-300' : 'text-slate-600'}>Our platform combines detailed building information, interactive maps, and comprehensive service directories.</p>
                </div>
                <div className={`p-8 rounded-2xl ${darkMode ? 'bg-slate-800' : 'bg-gradient-to-br from-blue-50 to-blue-100'}`}>
                  <MapPin className={`w-24 h-24 mx-auto ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );

  const ContactPage = () => (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950' : 'bg-gradient-to-br from-blue-50 via-white to-blue-50'}`}>
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-12 text-center">
          <h1 className={`mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Contact Us</h1>
          <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Have questions? We're here to help!</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <Card className={darkMode ? 'bg-slate-900 border-slate-800' : ''}>
            <CardHeader>
              <CardTitle className={darkMode ? 'text-white' : ''}>Send Us a Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="Your name" className={darkMode ? 'bg-slate-800 border-slate-700 text-white' : ''} />
              <Input type="email" placeholder="your.email@university.edu" className={darkMode ? 'bg-slate-800 border-slate-700 text-white' : ''} />
              <Textarea placeholder="How can we help you?" rows={5} className={darkMode ? 'bg-slate-800 border-slate-700 text-white' : ''} />
              <Button className={`w-full ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : ''}`}><Send className="w-4 h-4 mr-2" />Send Message</Button>
            </CardContent>
          </Card>
          <Card className={darkMode ? 'bg-slate-900 border-slate-800' : ''}>
            <CardHeader>
              <CardTitle className={darkMode ? 'text-white' : ''}>Campus Support</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-800' : 'bg-blue-50'}`}>
                <h4 className={`mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Technical Support</h4>
                <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>support@campusnav.edu</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );

  const SettingsPage = () => (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950' : 'bg-gradient-to-br from-blue-50 via-white to-blue-50'}`}>
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className={`mb-8 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Settings</h1>
        <div className="space-y-6">
          <Card className={darkMode ? 'bg-slate-900 border-slate-800' : ''}>
            <CardHeader>
              <CardTitle className={darkMode ? 'text-white' : ''}>Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center ${darkMode ? 'bg-slate-800' : 'bg-blue-100'}`}>
                  <User className={`w-10 h-10 ${darkMode ? 'text-slate-300' : 'text-blue-600'}`} />
                </div>
                <div>
                  <p className={darkMode ? 'text-white' : 'text-slate-900'}>Student Name</p>
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>student@university.edu</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className={darkMode ? 'bg-slate-900 border-slate-800' : ''}>
            <CardHeader>
              <CardTitle className={darkMode ? 'text-white' : ''}>Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {darkMode ? <Moon className="w-5 h-5 text-slate-400" /> : <Sun className="w-5 h-5 text-blue-600" />}
                  <p className={darkMode ? 'text-white' : 'text-slate-900'}>Dark Mode</p>
                </div>
                <Switch checked={darkMode} onCheckedChange={() => setDarkMode(!darkMode)} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );

  // Render based on current screen
  return (
    <div>
      {currentScreen === 'landing' && <LandingPage />}
      {currentScreen === 'find-classes' && <FindClassesPage />}
      {currentScreen === 'building-details' && <BuildingDetailsPage />}
      {currentScreen === 'campus-map' && <CampusMapPage />}
      {currentScreen === 'services' && <StudentServicesPage />}
      {currentScreen === 'service-details' && <ServiceDetailsPage />}
      {currentScreen === 'about' && <AboutPage />}
      {currentScreen === 'contact' && <ContactPage />}
      {currentScreen === 'settings' && <SettingsPage />}
    </div>
  );
}
