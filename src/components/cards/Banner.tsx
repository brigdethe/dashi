import React from 'react';
import defaultBanner from '../../assets/profile-banner.png';
import defaultAvatar from '../../assets/profile-avatar.png';

export interface BannerProps {
  banner?: string;
  avatar?: string;
  name?: string;
  job?: string;
  posts?: string;
  followers?: string;
  following?: string;
}

/** Profile cover + avatar + stats card — BeaconOS recreation of the Horizon profile banner look. */
export const Banner: React.FC<BannerProps> = ({
  banner = defaultBanner,
  avatar = defaultAvatar,
  name = 'Adwoa Owusu',
  job = 'Owner - Tisha Hotel',
  posts = '3',
  followers = '5',
  following = '1',
}) => {
  return (
    <div
      className="beacon-primary-card dashboard-profile-card flex h-full w-full max-w-[340px] shrink-0 flex-col items-center overflow-hidden"
      id="card-profile-banner"
    >
      <div
        className="dashboard-profile-cover h-[131px] w-full rounded-2xl bg-cover bg-center"
        style={{ backgroundImage: `url(${banner})` }}
        aria-hidden="true"
      />

      <img
        src={avatar}
        alt=""
        className="dashboard-profile-avatar relative z-[1] -mt-[43px] h-[87px] w-[87px] rounded-full border-4 border-white object-cover shadow-[0_2px_8px_rgba(0,0,0,0.08)] dark:border-[#1C2230]"
      />

      <h3 className="beacon-type-identity-heading beacon-text-primary mt-2.5">
        {name}
      </h3>
      <p className="beacon-type-primary-content beacon-text-secondary mt-1.5">{job}</p>

      <div className="dashboard-profile-stats mt-6 flex w-full items-start justify-between gap-4 px-1">
        <div className="flex flex-col items-center">
          <span className="beacon-type-profile-stat beacon-text-primary">
            {posts}
          </span>
          <span className="beacon-type-primary-content beacon-text-secondary mt-1 text-center">
            Arriving
          </span>
        </div>
        <div className="flex flex-col items-center">
          <span className="beacon-type-profile-stat beacon-text-primary">
            {followers}
          </span>
          <span className="beacon-type-primary-content beacon-text-secondary mt-1">
            Staying
          </span>
        </div>
        <div className="flex flex-col items-center">
          <span className="beacon-type-profile-stat beacon-text-primary">
            {following}
          </span>
          <span className="beacon-type-primary-content beacon-text-secondary mt-1">
            Leaving
          </span>
        </div>
      </div>
    </div>
  );
};
