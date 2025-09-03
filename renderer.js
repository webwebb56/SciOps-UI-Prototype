/**
 * SciOps UI Renderer Process
 */

// Chat functionality
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const chatMessages = document.getElementById('chat-messages');
const workspaceContent = document.getElementById('workspace-content');
const loadDataBtn = document.getElementById('load-data-btn');
const clearBtn = document.getElementById('clear-btn');
const statusText = document.getElementById('status-text');

// Send message
function sendMessage() {
  const message = chatInput.value.trim();
  if (!message) return;
  
  // Add user message to chat
  addMessage(message, 'user');
  chatInput.value = '';
  
  // Mock processing
  setStatus('Processing...');
  setTimeout(() => {
    processCommand(message);
    setStatus('Ready');
  }, 500);
}

// Add message to chat
function addMessage(text, type = 'system') {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;
  messageDiv.textContent = text;
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Process commands
function processCommand(command) {
  const lowerCommand = command.toLowerCase();
  
  if (lowerCommand.includes('load') || lowerCommand.includes('data')) {
    addMessage('Ready to load data. Click the "Load Data" button or drag files to the workspace.', 'assistant');
  } else if (lowerCommand.includes('volcano')) {
    addMessage('Creating volcano plot...', 'assistant');
    createMockChart('volcano');
  } else if (lowerCommand.includes('heatmap')) {
    addMessage('Creating heatmap...', 'assistant');
    createMockChart('heatmap');
  } else if (lowerCommand.includes('help')) {
    addMessage('Available commands:\n- Load data\n- Create volcano plot\n- Create heatmap\n- Clear workspace', 'assistant');
  } else {
    addMessage('I can help you analyze data. Try "load data" or "create volcano plot".', 'assistant');
  }
}

// Create mock chart
function createMockChart(type) {
  const card = document.createElement('div');
  card.className = 'result-card';
  card.innerHTML = `
    <div class="result-card-header">
      <span class="result-card-title">${type.charAt(0).toUpperCase() + type.slice(1)} Plot</span>
      <div class="result-card-actions">
        <button class="tool-btn" onclick="this.parentElement.parentElement.parentElement.remove()">Close</button>
      </div>
    </div>
    <div class="result-card-content">
      <div style="background: #1a1a1a; border-radius: 4px; height: 300px; display: flex; align-items: center; justify-content: center; color: #666;">
        <div style="text-align: center;">
          <div style="font-size: 48px; margin-bottom: 10px;">📊</div>
          <div>${type.charAt(0).toUpperCase() + type.slice(1)} visualization will appear here</div>
          <div style="font-size: 12px; margin-top: 8px;">Requires DuckDB and Vega-Lite integration</div>
        </div>
      </div>
    </div>
  `;
  
  // Clear empty state if present
  const emptyState = workspaceContent.querySelector('.empty-state');
  if (emptyState) {
    emptyState.remove();
  }
  
  workspaceContent.appendChild(card);
}

// Set status
function setStatus(text) {
  statusText.textContent = text;
}

// Event listeners
sendBtn.addEventListener('click', sendMessage);

chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

loadDataBtn.addEventListener('click', () => {
  addMessage('File dialog would open here (requires main process integration)', 'system');
  // In real implementation, this would trigger file dialog via IPC
});

clearBtn.addEventListener('click', () => {
  workspaceContent.innerHTML = `
    <div class="empty-state">
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="9" y1="9" x2="15" y2="15"></line>
        <line x1="15" y1="9" x2="9" y2="15"></line>
      </svg>
      <p>Drop data files here or use the Load Data button</p>
      <p class="supported-formats">Supports: CSV, Parquet, Arrow, JSON</p>
    </div>
  `;
  addMessage('Workspace cleared', 'system');
});

// Drag and drop
workspaceContent.addEventListener('dragover', (e) => {
  e.preventDefault();
  workspaceContent.style.background = '#1a1a1a';
});

workspaceContent.addEventListener('dragleave', (e) => {
  e.preventDefault();
  workspaceContent.style.background = '';
});

workspaceContent.addEventListener('drop', (e) => {
  e.preventDefault();
  workspaceContent.style.background = '';
  
  const files = Array.from(e.dataTransfer.files);
  if (files.length > 0) {
    const fileNames = files.map(f => f.name).join(', ');
    addMessage(`Files dropped: ${fileNames}`, 'system');
    addMessage('File loading requires DuckDB integration', 'assistant');
  }
});

// Initial message
console.log('SciOps UI renderer loaded');