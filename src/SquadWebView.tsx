import React from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { WebView } from "react-native-webview";
import type { WebViewErrorEvent, WebViewHttpErrorEvent } from "react-native-webview/lib/WebViewTypes";
import { SquadPaymentWebViewProps } from "./types";


export const SquadWebView = ({
  publicKey,
  email,
  amount,
  transactionRef,
  currencyCode = 'NGN',
  paymentChannels = ['card', 'bank', 'ussd', 'transfer'],
  customerName,
  callbackUrl,
  metadata,
  passCharge,
  onSuccess,
  onClose,
  onLoad,
  onError,
}: SquadPaymentWebViewProps) => {

  const buildPaymentUrl = () => {
    const params = new URLSearchParams({
      key: publicKey,
      email: email,
      amount: amount.toString(),
      currencyCode: currencyCode,
      payment_channels: JSON.stringify(paymentChannels),
      transactionRef: transactionRef,
    });

    if (customerName) params.append('customerName', customerName);
    if (callbackUrl) params.append('callbackUrl', callbackUrl);
    if (metadata) params.append('metadata', JSON.stringify(metadata));
    if (passCharge !== undefined) params.append('passCharge', passCharge.toString());

    return `https://valentina-cyril.github.io/?${params.toString()}`;
  };



  const handleMessage = (event: any) => {
    try {
      const message = JSON.parse(event.nativeEvent.data);
      console.log("message", message);

      switch (message.type) {
        case 'SUCCESS_PAYMENT': {
          onSuccess?.(message.data);
        }
          break;
        case 'SQUAD_CLOSE':
          onClose?.();
          break;
        case 'SQUAD_LOAD':
          console.log("Squad widget loaded!");
          onLoad?.();
          break;
        default:
          console.log("Unknown message: ", message);
          break;
      }
    } catch (error) {
      console.error('Error parsing WebView message:', error);
    }
  };

  return (
    <View style={styles.container}>
      
        <WebView
          source={{ uri: buildPaymentUrl() }}
          startInLoadingState
          onMessage={handleMessage}
          injectedJavaScript={`
          document.cookie = "cross-site-cookie=name; SameSite=None; Secure";
        `}
          onError={(event: WebViewErrorEvent) => {
            console.error('WebView error: ', event);
            onError?.(event);
          }}
          onHttpError={(event: WebViewHttpErrorEvent) => {
            console.error('WebView HTTP error: ', event);
            onError?.(event);
          }}
          renderLoading={() => (
            <View style={styles.loading}>
              <ActivityIndicator size="large" />
            </View>
          )}
        />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginVertical:50,
    marginHorizontal:10,
},
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
