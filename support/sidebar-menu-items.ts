export interface SidebarSubItem {
  label: string;
  hrefContains: string;
}

export interface SidebarSection {
  label: string;
  hrefContains?: string;
  subItems?: SidebarSubItem[];
}

export const SIDEBAR_MENU: SidebarSection[] = [
  {
    label: 'Dedicated Servers',
    subItems: [
      { label: 'Manage', hrefContains: 'servers/my' },
      { label: 'Order', hrefContains: 'servers/order' },
    ],
  },
  {
    label: 'Cloud Servers',
    subItems: [
      { label: 'Create & Manage', hrefContains: 'cloud-computing' },
      { label: 'Snapshots & Backups', hrefContains: 'cloud-computing/snapshots' },
      { label: 'Images', hrefContains: 'cloud-computing/images' },
      { label: 'Volumes', hrefContains: 'cloud-computing/block-storage' },
    ],
  },
  {
    label: 'Cloud Storage',
    hrefContains: 'cloud-storage',
  },
  {
    label: 'Kubernetes',
    hrefContains: 'k8s',
  },
  {
    label: 'Load Balancers',
    hrefContains: 'lb',
  },
  {
    label: 'Firewalls',
    hrefContains: 'firewalls',
  },
  {
    label: 'Networks',
    subItems: [
      { label: 'Direct Connect', hrefContains: 'networks/dc' },
      { label: 'L2 Segments', hrefContains: 'networks/l2' },
      { label: 'DNS', hrefContains: 'networks/dns' },
      { label: 'VPN access', hrefContains: 'networks/vpn' },
    ],
  },
  {
    label: 'Private Racks',
    hrefContains: 'private-racks',
  },
  {
    label: 'Monitoring',
    subItems: [
      { label: 'Healthchecks', hrefContains: 'monitoring/healthchecks' },
      { label: 'Notifications', hrefContains: 'monitoring/notifications' },
    ],
  },
  {
    label: 'SSL certificates',
    hrefContains: 'ssl',
  },
  {
    label: 'Account settings',
    hrefContains: 'account',
  },
  {
    label: 'Identity and Access',
    subItems: [
      { label: 'SSH & GPG keys', hrefContains: 'iam/keys' },
      { label: 'API tokens', hrefContains: 'iam/api-tokens' },
    ],
  },
  {
    label: 'Billing',
    subItems: [
      { label: 'Orders', hrefContains: 'billing/orders' },
      { label: 'Invoices', hrefContains: 'billing/invoices' },
      { label: 'Group invoices', hrefContains: 'billing/group-invoices' },
      { label: 'Account statement', hrefContains: 'billing/statement' },
      { label: 'Payment details', hrefContains: 'payment/methods' },
      { label: 'Top up balance', hrefContains: 'payment/pay' },
    ],
  },
  {
    label: 'Reports',
    subItems: [
      { label: 'Cloud Servers', hrefContains: 'cloud-computing/reports' },
      { label: 'Cloud Storage', hrefContains: 'cloud-storage/reports' },
    ],
  },
  {
    label: 'Requests',
    hrefContains: 'requests',
  },
];

