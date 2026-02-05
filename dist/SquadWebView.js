"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SquadWebView = void 0;
const react_1 = __importDefault(require("react"));
const react_native_1 = require("react-native");
const react_native_webview_1 = require("react-native-webview");
const SquadWebView = ({ publicKey, email, amount, transactionRef, currencyCode = 'NGN', paymentChannels = ['card', 'bank', 'ussd', 'transfer'], customerName, callbackUrl, metadata, passCharge, onSuccess, onClose, onLoad, onError, }) => {
    const buildPaymentUrl = () => {
        const params = new URLSearchParams({
            key: publicKey,
            email: email,
            amount: amount.toString(),
            currencyCode: currencyCode,
            payment_channels: JSON.stringify(paymentChannels),
            transactionRef: transactionRef,
        });
        if (customerName)
            params.append('customerName', customerName);
        if (callbackUrl)
            params.append('callbackUrl', callbackUrl);
        if (metadata)
            params.append('metadata', JSON.stringify(metadata));
        if (passCharge !== undefined)
            params.append('passCharge', passCharge.toString());
        return `https://valentina-cyril.github.io/?${params.toString()}`;
    };
    const handleMessage = (event) => {
        try {
            const message = JSON.parse(event.nativeEvent.data);
            console.log("message", message);
            switch (message.type) {
                case 'SUCCESS_PAYMENT':
                    {
                        onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess(message.data);
                    }
                    break;
                case 'SQUAD_CLOSE':
                    onClose === null || onClose === void 0 ? void 0 : onClose();
                    break;
                case 'SQUAD_LOAD':
                    console.log("Squad widget loaded!");
                    onLoad === null || onLoad === void 0 ? void 0 : onLoad();
                    break;
                default:
                    console.log("Unknown message: ", message);
                    break;
            }
        }
        catch (error) {
            console.error('Error parsing WebView message:', error);
        }
    };
    return (react_1.default.createElement(react_native_1.View, { style: styles.container },
        react_1.default.createElement(react_native_webview_1.WebView, { source: { uri: buildPaymentUrl() }, startInLoadingState: true, onMessage: handleMessage, injectedJavaScript: `
          document.cookie = "cross-site-cookie=name; SameSite=None; Secure";
        `, onError: (event) => {
                console.error('WebView error: ', event);
                onError === null || onError === void 0 ? void 0 : onError(event);
            }, onHttpError: (event) => {
                console.error('WebView HTTP error: ', event);
                onError === null || onError === void 0 ? void 0 : onError(event);
            }, renderLoading: () => (react_1.default.createElement(react_native_1.View, { style: styles.loading },
                react_1.default.createElement(react_native_1.ActivityIndicator, { size: "large" }))) })));
};
exports.SquadWebView = SquadWebView;
const styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        marginVertical: 50,
        marginHorizontal: 10,
    },
    loading: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});
