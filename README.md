# SciOps Workspace

A lightweight, high-performance data analysis platform for scientific operations, built with Electron and designed for biological/omics data workflows.

## 🎯 Vision

SciOps Workspace provides a brutally effective stack for voice/text-driven scientific data analysis, combining:
- **Fast columnar data processing** with DuckDB and Apache Arrow
- **Smart semantic typing** via MCP (Model Context Protocol) servers
- **Interactive visualizations** with Vega-Lite
- **Natural language interface** for data exploration

## 🚀 Features

### Current (v0.1)
- ✅ Split-panel interface (Chat + Workspace)
- ✅ Dark theme optimized for data analysis  
- ✅ Drag-and-drop file loading
- ✅ Interactive command processing
- ✅ Mock visualization cards

### Roadmap
- [ ] DuckDB integration for SQL on Parquet/Arrow files
- [ ] MCP integration for semantic column typing
- [ ] Vega-Lite charts with cross-filtering
- [ ] Voice input via OpenAI Realtime API
- [ ] Provenance tracking with JSONL ledger
- [ ] Export to RO-Crate format

## 🛠 Architecture

```
┌─────────────────────────────────────────┐
│          Electron Main Process          │
│  ┌──────────┐  ┌─────────┐  ┌────────┐ │
│  │ DuckDB   │  │ MCP     │  │ Prov.  │ │
│  │ Service  │  │ Client  │  │ Logger │ │
│  └──────────┘  └─────────┘  └────────┘ │
└─────────────────────────────────────────┘
                    │ IPC
┌─────────────────────────────────────────┐
│         Electron Renderer Process       │
│  ┌──────────┐            ┌────────────┐│
│  │   Chat   │            │ Workspace  ││
│  │   Panel  │            │   (Vega)   ││
│  └──────────┘            └────────────┘│
└─────────────────────────────────────────┘
```

## 📦 Stack

- **Runtime**: Electron 33+ with security hardening
- **Data**: DuckDB (SQL), Apache Arrow (columnar format)
- **Visualization**: Vega-Lite with vega-embed
- **State**: Zustand for selection synchronization
- **Validation**: Zod schemas for type safety
- **Semantics**: MCP servers for biological entity resolution

## 🔧 Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/sciops-workspace.git
cd sciops-workspace

# Install dependencies
npm install

# Start development version
npm start
```

## 🎮 Usage

### Basic Commands
- **Load data**: Drag files or use "Load Data" button
- **Create visualizations**: Type "create volcano plot" or "create heatmap"
- **Clear workspace**: Click "Clear" or type "clear"
- **Get help**: Type "help"

### Supported File Formats
- CSV files
- Parquet files
- Apache Arrow files
- JSON data

## 🔗 MCP Integration

This project integrates with two Model Context Protocol servers:

1. **[data-canon-MCP](https://github.com/webwebb56/data-canon-MCP)**: Provides semantic column typing and unit inference
2. **[Biology-Ontology-Semantics-MCP](https://github.com/webwebb56/Biology-Ontology-Semantics-MCP)**: Handles biological entity resolution and ontology navigation

### Setting up MCPs

```bash
# Start data-canon MCP
cd /path/to/data-canon-mcp
make run

# Start bio-ontology MCP  
cd /path/to/bio-ontology-mcp
npm start
```

## 🧪 Development

### Project Structure
```
sciops-workspace/
├── main.js           # Electron main process
├── preload.js        # Secure bridge between main and renderer
├── renderer.js       # UI logic and interactions
├── index.html        # Application layout
├── styles.css        # Dark theme styling
└── package.json      # Dependencies and scripts
```

### Building for Production
```bash
# Build application
npm run build

# Package for distribution
npm run dist
```

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT

## 🙏 Acknowledgments

Built on top of:
- [Electron Quick Start](https://github.com/electron/electron-quick-start)
- [DuckDB](https://duckdb.org/)
- [Vega-Lite](https://vega.github.io/vega-lite/)
- [Apache Arrow](https://arrow.apache.org/)

---

**Status**: 🟢 Active Development | **Version**: 0.1.0 | **Last Updated**: September 2025