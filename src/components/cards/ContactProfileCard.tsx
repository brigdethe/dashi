import React from 'react';
import { Ellipsis, Mail, Phone } from 'lucide-react';
import defaultAvatar from '../../assets/profile-avatar.png';

export interface ContactProfileCardProps {
  id?: string;
  avatar?: string;
  name?: string;
  job?: string;
}

/** Compact contact strip displayed beneath the Rooms card. */
export const ContactProfileCard: React.FC<ContactProfileCardProps> = ({
  id = 'card-contact-profile',
  avatar = defaultAvatar,
  name = 'Bright Owusu',
  job = 'Receptionist, on shift',
}) => (
  <article
    id={id}
    className="dashboard-contact-profile flex min-h-0 w-full items-center gap-2.5 px-3 py-1.5 sm:px-3.5 sm:py-2"
    aria-label={`${name} contact profile`}
  >
    <img
      src={avatar}
      alt=""
      className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-black/[0.06] dark:ring-white/10"
    />

    <div className="min-w-0 flex-1">
      <h3 className="beacon-type-navigation beacon-text-primary truncate font-[550] leading-tight tracking-[-0.015em]">
        {name}
      </h3>
      <p className="beacon-type-metadata beacon-text-secondary mt-0.5 truncate leading-tight">
        {job}
      </p>
    </div>

    <div className="flex shrink-0 items-center gap-0.5" aria-label="Contact actions">
      <button
        type="button"
        className="flex h-8 w-7 items-center justify-center text-[#333333] dark:text-[#E5E7EB]"
        aria-label={`Email ${name}`}
      >
        <Mail className="h-5 w-5" strokeWidth={2.5} />
      </button>
      <button
        type="button"
        className="flex h-8 w-7 items-center justify-center text-[#333333] dark:text-[#E5E7EB]"
        aria-label={`Call ${name}`}
      >
        <Phone className="h-5 w-5" strokeWidth={2.5} />
      </button>
      <button
        type="button"
        className="flex h-8 w-7 items-center justify-center text-[#333333] dark:text-[#E5E7EB]"
        aria-label={`More options for ${name}`}
      >
        <Ellipsis className="h-5 w-5" strokeWidth={2.5} />
      </button>
    </div>
  </article>
);
