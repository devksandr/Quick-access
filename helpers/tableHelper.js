import { json } from '../helpers/jsonHelper.js';

const rowProps = [
    {
        key: 'name',
        isRequired: true,
        isArray: false
    },
    {
        key: 'website',
        isRequired: true,
        isArray: true,
        properties: [
            {
                key: 'text',
                isRequired: false,
                isArray: false
            },
            {
                key: 'url',
                isRequired: false,
                isArray: false
            },
        ]
    }
];

export const table = {
    validate: function(jsonWebsites) {
        
        // Check json is valid
        if(json.isValid(jsonWebsites) === false) {
            return { state: false, message: 'Json is invalid' };
        }

        // Check json is array (of rows)
        if(Array.isArray(jsonWebsites) === false) {
            return { state: false, message: 'Json must be array' };
        }

        // Check array contains rows
        if(jsonWebsites.length === 0) {
            return { state: false, message: 'Json must contain elements' };
        }

        // Check each websites row is correct
        for (let i = 0; i < jsonWebsites.length; i++) {
            const row = jsonWebsites[i];
            const rowValidation = validateRow(row, rowProps, i+1);
            if(rowValidation.state === false) {
                return { state: false, message: rowValidation.message };
            }
        }

        return { state: true, message: 'Websites table is valid' };
    },
    createBodyValid: function(jsonObject) {
        const tbody = document.createElement("tbody");
        
        jsonObject.forEach(item => {
            const tr = document.createElement('tr');

            const th = document.createElement('th');
            th.textContent = item.name;
            tr.appendChild(th);

            item.website.forEach((websiteArray) => {
                const td = document.createElement('td');

                websiteArray.forEach(websiteItem => {
                    const a = document.createElement('a');
                    a.href = websiteItem.url;
                    a.textContent = websiteItem.text;
                    a.style.display = "block";
                    a.style.marginBottom = "5px";
                    a.addEventListener('click', function(event) {
                        event.preventDefault();
                        chrome.tabs.create({ url: a.href, active: false });
                    });

                    td.appendChild(a);
                });

                tr.appendChild(td);
            });

            tbody.appendChild(tr);
        });

        return tbody;
    },
    createBodyInvalid: function(errorMessage) {
        const tbody = document.createElement("tbody");
        const tr = document.createElement('tr');
        const th = document.createElement('th');

        const pWarning = document.createElement("p");
        pWarning.textContent = '⛔ Table contains invalid data! Fix it to display websites table';

        const pErrorMessage = document.createElement("p");
        pErrorMessage.textContent = `❌ Error message: ${errorMessage}`;

        th.appendChild(pWarning);
        th.appendChild(pErrorMessage);

        tr.appendChild(th);
        tbody.appendChild(tr);
        return tbody;
    }
};

function validateRow(row, rowProps, index, isRowArray=false) {
    if(isRowArray === false && Array.isArray(row) === true) {
        return { state: false, message: `Element №${index} must not be array` };
    }

    for (const rowProp of rowProps) {
        if(rowProp.isRequired === false) {
            continue;
        }
        if(row.hasOwnProperty(rowProp.key) === false) {
            return { state: false, message: `Element №${index} doesn't have "${rowProp.key}" property` };
        }
        if(row[rowProp.key] === null || row[rowProp.key] === undefined) {
            return { state: false, message: `Element №${index} contains "${rowProp.key}" property that must have value` };
        }
        if(rowProp.isArray === false) {
            if(Array.isArray(row[rowProp.key]) === true) {
                return { state: false, message: `Element №${index} contains "${rowProp.key}" property that must not be array` };
            }
        }

        if(rowProp.isArray === true) {
            if(Array.isArray(row[rowProp.key]) === false) {
                return { state: false, message: `Element №${index} contains "${rowProp.key}" property that must be array` };
            }

            const rowPropArray = row[rowProp.key];
            for (let j = 0; j < rowPropArray.length; j++) {
                const rowPropArrayElement = rowPropArray[j];
                const rowPropArrayValidation = validateRow(rowPropArrayElement, rowProp.properties, `${index}.${j+1}`, rowProp.isArray);
                if(rowPropArrayValidation.state === false) {
                    return { state: false, message: rowPropArrayValidation.message };
                }
            }
        }
    }

    return { state: true, message: 'Row is valid' };
}