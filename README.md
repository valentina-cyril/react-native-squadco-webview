# React Native SquadCo Payments

A simple and modern React Native wrapper for SquadCo Payments.

### ✨ Features
- Inline WebView Checkout (Flutterwave/Paystack style)
- External Browser Checkout support
- No native code required
- Lightweight & TypeScript-ready

---

## 📦 Installation

```sh
npm install react-native-squadco react-native-webview
```

## 🚀 Quick Start

Check out the [example app](./example) for a complete working implementation!

```bash
cd example
npm install
npm start

# ///////////////////////////////////

 
# Squadco React Native Webview

##### NB: It has only be tested on React Native Expo, though it should work on pure React Native apps

This package lets you accept payments with Squadco in few minutes Just install, add your key, and it handles the rest. Payment processing has never been this easy! Made with ❤️ for the React Native community so you know you’re in good hands. 




### ** 🚀 Installation**

Add `squadco-react-native-webview` to your project by running;

```bash 
npm install squadco-react-native-webview


```
### **Additional Setup**

To ensure everything works smoothly, install and configure the required dependency, `react-native-webview`:

 
```bash 
npm add react-native-webview
```

for expo applications run;
```bash 
npx expo install react-native-webview
```
That’s it! You’re all set.

### **Usage**
##### Basic Example

```javascript
import React from 'react';
import SquadWebView from 'squadco-react-native-webview';
import { StyleSheet, View } from 'react-native';

function Pay() {
  return (
    <View style={styles.container}>
      <SquadWebView
        email={"jondoe@mailinator.com"}
        publicKey="sandbox_pk_e79db6d578e4..." // from your Squadco dashboard
        amount={10000} //calculated in kobo or cents
        transactionRef={`hh48y04oh0ee33rf4`} //auto generated probably from the backend
        currencyCode="NGN"
        customerName={'jon doe'}
        onSuccess={() => {
                // handle response when the transaction is successful 
        }} 
        onClose={() => {
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

```


### **API Reference**

| Name                                 |                                                                                   use/description                                                                                   |                                                      extra |
| :----------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | ---------------------------------------------------------: |
| `publicKey`                        |                                                           secret key(from your sqaudco dashboard)                                          |                                                      |
| `amount`                             |                                                                                  Amount to be paid (above 100)                                                                                |                                                      |
| `activityIndicatorColor`             |                                                                                   color of loader                                                                                   |                                           default: `blue` |
| `customerEmail(required by ercaspay)` |                                                                                    Customers email                                                                                    |                                            default: `nill` |
| `customerPhoneNumber`                      |                                                                                   customer Phone Number                                                                                   |                                            default: `nill` |
| `customerName(required by ercaspay)`                        |                                                                                    Customer Name                                                                                     |                                            default: `nill` |
| `feeBearer`                         |    it is either `"customer"` or `"merchant"`.  account.   |                                            default: `customer` |
| `redirectUrl`                         |    A URL which user will be redirected to, on completion of the payment    |                                            default: `nill` |
| `description`                         |    Description for the transaction.     |                                            default: `nill` |
|`paymentReference(required by ercaspay)`                        |                                                                                           Merchant's Unique reference for the transaction. possibly generated from the backend                                                                                            |                                                                                                                      |                                            default: `nill` |
| `paymentMethods(required by ercaspay)`                           | Specify payment methods available to users. This is a comma separated value eg "card, bank-transfer, qrcode, ussd,"  Example of usage: `paymentMethods={"card,bank-transfer"}` |                                        default: `"card" ` |
| `onCancel`                           |       callback function if  complete payment failed or payment transaction could not be verified.        |                                    |
| `onSuccess`                          |                            callback function if transaction was successful and verified (read ercaspay doc for checkout payment verification )                            |   




## **Contributions**

Want to help improve this package? [Read how to contribute](https://github.com/valentina-cyril/ercaspay-react-native-webview/tree/main/CONTRIBUTING.md) and feel free to submit your PR!

## **Licensing**

 MIT 

 ### Other links
- [NPM Package](https://www.npmjs.com/package/ercaspay-react-native-webview)