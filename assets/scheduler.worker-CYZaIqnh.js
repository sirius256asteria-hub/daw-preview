let t=null;self.onmessage=e=>{if(e.data.type==="start"){t!==null&&clearInterval(t);const l=e.data.intervalMs??25;t=setInterval(()=>{self.postMessage({type:"tick"})},l)}else e.data.type==="stop"&&t!==null&&(clearInterval(t),t=null)};
//# sourceMappingURL=scheduler.worker-CYZaIqnh.js.map
