const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

class StrapiBuildMonitor {
  constructor() {
    this.startTime = Date.now();
    this.stats = {
      filesProcessed: 0,
      totalSize: 0,
      uploadsCopied: 0,
      chunks: 0
    };
  }

  formatBytes(bytes) {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  }

  formatTime(ms) {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return minutes > 0 ? `${minutes}m ${remainingSeconds}s` : `${remainingSeconds}s`;
  }

  getBuildStats() {
    const buildDir = path.join(process.cwd(), 'build');
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    
    let buildSize = 0;
    let buildFiles = 0;
    let uploadsCount = 0;
    let buildUploadsCount = 0;

    // Count source uploads
    try {
      if (fs.existsSync(uploadsDir)) {
        const uploads = fs.readdirSync(uploadsDir);
        uploadsCount = uploads.length;
      }
    } catch (e) {}

    // Count build directory
    try {
      if (fs.existsSync(buildDir)) {
        const getAllFiles = (dir) => {
          const files = fs.readdirSync(dir);
          let result = [];
          
          for (const file of files) {
            const fullPath = path.join(dir, file);
            const stat = fs.statSync(fullPath);
            
            if (stat.isDirectory()) {
              result = result.concat(getAllFiles(fullPath));
            } else {
              result.push(fullPath);
              buildSize += stat.size;
              buildFiles++;
            }
          }
          return result;
        };

        getAllFiles(buildDir);

        // Count build uploads specifically
        const buildUploadsDir = path.join(buildDir, 'uploads');
        if (fs.existsSync(buildUploadsDir)) {
          buildUploadsCount = fs.readdirSync(buildUploadsDir).length;
        }
      }
    } catch (e) {}

    return {
      buildSize,
      buildFiles,
      uploadsCount,
      buildUploadsCount,
      uploadProgress: uploadsCount > 0 ? Math.round((buildUploadsCount / uploadsCount) * 100) : 0
    };
  }

  displayProgress() {
    const elapsed = Date.now() - this.startTime;
    const stats = this.getBuildStats();
    
    console.clear();
    console.log('🚀 Strapi Build Monitor\n');
    console.log('═══════════════════════════════════════');
    console.log(`⏱️  Elapsed Time: ${this.formatTime(elapsed)}`);
    console.log(`📁 Build Files: ${stats.buildFiles}`);
    console.log(`💾 Build Size: ${this.formatBytes(stats.buildSize)}`);
    console.log('───────────────────────────────────────');
    console.log(`📄 Source Uploads: ${stats.uploadsCount}`);
    console.log(`📋 Copied Uploads: ${stats.buildUploadsCount}`);
    console.log(`📊 Upload Progress: ${stats.uploadProgress}%`);
    
    // Progress bar for uploads
    const barLength = 30;
    const filled = Math.round((stats.uploadProgress / 100) * barLength);
    const bar = '█'.repeat(filled) + '░'.repeat(barLength - filled);
    console.log(`[${bar}] ${stats.uploadProgress}%`);
    
    console.log('═══════════════════════════════════════');
    console.log('Press Ctrl+C to stop monitoring');
  }

  startMonitoring() {
    console.log('Starting build monitoring...\n');
    
    // Update display every 2 seconds
    const interval = setInterval(() => {
      this.displayProgress();
    }, 2000);

    // Initial display
    this.displayProgress();

    // Handle Ctrl+C
    process.on('SIGINT', () => {
      clearInterval(interval);
      console.log('\n\nBuild monitoring stopped.');
      process.exit(0);
    });
  }

  startBuildWithMonitoring() {
    console.log('🚀 Starting Strapi build with monitoring...\n');
    
    const buildProcess = spawn('npm', ['run', 'build', '--', '--debug'], {
      cwd: process.cwd(),
      stdio: 'pipe',
      shell: true
    });

    // Start monitoring
    this.startMonitoring();

    buildProcess.stdout.on('data', (data) => {
      // You can log build output to a file if needed
      // fs.appendFileSync('build.log', data.toString());
    });

    buildProcess.on('close', (code) => {
      console.log(`\n🎉 Build completed with code: ${code}`);
      const finalStats = this.getBuildStats();
      const totalTime = this.formatTime(Date.now() - this.startTime);
      
      console.log('\n📊 Final Statistics:');
      console.log(`⏱️  Total Time: ${totalTime}`);
      console.log(`📁 Total Files: ${finalStats.buildFiles}`);
      console.log(`💾 Total Size: ${this.formatBytes(finalStats.buildSize)}`);
      console.log(`📋 Uploads Copied: ${finalStats.buildUploadsCount}/${finalStats.uploadsCount}`);
      
      process.exit(code);
    });
  }
}

// Usage
const monitor = new StrapiBuildMonitor();

// Run with: node monitor.js build (to build and monitor)
// Run with: node build-monitor.js monitor (to just monitor existing build)
const command = process.argv[2] || 'monitor';

if (command === 'build') {
  monitor.startBuildWithMonitoring();
} else {
  monitor.startMonitoring();
}
