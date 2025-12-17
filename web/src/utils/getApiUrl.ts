// Get API URL - use network IP if available, fallback to localhost
export const getApiUrl = (): string => {
  // Check if we have a stored network IP
  const storedIp = localStorage.getItem('network_ip');
  if (storedIp) {
    return `http://${storedIp}:3000/api`;
  }
  
  // Check environment variable
  const envUrl = import.meta.env.VITE_API_URL;
  if (envUrl && !envUrl.includes('localhost')) {
    return envUrl;
  }
  
  // Try to detect network IP from current location
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
      return `http://${hostname}:3000/api`;
    }
  }
  
  // Fallback to localhost
  return 'http://localhost:3000/api';
};

// Get Socket.IO URL - for WebSocket connections, use direct API server URL
export const getSocketUrl = (): string => {
  // Check if we have a stored network IP
  const storedIp = localStorage.getItem('network_ip');
  if (storedIp) {
    return `http://${storedIp}:3000/api`;
  }
  
  // For localhost, use direct API server (not proxy) for WebSocket
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      return 'http://localhost:3000/api';
    }
    // For other hosts, use the same hostname
    return `http://${hostname}:3000/api`;
  }
  
  // Fallback to localhost
  return 'http://localhost:3000/api';
};

