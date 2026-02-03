import { json } from '../helpers/jsonHelper.js';
import { table } from '../helpers/tableHelper.js';
import { settings } from '../helpers/settingsHelper.js';
import { storage } from '../helpers/storageHelper.js';

// initialize
storage.get(settings.header.key, (value) => {
    const headerValue = value === null || value === undefined ? settings.header.defaultValue : value;
    document.querySelector('#header-input').value = headerValue;
});
storage.get(settings.websites.key, (value) => {
    const websites = value === null || value === undefined ? json.convertJsonToString(settings.websites.defaultValue) : value;
    document.querySelector('#websites-textarea').value = websites;
});

// save settings event
document.forms['settings-form']['submit-button'].addEventListener('click', function(event) {
    event.preventDefault();

    // check websites
    const websites = document.querySelector('#websites-textarea');
    websites.classList.remove('invalid-input');
    const validation = table.validate(json.convertStringToJson(websites.value));
    if(validation.state === false) {
        websites.classList.add('invalid-input');
        alert(`❌ ${validation.message}`);
        return;
    }

    // save websites
    storage.set(settings.websites.key, websites.value);

    // save header
    const header = document.querySelector('#header-input');
    storage.set(settings.header.key, header.value);
});

// reset settings event
document.forms['settings-form']['reset-button'].addEventListener('click', function(event) {
    const resetSettingsResult = confirm('⚠️ You will lose your websites table! Do you really want to reset settings?');
    if(resetSettingsResult === false) {
        event.preventDefault();
        return;
    }

    // delete all storage keys
    storage.delete(settings.header.key);
    storage.delete(settings.websites.key);
});