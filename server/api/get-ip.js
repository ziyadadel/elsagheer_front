// File: server/api/get-local-ip.js

import { defineEventHandler } from 'h3';
import { networkInterfaces } from 'os';
import axios from 'axios';
import { showSuccessToast, showFailToast } from 'vant';

export default defineEventHandler(async (event) => {
    // Get the network interfaces of the server
    const nets = networkInterfaces();
    let localIp = '';

    // Iterate over the network interfaces to find the local IP
    for (const interfaceName in nets) {
        for (const net of nets[interfaceName]) {
            // Skip over internal (IPv4) and private addresses
            if (net.family === 'IPv4' && !net.internal) {
                localIp = net.address;
                break;
            }
        }
    }

    // Check if we found a local IP
    if (localIp) {
        showSuccessToast('Local IP retrieved successfully');
    } else {
        showFailToast('No local IP address found');
    }

    // Return the local IP address as a response
    return { localIp };
});
