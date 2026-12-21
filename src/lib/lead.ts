import { company } from './data';

export type LeadFields = Record<string, string>;

type SendLeadInput = {
  leadType: string;
  fields: LeadFields;
  answers?: LeadFields;
  photos?: string[];
  leadId?: string;
};

export function generateLeadId(prefix = 'lead'): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

export async function sendLead({ leadType, fields, answers = {}, photos = [], leadId }: SendLeadInput): Promise<void> {
  const payload = {
    ...fields,
    lead_id: leadId ?? generateLeadId(),
    submitted_at: new Date().toISOString(),
    lead_type: leadType,
    client_id: company.clientId,
    bedrijfsnaam: company.name,
    ontvanger_email: company.leadEmail,
    email_notifications_enabled: false,
    telegram_chat_id: company.telegramChatId,
    portal_url: company.portalUrl,
    portal_urls: company.portalUrls,
    source_url: window.location.href,
    bron_site: window.location.hostname,
    site_domain: window.location.hostname,
    antwoorden: answers,
    fotos: photos,
    fax_number: '',
  };

  const response = await fetch(company.webhook, {
    method: 'POST',
    signal: leadType === 'whatsapp' && typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(15000) : undefined,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error(`Webhook responded with ${response.status}`);
}

export function isValidDutchPhone(value: string): boolean {
  return /^(\+31|0)[1-9]\d{8}$/.test(value.replace(/[\s-]/g, ''));
}

export function isValidPostcode(value: string): boolean {
  return /^[1-9]\d{3}\s?[A-Za-z]{2}$/.test(value.trim());
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}
