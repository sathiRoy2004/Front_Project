import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  CreditCard,
  Smartphone,
  Building2,
  Banknote,
  Wallet,
  Check,
  Lock,
  ArrowRight,
  CheckCircle2,
  Copy,
  BadgeCheck,
  Clock,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { soundEffects } from '../../utils/soundEffects.js';
import PriceDisplay from '../common/PriceDisplay.jsx';

export const UPIAppLogos = {
  GPay: () => (
    <svg viewBox="0 0 48 48" width="26" height="26">
      <path fill="#4285F4" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#34A853" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#EA4335" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  ),
  PhonePe: () => (
    <svg viewBox="0 0 100 100" width="26" height="26">
      <circle cx="50" cy="50" r="48" fill="#5f259f" />
      <path fill="#ffffff" d="M35 22h18c12 0 20 8 20 18 0 11-7 18-18 18H45v20H35V22zm10 26h8c6 0 10-3 10-8s-4-8-10-8h-8v16z" />
      <path fill="#00d084" d="M62 60l14 18H62l-9-12 9-6z" />
    </svg>
  ),
  Paytm: () => (
    <svg viewBox="0 0 120 40" width="46" height="22">
      <rect width="120" height="40" rx="6" fill="#002e6e" />
      <text x="12" y="27" fill="#00b9f5" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="22">pay</text>
      <text x="56" y="27" fill="#ffffff" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="22">tm</text>
    </svg>
  ),
  BHIM: () => (
    <svg viewBox="0 0 60 40" width="34" height="22">
      <rect width="60" height="40" rx="5" fill="#f97316" />
      <path d="M12 8h16c6 0 10 3 10 8s-4 8-10 8H12V8zm8 11h7c3 0 5-1 5-3s-2-3-5-3h-7v6z" fill="#ffffff" />
      <path d="M32 20l12 12H30l-6-6 8-6z" fill="#16a34a" />
    </svg>
  ),
  Cred: () => (
    <svg viewBox="0 0 40 40" width="24" height="24">
      <rect width="40" height="40" rx="6" fill="#18181b" />
      <path d="M10 12h20v4H10zm0 8h16v4H10zm0 8h12v4H10z" fill="#f4f4f5" />
    </svg>
  ),
  AmazonPay: () => (
    <svg viewBox="0 0 80 40" width="42" height="22">
      <rect width="80" height="40" rx="5" fill="#232f3e" />
      <text x="10" y="25" fill="#ff9900" fontFamily="sans-serif" fontWeight="900" fontSize="16">pay</text>
    </svg>
  ),
};

export const CardLogos = {
  Visa: ({ active = false }) => (
    <svg viewBox="0 0 60 36" width="38" height="22" style={{ opacity: active ? 1 : 0.45, transition: 'opacity 0.2s' }}>
      <rect width="60" height="36" rx="4" fill="#1a1f71" />
      <text x="8" y="24" fill="#ffffff" fontStyle="italic" fontWeight="900" fontSize="18" fontFamily="sans-serif">VISA</text>
    </svg>
  ),
  Mastercard: ({ active = false }) => (
    <svg viewBox="0 0 60 36" width="38" height="22" style={{ opacity: active ? 1 : 0.45, transition: 'opacity 0.2s' }}>
      <rect width="60" height="36" rx="4" fill="#222222" />
      <circle cx="24" cy="18" r="11" fill="#eb001b" />
      <circle cx="36" cy="18" r="11" fill="#f79e1b" fillOpacity="0.88" />
    </svg>
  ),
  RuPay: ({ active = false }) => (
    <svg viewBox="0 0 60 36" width="38" height="22" style={{ opacity: active ? 1 : 0.45, transition: 'opacity 0.2s' }}>
      <rect width="60" height="36" rx="4" fill="#092854" />
      <text x="6" y="24" fill="#00a3e0" fontWeight="900" fontSize="15" fontFamily="sans-serif">Ru</text>
      <text x="28" y="24" fill="#f37021" fontWeight="900" fontSize="15" fontFamily="sans-serif">Pay</text>
    </svg>
  ),
};

export const BankLogos = {
  HDFC: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
      <div style={{ width: '24px', height: '24px', backgroundColor: '#004c8f', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontWeight: 900, fontSize: '10px' }}>H</div>
      <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)' }}>HDFC Bank</span>
    </div>
  ),
  SBI: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
      <div style={{ width: '24px', height: '24px', backgroundColor: '#280071', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00b5ef', fontWeight: 900, fontSize: '11px' }}>●</div>
      <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)' }}>State Bank of India</span>
    </div>
  ),
  ICICI: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
      <div style={{ width: '24px', height: '24px', backgroundColor: '#b02a30', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f58220', fontWeight: 900, fontSize: '10px' }}>i</div>
      <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)' }}>ICICI Bank</span>
    </div>
  ),
  Axis: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
      <div style={{ width: '24px', height: '24px', backgroundColor: '#97144d', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontWeight: 900, fontSize: '10px' }}>▲</div>
      <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)' }}>Axis Bank</span>
    </div>
  ),
  Kotak: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
      <div style={{ width: '24px', height: '24px', backgroundColor: '#ed1c24', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontWeight: 900, fontSize: '10px' }}>K</div>
      <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)' }}>Kotak Bank</span>
    </div>
  ),
};

