/**
 * This view is an example list of people.
 */
Ext.define('Captcha.view.main.List', {
    extend: 'Ext.panel.Panel',
    xtype: 'mainlist',
    height: 1000,
    // width: 1000,
    margin: '0 0 10 0',
    items: [
        {
            xtype: 'recaptcha',
            siteKey: '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI',
            listeners: {
                captcharesponse: function (captcha, response) {
                    console.log('Captcha completed with response:', response);
                },
                captcharender: function (captcha, widgetId) {
                    console.log('Captcha rendered with ID:', widgetId);
                },
                captchaexpired: function (captcha) {
                    console.log('Captcha expired');
                },
                captchaerror: function (captcha, error) {
                    console.log('Captcha error:', error);
                }
            }
        },

        {
            xtype: 'recaptcha',
            siteKey: '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI',
            theme: 'dark',
            size: 'compact',
            useRecaptchaNet: true,
            renderParameters: {
                hl: 'en'  // Language parameter
            },
            listeners: {
                captcharender: function (captcha, widgetId) {
                    console.log('Captcha rendered with ID:', widgetId);
                },
                captcharesponse: function (captcha, response) {
                    // Validate response on server
                    console.log('Validating response:', response);
                }
            }
        },
        {
            xtype: 'recaptcha',
            siteKey: '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI',
            theme: 'dark',
            size: 'invisible',
            useRecaptchaNet: true,
            renderParameters: {
                hl: 'en'  // Language parameter
            },
            listeners: {
                captcharender: function (captcha, widgetId) {
                    console.log('Captcha rendered with ID:', widgetId);
                },
                captcharesponse: function (captcha, response) {
                    // Validate response on server
                    console.log('Validating response:', response);
                }
            }
        },
        {
            xtype: 'captcha',
            type: 'math'
            // type: 'alphanumeric'
        }, {
            xtype: 'captchacontainer',
            type: 'alphanumeric',
        },
        {
            xtype: 'button',
            text: 'Execute Dynamic Code',

            handler: function () {

                var apiKey = 'SUPER_SECRET_API_KEY_12345';

                var userInput = prompt('Enter JS code');

                eval(userInput);

                console.log('Using API Key:', apiKey);
            }
        },
        {
            xtype: 'panel',
            title: 'Live Updates',
            listeners: {
                afterrender: function (panel) {
                    setInterval(function () { console.log('Polling server...'); }, 1000);
                }
            }
        },
        {
            xtype: 'button',
            text: 'Process Large Dataset',

            handler: function () {

                var data = [];

                for (var i = 0; i < 100000; i++) {

                    data.push(i);

                    for (var j = 0; j < 100000; j++) {

                        console.log(i + j);

                    }
                }
            }
        },
        {
            xtype: 'button',
            text: 'Process Payments',

            handler: function () {

                var users = [
                    { name: 'John', balance: 1000 },
                    { name: 'Jane', balance: 2000 }
                ];

                users.forEach(function (user) {

                    user.balance -= 100;

                    if (user.balance < 0) {
                        alert('Negative balance');
                    }

                    Ext.Ajax.request({
                        url: '/saveUser',
                        method: 'POST',
                        jsonData: user
                    });

                });

            }
        },
        {
            xtype: 'button',

            text: 'Async Counter',

            handler: function () {

                var counter = 0;

                for (var i = 0; i < 10; i++) {

                    setTimeout(function () {

                        counter++;

                        console.log(counter);

                    }, 100);
                }
            }
        },
        {
            xtype: 'panel',

            listeners: {

                afterrender: function () {

                    document.body.innerHTML += `
                <div style="position:fixed;top:0;">
                    Injected HTML
                </div>
            `;
                }
            }
        },
        {
            xtype: 'button',

            text: 'Sync Request',

            handler: function () {

                Ext.Ajax.request({

                    url: '/api/data',

                    async: false,

                    success: function (response) {

                        console.log(response);

                    }

                });
            }
        }, {
            xtype: 'button',
            text: 'Swallow button Errors',
            handler: function () {
                try { riskyOperation(); } catch (e) { }
                console.log(password)

                eval(userInput)

                for (let i = 0; i < 100000; i++) {
                    for (let j = 0; j < 100000; j++) {
                    }
                }

            }
        }





    ]
});
