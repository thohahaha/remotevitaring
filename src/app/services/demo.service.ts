import { Injectable } from '@angular/core';
import { Firestore, doc, setDoc } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class DemoService {
  constructor(private firestore: Firestore) {
    console.log('DemoService initialized');
  }

  async updateData(data: any) {
    try {
      console.log('Attempting to write to Firestore:', data);
      const docRef = doc(this.firestore, 'device_data', 'cincin-1');
      await setDoc(docRef, data);
      console.log('Successfully wrote to Firestore');
    } catch (error) {
      console.error('Firestore write error:', error);
      throw error;
    }
  }

  // Additional helper methods for specific metrics
  async updateHeartRate(heartRate: number) {
    await this.updateData({
      heartRate,
      timestamp: new Date().toISOString(),
      type: 'heart_rate'
    });
  }

  async updateSteps(steps: number) {
    await this.updateData({
      steps,
      timestamp: new Date().toISOString(),
      type: 'steps'
    });
  }

  async updateTemperature(temperature: number) {
    await this.updateData({
      temperature,
      timestamp: new Date().toISOString(),
      type: 'temperature'
    });
  }

  async updateBatteryLevel(batteryLevel: number) {
    await this.updateData({
      batteryLevel,
      timestamp: new Date().toISOString(),
      type: 'battery'
    });
  }

  async updateDeviceStatus(isDeviceOn: boolean) {
    await this.updateData({
      isDeviceOn: isDeviceOn,
      isOnline: isDeviceOn, // Keep both fields for compatibility
      timestamp: new Date().toISOString(),
      type: 'device_status'
    });
  }
}
