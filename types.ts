// Fix for Web Serial API types
// The following interfaces provide TypeScript with the necessary type definitions
// for the Web Serial API, which are not included by default. This resolves
// compilation errors such as "Cannot find name 'SerialPort'".
declare global {
  interface SerialPort extends EventTarget {
    readonly readable: ReadableStream<Uint8Array>;
    readonly writable: WritableStream<Uint8Array>;

    open(options: SerialOptions): Promise<void>;
    close(): Promise<void>;
  }

  interface SerialOptions {
    baudRate: number;
    dataBits?: number;
    stopBits?: number;
    parity?: "none" | "even" | "odd";
    bufferSize?: number;
    flowControl?: "none" | "hardware";
  }

  interface SerialPortRequestOptions {
    filters?: {
      usbVendorId?: number;
      usbProductId?: number;
    }[];
  }

  interface Serial {
    requestPort(options?: SerialPortRequestOptions): Promise<SerialPort>;
    getPorts(): Promise<SerialPort[]>;
  }

  interface Navigator {
    serial: Serial;
  }
}

export interface SensorData {
  temp: number;
  voltage: number;
  current: number;
  power: number;
  distance: number;
  filledHeight: number;
  capacityL: number;
  level: number;
}

export interface HistoryEntry extends SensorData {
  timestamp: number;
}

export type ViewType = 'dashboard' | 'battery' | 'temperature' | 'raw';