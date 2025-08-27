import { Component, OnInit, OnDestroy } from '@angular/core';
import { DemoService } from '../services/demo.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit, OnDestroy {
  // Device state
  isDeviceOn = false;
  
  // Metrics data
  heartRate = 72;
  steps = 8543;
  temperature = 36.5;
  batteryLevel = 85;
  
  // Intervals for automatic updates
  private heartRateInterval: any;
  private batteryInterval: any;

  constructor(
    private demoService: DemoService,
    private toastController: ToastController
  ) {
    console.log('HomePage constructor called');
    console.log('Initial values:', {
      isDeviceOn: this.isDeviceOn,
      heartRate: this.heartRate,
      steps: this.steps,
      temperature: this.temperature,
      batteryLevel: this.batteryLevel
    });
  }

  ngOnInit() {
    console.log('HomePage ngOnInit called');
    this.startHeartRateSimulation();
    this.startBatteryDrain();
  }

  ngOnDestroy() {
    if (this.heartRateInterval) {
      clearInterval(this.heartRateInterval);
    }
    if (this.batteryInterval) {
      clearInterval(this.batteryInterval);
    }
  }

  // Heart rate simulation (random values between 60-100)
  startHeartRateSimulation() {
    this.heartRateInterval = setInterval(() => {
      if (this.isDeviceOn) {
        this.heartRate = Math.floor(Math.random() * (100 - 60 + 1)) + 60;
        console.log('Heart rate updated:', this.heartRate);
      }
    }, 3000);
  }

  // Battery drain simulation
  startBatteryDrain() {
    this.batteryInterval = setInterval(() => {
      if (this.isDeviceOn && this.batteryLevel > 0) {
        this.batteryLevel = Math.max(0, this.batteryLevel - 1);
        console.log('Battery level:', this.batteryLevel);
      }
    }, 30000); // Decrease by 1% every 30 seconds
  }

  // Device control
  async onDeviceToggle(event: any) {
    const newState = event.detail.checked;
    console.log('Device toggle event - new state:', newState);
    
    this.isDeviceOn = newState;
    
    try {
      await this.demoService.updateDeviceStatus(this.isDeviceOn);
      this.showToast(`Device ${this.isDeviceOn ? 'connected' : 'disconnected'}`);
      console.log('Device status sent to Firebase:', this.isDeviceOn);
      
      if (!this.isDeviceOn) {
        // Reset heart rate when device is off
        this.heartRate = 0;
      }
    } catch (error) {
      console.error('Failed to update device status:', error);
      this.showToast('Failed to update device status');
      // Revert the toggle state if Firebase update fails
      this.isDeviceOn = !this.isDeviceOn;
    }
  }

  // Metric controls
  incrementSteps() {
    if (this.isDeviceOn) {
      this.steps += 100;
      console.log('Steps incremented:', this.steps);
    }
  }

  decrementSteps() {
    if (this.isDeviceOn && this.steps >= 100) {
      this.steps -= 100;
      console.log('Steps decremented:', this.steps);
    }
  }

  incrementTemperature() {
    if (this.isDeviceOn) {
      this.temperature = Math.round((this.temperature + 0.1) * 10) / 10;
      console.log('Temperature incremented:', this.temperature);
    }
  }

  decrementTemperature() {
    if (this.isDeviceOn) {
      this.temperature = Math.round((this.temperature - 0.1) * 10) / 10;
      console.log('Temperature decremented:', this.temperature);
    }
  }

  incrementBattery() {
    if (this.isDeviceOn && this.batteryLevel < 100) {
      this.batteryLevel = Math.min(100, this.batteryLevel + 5);
      console.log('Battery incremented:', this.batteryLevel);
    }
  }

  decrementBattery() {
    if (this.isDeviceOn && this.batteryLevel > 0) {
      this.batteryLevel = Math.max(0, this.batteryLevel - 5);
      console.log('Battery decremented:', this.batteryLevel);
    }
  }

  // Firebase update methods
  async sendHeartRate() {
    if (!this.isDeviceOn) return;
    
    try {
      await this.demoService.updateHeartRate(this.heartRate);
      this.showToast('Heart rate data sent');
      console.log('Heart rate sent to Firebase:', this.heartRate);
    } catch (error) {
      console.error('Failed to send heart rate:', error);
      this.showToast('Failed to send heart rate data');
    }
  }

  async sendSteps() {
    if (!this.isDeviceOn) return;
    
    try {
      await this.demoService.updateSteps(this.steps);
      this.showToast('Steps data sent');
      console.log('Steps sent to Firebase:', this.steps);
    } catch (error) {
      console.error('Failed to send steps:', error);
      this.showToast('Failed to send steps data');
    }
  }

  async sendTemperature() {
    if (!this.isDeviceOn) return;
    
    try {
      await this.demoService.updateTemperature(this.temperature);
      this.showToast('Temperature data sent');
      console.log('Temperature sent to Firebase:', this.temperature);
    } catch (error) {
      console.error('Failed to send temperature:', error);
      this.showToast('Failed to send temperature data');
    }
  }

  async sendBatteryLevel() {
    if (!this.isDeviceOn) return;
    
    try {
      await this.demoService.updateBatteryLevel(this.batteryLevel);
      this.showToast('Battery level sent');
      console.log('Battery level sent to Firebase:', this.batteryLevel);
    } catch (error) {
      console.error('Failed to send battery level:', error);
      this.showToast('Failed to send battery level');
    }
  }

  // Utility method to show toast messages
  async showToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'bottom',
      color: 'success'
    });
    toast.present();
  }

  // Batch send all data
  async sendAllData() {
    if (!this.isDeviceOn) return;
    
    try {
      await this.demoService.updateData({
        heartRate: this.heartRate,
        steps: this.steps,
        temperature: this.temperature,
        batteryLevel: this.batteryLevel,
        isDeviceOn: this.isDeviceOn,
        isOnline: this.isDeviceOn, // Keep both fields for compatibility
        timestamp: new Date().toISOString(),
        type: 'full_update'
      });
      this.showToast('All data sent successfully');
      console.log('All data sent to Firebase');
    } catch (error) {
      console.error('Failed to send all data:', error);
      this.showToast('Failed to send data');
    }
  }
}
