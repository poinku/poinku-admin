export type PlanCode = 'STARTER' | 'GROWTH' | 'BUSINESS';
export type SubscriptionStatus = 'ACTIVE' | 'TRIALING' | 'PAST_DUE' | 'CANCELLED';

export interface SystemAdminMerchant {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  primaryColor: string;
  email: string | null;
  phone: string | null;
  qrExpiryMinutes: number;
  hasFonnteToken: boolean;
  hasApiKey: boolean;
  apiKeyPreview: string | null;
  plan: PlanCode;
  effectivePlan: PlanCode;
  subscriptionStatus: SubscriptionStatus;
  planExpiresAt: string | null;
  billingNotes: string | null;
  waMonthlyAllowance: number;
  waAllowanceRemaining: number;
  waBonusCredits: number;
  waAllowanceResetAt: string | null;
  monthlyClaimsUsed: number;
  monthlyClaimsLimit: number | null;
  overrideMonthlyClaims: number | null;
  overrideMaxPromotions: number | null;
  overrideMaxRewards: number | null;
  createdAt: string;
  counts: {
    wallets: number;
    pointSystems: number;
    rewards: number;
    claimTokens: number;
    redemptions: number;
  };
}

export interface SystemAdminOverview {
  stats: {
    merchantsCount: number;
    paidMerchantsCount: number;
    estimatedMrrIdr: number;
    totalWaCreditsOutstanding: number;
    customersCount: number;
    emailAccountsCount: number;
    boundPhonesCount: number;
    totalActivePoints: number;
    totalLifetimePoints: number;
    claimedTokensCount: number;
    pendingTokensCount: number;
    redemptionsCount: number;
    notificationsSentCount: number;
    notificationsFailedCount: number;
  };
  merchants: SystemAdminMerchant[];
  customerAccounts: Array<{
    id: string;
    email: string;
    name: string | null;
    createdAt: string;
    phones: Array<{
      id: string;
      phone: string;
      label: string | null;
      createdAt: string;
    }>;
  }>;
  recentClaims: Array<{
    id: string;
    token: string;
    merchantName: string;
    pointSystemName: string;
    points: number;
    transactionAmount: number;
    billReference: string | null;
    status: string;
    claimedByPhone: string | null;
    claimedAt: string | null;
    createdAt: string;
  }>;
  recentRedemptions: Array<{
    id: string;
    voucherCode: string;
    merchantName: string;
    rewardTitle: string;
    customerPhone: string;
    pointsSpent: number;
    status: string;
    expiresAt: string;
    createdAt: string;
  }>;
  notificationLogs: Array<{
    id: string;
    phone: string;
    provider: string;
    status: string;
    message: string;
    apiResponse: string | null;
    createdAt: string;
  }>;
}
