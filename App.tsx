
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { BatteryInfo } from './components/BatteryInfo';
import { TemperatureInfo } from './components/TemperatureInfo';
import { RawDataInfo } from './components/RawDataInfo';
import { SensorData, HistoryEntry, ViewType } from './types';

const MAX_HISTORY_LENGTH = 100;

const initialData: SensorData = {
  temp: 0,
  voltage: 0,
  current: 0,
  power: 0,
  distance: 0,
  filledHeight: 0,
  capacityL: 0,
  level: 0,
};

const App: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [latestData, setLatestData] = useState<SensorData>(initialData);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [error, setError] = useState<string | null>(null);

  const portRef = useRef<SerialPort | null>(null);
  const readerRef = useRef<ReadableStreamDefaultReader<Uint8Array> | null>(null);

  const handleData = useCallback((data: SensorData) => {
    setLatestData(data);
    setHistory(prevHistory => {
      const newEntry = { ...data, timestamp: Date.now() };
      const updatedHistory = [...prevHistory, newEntry];
      if (updatedHistory.length > MAX_HISTORY_LENGTH) {
        return updatedHistory.slice(updatedHistory.length - MAX_HISTORY_LENGTH);
      }
      return updatedHistory;
    });
    setError(null);
  }, []);

  const readLoop = useCallback(async () => {
    let buffer = '';
    while (portRef.current?.readable) {
      try {
        readerRef.current = portRef.current.readable.getReader();
        while (true) {
          const { value, done } = await readerRef.current.read();
          if (done) {
            readerRef.current.releaseLock();
            break;
          }
          const text = new TextDecoder().decode(value);
          buffer += text;

          let newlineIndex;
          while ((newlineIndex = buffer.indexOf('\n')) !== -1) {
            const line = buffer.slice(0, newlineIndex).trim();
            buffer = buffer.slice(newlineIndex + 1);
            if (line) {
              try {
                const jsonData: SensorData = JSON.parse(line);
                handleData(jsonData);
              } catch (e) {
                console.error("Failed to parse JSON:", line, e);
                setError("Received malformed data. Ensure device sends valid JSON strings ending with a newline.");
              }
            }
          }
        }
      } catch (error) {
        console.error("Error in read loop:", error);
        setError("Serial port disconnected or read error.");
        break; 
      }
    }
  }, [handleData]);

  const connect = useCallback(async () => {
    if (!('serial' in navigator)) {
      setError("Web Serial API not supported in this browser.");
      return;
    }

    try {
      const port = await navigator.serial.requestPort();
      await port.open({ baudRate: 115200 });
      portRef.current = port;
      setIsConnected(true);
      setError(null);
      readLoop();
    } catch (err) {
      console.error("Failed to connect:", err);
      setError((err as Error).message);
    }
  }, [readLoop]);

  const disconnect = useCallback(async () => {
    if (readerRef.current) {
        await readerRef.current.cancel();
        readerRef.current.releaseLock();
        readerRef.current = null;
    }
    if (portRef.current) {
        await portRef.current.close();
        portRef.current = null;
    }
    setIsConnected(false);
  }, []);
  
  useEffect(() => {
    const handleBeforeUnload = () => {
        disconnect();
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
        window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [disconnect]);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard data={latestData} />;
      case 'battery':
        return <BatteryInfo data={latestData} history={history} />;
      case 'temperature':
        return <TemperatureInfo data={latestData} history={history} />;
      case 'raw':
        return <RawDataInfo data={latestData} history={history} />;
      default:
        return <Dashboard data={latestData} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        isConnected={isConnected}
        onConnect={connect}
        onDisconnect={disconnect}
      />
      <main className="container mx-auto p-4 md:p-8">
        {!isConnected ? (
          <div className="text-center py-20 bg-slate-800/50 rounded-lg">
            <h2 className="text-3xl font-bold text-sky-400 mb-4">Welcome!</h2>
            <p className="text-slate-300 max-w-2xl mx-auto mb-6">
              Click the 'Connect' button to link up with your ESP8266 via the serial port.
              Ensure your device is sending data as a single-line JSON string followed by a newline character.
            </p>
            <div className="bg-slate-900 p-4 rounded-md text-left inline-block font-mono text-sm text-slate-400 border border-slate-700">
              <p>{"// Example JSON format:"}</p>
              <p>{'{"temp":25.5,"voltage":4.1,"current":-10.5,"power":-43.05,"distance":50.2,"filledHeight":149.8,"capacityL":749,"level":74.9}'}</p>
            </div>
          </div>
        ) : error ? (
           <div className="text-center py-10 bg-red-900/50 border border-red-700 rounded-lg">
             <h3 className="text-2xl font-bold text-red-400 mb-2">Connection Error</h3>
             <p className="text-red-300">{error}</p>
           </div>
        ) : (
          renderView()
        )}
      </main>
    </div>
  );
};

export default App;
