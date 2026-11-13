export interface SystemAdminOverview {
  stats: {
    merchantsCount: number;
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
  merchants: Array<{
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
    createdAt: string;
    counts: {
      wallets: number;
      pointSystems: number;
      rewards: number;
      claimTokens: number;
      redemptions: number;
    };
  }>;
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
