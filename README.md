# React Native Squad WebView

A lightweight React Native SDK for integrating [Squad](https://squadco.com) payments into your mobile app.

[![npm version](https://img.shields.io/npm/v/react-native-squadco-webview.svg)](https://www.npmjs.com/package/react-native-squadco-webview)
[![license](https://img.shields.io/npm/l/react-native-squadco-webview.svg)](https://github.com/valentina-cyril/react-native-squadco-webview/blob/main/LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)
[![Expo](https://img.shields.io/badge/Expo-Compatible-black.svg)](https://expo.dev/)
[![Platform](https://img.shields.io/badge/Platform-iOS%20%7C%20Android-lightgrey.svg)](https://reactnative.dev/)


## Features

- Simple WebView-based checkout integration
- Full TypeScript support
- Works with Expo and bare React Native projects
- Supports multiple payment channels (Card, Bank Transfer, USSD)
- Customizable callbacks for payment events
- No native code modifications required 

 ![App Preview]( https://github.com/valentina-cyril/react-native-squadco-webview/raw/main/Screenshot-squadco.png "Screenshot of library in action")


## Installation

```bash
npm install react-native-squadco-webview react-native-webview
```

For Expo projects:

```bash
npx expo install react-native-squadco-webview react-native-webview
```

## Quick Start

```tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SquadWebView } from 'react-native-squadco-webview';

export default function PaymentScreen() {
  return (
    <View style={styles.container}>
      <SquadWebView
        publicKey="sandbox_pk_xxxxxxxxxxxxxxxx"
        email="customer@example.com"
        amount={50000} // Amount in kobo (500 NGN)
        transactionRef={`ref_${Date.now()}`}
        currencyCode="NGN"
        customerName="John Doe"
        onSuccess={(data) => {
          console.log('Payment successful:', data);
          // Handle successful payment
        }}
        onClose={() => {
          console.log('Payment modal closed');
          // Handle modal close
        }}
        onLoad={() => {
          console.log('Payment widget loaded');
        }}
        onError={(error) => {
          console.error('Payment error:', error);
          // Handle payment error
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
```

## Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `publicKey` | `string` | Yes | - | Your Squad public key from the dashboard |
| `email` | `string` | Yes | - | Customer's email address |
| `amount` | `number` | Yes | - | Amount in kobo/cents (e.g., 50000 = 500 NGN) |
| `transactionRef` | `string` | Yes | - | Unique transaction reference |
| `currencyCode` | `'NGN' \| 'USD'` | Yes | - | Payment currency |
| `paymentChannels` | `array` | No | `['card', 'bank', 'ussd', 'transfer']` | Available payment methods |
| `customerName` | `string` | No | - | Customer's full name |
| `callbackUrl` | `string` | No | - | URL to redirect after payment |
| `metadata` | `object` | No | - | Additional data to attach to transaction |
| `passCharge` | `boolean` | No | `false` | Pass transaction charges to customer |
| `onSuccess` | `function` | No | - | Callback when payment is successful |
| `onClose` | `function` | No | - | Callback when payment modal is closed |
| `onLoad` | `function` | No | - | Callback when payment widget loads |
| `onError` | `function` | No | - | Callback when an error occurs |

## Payment Channels

You can specify which payment methods to display:

```tsx
<SquadWebView
  // ... other props
  paymentChannels={['card', 'bank']} // Only show card and bank transfer
/>
```

Available channels:
- `card` - Debit/Credit card payments
- `bank` - Bank transfer
- `ussd` - USSD payments
- `transfer` - Direct transfer

## Handling Responses

### Success Response

```tsx
onSuccess={(data) => {
  // data contains transaction details
  console.log(data);
  // Navigate to success screen or verify transaction on your backend
}}
```

### Error Handling

```tsx
onError={(error) => {
  // Handle WebView errors
  console.error('Payment failed:', error);
}}
```


## Getting Your API Keys

1. Sign up at [squadco.com](https://squadco.com)
2. Navigate to your dashboard
3. Copy your **Public Key** (use sandbox key for testing)

## Testing

Use Squad's test credentials in sandbox mode. Refer to [Squad's documentation](https://squadco.com/docs) for test card numbers and bank details.

## Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTION.md) for details.

## License

MIT License - see the [LICENSE](./LICENSE) file for details.

## Support

- [Squad Documentation](https://squadco.com/docs)
- [GitHub Issues](https://github.com/valentina-cyril/react-native-squadco-webview/issues)

**Keywords:** `react-native` `squad` `squadco` `habaripay` `payments` `payment-gateway` `nigeria` `fintech` `mobile-payments` `webview` `checkout` `typescript` `expo` `card-payments` `bank-transfer` `ussd`

---

Made with care for the React Native community.
