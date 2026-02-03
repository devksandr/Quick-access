export const settings = {
    header: {
        key: 'header',
        defaultValue: 'Websites table'
    },
    websites: {
        key: 'websites',
        defaultValue: [
            {
                "name": "My microservice",
                "website": [
                    [
                        { "text": "dev", "url": "https://httpbin.org/get?message=Example%20of%20website%20with%20DEVELOPMENT%20ENVIRONMENT" }
                    ],
                    [
                        { "text": "test", "url": "https://httpbin.org/get?message=Example%20of%20website%20with%20TESTING%20ENVIRONMENT" }
                    ],
                    [
                        { "text": "prod", "url": "https://httpbin.org/get?message=Example%20of%20website%20with%20PRODUCTION%20ENVIRONMENT" }
                    ]
                ]
            },
            {
                "name": "",
                "website": [ [], [], [] ]
            },
            {
                "name": "Search engines",
                "website": [
                    [
                        { "text": "Google (USA)", "url": "https://google.com" },
                        { "text": "Google (Japan)", "url": "https://www.google.co.jp" }
                    ],
                    [
                        { "text": "Bing", "url": "https://bing.com" }
                    ],
                    [
                        { "text": "DuckDuckGo", "url": "https://duckduckgo.com/" }
                    ]
                ]
            },
            {
                "name": "Wikipedia",
                "website": [
                    [
                        { "text": "Top articles", "url": "https://en.wikipedia.org/wiki/Wikipedia:Top_25_Report" }
                    ],
                    [],
                    [
                        { "text": "Unusual articles", "url": "https://en.wikipedia.org/wiki/Wikipedia:Unusual_articles" }
                    ]
                ]
            }
        ]
    }
};