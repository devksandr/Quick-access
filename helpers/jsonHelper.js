export const json = {
    convertJsonToString: function(jsonObject) {
        const jsonString = JSON.stringify(jsonObject, null, 2);
        return jsonString;
    },
    convertStringToJson: function(jsonString) {
        try {
            const jsonObject = JSON.parse(jsonString);
            return jsonObject;
        } catch (e) {
            return null;
        }
    },
    isValid: function(json) {
        if(json === null || json === undefined) {
            return false;
        }

        if (json !== null && typeof json === 'object'){
            return true;
        }

        try {
            JSON.parse(json);
            return true;
        } catch (e) {
            return false;
        }
    }
}