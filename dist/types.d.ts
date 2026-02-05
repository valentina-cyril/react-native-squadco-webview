type paymentChannels = 'card' | 'bank' | 'ussd' | 'transfer';
export interface SquadPaymentWebViewProps {
    publicKey: string;
    email: string;
    amount: number;
    transactionRef: string;
    currencyCode: 'NGN' | 'USD';
    paymentChannels?: paymentChannels[];
    customerName?: string;
    callbackUrl?: string;
    metadata?: Record<string, any>;
    passCharge?: boolean;
    onSuccess?: (data: any) => void;
    onClose?: () => void;
    onLoad?: () => void;
    onError?: (error: any) => void;
}
export {};
