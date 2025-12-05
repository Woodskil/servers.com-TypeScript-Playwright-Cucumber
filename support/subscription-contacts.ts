export const roleId: Record<string, number> = {
  Primary: 0,
  Technical: 1,
  Billing: 2,
  Abuse: 3,
  Emergency: 4,
};

interface ContactDataParams {
  firstName: string;
  middleName: string;
  lastName: string;
  nickname: string;
  comments: string;
  company: string;
  jobTitle: string;
  jobRole: string;
  roles: string[];
  phone: string;
  email: string;
  secondaryEmail: string;
}

export class ContactData {
  firstName!: string;
  middleName!: string;
  lastName!: string;
  nickname!: string;
  comments!: string;
  company!: string;
  jobTitle!: string;
  jobRole!: string;
  roles!: string[];
  phone!: string;
  email!: string;
  secondaryEmail!: string;

  constructor(params: ContactDataParams) {
    Object.assign(this, params);
  }

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}

export const generateContactData = (template: ContactData): ContactData => {
  const suffix = String(Math.floor(Math.random() * 100)).padStart(2, '0');

  return new ContactData({
    firstName: template.firstName + suffix,
    middleName: template.middleName + suffix,
    lastName: template.lastName + suffix,
    nickname: template.nickname + suffix,
    comments: template.comments + suffix,
    company: template.company + suffix,
    jobTitle: template.jobTitle + suffix,
    jobRole: template.jobRole + suffix,
    roles: [...template.roles],
    phone: template.phone + suffix,
    email: template.email.replace('@', `${suffix}@`),
    secondaryEmail: template.secondaryEmail.replace('@', `${suffix}@`)
  });
};

export const FirstContact = new ContactData({
  firstName: 'PFirst',
  middleName: 'Primary',
  lastName: 'PLast',
  nickname: 'PC',
  comments: 'Primary contact for support',
  company: 'AutoCorp',
  jobTitle: 'LeadQA',
  jobRole: 'PrimaryRole',
  roles: ['Technical', 'Billing'],
  phone: '+100000000000',
  email: 'auto.primary@example.com',
  secondaryEmail: 'auto.secondary@example.com'
});

export const SecondContact = new ContactData({
  firstName: 'SFirst',
  middleName: 'Secondary',
  lastName: 'SLast',
  nickname: 'SC',
  comments: 'Secondary contact for escalation',
  company: 'AutoCorp',
  jobTitle: 'QAManager',
  jobRole: 'SecondaryRole',
  roles: ['Abuse', 'Emergency'],
  phone: '+199999999999',
  email: 'auto.secondary-contact@example.com',
  secondaryEmail: 'auto.secondary-backup@example.com',
});