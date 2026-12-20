const DEFAULT_ADMIN_EMAILS = ["admiraketech@gmail.com"];

export function parseAdminEmails(rawValue?: string | null): string[] {
  if (!rawValue || !rawValue.trim()) {
    return DEFAULT_ADMIN_EMAILS;
  }

  const parsed = rawValue
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  return parsed.length > 0 ? Array.from(new Set(parsed)) : DEFAULT_ADMIN_EMAILS;
}

export function getServerAllowedAdminEmails(): string[] {
  return parseAdminEmails(
    process.env.ADMIN_EMAILS ?? process.env.NEXT_PUBLIC_ADMIN_EMAILS
  );
}

export function getClientAllowedAdminEmails(): string[] {
  return parseAdminEmails(process.env.NEXT_PUBLIC_ADMIN_EMAILS);
}

export function isAllowedAdminEmail(
  email: string | null | undefined,
  allowedEmails: string[]
): boolean {
  if (!email) {
    return false;
  }

  const normalized = email.trim().toLowerCase();
  return allowedEmails.includes(normalized);
}
