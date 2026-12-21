'use strict';

module.exports = {
  apps: [
    {
      name: 'browserhub-fpapi',
      script: './server.js',
      instances: 1,
      exec_mode: 'fork',
      max_memory_restart: '500M',
      env: {
        NODE_ENV: 'production',
        FPAPI_HOST: '127.0.0.1',
        FPAPI_PORT: 3018
      }
    }
  ]
};
