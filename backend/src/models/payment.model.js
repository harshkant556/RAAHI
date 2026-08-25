import mongoose from 'mongoose';

export const PAYMENT_STATUSES = ['MOCK_SUCCESS', 'MOCK_FAILED'];
export const PAYMENT_METHODS = ['UPI', 'CREDIT_CARD', 'DEBIT_CARD', 'NET_BANKING', 'WALLET'];

const paymentSchema = new mongoose.Schema(
  {
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
      required: [true, 'Booking reference is required'],
      index: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      index: true
    },
    amount: {
      type: Number,
      required: [true, 'Payment amount is required'],
      min: [0, 'Amount cannot be negative']
    },
    currency: {
      type: String,
      default: 'INR',
      uppercase: true
    },
    paymentMethod: {
      type: String,
      enum: {
        values: PAYMENT_METHODS,
        message: '{VALUE} is not a supported payment method'
      },
      default: 'UPI'
    },
    transactionId: {
      type: String,
      required: [true, 'Transaction ID is required'],
      unique: true,
      trim: true
    },
    status: {
      type: String,
      enum: {
        values: PAYMENT_STATUSES,
        message: '{VALUE} is not a valid payment status'
      },
      required: true,
      default: 'MOCK_SUCCESS',
      index: true
    },
    mockGatewayResponse: {
      gateway: { type: String, default: 'RAAHI_MOCK_GATEWAY' },
      authCode: { type: String, default: () => `AUTH_${Date.now()}` },
      responseMessage: { type: String, default: 'Transaction processed successfully' },
      processedAt: { type: Date, default: Date.now }
    }
  },
  {
    timestamps: true
  }
);

// Indexes
paymentSchema.index({ user: 1, createdAt: -1 });

const Payment = mongoose.model('Payment', paymentSchema);

export default Payment;