const OTHER_BANKS = [
  'Bank of Baroda',
  'Punjab National Bank',
  'Canara Bank',
  'IndusInd Bank',
  'IDFC First Bank',
  'Union Bank of India',
  'Federal Bank',
  'Yes Bank',
];

export const RealPaymentUI = ({
  amount = 0,
  onPaymentComplete,
  isProcessing = false,
}) => {
  // Tabs: 'upi' | 'card' | 'netbanking' | 'wallets' | 'cod'
  const [activeTab, setActiveTab] = useState('upi');

  // UPI States
  const [upiSubMode, setUpiSubMode] = useState('apps');
  const [selectedUpiApp, setSelectedUpiApp] = useState('GPay');
  const [upiId, setUpiId] = useState('');
  const [vpaVerified, setVpaVerified] = useState(null);
  const [qrSecondsLeft, setQrSecondsLeft] = useState(299);

  // Card States
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [emiPlan, setEmiPlan] = useState('full'); // 'full' | '3m' | '6m'
  const [saveCardToken, setSaveCardToken] = useState(true);

  // Net Banking & Wallets States
  const [selectedBank, setSelectedBank] = useState('HDFC');
  const [selectedWallet, setSelectedWallet] = useState('Amazon Pay Balance');

  // Settlement Stepper State
  const [animatingPayment, setAnimatingPayment] = useState(false);
  const [animationStep, setAnimationStep] = useState(1); // 1: Validate, 2: Bank Auth, 3: Confirmed
  const [generatedUtr, setGeneratedUtr] = useState('');

  // QR timer tick when in QR mode
  useEffect(() => {
    if (activeTab !== 'upi' || upiSubMode !== 'qr') return;
    const interval = setInterval(() => {
      setQrSecondsLeft((s) => (s > 1 ? s - 1 : 299));
    }, 1000);
    return () => clearInterval(interval);
  }, [activeTab, upiSubMode]);

  const detectCardNetwork = (num) => {
    const clean = num.replace(/\s/g, '');
    if (clean.startsWith('4')) return 'Visa';
    if (/^5[1-5]/.test(clean) || /^2[2-7]/.test(clean)) return 'Mastercard';
    if (clean.startsWith('6') || clean.startsWith('8') || clean.startsWith('508')) return 'RuPay';
    return null;
  };

  const detectedNetwork = detectCardNetwork(cardNumber);

  const handleTabChange = (tab) => {
    soundEffects.playSelectClick();
    setActiveTab(tab);
  };

  const handleUpiAppSelect = (appKey) => {
    soundEffects.playSelectClick();
    setSelectedUpiApp(appKey);
  };

  const handleVerifyVpa = () => {
    if (!upiId.includes('@') || upiId.trim().length < 5) {
      toast.error('Please enter a valid UPI ID (e.g. name@okhdfcbank)');
      setVpaVerified(null);
      return;
    }
    soundEffects.playSelectClick();
    const handle = upiId.split('@')[0];
    const formattedName = handle.charAt(0).toUpperCase() + handle.slice(1).replace(/[._]/g, ' ');
    setVpaVerified({ vpa: upiId, beneficiary: `${formattedName} (NPCI Verified)` });
    toast.success('UPI VPA verified successfully');
  };

  const handleCopyVpa = () => {
    navigator.clipboard?.writeText('shopsphere@upi');
    soundEffects.playSelectClick();
    toast.success('Merchant VPA shopsphere@upi copied');
  };

  const formatCardNumber = (value) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 16);
    const parts = cleaned.match(/[\s\S]{1,4}/g) || [];
    return parts.join(' ');
  };

  const formatExpiry = (value) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 4);
    if (cleaned.length >= 2) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`;
    }
    return cleaned;
  };

  const getActiveStepNumber = () => {
    if (animatingPayment) return 3;
    if (
      (activeTab === 'upi' && (selectedUpiApp || vpaVerified || upiSubMode === 'qr')) ||
      (activeTab === 'card' && cardNumber.length >= 16) ||
      activeTab === 'netbanking' ||
      activeTab === 'wallets' ||
      activeTab === 'cod'
    ) {
      return 2;
    }
    return 1;
  };

  const currentPaymentStep = getActiveStepNumber();

  const triggerPaymentFlow = () => {
    // Validate Card basic fields if on card tab
    if (activeTab === 'card' && cardNumber.replace(/\s/g, '').length > 0 && cardNumber.replace(/\s/g, '').length < 13) {
      toast.error('Please enter a valid 16-digit card number or leave blank for demo checkout');
      return;
    }

    const newUtr = 'UTR' + new Date().getFullYear() + Math.floor(10000000 + Math.random() * 89999999);
    setGeneratedUtr(newUtr);
    setAnimatingPayment(true);
    setAnimationStep(1);

    setTimeout(() => {
      setAnimationStep(2);
    }, 1050);

    setTimeout(() => {
      setAnimationStep(3);
      soundEffects.playPaymentSuccessChime();
    }, 2350);

    setTimeout(() => {
      setAnimatingPayment(false);
      let paymentSummary = '';
      if (activeTab === 'upi') {
        paymentSummary = upiSubMode === 'id' && vpaVerified
          ? `UPI (${vpaVerified.vpa})`
          : `UPI (${selectedUpiApp || 'QR Scan'})`;
      } else if (activeTab === 'card') {
        const netLabel = detectedNetwork || 'Platinum';
        const emiLabel = emiPlan === 'full' ? '' : ` · ${emiPlan === '3m' ? '3M' : '6M'} No-Cost EMI`;
        paymentSummary = `${netLabel} Card (•••• ${cardNumber.slice(-4) || '8821'})${emiLabel}`;
      } else if (activeTab === 'netbanking') {
        paymentSummary = `Net Banking (${selectedBank})`;
      } else if (activeTab === 'wallets') {
        paymentSummary = `Wallet (${selectedWallet})`;
      } else {
        paymentSummary = 'Cash on Delivery (COD)';
      }
      onPaymentComplete(paymentSummary, newUtr);
    }, 3650);
  };

  const qrMinutes = String(Math.floor(qrSecondsLeft / 60)).padStart(2, '0');
  const qrSecs = String(qrSecondsLeft % 60).padStart(2, '0');

  return (
    <div
      className="card"
      style={{
        padding: '1.85rem',
        borderRadius: 'var(--radius-xl)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.4rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Header bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem', gap: '0.75rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--primary-50)',
              border: '1px solid var(--border-light)',
              color: 'var(--primary-600)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ShieldCheck size={19} />
          </div>
          <div>
            <h3 className="editorial-title" style={{ fontSize: '1.25rem' }}>
              2. Settlement Gateway
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Encrypted UPI, RuPay, No-Cost EMI Cards, Net Banking & Wallets
            </p>
          </div>
        </div>

        <span className="badge badge-success" style={{ gap: '0.3rem' }}>
          <Lock size={12} /> 256-Bit SSL
        </span>
      </div>

      {/* Explicit Internal Payment Steps Bar */}
      <div
        className="internal-payment-steps"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.5rem',
          padding: '0.75rem 1rem',
          backgroundColor: 'var(--bg-subtle)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-light)',
        }}
      >
        {[
          { step: 1, label: 'Step 1: Select Instrument' },
          { step: 2, label: 'Step 2: Verify & Apply Offer' },
          { step: 3, label: 'Step 3: Authorize & Settle' },
        ].map(({ step, label }) => {
          const isCompleted = currentPaymentStep > step;
          const isCurrent = currentPaymentStep === step;
          return (
            <div
              key={step}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.76rem',
                fontWeight: isCurrent || isCompleted ? 700 : 500,
                color: isCompleted
                  ? 'var(--success-text)'
                  : isCurrent
                  ? 'var(--primary-600)'
                  : 'var(--text-muted)',
              }}
            >
              <span
                className="font-mono"
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.68rem',
                  backgroundColor: isCompleted
                    ? 'var(--success-bg)'
                    : isCurrent
                    ? 'var(--primary-600)'
                    : 'var(--bg-surface)',
                  color: isCompleted
                    ? 'var(--success-text)'
                    : isCurrent
                    ? '#fffdf8'
                    : 'var(--text-muted)',
                  border: '1px solid',
                  borderColor: isCompleted
                    ? 'var(--success-border)'
                    : isCurrent
                    ? 'var(--primary-600)'
                    : 'var(--border-medium)',
                  flexShrink: 0,
                }}
              >
                {isCompleted ? <Check size={11} strokeWidth={3} /> : step}
              </span>
              <span>{label}</span>
            </div>
          );
        })}
      </div>

      {/* 5 Payment Navigation Tabs */}
      <div
        className="payment-tabs-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '0.35rem',
          backgroundColor: 'var(--bg-subtle)',
          padding: '0.35rem',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-light)',
        }}
      >
        {[
          { id: 'upi', label: 'UPI / QR', Icon: Smartphone },
          { id: 'card', label: 'Cards / EMI', Icon: CreditCard },
          { id: 'netbanking', label: 'Net Banking', Icon: Building2 },
          { id: 'wallets', label: 'Wallets', Icon: Wallet },
          { id: 'cod', label: 'COD', Icon: Banknote },
        ].map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleTabChange(id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.35rem',
                padding: '0.62rem 0.35rem',
                borderRadius: 'var(--radius-md)',
                fontWeight: 700,
                fontSize: '0.78rem',
                backgroundColor: isActive ? 'var(--bg-surface)' : 'transparent',
                color: isActive ? 'var(--primary-600)' : 'var(--text-secondary)',
                border: isActive ? '1px solid var(--border-medium)' : '1px solid transparent',
                boxShadow: isActive ? 'var(--shadow-xs)' : 'none',
                transition: 'all 0.15s ease',
              }}
            >
              <Icon size={14} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: UPI Options */}
      {activeTab === 'upi' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {[
                { id: 'apps', label: 'Instant UPI Apps' },
                { id: 'qr', label: 'Dynamic Bharat QR' },
                { id: 'id', label: 'Verify UPI ID' },
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setUpiSubMode(mode.id)}
                  className={`btn btn-sm ${upiSubMode === mode.id ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
            <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--success-text)', fontWeight: 700 }}>
              ZERO CONVENIENCE FEE
            </span>
          </div>

          {upiSubMode === 'apps' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(125px, 1fr))',
                  gap: '0.75rem',
                }}
              >
                {[
                  { key: 'GPay', name: 'Google Pay', Logo: UPIAppLogos.GPay },
                  { key: 'PhonePe', name: 'PhonePe', Logo: UPIAppLogos.PhonePe },
                  { key: 'Paytm', name: 'Paytm', Logo: UPIAppLogos.Paytm },
                  { key: 'BHIM', name: 'BHIM UPI', Logo: UPIAppLogos.BHIM },
                  { key: 'Cred', name: 'CRED Pay', Logo: UPIAppLogos.Cred },
                  { key: 'AmazonPay', name: 'Amazon Pay', Logo: UPIAppLogos.AmazonPay },
                ].map(({ key, name, Logo }) => {
                  const isSelected = selectedUpiApp === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleUpiAppSelect(key)}
                      style={{
                        border: '1.5px solid',
                        borderColor: isSelected ? 'var(--primary-600)' : 'var(--border-light)',
                        backgroundColor: isSelected ? 'var(--primary-50)' : 'var(--bg-surface)',
                        borderRadius: 'var(--radius-lg)',
                        padding: '0.95rem 0.75rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.55rem',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                        position: 'relative',
                      }}
                    >
                      {isSelected && (
                        <div
                          style={{
                            position: 'absolute',
                            top: '6px',
                            right: '6px',
                            width: '17px',
                            height: '17px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--primary-600)',
                            color: '#fffdf8',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Check size={10} strokeWidth={3} />
                        </div>
                      )}
                      <Logo />
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {name}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div
                className="font-mono"
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                  backgroundColor: 'var(--bg-subtle)',
                  padding: '0.6rem 0.85rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>Intent Route: {selectedUpiApp} Deep-Link</span>
                <span style={{ color: 'var(--success-text)', fontWeight: 700 }}>READY</span>
              </div>
            </div>
          )}

          {upiSubMode === 'qr' && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                backgroundColor: 'var(--bg-subtle)',
                padding: '1.75rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px dashed var(--border-medium)',
                gap: '1rem',
              }}
            >
              <div
                className="font-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.74rem',
                  color: 'var(--accent-copper)',
                  fontWeight: 700,
                }}
              >
                <Clock size={13} /> QR Session Expires in {qrMinutes}:{qrSecs}
              </div>

              <div
                style={{
                  position: 'relative',
                  padding: '1rem',
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--border-light)',
                }}
              >
                <svg width="150" height="150" viewBox="0 0 100 100">
                  <rect width="100" height="100" fill="#ffffff" />
                  <rect x="10" y="10" width="25" height="25" fill="#171412" />
                  <rect x="14" y="14" width="17" height="17" fill="#ffffff" />
                  <rect x="18" y="18" width="9" height="9" fill="#171412" />

                  <rect x="65" y="10" width="25" height="25" fill="#171412" />
                  <rect x="69" y="14" width="17" height="17" fill="#ffffff" />
                  <rect x="73" y="18" width="9" height="9" fill="#171412" />

                  <rect x="10" y="65" width="25" height="25" fill="#171412" />
                  <rect x="14" y="69" width="17" height="17" fill="#ffffff" />
                  <rect x="18" y="73" width="9" height="9" fill="#171412" />

                  <rect x="42" y="12" width="6" height="6" fill="#171412" />
                  <rect x="52" y="12" width="6" height="6" fill="#171412" />
                  <rect x="42" y="24" width="6" height="6" fill="#171412" />
                  <rect x="50" y="32" width="6" height="6" fill="#171412" />
                  <rect x="12" y="44" width="6" height="6" fill="#171412" />
                  <rect x="24" y="44" width="6" height="6" fill="#171412" />
                  <rect x="36" y="44" width="6" height="6" fill="#171412" />
                  <rect x="48" y="44" width="6" height="6" fill="#171412" />
                  <rect x="60" y="44" width="6" height="6" fill="#171412" />
                  <rect x="72" y="44" width="6" height="6" fill="#171412" />
                  <rect x="42" y="56" width="6" height="6" fill="#171412" />
                  <rect x="54" y="56" width="6" height="6" fill="#171412" />
                  <rect x="42" y="68" width="6" height="6" fill="#171412" />
                  <rect x="52" y="80" width="6" height="6" fill="#171412" />
                  <rect x="70" y="68" width="16" height="16" fill="#123c33" />
                </svg>

                <div
                  style={{
                    position: 'absolute',
                    top: '15px',
                    left: '15px',
                    right: '15px',
                    height: '2px',
                    background: 'linear-gradient(90deg, transparent, #123c33, transparent)',
                    boxShadow: '0 0 8px #123c33',
                    animation: 'scanLaser 2s ease-in-out infinite alternate',
                  }}
                />
              </div>

              <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.45rem', alignItems: 'center' }}>
                <p style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Scan ₹{amount.toFixed(2)} via GPay, PhonePe, Paytm or BHIM
                </p>
                <button
                  type="button"
                  onClick={handleCopyVpa}
                  className="btn btn-secondary btn-sm font-mono"
                  style={{ fontSize: '0.74rem' }}
                >
                  <Copy size={12} /> Copy shopsphere@upi
                </button>
              </div>
            </div>
          )}

          {upiSubMode === 'id' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <label className="form-label" htmlFor="upi-vpa-input">Virtual Payment Address (VPA / UPI ID)</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  id="upi-vpa-input"
                  type="text"
                  placeholder="mobilenumber@upi or name@okhdfcbank"
                  value={upiId}
                  onChange={(e) => {
                    setUpiId(e.target.value);
                    setVpaVerified(null);
                  }}
                  className="form-input"
                  style={{ flex: 1 }}
                />
                <button type="button" onClick={handleVerifyVpa} className="btn btn-secondary">
                  Verify VPA
                </button>
              </div>

              {vpaVerified && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.6rem 0.85rem',
                    backgroundColor: 'var(--success-bg)',
                    border: '1px solid var(--success-border)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--success-text)',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                  }}
                >
                  <BadgeCheck size={17} />
                  <span>{vpaVerified.beneficiary} · {vpaVerified.vpa}</span>
                </div>
              )}

              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {['@okhdfcbank', '@okaxis', '@ybl', '@paytm', '@ibl'].map((suffix) => (
                  <button
                    key={suffix}
                    type="button"
                    onClick={() => {
                      const prefix = upiId.split('@')[0] || 'patron';
                      setUpiId(`${prefix}${suffix}`);
                      setVpaVerified(null);
                    }}
                    className="btn btn-secondary btn-sm font-mono"
                    style={{ fontSize: '0.74rem', padding: '0.25rem 0.55rem' }}
                  >
                    {suffix}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Credit / Debit Cards & No-Cost EMI */}
      {activeTab === 'card' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Brushed Obsidian & Champagne Gold Card Preview */}
          <div
            style={{
              background: 'linear-gradient(135deg, #171412 0%, #26211c 55%, #123c33 100%)',
              color: '#fffdf8',
              borderRadius: 'var(--radius-lg)',
              padding: '1.5rem',
              border: '1px solid #3c342b',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.15rem',
              minHeight: '175px',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span className="font-mono" style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.12em', color: '#dfaf52' }}>
                  SHOPSPHERE PRIVILÈGE
                </span>
                {detectedNetwork && (
                  <span className="font-mono" style={{ display: 'block', fontSize: '0.64rem', color: '#a3e635', marginTop: '2px' }}>
                    DETECTED NETWORK: {detectedNetwork.toUpperCase()}
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <CardLogos.RuPay active={!detectedNetwork || detectedNetwork === 'RuPay'} />
                <CardLogos.Visa active={!detectedNetwork || detectedNetwork === 'Visa'} />
                <CardLogos.Mastercard active={!detectedNetwork || detectedNetwork === 'Mastercard'} />
              </div>
            </div>

            <p className="font-mono" style={{ fontSize: '1.22rem', letterSpacing: '0.16em', fontWeight: 600 }}>
              {cardNumber || '•••• •••• •••• ••••'}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', textTransform: 'uppercase' }}>
              <div>
                <span className="font-mono" style={{ opacity: 0.65, display: 'block', fontSize: '0.62rem' }}>Cardholder</span>
                <span style={{ fontWeight: 700, letterSpacing: '0.06em' }}>{cardHolder || 'PATRON NAME'}</span>
              </div>
              <div>
                <span className="font-mono" style={{ opacity: 0.65, display: 'block', fontSize: '0.62rem' }}>Expires</span>
                <span className="font-mono" style={{ fontWeight: 700 }}>{cardExpiry || 'MM/YY'}</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div>
              <label className="form-label" htmlFor="card-num-input">Card Number (4xxx Visa · 5xxx Mastercard · 6xxx RuPay)</label>
              <input
                id="card-num-input"
                type="text"
                placeholder="4532 8901 2345 6789"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                className="form-input font-mono"
                maxLength={19}
              />
            </div>

            <div>
              <label className="form-label" htmlFor="card-name-input">Name on Card</label>
              <input
                id="card-name-input"
                type="text"
                placeholder="RAHUL SHARMA"
                value={cardHolder}
                onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                className="form-input"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label className="form-label" htmlFor="card-exp-input">Expiry Date</label>
                <input
                  id="card-exp-input"
                  type="text"
                  placeholder="MM/YY"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                  className="form-input font-mono"
                  maxLength={5}
                />
              </div>

              <div>
                <label className="form-label" htmlFor="card-cvv-input">CVV / CVC</label>
                <input
                  id="card-cvv-input"
                  type="password"
                  placeholder="•••"
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value.slice(0, 4))}
                  className="form-input font-mono"
                  maxLength={4}
                />
              </div>
            </div>

            {/* No-Cost EMI Selector */}
            <div style={{ marginTop: '0.25rem' }}>
              <span className="form-label">Payment Tenure / No-Cost EMI</span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                {[
                  { id: 'full', label: 'Pay in Full', sub: `₹${amount.toFixed(0)}` },
                  { id: '3m', label: '3M No-Cost EMI', sub: `₹${(amount / 3).toFixed(0)}/mo` },
                  { id: '6m', label: '6M No-Cost EMI', sub: `₹${(amount / 6).toFixed(0)}/mo` },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEmiPlan(opt.id)}
                    style={{
                      padding: '0.55rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1.5px solid',
                      borderColor: emiPlan === opt.id ? 'var(--primary-600)' : 'var(--border-light)',
                      backgroundColor: emiPlan === opt.id ? 'var(--primary-50)' : 'var(--bg-subtle)',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-primary)' }}>{opt.label}</div>
                    <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-copper)', fontWeight: 600 }}>{opt.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--text-secondary)', cursor: 'pointer', marginTop: '0.25rem' }}>
              <input
                type="checkbox"
                checked={saveCardToken}
                onChange={(e) => setSaveCardToken(e.target.checked)}
                style={{ accentColor: 'var(--primary-600)' }}
              />
              <span>Securely tokenize card per RBI guidelines for one-tap checkout</span>
            </label>
          </div>
        </div>
      )}

      {/* Tab 3: Net Banking */}
      {activeTab === 'netbanking' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div>
            <label className="form-label">Popular Indian Banks</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
              {[
                { id: 'HDFC', Component: BankLogos.HDFC },
                { id: 'SBI', Component: BankLogos.SBI },
                { id: 'ICICI', Component: BankLogos.ICICI },
                { id: 'Axis', Component: BankLogos.Axis },
                { id: 'Kotak', Component: BankLogos.Kotak },
              ].map(({ id, Component }) => {
                const isSelected = selectedBank === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      soundEffects.playSelectClick();
                      setSelectedBank(id);
                    }}
                    style={{
                      border: '1.5px solid',
                      borderColor: isSelected ? 'var(--primary-600)' : 'var(--border-light)',
                      backgroundColor: isSelected ? 'var(--primary-50)' : 'var(--bg-surface)',
                      padding: '0.78rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%',
                    }}
                  >
                    <Component />
                    {isSelected && <Check size={16} color="var(--primary-600)" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="form-label" htmlFor="other-banks-select">All Other Participating Banks</label>
            <select
              id="other-banks-select"
              value={OTHER_BANKS.includes(selectedBank) ? selectedBank : ''}
              onChange={(e) => {
                if (e.target.value) {
                  soundEffects.playSelectClick();
                  setSelectedBank(e.target.value);
                }
              }}
              className="form-select"
            >
              <option value="">-- Choose another bank --</option>
              {OTHER_BANKS.map((bank) => (
                <option key={bank} value={bank}>{bank}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Tab 4: Wallets & Pay Later */}
      {activeTab === 'wallets' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <label className="form-label">Select Digital Wallet or Pay Later</label>
          {[
            { name: 'Amazon Pay Balance', offer: 'Flat ₹50 instant cashback' },
            { name: 'PhonePe Wallet', offer: 'Instant single-tap debit' },
            { name: 'Paytm Wallet', offer: 'Zero OTP for saved balance' },
            { name: 'Simpl Pay Later', offer: 'Pay in 15 days @ 0% interest' },
          ].map((w) => {
            const isSelected = selectedWallet === w.name;
            return (
              <button
                key={w.name}
                type="button"
                onClick={() => {
                  soundEffects.playSelectClick();
                  setSelectedWallet(w.name);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.9rem 1.1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1.5px solid',
                  borderColor: isSelected ? 'var(--primary-600)' : 'var(--border-light)',
                  backgroundColor: isSelected ? 'var(--primary-50)' : 'var(--bg-surface)',
                  textAlign: 'left',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>{w.name}</div>
                  <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--accent-copper)' }}>{w.offer}</div>
                </div>
                {isSelected && <Check size={17} color="var(--primary-600)" />}
              </button>
            );
          })}
        </div>
      )}

      {/* Tab 5: Cash on Delivery (COD) */}
      {activeTab === 'cod' && (
        <div
          style={{
            backgroundColor: 'var(--bg-subtle)',
            padding: '1.5rem',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.7rem',
            border: '1px solid var(--border-light)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success-text)', fontWeight: 700 }}>
            <Banknote size={20} />
            <span>Pay on Delivery Available</span>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            Settle in cash or scan the courier partner&apos;s dynamic UPI QR code upon parcel arrival.
          </p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            <ShieldCheck size={14} /> Zero convenience surcharge.
          </div>
        </div>
      )}

      {/* Action Pay Button */}
      <button
        type="button"
        onClick={triggerPaymentFlow}
        disabled={isProcessing || animatingPayment}
        className="btn btn-primary btn-lg"
        style={{
          width: '100%',
          padding: '1rem',
          fontWeight: 700,
        }}
      >
        <Lock size={17} />
        <span>Authorize & Pay</span>
        <PriceDisplay price={amount} size="md" />
        <ArrowRight size={17} />
      </button>

      {/* Multi-Step Settlement Verification Overlay */}
      {animatingPayment && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            backgroundColor: 'rgba(16, 15, 13, 0.85)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
          role="dialog"
          aria-modal="true"
        >
          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-xl)',
              padding: '2.25rem',
              width: '100%',
              maxWidth: '440px',
              textAlign: 'center',
              boxShadow: 'var(--shadow-xl)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.25rem',
            }}
          >
            {animationStep < 3 ? (
              <>
                <div
                  style={{
                    position: 'relative',
                    width: '74px',
                    height: '74px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '50%',
                      border: '3px solid var(--primary-100)',
                      borderTopColor: 'var(--primary-600)',
                      animation: 'spin 1s linear infinite',
                    }}
                  />
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--primary-50)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--primary-600)',
                    }}
                  >
                    <Lock size={22} />
                  </div>
                </div>

                <h3 className="editorial-title" style={{ fontSize: '1.35rem' }}>
                  {animationStep === 1 ? 'Step 1/3: Validating Cart & Inventory...' : 'Step 2/3: Authorizing With Bank Gateway...'}
                </h3>

                {/* Live Settlement Step Checklist */}
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left', fontSize: '0.82rem' }}>
                  {[
                    { idx: 1, title: 'Inventory & INR valuation locked' },
                    { idx: 2, title: '256-bit encrypted NPCI / issuer handshake' },
                    { idx: 3, title: 'Generating UTR receipt & dispatch order' },
                  ].map((item) => {
                    const done = animationStep > item.idx;
                    const active = animationStep === item.idx;
                    return (
                      <div
                        key={item.idx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem',
                          padding: '0.5rem 0.75rem',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: done || active ? 'var(--bg-subtle)' : 'transparent',
                          color: done ? 'var(--success-text)' : active ? 'var(--text-primary)' : 'var(--text-muted)',
                          fontWeight: active || done ? 600 : 400,
                        }}
                      >
                        {done ? <Check size={14} /> : <span className="font-mono">{item.idx}.</span>}
                        <span>{item.title}</span>
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    width: '100%',
                    height: '6px',
                    backgroundColor: 'var(--border-light)',
                    borderRadius: 'var(--radius-full)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      backgroundColor: 'var(--primary-600)',
                      width: animationStep === 1 ? '38%' : '82%',
                      transition: 'width 1s ease-in-out',
                    }}
                  />
                </div>
              </>
            ) : (
              <>
                <div
                  style={{
                    width: '78px',
                    height: '78px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--success-bg)',
                    border: '1px solid var(--success-border)',
                    color: 'var(--success-text)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    animation: 'scaleIn 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  }}
                >
                  <CheckCircle2 size={42} strokeWidth={2.25} />
                </div>

                <div>
                  <span className="badge badge-success" style={{ marginBottom: '0.5rem' }}>
                    STEP 3/3 · SETTLEMENT CONFIRMED
                  </span>
                  <h3 className="editorial-title" style={{ fontSize: '1.55rem', color: 'var(--success-text)' }}>
                    Payment Confirmed
                  </h3>
                </div>

                <div
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-light)',
                    padding: '0.85rem 1.25rem',
                    borderRadius: 'var(--radius-md)',
                    width: '100%',
                    fontSize: '0.875rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Amount Settled</span>
                    <PriceDisplay price={amount} size="md" />
                  </div>
                  <div className="font-mono" style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.74rem', marginTop: '0.35rem' }}>
                    <span>UTR Reference</span>
                    <span>{generatedUtr}</span>
                  </div>
                </div>

                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Recording order ledger and generating itemized receipt...
                </p>
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 680px) {
          .payment-tabs-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .internal-payment-steps {
            grid-template-columns: 1fr !important;
          }
        }
        @keyframes scanLaser {
          0% { top: 15px; }
          100% { top: 135px; }
        }
        @keyframes scaleIn {
          0% { transform: scale(0.6); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default RealPaymentUI;
