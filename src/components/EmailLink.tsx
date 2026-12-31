import { mailtoHref } from "@/config/site";

export function EmailLink({
  email,
  subject,
  className,
}: {
  email: string;
  subject?: string;
  className?: string;
}) {
  return (
    <a href={mailtoHref(email, subject)} className={className}>
      {email}
    </a>
  );
}
