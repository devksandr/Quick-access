import { json } from '../helpers/jsonHelper.js';
import { table } from '../helpers/tableHelper.js';
import { settings } from '../helpers/settingsHelper.js';
import { storage } from '../helpers/storageHelper.js';

// initialize
storage.get(settings.header.key, (value) => {
    const headerValue = value === null || value === undefined ? settings.header.defaultValue : value;
    document.getElementById('header').innerText = headerValue;
});
storage.get(settings.websites.key, (value) => {
    const websites = value === null || value === undefined ? settings.websites.defaultValue : json.convertStringToJson(value);
    const validation = table.validate(websites);
    const tbody = validation.state
        ? table.createBodyValid(websites) 
        : table.createBodyInvalid(validation.message);
    document.getElementById('websites-table').appendChild(tbody);
});

// open settings page event
document.getElementById('settings-button').addEventListener('click', function() {
    chrome.tabs.create({ url: chrome.runtime.getURL('../settings/settings.html') });
});