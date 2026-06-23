// Connect to Chrome DevTools Protocol using native WebSocket
const wsUrl = "ws://localhost:9222/devtools/page/850BC772997B5571160BD8A045AD39BD";

async function run() {
  console.log('Connecting to:', wsUrl);
  const ws = new WebSocket(wsUrl);

  ws.onopen = () => {
    console.log('Connected!');
    // Enable Runtime and Log domains
    ws.send(JSON.stringify({ id: 1, method: "Runtime.enable" }));
    ws.send(JSON.stringify({ id: 2, method: "Log.enable" }));
    
    // Let's also evaluate window.__vite_plugin_react_preamble_installed__ or try to get console error list
    setTimeout(() => {
      // Evaluate document.body.innerHTML or window.errors
      ws.send(JSON.stringify({
        id: 3,
        method: "Runtime.evaluate",
        params: {
          expression: "console.error",
          returnByValue: false
        }
      }));
    }, 1000);
  };

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    
    // Catch console API calls
    if (msg.method === "Runtime.consoleAPICalled") {
      const args = msg.params.args.map(a => a.value || JSON.stringify(a)).join(' ');
      console.log(`[Browser Console ${msg.params.type}]:`, args);
    }
    
    // Catch exceptions
    if (msg.method === "Runtime.exceptionThrown") {
      console.log(`[Browser Exception]:`, JSON.stringify(msg.params.exceptionDetails, null, 2));
    }
    
    // Catch Log entry
    if (msg.method === "Log.entryAdded") {
      console.log(`[Browser Log Entry]:`, JSON.stringify(msg.params.entry, null, 2));
    }

    if (msg.id === 3) {
      console.log('[Evaluation Result]:', JSON.stringify(msg.result, null, 2));
      // Now let's reload the page to capture errors during startup!
      console.log('Requesting page reload to capture startup console/exceptions...');
      ws.send(JSON.stringify({ id: 4, method: "Page.enable" }));
      ws.send(JSON.stringify({ id: 5, method: "Page.reload" }));
    }
  };

  ws.onerror = (err) => {
    console.error('WebSocket Error:', err);
  };

  ws.onclose = () => {
    console.log('Connection closed.');
  };

  // Close after 10 seconds of capture
  setTimeout(() => {
    console.log('Closing capture.');
    ws.close();
    process.exit(0);
  }, 8000);
}

run().catch(console.error);
