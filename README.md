# 🚀 Strapi Build Monitor

A real-time monitoring tool for Strapi CMS builds that tracks build progress, file processing, and upload synchronization with live statistics and visual progress indicators.

![Build Monitor Demo](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Strapi](https://img.shields.io/badge/Strapi-2F2E8B?style=for-the-badge&logo=strapi&logoColor=white)

## 🎯 Why This Tool?

When building large Strapi projects with extensive media uploads, it's challenging to:
- Track build progress in real-time
- Monitor file processing and copying operations
- Estimate completion time
- Verify upload synchronization between source and build directories

This monitor provides a clear, real-time dashboard that displays all these metrics during the build process.

## ✨ Features

- **Real-Time Monitoring**: Live updates every 2 seconds during build
- **Comprehensive Statistics**: 
  - Elapsed build time
  - Number of files processed
  - Total build size
  - Upload synchronization progress
- **Visual Progress Bar**: Track upload copying with an intuitive progress indicator
- **Build Integration**: Run Strapi build with monitoring or monitor existing builds
- **Clean Terminal UI**: Clear, formatted output with emoji indicators

## 📊 What It Tracks

| Metric | Description |
|--------|-------------|
| ⏱️ Elapsed Time | Total time since build started |
| 📁 Build Files | Number of files in build directory |
| 💾 Build Size | Total size of build output |
| 📄 Source Uploads | Files in `public/uploads` |
| 📋 Copied Uploads | Files copied to `build/uploads` |
| 📊 Upload Progress | Percentage of uploads synchronized |

## 🚀 Installation

```bash
# Clone or download the monitor script
git clone <your-repo-url>

# Place build-monitor.js in your Strapi project root
cd your-strapi-project
```

## 💻 Usage

### Monitor Existing Build

```bash
node build-monitor.js monitor
```

This mode monitors an existing build directory in real-time.

### Build with Monitoring

```bash
node build-monitor.js build
```

This mode starts the Strapi build process and monitors it simultaneously.

## 📸 Sample Output

```
🚀 Strapi Build Monitor

═══════════════════════════════════════
⏱️  Elapsed Time: 2m 35s
📁 Build Files: 1,247
💾 Build Size: 45.67 MB
───────────────────────────────────────
📄 Source Uploads: 856
📋 Copied Uploads: 642
📊 Upload Progress: 75%
[██████████████████████░░░░░░░░░░] 75%
═══════════════════════════════════════
Press Ctrl+C to stop monitoring
```

## 🛠️ How It Works

1. **File System Analysis**: Recursively scans build and uploads directories
2. **Statistics Calculation**: Computes file counts, sizes, and progress percentages
3. **Real-Time Updates**: Refreshes display every 2 seconds
4. **Build Integration**: Spawns Strapi build process with debug flags
5. **Graceful Shutdown**: Displays final statistics on completion

## 📋 Requirements

- Node.js v14 or higher
- Strapi project with build script configured
- `public/uploads` directory (for upload tracking)

## ⚙️ Configuration

The monitor uses these default settings:

```javascript
// Update interval
updateInterval: 2000ms (2 seconds)

// Monitored directories
buildDir: './build'
uploadsDir: './public/uploads'
```

To modify these, edit the respective variables in the `StrapiBuildMonitor` class.

## 🎯 Use Cases

- **Development**: Monitor builds during local development
- **CI/CD Pipelines**: Track build progress in deployment pipelines
- **Performance Analysis**: Identify slow build stages
- **Upload Verification**: Ensure all media files are copied correctly
- **Build Optimization**: Measure impact of build configuration changes

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📝 License

MIT License - feel free to use this in your projects!

## 👨‍💻 Author

**Shahzeb Umer**
- LinkedIn: [linkedin.com/in/umershahzeb](https://linkedin.com/in/umershahzeb)
- GitHub: [github.com/umershahzeb02](https://github.com/umershahzeb02)
- Email: umershahzeb@gmail.com

## Acknowledgments

Built to solve real-world challenges while working on large-scale Strapi projects at Allama Iqbal Open University.

---

⭐ If you find this tool helpful, please consider giving it a star!
