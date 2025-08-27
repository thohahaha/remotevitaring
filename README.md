# Smart Ring Demo Application

Aplikasi demo ini berfungsi sebagai 'remote control' dan simulator untuk cincin pintar dengan desain neuromorphic minimalis dengan tema orange.

## Fitur Utama

### 📊 Data Simulation
- **Heart Rate (Detak Jantung):** Simulasi otomatis dengan nilai acak 60-100 bpm
- **Steps (Langkah):** Kontrol manual dengan tombol +/- (increment 100)
- **Temperature (Suhu):** Kontrol manual dengan tombol +/- (increment 0.1°C)
- **Battery Level (Tingkat Baterai):** Simulasi penurunan otomatis (1% per 30 detik)

### 🎛️ Device Controls
- **Smart Ring Power:** Toggle on/off dengan `ion-toggle`
- **Status Indicator:** Indikator visual dengan animasi pulse
- Saat device off, semua simulasi data dinonaktifkan

### 🔥 Firebase Integration
- Realtime data sync ke Firestore
- Collection: `device_data`
- Document: `cincin-1`
- Update individual metrics atau batch update

## Setup & Installation

### Prerequisites
```bash
npm install -g @ionic/cli
```

### Installation
```bash
# Clone atau download project
cd SmartRingDemo
npm install
```

### Firebase Configuration
Update konfigurasi Firebase di:
- `src/environments/environment.ts`
- `src/environments/environment.prod.ts`

Konfigurasi saat ini:
```typescript
firebase: {
  apiKey: "AIzaSyAtKiS7NYzXguZc0RqrtiuhLhQzoMyd4v8",
  authDomain: "vitaring-49c16.firebaseapp.com",
  projectId: "vitaring-49c16",
  storageBucket: "vitaring-49c16.firebasestorage.app",
  messagingSenderId: "988321571107",
  appId: "1:988321571107:web:e773e029d69308bc196c96",
  measurementId: "G-VQXGRCL20N"
}
```

### Running the App
```bash
# Development server
ionic serve

# Browser akan terbuka di http://localhost:8100
```

## 🎨 Design System

### Theme Colors
- **Primary Orange:** #FF8C42
- **Secondary Orange:** #FFB074
- **Background:** #f5f5f5
- **Card Background:** #ffffff
- **Text Primary:** #2c3e50
- **Text Secondary:** #7f8c8d

### Neuromorphic Elements
- **Elevated Cards:** Box-shadow dengan light/dark shadows
- **Interactive Buttons:** Hover effects dengan depth
- **Smooth Transitions:** 0.3s cubic-bezier animations
- **Status Indicators:** Pulse animations untuk active states

## 📱 Structure

```
src/app/
├── home/                    # Main page component
│   ├── home.page.html      # Template dengan neuromorphic design
│   ├── home.page.scss      # Styling dengan orange theme
│   ├── home.page.ts        # Logic dan Firebase integration
│   └── home.module.ts      # Module declaration
├── services/
│   └── demo.service.ts     # Firebase service untuk data sync
└── environments/
    ├── environment.ts      # Development config
    └── environment.prod.ts # Production config
```

## 🔧 Service Methods

### DemoService
```typescript
// Individual metric updates
updateHeartRate(heartRate: number)
updateSteps(steps: number)
updateTemperature(temperature: number)
updateBatteryLevel(batteryLevel: number)
updateDeviceStatus(isOnline: boolean)

// Batch update
updateData(data: any)
```

## 📊 Data Structure

Data yang dikirim ke Firestore:
```typescript
{
  heartRate?: number,
  steps?: number,
  temperature?: number,
  batteryLevel?: number,
  isOnline?: boolean,
  timestamp: string,
  type: 'heart_rate' | 'steps' | 'temperature' | 'battery' | 'device_status' | 'full_update'
}
```

## 🚀 Deployment

### Build for Production
```bash
ionic build --prod
```

### Deploy to Firebase Hosting
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize hosting
firebase init hosting

# Deploy
firebase deploy
```

## 📱 Mobile App

### Add Capacitor Platform
```bash
# Add iOS
ionic capacitor add ios

# Add Android
ionic capacitor add android

# Build and sync
ionic capacitor build ios
ionic capacitor build android
```

## 🎯 Usage

1. **Nyalakan Device:** Toggle switch untuk mengaktifkan cincin
2. **Monitor Metrics:** Lihat real-time data simulation
3. **Kontrol Manual:** Gunakan tombol +/- untuk steps dan temperature
4. **Send Data:** Klik tombol send di setiap card atau "Send All Data"
5. **Firebase Sync:** Data akan tersimpan di Firestore dengan timestamp

## 🔍 Troubleshooting

### Common Issues
1. **Layout tidak terlihat:** Pastikan ionic serve berjalan dan buka http://localhost:8100
2. **Firebase error:** Periksa konfigurasi di environment files
3. **Compilation error:** Pastikan semua dependencies ter-install dengan `npm install`

### Debug Mode
Buka browser Developer Tools (F12) untuk melihat console errors dan network requests.

## 🤝 Contributing

Untuk development lebih lanjut:
1. Fork repository
2. Create feature branch
3. Commit changes
4. Create pull request

## 📄 License

MIT License - bebas digunakan untuk demo dan development.
