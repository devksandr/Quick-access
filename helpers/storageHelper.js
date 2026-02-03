export const storage = {
    get: function(key, callback) {
        chrome.storage.sync.get(key, function(result) {
            if (callback) callback(result[key]);
        });
    },
    set: function(key, value) {
        const setting = {};
        setting[key] = value;
        chrome.storage.sync.set(setting, function() {});
    },
    delete: function(key) {
        chrome.storage.sync.remove(key, function() {});
    }
};
